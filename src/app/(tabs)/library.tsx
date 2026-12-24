import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ChevronDown,
  Pencil,
  Play,
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react-native";
import { CozyCover } from "@/components/art/cozy-art";
import { BearCassetteIcon } from "@/components/icons/kawaii-icons";
import { FoldersSheet } from "@/components/music/folders-sheet";
import { PlaylistEditSheet } from "@/components/music/playlist-edit-sheet";
import { TrackActionsSheet } from "@/components/music/track-actions-sheet";
import { TrackRow } from "@/components/music/track-row";
import { Screen } from "@/components/ui/screen";
import { ScreenHeader } from "@/components/ui/screen-header";
import { webInteractiveStyle } from "@/lib/interactive";
import { useLibrary } from "@/lib/music/library-context";
import { usePlayer } from "@/lib/music/player-context";
import type { Playlist, Track } from "@/lib/music/types";
import { colors, fonts, shadows, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

type LibraryFilter = "playlists" | "tracks" | "favorites";
type SortMode = "recent" | "alpha";

const CHIPS: { key: LibraryFilter; label: string }[] = [
  { key: "playlists", label: "Playlists" },
  { key: "tracks", label: "Canciones" },
  { key: "favorites", label: "Favoritos" },
];

export default function LibraryScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ tab?: string }>();
  const {
    playlists,
    tracks,
    favoriteTracks,
    folders,
    isFavorite,
    toggleFavorite,
  } = useLibrary();
  const { currentTrack, playing, playTracks, playTrack, togglePlay } = usePlayer();

  const [filter, setFilter] = useState<LibraryFilter>("playlists");
  const [sort, setSort] = useState<SortMode>("recent");
  const [foldersOpen, setFoldersOpen] = useState(false);
  const [actionTrack, setActionTrack] = useState<Track | null>(null);
  const [editSheetOpen, setEditSheetOpen] = useState(false);
  const [editingPlaylist, setEditingPlaylist] = useState<Playlist | null>(null);

  useEffect(() => {
    if (params.tab === "playlists") setFilter("playlists");
    else if (params.tab === "tracks" || params.tab === "canciones") setFilter("tracks");
    else if (params.tab === "favorites") setFilter("favorites");
  }, [params.tab]);

  const sortedPlaylists = useMemo(() => {
    const copy = [...playlists];
    if (sort === "alpha") copy.sort((a, b) => a.name.localeCompare(b.name, "es"));
    else copy.sort((a, b) => b.createdAt - a.createdAt);
    return copy;
  }, [playlists, sort]);

  const sortedTracks = useMemo(() => {
    const copy = [...tracks];
    if (sort === "alpha") copy.sort((a, b) => a.title.localeCompare(b.title, "es"));
    else copy.sort((a, b) => b.addedAt - a.addedAt);
    return copy;
  }, [sort, tracks]);

  const sortedFavorites = useMemo(() => {
    const copy = [...favoriteTracks];
    if (sort === "alpha") copy.sort((a, b) => a.title.localeCompare(b.title, "es"));
    return copy;
  }, [favoriteTracks, sort]);

  const countText =
    filter === "playlists"
      ? `Tus Playlists (${sortedPlaylists.length})`
      : filter === "tracks"
        ? `Tus Canciones (${sortedTracks.length})`
        : `Tus Favoritos (${sortedFavorites.length})`;

  function playPlaylist(pl: Playlist) {
    const map = new Map(tracks.map((t) => [t.id, t]));
    const items = pl.trackIds
      .map((id) => map.get(id))
      .filter((t): t is Track => Boolean(t));
    if (items.length > 0) {
      void playTracks(items, 0);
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
                router.push({ pathname: "/search", params: { focus: String(Date.now()) } });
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
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            triggerUiHaptic();
            setSort((prev) => (prev === "recent" ? "alpha" : "recent"));
          }}
          style={[styles.sortGroup, webInteractiveStyle()]}
        >
          <Text style={styles.sortText}>
            {sort === "recent" ? "Recientes" : "A–Z"}
          </Text>
          <ChevronDown color={colors.taupe} size={14} strokeWidth={2} />
        </Pressable>
      </View>

      {/* Contenido según chip */}
      {filter === "playlists" ? (
        <View style={styles.listCol}>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              triggerUiHaptic();
              setEditingPlaylist(null);
              setEditSheetOpen(true);
            }}
            style={[styles.newPlBtn, webInteractiveStyle()]}
          >
            <Plus color={colors.ink} size={17} strokeWidth={2} />
            <Text style={styles.newPlText}>Crear nueva playlist</Text>
          </Pressable>

          {sortedPlaylists.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={type.body}>
                Aún no tienes playlists. Pulsa «Crear nueva playlist» para empezar a organizar tus canciones.
              </Text>
            </View>
          ) : (
            sortedPlaylists.map((pl) => (
              <View key={pl.id} style={styles.listRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    triggerUiHaptic();
                    router.push({
                      pathname: "/collection/[id]",
                      params: { id: pl.id, kind: "playlist" },
                    });
                  }}
                  style={styles.listRowMain}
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

                {pl.id.startsWith("pl:") ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Editar playlist ${pl.name}`}
                    hitSlop={6}
                    onPress={() => {
                      triggerUiHaptic();
                      setEditingPlaylist(pl);
                      setEditSheetOpen(true);
                    }}
                    style={[styles.iconCircle, webInteractiveStyle()]}
                  >
                    <Pencil color={colors.ink} size={14} strokeWidth={1.9} />
                  </Pressable>
                ) : null}

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Reproducir ${pl.name}`}
                  hitSlop={6}
                  onPress={() => {
                    triggerUiHaptic();
                    playPlaylist(pl);
                  }}
                  style={[styles.playCircle, webInteractiveStyle()]}
                >
                  <Play color={colors.ink} size={15} fill={colors.ink} style={{ marginLeft: 1 }} />
                </Pressable>
              </View>
            ))
          )}
        </View>
      ) : null}

      {filter === "tracks" ? (
        <View style={styles.listCol}>
          {sortedTracks.length === 0 ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                triggerUiHaptic();
                setFoldersOpen(true);
              }}
              style={[styles.emptyCard, webInteractiveStyle()]}
            >
              <Text style={type.body}>
                Aún no hay canciones locales. Toca aquí para añadir una carpeta de tu teléfono.
              </Text>
            </Pressable>
          ) : (
            sortedTracks.map((track) => {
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
                    else void playTrack(track, sortedTracks);
                  }}
                  onMore={() => setActionTrack(track)}
                />
              );
            })
          )}
        </View>
      ) : null}

      {filter === "favorites" ? (
        <View style={styles.listCol}>
          {sortedFavorites.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={type.body}>
                Aún no tienes canciones favoritas. Toca el corazón en cualquier canción para guardarla aquí.
              </Text>
            </View>
          ) : (
            sortedFavorites.map((track) => {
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
            })
          )}
        </View>
      ) : null}

      <FoldersSheet open={foldersOpen} onOpenChange={setFoldersOpen} />
      <TrackActionsSheet track={actionTrack} onClose={() => setActionTrack(null)} />
      <PlaylistEditSheet
        open={editSheetOpen}
        playlist={editingPlaylist}
        onOpenChange={setEditSheetOpen}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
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
    gap: 8,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: 14,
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
    gap: 4,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  sortText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 12,
    color: colors.taupe,
  },
  listCol: {
    gap: 8,
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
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
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cream,
    alignItems: "center",
    justifyContent: "center",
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
  emptyCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
});
