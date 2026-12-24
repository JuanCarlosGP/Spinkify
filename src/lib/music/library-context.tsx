import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  DEMO_ALBUMS,
  DEMO_PLAYLISTS,
  DEMO_TRACKS,
  pickCozyArt,
} from "@/lib/music/demo-catalog";
import { findAndCacheTrackCover } from "@/lib/music/cover-finder";
import { pickMusicFolder, scanLocalFolders } from "@/lib/music/local-scanner";
import type { Album, Artist, CozyArtKind, LocalFolder, Playlist, Track } from "@/lib/music/types";

const STORAGE_KEY = "spinkify.library.v1";

type PersistedLibrary = {
  userName: string;
  folders: LocalFolder[];
  favorites: string[];
  recents: string[];
  customPlaylists: Playlist[];
  lyrics: Record<string, string>;
  coverOverrides: Record<string, string>;
  includeDemo: boolean;
};

const DEFAULT_PERSISTED: PersistedLibrary = {
  userName: "Jenny",
  folders: [],
  favorites: [],
  recents: [],
  customPlaylists: [],
  lyrics: {},
  coverOverrides: {},
  includeDemo: false,
};

type LibraryContextValue = {
  ready: boolean;
  scanning: boolean;
  generatingCovers: boolean;
  coverProgress: { done: number; total: number } | null;
  missingCoverCount: number;
  userName: string;
  setUserName: (name: string) => void;
  folders: LocalFolder[];
  includeDemo: boolean;
  setIncludeDemo: (value: boolean) => void;
  tracks: Track[];
  albums: Album[];
  artists: Artist[];
  playlists: Playlist[];
  favoriteIds: Set<string>;
  favoriteTracks: Track[];
  recentTracks: Track[];
  addFolder: () => Promise<{ added: boolean; trackCount: number; error?: string }>;
  removeFolder: (uri: string) => Promise<void>;
  rescanFolders: () => Promise<void>;
  toggleFavorite: (trackId: string) => void;
  isFavorite: (trackId: string) => boolean;
  recordRecent: (trackId: string) => void;
  createPlaylist: (
    name: string,
    subtitle?: string,
    artKind?: CozyArtKind,
    coverUri?: string | null,
  ) => Playlist;
  updatePlaylist: (
    playlistId: string,
    patch: {
      name?: string;
      subtitle?: string;
      artKind?: CozyArtKind;
      coverUri?: string | null;
    },
  ) => void;
  deletePlaylist: (playlistId: string) => void;
  addTrackToPlaylist: (playlistId: string, trackId: string) => void;
  removeTrackFromPlaylist: (playlistId: string, trackId: string) => void;
  moveTrackInPlaylist: (playlistId: string, trackId: string, targetTrackId: string) => void;
  getLyrics: (track: Track) => string;
  saveLyrics: (trackId: string, text: string) => void;
  generateMissingCovers: () => Promise<{ updated: number; total: number }>;
};

const LibraryContext = createContext<LibraryContextValue | null>(null);

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [persisted, setPersisted] = useState<PersistedLibrary>(DEFAULT_PERSISTED);
  const persistedRef = useRef<PersistedLibrary>(DEFAULT_PERSISTED);
  persistedRef.current = persisted;
  const [localTracks, setLocalTracks] = useState<Track[]>([]);
  const [localAlbums, setLocalAlbums] = useState<Album[]>([]);
  const [localArtists, setLocalArtists] = useState<Artist[]>([]);
  const [ready, setReady] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [generatingCovers, setGeneratingCovers] = useState(false);
  const [coverProgress, setCoverProgress] = useState<{ done: number; total: number } | null>(null);

  const savePersisted = useCallback((next: PersistedLibrary) => {
    void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const runScan = useCallback(
    async (folders: LocalFolder[]) => {
      if (folders.length === 0) {
        setLocalTracks([]);
        setLocalAlbums([]);
        setLocalArtists([]);
        return {};
      }
      setScanning(true);
      try {
        const result = await scanLocalFolders(folders);
        setLocalTracks(result.tracks);
        setLocalAlbums(result.albums);
        setLocalArtists(result.artists);
        return result.folderCounts;
      } finally {
        setScanning(false);
      }
    },
    [],
  );

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw && active) {
          const parsed = JSON.parse(raw) as Partial<PersistedLibrary>;
          const merged: PersistedLibrary = { ...DEFAULT_PERSISTED, ...parsed };
          setPersisted(merged);
          await runScan(merged.folders);
        }
      } catch {
        // Ignore corrupt storage and use defaults.
      } finally {
        if (active) setReady(true);
      }
    })();
    return () => {
      active = false;
    };
  }, [runScan]);

  const updatePersisted = useCallback(
    (updater: (prev: PersistedLibrary) => PersistedLibrary) => {
      setPersisted((prev) => {
        const next = updater(prev);
        savePersisted(next);
        return next;
      });
    },
    [savePersisted],
  );

  const setUserName = useCallback(
    (name: string) => {
      updatePersisted((prev) => ({ ...prev, userName: name.trim() || "Osito" }));
    },
    [updatePersisted],
  );

  const setIncludeDemo = useCallback(
    (value: boolean) => {
      updatePersisted((prev) => ({ ...prev, includeDemo: value }));
    },
    [updatePersisted],
  );

  const addFolder = useCallback(async () => {
    try {
      const picked = await pickMusicFolder();
      if (!picked) return { added: false, trackCount: 0 };
      const currentFolders = persistedRef.current.folders;
      const exists = currentFolders.some((f) => f.uri === picked.uri);
      const nextFolders = exists
        ? currentFolders
        : [
            ...currentFolders,
            { uri: picked.uri, name: picked.name, addedAt: Date.now(), trackCount: 0 },
          ];
      const counts = await runScan(nextFolders);
      const withCounts = nextFolders.map((f) => ({
        ...f,
        trackCount: counts[f.uri] ?? f.trackCount,
      }));
      updatePersisted((prev) => ({ ...prev, folders: withCounts }));
      return { added: true, trackCount: counts[picked.uri] ?? 0 };
    } catch (error) {
      return {
        added: false,
        trackCount: 0,
        error: error instanceof Error ? error.message : "No se pudo añadir la carpeta.",
      };
    }
  }, [runScan, updatePersisted]);

  const removeFolder = useCallback(
    async (uri: string) => {
      const nextFolders = persistedRef.current.folders.filter((f) => f.uri !== uri);
      updatePersisted((prev) => ({ ...prev, folders: nextFolders }));
      await runScan(nextFolders);
    },
    [runScan, updatePersisted],
  );

  const rescanFolders = useCallback(async () => {
    const counts = await runScan(persistedRef.current.folders);
    updatePersisted((prev) => ({
      ...prev,
      folders: prev.folders.map((f) => ({ ...f, trackCount: counts[f.uri] ?? f.trackCount })),
    }));
  }, [runScan, updatePersisted]);

  const toggleFavorite = useCallback(
    (trackId: string) => {
      updatePersisted((prev) => {
        const exists = prev.favorites.includes(trackId);
        const favorites = exists
          ? prev.favorites.filter((id) => id !== trackId)
          : [trackId, ...prev.favorites];
        return { ...prev, favorites };
      });
    },
    [updatePersisted],
  );

  const recordRecent = useCallback(
    (trackId: string) => {
      updatePersisted((prev) => {
        const recents = [trackId, ...prev.recents.filter((id) => id !== trackId)].slice(0, 24);
        return { ...prev, recents };
      });
    },
    [updatePersisted],
  );

  const createPlaylist = useCallback(
    (
      name: string,
      subtitle = "Mi playlist",
      artKind?: CozyArtKind,
      coverUri?: string | null,
    ) => {
      const cleanName = name.trim() || "Nueva playlist";
      const playlist: Playlist = {
        id: `pl:${Date.now()}`,
        name: cleanName,
        subtitle: subtitle.trim() || "Local",
        trackIds: [],
        artKind: artKind ?? pickCozyArt(cleanName),
        coverUri: coverUri ?? null,
        createdAt: Date.now(),
      };
      updatePersisted((prev) => ({
        ...prev,
        customPlaylists: [playlist, ...prev.customPlaylists],
      }));
      return playlist;
    },
    [updatePersisted],
  );

  const updatePlaylist = useCallback(
    (
      playlistId: string,
      patch: {
        name?: string;
        subtitle?: string;
        artKind?: CozyArtKind;
        coverUri?: string | null;
      },
    ) => {
      updatePersisted((prev) => ({
        ...prev,
        customPlaylists: prev.customPlaylists.map((pl) =>
          pl.id === playlistId
            ? {
                ...pl,
                ...(patch.name !== undefined ? { name: patch.name.trim() || pl.name } : null),
                ...(patch.subtitle !== undefined
                  ? { subtitle: patch.subtitle.trim() || "Local" }
                  : null),
                ...(patch.artKind !== undefined ? { artKind: patch.artKind } : null),
                ...(patch.coverUri !== undefined ? { coverUri: patch.coverUri } : null),
              }
            : pl,
        ),
      }));
    },
    [updatePersisted],
  );

  const deletePlaylist = useCallback(
    (playlistId: string) => {
      updatePersisted((prev) => ({
        ...prev,
        customPlaylists: prev.customPlaylists.filter((pl) => pl.id !== playlistId),
      }));
    },
    [updatePersisted],
  );

  const addTrackToPlaylist = useCallback(
    (playlistId: string, trackId: string) => {
      updatePersisted((prev) => ({
        ...prev,
        customPlaylists: prev.customPlaylists.map((pl) =>
          pl.id === playlistId && !pl.trackIds.includes(trackId)
            ? { ...pl, trackIds: [...pl.trackIds, trackId] }
            : pl,
        ),
      }));
    },
    [updatePersisted],
  );

  const removeTrackFromPlaylist = useCallback(
    (playlistId: string, trackId: string) => {
      updatePersisted((prev) => ({
        ...prev,
        customPlaylists: prev.customPlaylists.map((pl) =>
          pl.id === playlistId
            ? { ...pl, trackIds: pl.trackIds.filter((id) => id !== trackId) }
            : pl,
        ),
      }));
    },
    [updatePersisted],
  );

  const moveTrackInPlaylist = useCallback(
    (playlistId: string, trackId: string, targetTrackId: string) => {
      if (trackId === targetTrackId) return;
      updatePersisted((prev) => ({
        ...prev,
        customPlaylists: prev.customPlaylists.map((pl) => {
          if (pl.id !== playlistId) return pl;
          const fromIdx = pl.trackIds.indexOf(trackId);
          const toIdx = pl.trackIds.indexOf(targetTrackId);
          if (fromIdx < 0 || toIdx < 0) return pl;
          const nextIds = [...pl.trackIds];
          const [moved] = nextIds.splice(fromIdx, 1);
          nextIds.splice(toIdx, 0, moved);
          return { ...pl, trackIds: nextIds };
        }),
      }));
    },
    [updatePersisted],
  );

  const saveLyrics = useCallback(
    (trackId: string, text: string) => {
      updatePersisted((prev) => ({
        ...prev,
        lyrics: { ...prev.lyrics, [trackId]: text },
      }));
    },
    [updatePersisted],
  );

  const localTracksWithCovers = useMemo(
    () =>
      localTracks.map((t) => {
        const override = persisted.coverOverrides?.[t.id];
        return override && !t.coverUri ? { ...t, coverUri: override } : t;
      }),
    [localTracks, persisted.coverOverrides],
  );

  const missingCoverCount = useMemo(
    () => localTracksWithCovers.filter((t) => !t.coverUri).length,
    [localTracksWithCovers],
  );

  const generateMissingCovers = useCallback(async () => {
    const missing = localTracksWithCovers.filter((t) => !t.coverUri);
    if (missing.length === 0 || generatingCovers) {
      return { updated: 0, total: missing.length };
    }
    setGeneratingCovers(true);
    setCoverProgress({ done: 0, total: missing.length });
    let updated = 0;
    try {
      for (let i = 0; i < missing.length; i += 1) {
        const track = missing[i];
        const uri = await findAndCacheTrackCover(track);
        if (uri) {
          updated += 1;
          updatePersisted((prev) => ({
            ...prev,
            coverOverrides: { ...(prev.coverOverrides ?? {}), [track.id]: uri },
          }));
        }
        setCoverProgress({ done: i + 1, total: missing.length });
        if (i + 1 < missing.length) {
          await new Promise((resolve) => setTimeout(resolve, 180));
        }
      }
      return { updated, total: missing.length };
    } finally {
      setGeneratingCovers(false);
      setCoverProgress(null);
    }
  }, [generatingCovers, localTracksWithCovers, updatePersisted]);

  const tracks = useMemo(
    () => (persisted.includeDemo ? [...localTracksWithCovers, ...DEMO_TRACKS] : localTracksWithCovers),
    [localTracksWithCovers, persisted.includeDemo],
  );

  const albums = useMemo(
    () => (persisted.includeDemo ? [...localAlbums, ...DEMO_ALBUMS] : localAlbums),
    [localAlbums, persisted.includeDemo],
  );

  const artists = useMemo(() => {
    const map = new Map<string, Artist>();
    for (const a of localArtists) map.set(a.name, a);
    if (persisted.includeDemo) {
      for (const alb of DEMO_ALBUMS) {
        if (!map.has(alb.artistName)) {
          map.set(alb.artistName, {
            id: `demo-artist:${alb.artistName}`,
            name: alb.artistName,
            albumCount: 1,
            trackCount: alb.trackCount,
            artKind: alb.artKind,
          });
        }
      }
    }
    return Array.from(map.values());
  }, [localArtists, persisted.includeDemo]);

  const playlists = useMemo(
    () =>
      persisted.includeDemo
        ? [...persisted.customPlaylists, ...DEMO_PLAYLISTS]
        : persisted.customPlaylists,
    [persisted.customPlaylists, persisted.includeDemo],
  );

  const trackById = useMemo(() => new Map(tracks.map((t) => [t.id, t])), [tracks]);
  const favoriteIds = useMemo(() => new Set(persisted.favorites), [persisted.favorites]);
  const favoriteTracks = useMemo(
    () => persisted.favorites.map((id) => trackById.get(id)).filter((t): t is Track => Boolean(t)),
    [persisted.favorites, trackById],
  );
  const recentTracks = useMemo(
    () => persisted.recents.map((id) => trackById.get(id)).filter((t): t is Track => Boolean(t)),
    [persisted.recents, trackById],
  );

  const isFavorite = useCallback((trackId: string) => favoriteIds.has(trackId), [favoriteIds]);

  const getLyrics = useCallback(
    (track: Track) =>
      persisted.lyrics[track.id] ??
      track.lyrics ??
      "Añade aquí la letra de esta canción o notas personales para tenerla siempre a mano.",
    [persisted.lyrics],
  );

  const value = useMemo<LibraryContextValue>(
    () => ({
      ready,
      scanning,
      generatingCovers,
      coverProgress,
      missingCoverCount,
      userName: persisted.userName,
      setUserName,
      folders: persisted.folders,
      includeDemo: persisted.includeDemo,
      setIncludeDemo,
      tracks,
      albums,
      artists,
      playlists,
      favoriteIds,
      favoriteTracks,
      recentTracks,
      addFolder,
      removeFolder,
      rescanFolders,
      toggleFavorite,
      isFavorite,
      recordRecent,
      createPlaylist,
      updatePlaylist,
      deletePlaylist,
      addTrackToPlaylist,
      removeTrackFromPlaylist,
      moveTrackInPlaylist,
      getLyrics,
      saveLyrics,
      generateMissingCovers,
    }),
    [
      addFolder,
      addTrackToPlaylist,
      albums,
      artists,
      coverProgress,
      createPlaylist,
      deletePlaylist,
      favoriteIds,
      favoriteTracks,
      generateMissingCovers,
      generatingCovers,
      getLyrics,
      isFavorite,
      missingCoverCount,
      moveTrackInPlaylist,
      persisted.folders,
      persisted.includeDemo,
      persisted.userName,
      playlists,
      ready,
      recentTracks,
      recordRecent,
      removeFolder,
      removeTrackFromPlaylist,
      rescanFolders,
      saveLyrics,
      scanning,
      setIncludeDemo,
      setUserName,
      toggleFavorite,
      tracks,
      updatePlaylist,
    ],
  );

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary(): LibraryContextValue {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error("useLibrary must be used inside LibraryProvider");
  return ctx;
}
