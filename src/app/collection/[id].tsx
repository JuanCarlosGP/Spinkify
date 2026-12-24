import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ArrowUpDown,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Pencil,
  Play,
  Plus,
  Shuffle,
} from "lucide-react-native";
import { CozyCover } from "@/components/art/cozy-art";
import { PlaylistAddTracksSheet } from "@/components/music/playlist-add-tracks-sheet";
import { PlaylistEditSheet } from "@/components/music/playlist-edit-sheet";
import { TrackActionsSheet } from "@/components/music/track-actions-sheet";
import { TrackRow } from "@/components/music/track-row";
import { Screen } from "@/components/ui/screen";
import { useLibrary } from "@/lib/music/library-context";
import { usePlayer } from "@/lib/music/player-context";
import type { CozyArtKind, Track } from "@/lib/music/types";
import { colors, fonts, shadows, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

export default function CollectionDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string; kind?: string }>();
  const { albums, playlists, tracks, isFavorite, toggleFavorite, moveTrackInPlaylist } =
    useLibrary();
  const { currentTrack, playing, playTracks, playTrack, togglePlay } = usePlayer();
  const [actionTrack, setActionTrack] = useState<Track | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [addTracksOpen, setAddTracksOpen] = useState(false);
  const [reordering, setReordering] = useState(false);

  const id = String(params.id ?? "");
  const kind = String(params.kind ?? "album");
  const currentPlaylist = useMemo(
    () => (kind === "playlist" ? playlists.find((item) => item.id === id) ?? null : null),
    [id, kind, playlists],
  );

  const detail = useMemo(() => {
    if (kind === "playlist") {
      const pl = playlists.find((item) => item.id === id);
      const trackMap = new Map(tracks.map((t) => [t.id, t]));
      const items = (pl?.trackIds ?? [])
        .map((tid) => trackMap.get(tid))
        .filter((t): t is Track => Boolean(t));
      return {
        title: pl?.name ?? "Playlist",
        subtitle: pl?.subtitle ?? "Lista local",
        coverUri: pl?.coverUri,
        artKind: (pl?.artKind ?? "picnic") as CozyArtKind,
        items,
      };
    }

    if (kind === "artist") {
      const items = tracks.filter((t) => t.artistName === id);
      return {
        title: id || "Artista",
        subtitle: `${items.length} canciones`,
        coverUri: items[0]?.coverUri,
        artKind: (items[0]?.artKind ?? "lake") as CozyArtKind,
        items,
      };
    }

    const album = albums.find((item) => item.id === id);
    const items = tracks.filter((t) => t.albumId === id);
    return {
      title: album?.name ?? "Álbum",
      subtitle: album?.artistName ?? "Colección local",
      coverUri: album?.coverUri,
      artKind: (album?.artKind ?? "lake") as CozyArtKind,
      items: items.length > 0 ? items : id.startsWith("demo-album:") ? tracks.slice(0, 3) : [],
    };
  }, [albums, id, kind, playlists, tracks]);

  return (
    <Screen>
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            triggerUiHaptic();
            if (router.canGoBack()) router.back();
            else router.replace("/library");
          }}
          style={[styles.backBtn, shadows.soft]}
        >
          <ChevronLeft color={colors.ink} size={22} strokeWidth={2} />
        </Pressable>
        <Text style={type.label}>
          {kind === "playlist" ? "Playlist" : kind === "artist" ? "Artista" : "Álbum"}
        </Text>
        {currentPlaylist?.id.startsWith("pl:") ? (
          <View style={styles.topActions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Añadir canciones a la playlist"
              onPress={() => {
                triggerUiHaptic();
                setAddTracksOpen(true);
              }}
              style={[styles.backBtn, shadows.soft]}
            >
              <Plus color={colors.ink} size={20} strokeWidth={2.1} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Editar playlist"
              onPress={() => {
                triggerUiHaptic();
                setEditOpen(true);
              }}
              style={[styles.backBtn, shadows.soft]}
            >
              <Pencil color={colors.ink} size={18} strokeWidth={2} />
            </Pressable>
          </View>
        ) : (
          <View style={styles.spacer} />
        )}
      </View>

      <View style={styles.heroBox}>
        <CozyCover
          coverUri={detail.coverUri}
          artKind={detail.artKind}
          size={170}
          radius={24}
          style={shadows.cover}
        />
        <Text style={styles.title}>{detail.title}</Text>
        <Text style={type.body}>
          {detail.subtitle} · {detail.items.length} canciones
        </Text>
      </View>

      {detail.items.length > 0 ? (
        <View style={styles.actionsRow}>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              triggerUiHaptic();
              void playTracks(detail.items, 0);
            }}
            style={[styles.playBtn, shadows.soft]}
          >
            <Play color={colors.ink} size={15} fill={colors.ink} />
            <Text style={styles.playText}>Reproducir</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() => {
              triggerUiHaptic();
              const copy = [...detail.items];
              for (let i = copy.length - 1; i > 0; i -= 1) {
                const j = Math.floor(Math.random() * (i + 1));
                [copy[i], copy[j]] = [copy[j], copy[i]];
              }
              void playTracks(copy, 0);
            }}
            style={[styles.shuffleBtn, shadows.soft]}
          >
            <Shuffle color={colors.ink} size={15} strokeWidth={1.85} />
            <Text style={styles.playText}>Aleatorio</Text>
          </Pressable>

          {currentPlaylist?.id.startsWith("pl:") && detail.items.length > 1 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={reordering ? "Terminar de ordenar" : "Ordenar canciones"}
              onPress={() => {
                triggerUiHaptic();
                setReordering((prev) => !prev);
              }}
              style={[
                styles.shuffleBtn,
                reordering ? styles.reorderBtnActive : null,
                shadows.soft,
              ]}
            >
              <ArrowUpDown color={colors.ink} size={15} strokeWidth={1.9} />
              <Text style={styles.playText}>{reordering ? "Listo" : "Ordenar"}</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}

      <View style={styles.list}>
        {detail.items.map((track, idx) => {
          const active = currentTrack?.id === track.id;
          if (reordering && currentPlaylist?.id.startsWith("pl:")) {
            const canUp = idx > 0;
            const canDown = idx < detail.items.length - 1;
            return (
              <View key={track.id} style={styles.reorderRow}>
                <Text style={styles.reorderIndex}>{idx + 1}</Text>
                <CozyCover
                  coverUri={track.coverUri}
                  artKind={track.artKind}
                  size={44}
                  radius={11}
                />
                <View style={styles.reorderMeta}>
                  <Text numberOfLines={1} style={type.itemTitle}>
                    {track.title}
                  </Text>
                  <Text numberOfLines={1} style={type.meta}>
                    {track.artistName}
                  </Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Subir ${track.title}`}
                  disabled={!canUp}
                  onPress={() => {
                    if (!canUp) return;
                    triggerUiHaptic();
                    moveTrackInPlaylist(
                      currentPlaylist.id,
                      track.id,
                      detail.items[idx - 1].id,
                    );
                  }}
                  style={[styles.moveBtn, !canUp ? styles.moveBtnDisabled : null]}
                >
                  <ChevronUp color={colors.ink} size={17} strokeWidth={2.1} />
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Bajar ${track.title}`}
                  disabled={!canDown}
                  onPress={() => {
                    if (!canDown) return;
                    triggerUiHaptic();
                    moveTrackInPlaylist(
                      currentPlaylist.id,
                      track.id,
                      detail.items[idx + 1].id,
                    );
                  }}
                  style={[styles.moveBtn, !canDown ? styles.moveBtnDisabled : null]}
                >
                  <ChevronDown color={colors.ink} size={17} strokeWidth={2.1} />
                </Pressable>
              </View>
            );
          }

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
                else void playTrack(track, detail.items);
              }}
              onMore={() => setActionTrack(track)}
            />
          );
        })}
      </View>

      <TrackActionsSheet
        track={actionTrack}
        playlistId={currentPlaylist?.id}
        onClose={() => setActionTrack(null)}
      />
      <PlaylistAddTracksSheet
        open={addTracksOpen}
        playlist={currentPlaylist}
        onOpenChange={setAddTracksOpen}
      />
      <PlaylistEditSheet
        open={editOpen}
        playlist={currentPlaylist}
        onOpenChange={setEditOpen}
        onDeleted={() => {
          if (router.canGoBack()) router.back();
          else router.replace("/library");
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  spacer: {
    width: 40,
  },
  topActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  heroBox: {
    alignItems: "center",
    gap: 8,
  },
  title: {
    fontFamily: fonts.sansExtraBold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.ink,
    textAlign: "center",
    marginTop: 6,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 10,
  },
  playBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    backgroundColor: colors.sage,
    borderWidth: 1,
    borderColor: colors.sageDeep,
    borderRadius: 999,
    paddingVertical: 11,
  },
  shuffleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  playText: {
    fontFamily: fonts.sansBold,
    fontSize: 14,
    color: colors.ink,
  },
  reorderBtnActive: {
    backgroundColor: colors.sageSoft,
    borderColor: colors.sageDeep,
  },
  reorderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  reorderIndex: {
    width: 18,
    textAlign: "center",
    fontFamily: fonts.sansBold,
    fontSize: 12.5,
    color: colors.taupe,
  },
  reorderMeta: {
    flex: 1,
    minWidth: 0,
    gap: 1,
  },
  moveBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: colors.creamWarm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  moveBtnDisabled: {
    opacity: 0.35,
  },
  list: {
    gap: 4,
  },
});
