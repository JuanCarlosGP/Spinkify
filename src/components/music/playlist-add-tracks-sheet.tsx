import { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Check, Plus, Search, X } from "lucide-react-native";
import { CozyCover } from "@/components/art/cozy-art";
import { BottomSheet } from "@/components/layout/bottom-sheet";
import { SheetScrollView } from "@/components/layout/sheet-scroll-view";
import { webInteractiveStyle } from "@/lib/interactive";
import { useLibrary } from "@/lib/music/library-context";
import type { Playlist } from "@/lib/music/types";
import { colors, fonts, shadows, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

export function PlaylistAddTracksSheet({
  open,
  playlist,
  onOpenChange,
}: {
  open: boolean;
  playlist: Playlist | null;
  onOpenChange: (open: boolean) => void;
}) {
  const { tracks, addTrackToPlaylist, removeTrackFromPlaylist } = useLibrary();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (open) setQuery("");
  }, [open]);

  const inPlaylist = useMemo(
    () => new Set(playlist?.trackIds ?? []),
    [playlist?.trackIds],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tracks;
    return tracks.filter((t) =>
      `${t.title} ${t.artistName}`.toLowerCase().includes(q),
    );
  }, [query, tracks]);

  return (
    <BottomSheet open={open} onOpenChange={onOpenChange} viewportRatio={0.82}>
      <SheetScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={type.sectionTitle}>Añadir canciones</Text>
            <Text numberOfLines={1} style={type.meta}>
              {playlist ? `${playlist.name} · ${playlist.trackIds.length} canciones` : ""}
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              triggerUiHaptic();
              onOpenChange(false);
            }}
            style={[styles.doneBtn, shadows.soft, webInteractiveStyle()]}
          >
            <Text style={styles.doneText}>Listo</Text>
          </Pressable>
        </View>

        <View style={[styles.searchBox, shadows.soft]}>
          <Search color={colors.taupe} size={17} strokeWidth={1.85} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Filtrar canciones..."
            placeholderTextColor={colors.taupe}
            style={styles.input}
          />
          {query ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Limpiar filtro"
              onPress={() => setQuery("")}
            >
              <X color={colors.taupe} size={16} strokeWidth={1.85} />
            </Pressable>
          ) : null}
        </View>

        {filtered.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={type.body}>
              {tracks.length === 0
                ? "Todavía no hay canciones locales añadidas."
                : `No hay canciones con «${query}».`}
            </Text>
          </View>
        ) : (
          <View style={styles.list}>
            {filtered.map((track) => {
              const added = inPlaylist.has(track.id);
              return (
                <Pressable
                  key={track.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: added }}
                  onPress={() => {
                    if (!playlist) return;
                    triggerUiHaptic();
                    if (added) removeTrackFromPlaylist(playlist.id, track.id);
                    else addTrackToPlaylist(playlist.id, track.id);
                  }}
                  style={({ pressed }) => [
                    styles.row,
                    added ? styles.rowAdded : null,
                    webInteractiveStyle(),
                    { opacity: pressed ? 0.85 : 1 },
                  ]}
                >
                  <CozyCover
                    coverUri={track.coverUri}
                    artKind={track.artKind}
                    size={44}
                    radius={11}
                  />
                  <View style={styles.meta}>
                    <Text numberOfLines={1} style={type.itemTitle}>
                      {track.title}
                    </Text>
                    <Text numberOfLines={1} style={type.meta}>
                      {track.artistName}
                    </Text>
                  </View>
                  <View style={[styles.badge, added ? styles.badgeAdded : null]}>
                    {added ? (
                      <Check color={colors.ink} size={16} strokeWidth={2.3} />
                    ) : (
                      <Plus color={colors.ink} size={16} strokeWidth={2} />
                    )}
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </SheetScrollView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 32,
    gap: 14,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  headerText: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  doneBtn: {
    backgroundColor: colors.sage,
    borderWidth: 1,
    borderColor: colors.sageDeep,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  doneText: {
    fontFamily: fonts.sansBold,
    fontSize: 13.5,
    color: colors.ink,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  input: {
    flex: 1,
    fontFamily: fonts.sans,
    fontSize: 14,
    color: colors.ink,
    paddingVertical: 0,
  },
  emptyBox: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  list: {
    gap: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 8,
  },
  rowAdded: {
    backgroundColor: colors.sageSoft,
    borderColor: colors.sageDeep,
  },
  meta: {
    flex: 1,
    minWidth: 0,
    gap: 1,
  },
  badge: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: colors.cream,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeAdded: {
    backgroundColor: colors.sage,
    borderColor: colors.sageDeep,
  },
});
