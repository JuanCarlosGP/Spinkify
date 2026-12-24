import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { ListPlus, Play, Plus, Trash2 } from "lucide-react-native";
import { CozyCover } from "@/components/art/cozy-art";
import { HeartIcon } from "@/components/icons/kawaii-icons";
import { BottomSheet } from "@/components/layout/bottom-sheet";
import { SheetScrollView } from "@/components/layout/sheet-scroll-view";
import { useLibrary } from "@/lib/music/library-context";
import { usePlayer } from "@/lib/music/player-context";
import type { Track } from "@/lib/music/types";
import { colors, fonts, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

export function TrackActionsSheet({
  track,
  playlistId,
  onClose,
}: {
  track: Track | null;
  playlistId?: string;
  onClose: () => void;
}) {
  const {
    playlists,
    isFavorite,
    toggleFavorite,
    createPlaylist,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
  } = useLibrary();
  const { playTrack, addToQueue } = usePlayer();
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const open = Boolean(track);
  const fav = track ? isFavorite(track.id) : false;

  return (
    <BottomSheet
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          setNotice(null);
          onClose();
        }
      }}
      viewportRatio={0.72}
    >
      {track ? (
        <SheetScrollView contentContainerStyle={styles.content}>
          <View style={styles.trackHead}>
            <CozyCover coverUri={track.coverUri} artKind={track.artKind} size={56} radius={14} />
            <View style={styles.trackMeta}>
              <Text numberOfLines={1} style={type.sectionTitle}>
                {track.title}
              </Text>
              <Text numberOfLines={1} style={type.body}>
                {track.artistName} · {track.albumName}
              </Text>
            </View>
          </View>

          {notice ? (
            <View style={styles.notice}>
              <Text style={styles.noticeText}>{notice}</Text>
            </View>
          ) : null}

          <View style={styles.actionsBox}>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                triggerUiHaptic();
                void playTrack(track);
                onClose();
              }}
              style={styles.actionRow}
            >
              <Play color={colors.ink} size={19} strokeWidth={1.85} />
              <Text style={type.itemTitle}>Reproducir ahora</Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => {
                triggerUiHaptic();
                addToQueue(track);
                setNotice("Añadida a la cola de reproducción.");
              }}
              style={styles.actionRow}
            >
              <ListPlus color={colors.ink} size={19} strokeWidth={1.85} />
              <Text style={type.itemTitle}>Añadir a la cola</Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => {
                triggerUiHaptic();
                toggleFavorite(track.id);
              }}
              style={styles.actionRow}
            >
              <HeartIcon size={20} filled={fav} />
              <Text style={type.itemTitle}>
                {fav ? "Quitar de Favoritos" : "Guardar en Favoritos"}
              </Text>
            </Pressable>

            {playlistId && playlistId.startsWith("pl:") ? (
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  triggerUiHaptic();
                  removeTrackFromPlaylist(playlistId, track.id);
                  onClose();
                }}
                style={styles.actionRow}
              >
                <Trash2 color={colors.danger} size={19} strokeWidth={1.85} />
                <Text style={[type.itemTitle, { color: colors.danger }]}>
                  Quitar de esta playlist
                </Text>
              </Pressable>
            ) : null}
          </View>

          <View style={styles.playlistBox}>
            <Text style={type.label}>Añadir a una playlist</Text>
            {playlists.map((pl) => {
              const already = pl.trackIds.includes(track.id);
              return (
                <Pressable
                  key={pl.id}
                  accessibilityRole="button"
                  onPress={() => {
                    triggerUiHaptic();
                    addTrackToPlaylist(pl.id, track.id);
                    setNotice(`Guardada en «${pl.name}».`);
                  }}
                  style={styles.plRow}
                >
                  <CozyCover coverUri={pl.coverUri} artKind={pl.artKind} size={36} radius={10} />
                  <View style={styles.plMeta}>
                    <Text numberOfLines={1} style={type.itemTitle}>
                      {pl.name}
                    </Text>
                    <Text style={type.meta}>{pl.trackIds.length} canciones</Text>
                  </View>
                  <Text style={styles.plState}>{already ? "Guardada" : "+ Añadir"}</Text>
                </Pressable>
              );
            })}

            <View style={styles.newPlRow}>
              <TextInput
                value={newPlaylistName}
                onChangeText={setNewPlaylistName}
                placeholder="Nueva playlist..."
                placeholderTextColor={colors.taupe}
                style={styles.input}
              />
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  if (!newPlaylistName.trim()) return;
                  triggerUiHaptic();
                  const pl = createPlaylist(newPlaylistName, "Playlist local");
                  addTrackToPlaylist(pl.id, track.id);
                  setNewPlaylistName("");
                  setNotice(`Creada «${pl.name}» con esta canción.`);
                }}
                style={styles.createBtn}
              >
                <Plus color={colors.ink} size={17} strokeWidth={2} />
                <Text style={styles.createText}>Crear</Text>
              </Pressable>
            </View>
          </View>
        </SheetScrollView>
      ) : null}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 32,
    gap: 16,
  },
  trackHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  trackMeta: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  notice: {
    backgroundColor: colors.sageSoft,
    borderWidth: 1,
    borderColor: colors.sage,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  noticeText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    color: colors.ink,
  },
  actionsBox: {
    backgroundColor: colors.cream,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 4,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  playlistBox: {
    backgroundColor: colors.cream,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 10,
  },
  plRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 4,
  },
  plMeta: {
    flex: 1,
    minWidth: 0,
  },
  plState: {
    fontFamily: fonts.sansBold,
    fontSize: 12,
    color: colors.sageDeep,
  },
  newPlRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  input: {
    flex: 1,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontFamily: fonts.sansSemiBold,
    fontSize: 14,
    color: colors.ink,
  },
  createBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.sage,
    borderWidth: 1,
    borderColor: colors.sageDeep,
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  createText: {
    fontFamily: fonts.sansBold,
    fontSize: 13,
    color: colors.ink,
  },
});
