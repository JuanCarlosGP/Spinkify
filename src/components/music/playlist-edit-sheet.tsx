import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, useWindowDimensions, View } from "react-native";
import { Check, Trash2 } from "lucide-react-native";
import { CozyCover } from "@/components/art/cozy-art";
import { BottomSheet } from "@/components/layout/bottom-sheet";
import { SheetScrollView } from "@/components/layout/sheet-scroll-view";
import { webInteractiveStyle } from "@/lib/interactive";
import { useLibrary } from "@/lib/music/library-context";
import type { CozyArtKind, Playlist } from "@/lib/music/types";
import { colors, fonts, shadows, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

const COVERS: CozyArtKind[] = [
  "lake",
  "picnic",
  "forest",
  "cloud",
  "watermelon",
  "train",
  "happyCloud",
  "guitar",
  "hero",
];

export function PlaylistEditSheet({
  open,
  playlist,
  onOpenChange,
  onSaved,
  onDeleted,
}: {
  open: boolean;
  playlist: Playlist | null;
  onOpenChange: (open: boolean) => void;
  onSaved?: (playlist: Playlist) => void;
  onDeleted?: () => void;
}) {
  const { width } = useWindowDimensions();
  const { createPlaylist, updatePlaylist, deletePlaylist } = useLibrary();
  const coverTileSize = Math.max(84, Math.min(118, Math.floor((width - 40 - 20 - 24) / 3)));
  const [name, setName] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [artKind, setArtKind] = useState<CozyArtKind>("lake");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isEdit = Boolean(playlist);

  useEffect(() => {
    if (!open) return;
    setConfirmDelete(false);
    if (playlist) {
      setName(playlist.name);
      setSubtitle(playlist.subtitle);
      setArtKind(playlist.artKind);
    } else {
      setName("");
      setSubtitle("Mi playlist");
      setArtKind("lake");
    }
  }, [open, playlist]);

  function handleSave() {
    triggerUiHaptic();
    const cleanName = name.trim() || (playlist ? playlist.name : "Nueva playlist");
    const cleanSub = subtitle.trim() || "Mi playlist";
    if (playlist) {
      updatePlaylist(playlist.id, {
        name: cleanName,
        subtitle: cleanSub,
        artKind,
      });
      onOpenChange(false);
      onSaved?.({ ...playlist, name: cleanName, subtitle: cleanSub, artKind });
    } else {
      const created = createPlaylist(cleanName, cleanSub, artKind);
      onOpenChange(false);
      onSaved?.(created);
    }
  }

  function handleDelete() {
    if (!playlist) return;
    triggerUiHaptic();
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    const targetId = playlist.id;
    onOpenChange(false);
    setTimeout(() => {
      deletePlaylist(targetId);
      onDeleted?.();
    }, 240);
  }

  return (
    <BottomSheet open={open} onOpenChange={onOpenChange} viewportRatio={0.86}>
      <SheetScrollView contentContainerStyle={styles.content}>
        <View style={styles.previewRow}>
          <CozyCover artKind={artKind} size={64} radius={16} style={shadows.soft} />
          <View style={styles.previewMeta}>
            <Text style={type.sectionTitle}>
              {isEdit ? "Editar playlist" : "Nueva playlist"}
            </Text>
            <Text numberOfLines={1} style={type.meta}>
              Elige nombre y carátula ilustrada
            </Text>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={type.label}>Nombre</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Ej. Música de paseo"
            placeholderTextColor={colors.taupe}
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <Text style={type.label}>Subtítulo</Text>
          <TextInput
            value={subtitle}
            onChangeText={setSubtitle}
            placeholder="Ej. Mi playlist"
            placeholderTextColor={colors.taupe}
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <Text style={type.label}>Carátula</Text>
          <View style={styles.coversGrid}>
            {COVERS.map((kind) => {
              const selected = artKind === kind;
              return (
                <Pressable
                  key={kind}
                  accessibilityRole="button"
                  onPress={() => {
                    triggerUiHaptic();
                    setArtKind(kind);
                  }}
                  style={[
                    styles.coverOption,
                    selected ? styles.coverOptionSelected : null,
                    webInteractiveStyle(),
                  ]}
                >
                  <CozyCover artKind={kind} size={coverTileSize} radius={16} />
                </Pressable>
              );
            })}
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={handleSave}
          style={({ pressed }) => [
            styles.saveBtn,
            shadows.soft,
            webInteractiveStyle(),
            { opacity: pressed ? 0.86 : 1 },
          ]}
        >
          <Check color={colors.ink} size={17} strokeWidth={2.2} />
          <Text style={styles.saveText}>{isEdit ? "Guardar cambios" : "Crear playlist"}</Text>
        </Pressable>

        {isEdit && playlist?.id.startsWith("pl:") ? (
          <Pressable
            accessibilityRole="button"
            onPress={handleDelete}
            style={({ pressed }) => [
              styles.deleteBtn,
              confirmDelete ? styles.deleteBtnConfirm : null,
              webInteractiveStyle(),
              { opacity: pressed ? 0.86 : 1 },
            ]}
          >
            <Trash2 color={colors.danger} size={16} strokeWidth={2} />
            <Text style={styles.deleteText}>
              {confirmDelete ? "¿Seguro? Toca otra vez para borrar" : "Eliminar playlist"}
            </Text>
          </Pressable>
        ) : null}
      </SheetScrollView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 32,
    gap: 15,
  },
  previewRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  previewMeta: {
    flex: 1,
    gap: 2,
  },
  field: {
    gap: 6,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontFamily: fonts.sansSemiBold,
    fontSize: 15,
    color: colors.ink,
  },
  coversGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    paddingVertical: 4,
  },
  coverOption: {
    padding: 3,
    borderRadius: 19,
    borderWidth: 2,
    borderColor: "transparent",
  },
  coverOptionSelected: {
    borderColor: colors.sageDeep,
    backgroundColor: colors.sageSoft,
  },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.sage,
    borderWidth: 1,
    borderColor: colors.sageDeep,
    borderRadius: 999,
    paddingVertical: 12,
    marginTop: 4,
  },
  saveText: {
    fontFamily: fonts.sansBold,
    fontSize: 15,
    color: colors.ink,
  },
  deleteBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingVertical: 11,
  },
  deleteBtnConfirm: {
    backgroundColor: "#FDF0EE",
    borderColor: colors.danger,
  },
  deleteText: {
    fontFamily: fonts.sansBold,
    fontSize: 13.5,
    color: colors.danger,
  },
});
