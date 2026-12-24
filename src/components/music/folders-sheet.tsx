import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { FolderPlus, RefreshCw, Sparkles, Trash2 } from "lucide-react-native";
import { BearStickerIcon, FolderMusicIcon } from "@/components/icons/kawaii-icons";
import { BottomSheet } from "@/components/layout/bottom-sheet";
import { SheetScrollView } from "@/components/layout/sheet-scroll-view";
import { useAppInfo } from "@/hooks/use-app-info";
import { webInteractiveStyle } from "@/lib/interactive";
import { useLibrary } from "@/lib/music/library-context";
import { useSettings } from "@/lib/settings/settings-context";
import { colors, fonts, shadows, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

export function FoldersSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { version, versionCode } = useAppInfo();
  const { settings, updateSettings } = useSettings();
  const {
    folders,
    scanning,
    includeDemo,
    setIncludeDemo,
    missingCoverCount,
    generatingCovers,
    coverProgress,
    generateMissingCovers,
    addFolder,
    removeFolder,
    rescanFolders,
  } = useLibrary();
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleAddFolder() {
    triggerUiHaptic();
    setFeedback(null);
    const res = await addFolder();
    if (res.error) {
      setFeedback(res.error);
    } else if (res.added) {
      setFeedback(`Carpeta añadida (${res.trackCount} canciones encontradas).`);
    }
  }

  return (
    <BottomSheet open={open} onOpenChange={onOpenChange} viewportRatio={0.82}>
      <SheetScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <View style={styles.headerIcon}>
            <FolderMusicIcon size={24} />
          </View>
          <View style={styles.headerText}>
            <Text style={type.sectionTitle}>Carpetas de música</Text>
            <Text style={type.meta}>
              Selecciona carpetas de tu teléfono Android para leer tus canciones locales.
            </Text>
          </View>
        </View>

        <View style={styles.actionRow}>
          <Pressable
            accessibilityRole="button"
            onPress={() => void handleAddFolder()}
            style={({ pressed }) => [
              styles.addBtn,
              shadows.soft,
              webInteractiveStyle(),
              { opacity: pressed ? 0.88 : 1 },
            ]}
          >
            <FolderPlus color={colors.ink} size={18} strokeWidth={1.85} />
            <Text style={styles.addBtnText}>Añadir carpeta</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            disabled={scanning || folders.length === 0}
            onPress={() => {
              triggerUiHaptic();
              void rescanFolders();
            }}
            style={({ pressed }) => [
              styles.rescanBtn,
              webInteractiveStyle(),
              { opacity: folders.length === 0 ? 0.45 : pressed ? 0.85 : 1 },
            ]}
          >
            {scanning ? (
              <ActivityIndicator size="small" color={colors.ink} />
            ) : (
              <RefreshCw color={colors.ink} size={17} strokeWidth={1.85} />
            )}
            <Text style={styles.rescanText}>Reescanear</Text>
          </Pressable>
        </View>

        {feedback ? (
          <View style={styles.feedbackBox}>
            <Text style={styles.feedbackText}>{feedback}</Text>
          </View>
        ) : null}

        <View style={styles.card}>
          <Text style={type.label}>Carpetas vinculadas ({folders.length})</Text>
          {folders.length === 0 ? (
            <View style={styles.emptyFolder}>
              <BearStickerIcon size={58} />
              <Text style={[type.body, styles.emptyText]}>
                Aún no has añadido carpetas locales. Pulsa «Añadir carpeta» y elige tu carpeta
                Music o donde guardes tus canciones.
              </Text>
            </View>
          ) : (
            folders.map((folder) => (
              <View key={folder.uri} style={styles.folderRow}>
                <FolderMusicIcon size={20} />
                <View style={styles.folderMeta}>
                  <Text numberOfLines={1} style={type.itemTitle}>
                    {folder.name}
                  </Text>
                  <Text style={type.meta}>{folder.trackCount} canciones</Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Quitar carpeta ${folder.name}`}
                  onPress={() => {
                    triggerUiHaptic();
                    void removeFolder(folder.uri);
                  }}
                  style={styles.removeBtn}
                >
                  <Trash2 color={colors.danger} size={17} strokeWidth={1.8} />
                </Pressable>
              </View>
            ))
          )}
        </View>

        <View style={styles.card}>
          <View style={styles.switchRow}>
            <View style={styles.switchMeta}>
              <Text style={type.itemTitle}>Colección de bienvenida</Text>
              <Text style={type.meta}>
                Muestra los álbumes ilustrados de ejemplo junto a tu música local
              </Text>
            </View>
            <Switch
              value={includeDemo}
              onValueChange={(value) => {
                triggerUiHaptic();
                setIncludeDemo(value);
              }}
              trackColor={{ false: colors.border, true: colors.sage }}
              thumbColor={colors.card}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.switchRow}>
            <View style={styles.switchMeta}>
              <Text style={type.itemTitle}>Tema de Navidad</Text>
              <Text style={type.meta}>
                Copos de nieve suaves y detalles festivos de invierno
              </Text>
            </View>
            <Switch
              value={settings.christmasTheme}
              onValueChange={(value) => {
                triggerUiHaptic();
                updateSettings({ christmasTheme: value });
              }}
              trackColor={{ false: colors.border, true: "#E37B74" }}
              thumbColor={colors.card}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.switchRow}>
            <View style={styles.switchMeta}>
              <Text style={type.itemTitle}>Generar carátulas</Text>
              <Text style={type.meta}>
                {generatingCovers && coverProgress
                  ? `Buscando ${coverProgress.done} de ${coverProgress.total}…`
                  : missingCoverCount > 0
                    ? `${missingCoverCount} canción(es) local(es) sin carátula`
                    : "Todas tus canciones locales tienen carátula"}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              disabled={generatingCovers || missingCoverCount === 0}
              onPress={() => {
                triggerUiHaptic();
                setFeedback(null);
                void generateMissingCovers().then((res) => {
                  setFeedback(
                    res.total === 0
                      ? "No hay canciones sin carátula."
                      : `Listo: ${res.updated} de ${res.total} carátulas encontradas.`,
                  );
                });
              }}
              style={({ pressed }) => [
                styles.coversBtn,
                webInteractiveStyle(),
                { opacity: generatingCovers || missingCoverCount === 0 ? 0.5 : pressed ? 0.84 : 1 },
              ]}
            >
              {generatingCovers ? (
                <ActivityIndicator size="small" color={colors.ink} />
              ) : (
                <Sparkles color={colors.ink} size={15} strokeWidth={2} />
              )}
              <Text style={styles.coversBtnText}>
                {generatingCovers ? "Buscando" : "Generar"}
              </Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.versionFoot}>
          Spinkify v{version} (build {versionCode}) · Música 100% local en Android
        </Text>
      </SheetScrollView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 34,
    gap: 16,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  headerIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: colors.peachSoft,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
  },
  addBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.sage,
    borderRadius: 999,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.sageDeep,
  },
  addBtnText: {
    fontFamily: fonts.sansBold,
    fontSize: 14,
    color: colors.ink,
  },
  rescanBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: colors.creamWarm,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rescanText: {
    fontFamily: fonts.sansBold,
    fontSize: 14,
    color: colors.ink,
  },
  feedbackBox: {
    backgroundColor: colors.sageSoft,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.sage,
  },
  feedbackText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    color: colors.ink,
  },
  card: {
    backgroundColor: colors.cream,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 15,
    gap: 12,
  },
  emptyFolder: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  emptyText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  folderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 4,
  },
  folderMeta: {
    flex: 1,
    minWidth: 0,
  },
  removeBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: colors.pinkSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  switchMeta: {
    flex: 1,
    gap: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  nameBox: {
    gap: 8,
  },
  nameRow: {
    flexDirection: "row",
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontFamily: fonts.sansSemiBold,
    fontSize: 14,
    color: colors.ink,
  },
  saveNameBtn: {
    backgroundColor: colors.peach,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: 12,
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  saveNameText: {
    fontFamily: fonts.sansBold,
    fontSize: 13,
    color: colors.ink,
  },
  coversBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.sageSoft,
    borderWidth: 1,
    borderColor: colors.sage,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  coversBtnText: {
    fontFamily: fonts.sansBold,
    fontSize: 13,
    color: colors.ink,
  },
  versionFoot: {
    textAlign: "center",
    fontFamily: fonts.sans,
    fontSize: 12,
    color: colors.taupe,
  },
});
