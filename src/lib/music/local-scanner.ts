import { Platform } from "react-native";
import * as FileSystem from "expo-file-system/legacy";
import { pickCozyArt } from "@/lib/music/demo-catalog";
import type { Album, Artist, LocalFolder, Track } from "@/lib/music/types";

const AUDIO_EXT = new Set([
  "mp3",
  "m4a",
  "m4b",
  "flac",
  "ogg",
  "opus",
  "wav",
  "aac",
  "wma",
  "aiff",
  "aif",
]);
const IMAGE_EXT = new Set(["jpg", "jpeg", "png", "webp", "gif"]);
const COVER_NAMES = new Set([
  "cover.jpg",
  "cover.jpeg",
  "cover.png",
  "folder.jpg",
  "folder.jpeg",
  "folder.png",
  "front.jpg",
  "album.jpg",
  "artwork.jpg",
]);

type WebDirHandle = {
  name: string;
  kind: "directory";
  values: () => AsyncIterable<
    {
      name: string;
      kind: "file" | "directory";
      getFile?: () => Promise<File>;
    } & WebDirHandle
  >;
};

const webDirHandles = new Map<string, WebDirHandle>();

function extOf(name: string): string {
  const dot = name.lastIndexOf(".");
  return dot >= 0 ? name.slice(dot + 1).toLowerCase() : "";
}

function isAudio(name: string): boolean {
  return AUDIO_EXT.has(extOf(name));
}

function isCover(name: string): boolean {
  return COVER_NAMES.has(name.toLowerCase());
}

function isImage(name: string): boolean {
  return IMAGE_EXT.has(extOf(name));
}

function cleanDisplayTitle(raw: string): string {
  const cleaned = raw
    .replace(/\s*\[[a-zA-Z0-9_-]{11}\]\s*$/u, "")
    .replace(/[([{（【][^)\]}）】]*[)\]}）】]/gu, " ")
    .replace(/[_｜|]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
  return cleaned || raw.trim();
}

function parseTrackFilename(filename: string): {
  title: string;
  artistName?: string;
  trackNumber?: number;
} {
  let base = filename.replace(/\.[^.]+$/, "").trim();
  let trackNumber: number | undefined;
  const numMatch = base.match(/^(\d{1,3})\s*[.\-_]\s*(.+)$/);
  if (numMatch) {
    trackNumber = Number(numMatch[1]);
    base = numMatch[2].trim();
  }
  const split = base.match(/^(.+?)\s+[-–—]\s+(.+)$/u);
  if (split?.[1] && split?.[2]) {
    return {
      artistName: cleanDisplayTitle(split[1]),
      title: cleanDisplayTitle(split[2]),
      trackNumber,
    };
  }
  return {
    title: cleanDisplayTitle(base),
    trackNumber,
  };
}

function nameFromUri(uri: string): string {
  try {
    const decoded = decodeURIComponent(uri);
    const tail = decoded.split("/").pop() ?? decoded;
    return tail.replace(/^.*:/, "") || "Carpeta local";
  } catch {
    return "Carpeta local";
  }
}

export async function pickMusicFolder(): Promise<{ uri: string; name: string } | null> {
  if (Platform.OS === "web") {
    const picker = (
      globalThis as {
        showDirectoryPicker?: (options?: { mode: "read" | "readwrite" }) => Promise<WebDirHandle>;
      }
    ).showDirectoryPicker;
    if (!picker) {
      throw new Error("Tu navegador no soporta seleccionar carpetas locales.");
    }
    try {
      const handle = await picker({ mode: "read" });
      const uri = `webdir:${handle.name}:${Date.now()}`;
      webDirHandles.set(uri, handle);
      return { uri, name: handle.name };
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return null;
      throw error;
    }
  }

  if (Platform.OS !== "android") {
    throw new Error("La selección de carpetas locales está pensada para Android.");
  }

  const { StorageAccessFramework } = FileSystem;
  const perm = await StorageAccessFramework.requestDirectoryPermissionsAsync();
  if (!perm.granted) return null;
  return {
    uri: perm.directoryUri,
    name: nameFromUri(perm.directoryUri),
  };
}

type RawAudioEntry = {
  uri: string;
  relPath: string;
  filename: string;
  folderRel: string;
  folderName: string;
  parentFolderName: string;
};

async function walkAndroidFolder(
  dirUri: string,
  relPrefix: string,
  rootName: string,
  entries: RawAudioEntry[],
  covers: Map<string, string>,
  sidecars: Map<string, string>,
  depth = 0,
): Promise<void> {
  if (depth > 8 || entries.length > 6000) return;
  const { StorageAccessFramework } = FileSystem;
  let children: string[] = [];
  try {
    children = await StorageAccessFramework.readDirectoryAsync(dirUri);
  } catch {
    if (depth === 0) throw new Error("No se pudo leer la carpeta seleccionada.");
    return;
  }

  const folderRel = relPrefix || rootName;
  const parts = folderRel.split("/").filter(Boolean);
  const folderName = parts[parts.length - 1] ?? rootName;
  const parentFolderName = parts.length > 1 ? parts[parts.length - 2] : "";

  for (const childUri of children) {
    if (entries.length > 6000) return;
    const name = nameFromUri(childUri);
    if (!name || name.startsWith(".")) continue;

    if (isCover(name)) {
      if (!covers.has(folderRel)) covers.set(folderRel, childUri);
      continue;
    }
    if (isImage(name)) {
      const stem = `${folderRel}/${name.replace(/\.[^.]+$/, "")}`.toLowerCase();
      if (!sidecars.has(stem)) sidecars.set(stem, childUri);
      continue;
    }
    if (isAudio(name)) {
      entries.push({
        uri: childUri,
        relPath: `${folderRel}/${name}`,
        filename: name,
        folderRel,
        folderName,
        parentFolderName,
      });
      continue;
    }

    try {
      await StorageAccessFramework.readDirectoryAsync(childUri);
      const nextRel = relPrefix ? `${relPrefix}/${name}` : name;
      await walkAndroidFolder(childUri, nextRel, rootName, entries, covers, sidecars, depth + 1);
    } catch {
      // Not a directory; ignore non-audio files.
    }
  }
}

async function walkWebFolder(
  handle: WebDirHandle,
  relPrefix: string,
  rootName: string,
  entries: RawAudioEntry[],
  covers: Map<string, string>,
  sidecars: Map<string, string>,
  depth = 0,
): Promise<void> {
  if (depth > 8 || entries.length > 6000) return;
  const folderRel = relPrefix || rootName;
  const parts = folderRel.split("/").filter(Boolean);
  const folderName = parts[parts.length - 1] ?? rootName;
  const parentFolderName = parts.length > 1 ? parts[parts.length - 2] : "";

  for await (const entry of handle.values()) {
    if (entries.length > 6000) return;
    if (entry.name.startsWith(".")) continue;
    if (entry.kind === "directory") {
      const nextRel = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
      await walkWebFolder(entry, nextRel, rootName, entries, covers, sidecars, depth + 1);
      continue;
    }
    const file = await entry.getFile?.();
    if (!file) continue;
    if (isCover(entry.name)) {
      if (!covers.has(folderRel)) covers.set(folderRel, URL.createObjectURL(file));
      continue;
    }
    if (isImage(entry.name)) {
      const stem = `${folderRel}/${entry.name.replace(/\.[^.]+$/, "")}`.toLowerCase();
      if (!sidecars.has(stem)) sidecars.set(stem, URL.createObjectURL(file));
      continue;
    }
    if (isAudio(entry.name)) {
      entries.push({
        uri: URL.createObjectURL(file),
        relPath: `${folderRel}/${entry.name}`,
        filename: entry.name,
        folderRel,
        folderName,
        parentFolderName,
      });
    }
  }
}

export async function scanLocalFolders(folders: LocalFolder[]): Promise<{
  tracks: Track[];
  albums: Album[];
  artists: Artist[];
  folderCounts: Record<string, number>;
}> {
  const tracks: Track[] = [];
  const albumMap = new Map<string, Album>();
  const artistBuckets = new Map<string, { albums: Set<string>; tracks: number }>();
  const folderCounts: Record<string, number> = {};
  const now = Date.now();

  for (const folder of folders) {
    const entries: RawAudioEntry[] = [];
    const covers = new Map<string, string>();
    const sidecars = new Map<string, string>();

    if (Platform.OS === "web") {
      const handle = webDirHandles.get(folder.uri);
      if (handle) {
        await walkWebFolder(handle, "", folder.name, entries, covers, sidecars);
      }
    } else {
      try {
        await walkAndroidFolder(folder.uri, "", folder.name, entries, covers, sidecars);
      } catch {
        // Folder permission might have been revoked; keep going for other folders.
      }
    }

    folderCounts[folder.uri] = entries.length;

    for (const item of entries) {
      const parsed = parseTrackFilename(item.filename);
      const albumName = item.folderName || folder.name;
      const artistName = parsed.artistName || item.parentFolderName || "Artista local";
      const albumId = `local-album:${folder.uri}:${item.folderRel}`;
      const stem = item.relPath.replace(/\.[^.]+$/, "").toLowerCase();
      const coverUri = sidecars.get(stem) ?? covers.get(item.folderRel) ?? null;
      const artKind = pickCozyArt(albumName);

      const track: Track = {
        id: `local:${item.uri}`,
        title: parsed.title,
        artistName,
        albumId,
        albumName,
        durationSec: 0,
        uri: item.uri,
        folderUri: folder.uri,
        coverUri,
        artKind,
        trackNumber: parsed.trackNumber,
        addedAt: folder.addedAt || now,
      };
      tracks.push(track);

      const existingAlbum = albumMap.get(albumId);
      if (existingAlbum) {
        existingAlbum.trackCount += 1;
        if (!existingAlbum.coverUri && coverUri) existingAlbum.coverUri = coverUri;
      } else {
        albumMap.set(albumId, {
          id: albumId,
          name: albumName,
          artistName,
          trackCount: 1,
          coverUri,
          artKind,
          addedAt: folder.addedAt || now,
        });
      }

      const artistBucket = artistBuckets.get(artistName) ?? { albums: new Set<string>(), tracks: 0 };
      artistBucket.albums.add(albumId);
      artistBucket.tracks += 1;
      artistBuckets.set(artistName, artistBucket);
    }
  }

  tracks.sort((a, b) => {
    if (a.albumId === b.albumId) {
      if (a.trackNumber !== undefined && b.trackNumber !== undefined) {
        return a.trackNumber - b.trackNumber;
      }
      return a.title.localeCompare(b.title, "es");
    }
    return a.albumName.localeCompare(b.albumName, "es");
  });

  const albums = Array.from(albumMap.values()).sort((a, b) => a.name.localeCompare(b.name, "es"));
  const artists: Artist[] = Array.from(artistBuckets.entries())
    .map(([name, info]) => ({
      id: `local-artist:${name}`,
      name,
      albumCount: info.albums.size,
      trackCount: info.tracks,
      artKind: pickCozyArt(name),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "es"));

  return { tracks, albums, artists, folderCounts };
}
