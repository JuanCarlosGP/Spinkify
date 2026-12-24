import { useEffect, useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ChevronDown,
  LayoutGrid,
  List,
  Play,
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react-native";
import { CozyCover } from "@/components/art/cozy-art";
import { BearCassetteIcon, HeartIcon } from "@/components/icons/kawaii-icons";
import { FoldersSheet } from "@/components/music/folders-sheet";
import { TrackActionsSheet } from "@/components/music/track-actions-sheet";
import { TrackRow } from "@/components/music/track-row";
import { Screen } from "@/components/ui/screen";
import { ScreenHeader } from "@/components/ui/screen-header";
import { webInteractiveStyle } from "@/lib/interactive";
import { useLibrary } from "@/lib/music/library-context";
import { usePlayer } from "@/lib/music/player-context";
import type { Track } from "@/lib/music/types";
import { colors, fonts, layout, shadows, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

type LibraryFilter = "albums" | "playlists" | "artists" | "favorites";
type SortMode = "recent" | "alpha";

const CHIPS: { key: LibraryFilter; label: string }[] = [
  { key: "albums", label: "Álbumes" },
  { key: "playlists", label: "Playlists" },
  { key: "artists", label: "Artistas" },
  { key: "favorites", label: "Favoritos" },
];

export default function LibraryScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ tab?: string }>();
  const { width } = useWindowDimensions();
  const {
    albums,
    playlists,
    artists,
    tracks,
    favoriteTracks,
    folders,
    isFavorite,
    toggleFavorite,
    createPlaylist,
  } = useLibrary();
  const { currentTrack, playing, playTracks, playTrack, togglePlay } = usePlayer();

  const [filter, setFilter] = useState<LibraryFilter>("albums");
  const [sort, setSort] = useState<SortMode>("recent");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [foldersOpen, setFoldersOpen] = useState(false);
  const [actionTrack, setActionTrack] = useState<Track | null>(null);

  useEffect(() => {
    if (params.tab === "playlists") setFilter("playlists");
    else if (params.tab === "artists") setFilter("artists");
    else if (params.tab === "favorites") setFilter("favorites");
  }, [params.tab]);

  const sortedAlbums = useMemo(() => {
    const copy = [...albums];
    if (sort === "alpha") copy.sort((a, b) => a.name.localeCompare(b.name, "es"));
    else copy.sort((a, b) => b.addedAt - a.addedAt);
    return copy;
  }, [albums, sort]);

  const sortedPlaylists = useMemo(() => {
    const copy = [...playlists];
    if (sort === "alpha") copy.sort((a, b) => a.name.localeCompare(b.name, "es"));
    else copy.sort((a, b) => b.createdAt - a.createdAt);
    return copy;
  }, [playlists, sort]);

  const sortedArtists = useMemo(() => {
    const copy = [...artists];
    copy.sort((a, b) => a.name.localeCompare(b.name, "es"));
    return copy;
  }, [artists]);

  const sortedFavorites = useMemo(() => {
    const copy = [...favoriteTracks];
    if (sort === "alpha") copy.sort((a, b) => a.title.localeCompare(b.title, "es"));
    return copy;
  }, [favoriteTracks, sort]);

  const gridGap = 12;
  const tileSize = Math.floor((width - layout.screenPad * 2 - gridGap * 2) / 3);

  const countText =
    filter === "albums"
      ? `Tus Álbumes (${sortedAlbums.length})`
      : filter === "playlists"
        ? `Tus Playlists (${sortedPlaylists.length})`
        : filter === "artists"
          ? `Tus Artistas (${sortedArtists.length})`
          : `Tus Favoritos (${sortedFavorites.length})`;

  function playAlbum(albumId: string) {
    const albumTracks = tracks.filter((t) => t.albumId === albumId);
    if (albumTracks.length > 0) {
      void playTracks(albumTracks, 0);
    } else if (tracks.length > 0) {
      void playTracks(tracks, 0);
    }
  }

  return (
    <Screen>
      {/* Cabecera */}
      <ScreenHeader
        left={
          <>
            <BearCassetteIcon size={34} />
            <Text numberOfLines={1} style={type.pageTitle}>
              Mi Música
            </Text>
          </>
        }
        right={
          <>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Buscar en mi música"
              onPress={() => {
                triggerUiHaptic();
                router.push("/search");
              }}
              style={({ pressed }) => [
                styles.squareBtn,
                shadows.soft,
                webInteractiveStyle(),
                { opacity: pressed ? 0.84 : 1 },
              ]}
            >
              <Search color={colors.ink} size={19} strokeWidth={1.85} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Carpetas locales y filtros"
              onPress={() => {
                triggerUiHaptic();
                setFoldersOpen(true);
              }}
              style={({ pressed }) => [
                styles.squareBtn,
                shadows.soft,
                webInteractiveStyle(),
                { opacity: pressed ? 0.84 : 1 },
              ]}
            >
              <SlidersHorizontal color={colors.ink} size={19} strokeWidth={1.85} />
              {folders.length === 0 ? <View style={styles.folderDot} /> : null}
            </Pressable>
          </>
        }
      />

      {/* Filtros píldora */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
      >
        {CHIPS.map((chip) => {
          const active = filter === chip.key;
          return (
            <Pressable
              key={chip.key}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => {
                triggerUiHaptic();
                setFilter(chip.key);
              }}
              style={[
                styles.chip,
                active ? styles.chipActive : styles.chipIdle,
                webInteractiveStyle(),
              ]}
            >
              <Text style={[styles.chipText, active ? styles.chipTextActive : null]}>
                {chip.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Subcabecera */}
      <View style={styles.subHead}>
        <Text style={styles.subCount}>{countText}</Text>
        <View style={styles.sortGroup}>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              triggerUiHaptic();
              setSort((prev) => (prev === "recent" ? "alpha" : "recent"));
            }}
            style={[styles.sortPart, webInteractiveStyle()]}
          >
            <Text style={styles.sortText}>
              {sort === "recent" ? "Recientes" : "A–Z"}
            </Text>
            <ChevronDown color={colors.taupe} size={14} strokeWidth={2} />
          </Pressable>
          <View style={styles.sortDivider} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Cambiar vista cuadrícula o lista"
            onPress={() => {
              triggerUiHaptic();
              setViewMode((prev) => (prev === "grid" ? "list" : "grid"));
            }}
            style={[styles.viewPart, webInteractiveStyle()]}
          >
            {viewMode === "grid" ? (
              <List color={colors.ink} size={16} strokeWidth={1.85} />
            ) : (
              <LayoutGrid color={colors.ink} size={16} strokeWidth={1.85} />
            )}
          </Pressable>
        </View>
      </View>

      {/* Contenido según chip */}
      {filter === "albums" ? (
        viewMode === "grid" ? (
          <View style={[styles.grid, { gap: gridGap }]}>
            {sortedAlbums.map((album) => {
              const showHeartBadge = album.id === "demo-album:helado-de-sandia";
              const openAlbum = () => {
                triggerUiHaptic();
                router.push({
                  pathname: "/collection/[id]",
                  params: { id: album.id, kind: "album" },
                });
              };
              return (
                <View key={album.id} style={[styles.albumCard, { width: tileSize }]}>
                  <View style={styles.coverBox}>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Abrir álbum ${album.name}`}
                      onPress={openAlbum}
                      style={({ pressed }) => [
                        webInteractiveStyle(),
                        { opacity: pressed ? 0.92 : 1 },
                      ]}
                    >
                      <CozyCover
                        coverUri={album.coverUri}
                        artKind={album.artKind}
                        size={tileSize}
                        radius={16}
                        style={shadows.soft}
                      />
                    </Pressable>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Reproducir ${album.name}`}
                      hitSlop={6}
                      onPress={() => {
                        triggerUiHaptic();
                        playAlbum(album.id);
                      }}
                      style={({ pressed }) => [
                        styles.floatingCornerBtn,
                        webInteractiveStyle(),
                        { opacity: pressed ? 0.8 : 1 },
                      ]}
                    >
                      {showHeartBadge ? (
                        <HeartIcon size={14} filled={false} />
                      ) : (
                        <Play
                          color={colors.ink}
                          size={12}
                          fill={colors.ink}
                          strokeWidth={1.6}
                          style={{ marginLeft: 1 }}
                        />
                      )}
                    </Pressable>
                  </View>
                  <Pressable onPress={openAlbum} style={styles.albumMetaTap}>
                    <Text numberOfLines={1} style={styles.albumTitle}>
                      {album.name}
                    </Text>
                    <Text numberOfLines={1} style={styles.albumArtist}>
                      {album.artistName}
                    </Text>
                    <Text numberOfLines={1} style={styles.albumCount}>
                      {album.trackCount} canciones
                    </Text>
                  </Pressable>
                </View>
              );
            })}
          </View>
        ) : (
          <View style={styles.listCol}>
            {sortedAlbums.map((album) => (
              <View key={album.id} style={styles.listRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    triggerUiHaptic();
                    router.push({
                      pathname: "/collection/[id]",
                      params: { id: album.id, kind: "album" },
                    });
                  }}
                  style={styles.listRowMain}
                >
                  <CozyCover coverUri={album.coverUri} artKind={album.artKind} size={54} radius={13} />
                  <View style={styles.listMeta}>
                    <Text numberOfLines={1} style={type.itemTitle}>
                      {album.name}
                    </Text>
                    <Text numberOfLines={1} style={type.meta}>
                      {album.artistName} · {album.trackCount} canciones
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    triggerUiHaptic();
                    playAlbum(album.id);
                  }}
                  style={styles.playCircle}
                >
                  <Play color={colors.ink} size={15} fill={colors.ink} />
                </Pressable>
              </View>
            ))}
          </View>
        )
      ) : null}

      {filter === "playlists" ? (
        <View style={styles.listCol}>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              triggerUiHaptic();
              createPlaylist(`Mix ${sortedPlaylists.length + 1}`, "Personal");
            }}
            style={styles.newPlBtn}
          >
            <Plus color={colors.ink} size={17} strokeWidth={2} />
            <Text style={styles.newPlText}>Crear nueva playlist</Text>
          </Pressable>
          {sortedPlaylists.map((pl) => (
            <Pressable
              key={pl.id}
              accessibilityRole="button"
              onPress={() => {
                triggerUiHaptic();
                router.push({
                  pathname: "/collection/[id]",
                  params: { id: pl.id, kind: "playlist" },
                });
              }}
              style={styles.listRow}
            >
              <CozyCover coverUri={pl.coverUri} artKind={pl.artKind} size={54} radius={13} />
              <View style={styles.listMeta}>
                <Text numberOfLines={1} style={type.itemTitle}>
                  {pl.name}
                </Text>
                <Text numberOfLines={1} style={type.meta}>
                  {pl.trackIds.length} canciones · {pl.subtitle}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      ) : null}

      {filter === "artists" ? (
        <View style={styles.listCol}>
          {sortedArtists.map((artist) => (
            <Pressable
              key={artist.id}
              accessibilityRole="button"
              onPress={() => {
                triggerUiHaptic();
                router.push({
                  pathname: "/collection/[id]",
                  params: { id: artist.name, kind: "artist" },
                });
              }}
              style={styles.listRow}
            >
              <CozyCover artKind={artist.artKind} size={52} radius={26} />
              <View style={styles.listMeta}>
                <Text numberOfLines={1} style={type.itemTitle}>
                  {artist.name}
                </Text>
                <Text numberOfLines={1} style={type.meta}>
                  {artist.albumCount} álbum(es) · {artist.trackCount} canciones
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      ) : null}

      {filter === "favorites" ? (
        <View style={styles.listCol}>
          {sortedFavorites.map((track) => {
            const active = currentTrack?.id === track.id;
            return (
              <TrackRow
                key={track.id}
                track={track}
                active={active}
                playing={active && playing}
                favorite={isFavorite(track.id)}
                showHeart
                onToggleFavorite={() => toggleFavorite(track.id)}
                onPlay={() => {
                  if (active) togglePlay();
                  else void playTrack(track, sortedFavorites);
                }}
                onMore={() => setActionTrack(track)}
              />
            );
          })}
        </View>
      ) : null}

      <FoldersSheet open={foldersOpen} onOpenChange={setFoldersOpen} />
      <TrackActionsSheet track={actionTrack} onClose={() => setActionTrack(null)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  titleWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerBtns: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  squareBtn: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  folderDot: {
    position: "absolute",
    top: 7,
    right: 7,
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: colors.sageDeep,
  },
  chipsRow: {
    gap: 6,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: colors.sage,
    borderColor: colors.sageDeep,
  },
  chipIdle: {
    backgroundColor: colors.card,
    borderColor: colors.border,
  },
  chipText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    color: colors.ink,
  },
  chipTextActive: {
    fontFamily: fonts.sansBold,
  },
  subHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  subCount: {
    fontFamily: fonts.sansBold,
    fontSize: 17,
    color: colors.ink,
  },
  sortGroup: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: "hidden",
  },
  sortPart: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  sortText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 12,
    color: colors.taupe,
  },
  sortDivider: {
    width: 1,
    height: 18,
    backgroundColor: colors.border,
  },
  viewPart: {
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  albumCard: {
    gap: 4,
    marginBottom: 8,
  },
  coverBox: {
    position: "relative",
    marginBottom: 2,
  },
  floatingCornerBtn: {
    position: "absolute",
    right: 6,
    bottom: 6,
    width: 28,
    height: 28,
    borderRadius: 999,
    backgroundColor: "rgba(255, 253, 249, 0.94)",
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  albumMetaTap: {
    gap: 1,
  },
  albumTitle: {
    fontFamily: fonts.sansBold,
    fontSize: 13,
    lineHeight: 17,
    color: colors.ink,
  },
  albumArtist: {
    fontFamily: fonts.sans,
    fontSize: 11.5,
    lineHeight: 15,
    color: colors.taupe,
  },
  albumCount: {
    fontFamily: fonts.sans,
    fontSize: 11,
    lineHeight: 14,
    color: colors.taupe,
  },
  listCol: {
    gap: 8,
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
  },
  listRowMain: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  listMeta: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  playCircle: {
    width: 34,
    height: 34,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.creamWarm,
    alignItems: "center",
    justifyContent: "center",
  },
  newPlBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.sageSoft,
    borderWidth: 1,
    borderColor: colors.sage,
    borderRadius: 14,
    paddingVertical: 11,
  },
  newPlText: {
    fontFamily: fonts.sansBold,
    fontSize: 14,
    color: colors.ink,
  },
});
