import { ActivityIndicator, Linking, Platform, Pressable, Share, StyleSheet, Text, View } from "react-native";
import { Download, RefreshCw, Share2, Sparkles, Trash2 } from "lucide-react-native";
import { BellIcon, FolderMusicIcon } from "@/components/icons/kawaii-icons";
import { BottomSheet } from "@/components/layout/bottom-sheet";
import { SheetScrollView } from "@/components/layout/sheet-scroll-view";
import { webInteractiveStyle } from "@/lib/interactive";
import { useLibrary } from "@/lib/music/library-context";
import { useOta } from "@/lib/ota/ota-context";
import { colors, fonts, shadows, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

export function NotificationsSheet({
  open,
  onOpenChange,
  onOpenFolders,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenFolders: () => void;
}) {
  const { folders, tracks } = useLibrary();
  const {
    buildLabel,
    otaInfo,
    remoteApk,
    hasNewApk,
    checking,
    applyingOta,
    apkProgress,
    pushToken,
    pushStatus,
    notices,
    checkForUpdates,
    refreshPushToken,
    applyOta,
    installApk,
    clearNotices,
  } = useOta();

  return (
    <BottomSheet open={open} onOpenChange={onOpenChange} viewportRatio={0.78}>
      <SheetScrollView contentContainerStyle={styles.content}>
        <View style={styles.headRow}>
          <View style={styles.headIcon}>
            <BellIcon size={22} />
          </View>
          <View style={styles.headMeta}>
            <Text style={type.sectionTitle}>Avisos y actualizaciones</Text>
            <Text style={type.meta}>
              Spinkify {buildLabel}
              {otaInfo.channel ? ` · canal ${otaInfo.channel}` : ""}
            </Text>
          </View>
        </View>

        {/* Bloque de OTA y APK */}
        <View style={styles.card}>
          <View style={styles.cardTop}>
            <Text style={type.label}>Actualizaciones (OTA y APK)</Text>
            <Pressable
              accessibilityRole="button"
              disabled={checking}
              onPress={() => {
                triggerUiHaptic();
                void checkForUpdates(false);
              }}
              style={({ pressed }) => [
                styles.checkBtn,
                webInteractiveStyle(),
                { opacity: pressed || checking ? 0.7 : 1 },
              ]}
            >
              {checking ? (
                <ActivityIndicator size="small" color={colors.ink} />
              ) : (
                <RefreshCw color={colors.ink} size={14} strokeWidth={2} />
              )}
              <Text style={styles.checkText}>Comprobar</Text>
            </Pressable>
          </View>

          {!otaInfo.supported || otaInfo.available ? (
            <Text style={type.body}>
              {!otaInfo.supported
                ? "Las actualizaciones OTA funcionan en la APK instalada (no en Expo Go ni web)."
                : "Hay una actualización OTA nueva lista para aplicar."}
            </Text>
          ) : null}

          {otaInfo.available ? (
            <Pressable
              accessibilityRole="button"
              disabled={applyingOta}
              onPress={() => {
                triggerUiHaptic();
                void applyOta();
              }}
              style={({ pressed }) => [
                styles.primaryBtn,
                shadows.soft,
                { opacity: pressed || applyingOta ? 0.85 : 1 },
              ]}
            >
              <Sparkles color={colors.ink} size={16} strokeWidth={2} />
              <Text style={styles.primaryBtnText}>
                {applyingOta ? "Aplicando OTA…" : "Aplicar actualización OTA"}
              </Text>
            </Pressable>
          ) : null}

          {hasNewApk && remoteApk ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                triggerUiHaptic();
                installApk();
              }}
              style={({ pressed }) => [
                styles.secondaryBtn,
                { opacity: pressed ? 0.86 : 1 },
              ]}
            >
              <Download color={colors.ink} size={16} strokeWidth={2} />
              <Text style={styles.primaryBtnText}>
                {apkProgress != null
                  ? `Descargando APK ${Math.round(apkProgress * 100)}%`
                  : `Instalar APK ${remoteApk.version}`}
              </Text>
            </Pressable>
          ) : null}

          {pushToken ? (
            <View style={styles.tokenBox}>
              <Text selectable style={[styles.pushTokenText, styles.pushTokenFlex]}>
                {pushToken}
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  triggerUiHaptic();
                  if (Platform.OS === "web" && typeof navigator !== "undefined" && navigator.clipboard) {
                    void navigator.clipboard.writeText(pushToken).catch(() => {});
                    return;
                  }
                  void Share.share({ message: pushToken }).catch(() => {});
                }}
                style={({ pressed }) => [
                  styles.checkBtn,
                  webInteractiveStyle(),
                  { opacity: pressed ? 0.7 : 1 },
                ]}
              >
                <Share2 color={colors.ink} size={13} strokeWidth={2} />
                <Text style={styles.checkText}>Token</Text>
              </Pressable>
            </View>
          ) : Platform.OS !== "web" ? (
            <View style={styles.tokenBox}>
              <Text style={[styles.pushHint, styles.pushTokenFlex]}>
                {pushStatus || "Token de notificaciones pendiente."}
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  triggerUiHaptic();
                  if (pushStatus?.includes("Ajustes")) {
                    void Linking.openSettings().catch(() => {});
                  } else {
                    void refreshPushToken();
                  }
                }}
                style={({ pressed }) => [
                  styles.checkBtn,
                  webInteractiveStyle(),
                  { opacity: pressed ? 0.7 : 1 },
                ]}
              >
                <RefreshCw color={colors.ink} size={13} strokeWidth={2} />
                <Text style={styles.checkText}>
                  {pushStatus?.includes("Ajustes") ? "Ajustes" : "Reintentar"}
                </Text>
              </Pressable>
            </View>
          ) : null}
        </View>

        {/* Estado de carpetas locales */}
        <View style={styles.card}>
          <View style={styles.folderRow}>
            <FolderMusicIcon size={22} />
            <Text style={[type.body, styles.folderText]}>
              {folders.length === 0
                ? "Sin carpetas locales vinculadas todavía."
                : `${folders.length} carpeta(s) conectada(s) · ${tracks.length} canciones`}
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                onOpenChange(false);
                onOpenFolders();
              }}
              style={styles.manageBtn}
            >
              <Text style={styles.manageText}>Carpetas</Text>
            </Pressable>
          </View>
        </View>

        {/* Buzón de avisos */}
        <View style={styles.card}>
          <View style={styles.cardTop}>
            <Text style={type.label}>Historial de avisos ({notices.length})</Text>
            {notices.length > 0 ? (
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  triggerUiHaptic();
                  clearNotices();
                }}
                style={styles.clearBtn}
              >
                <Trash2 color={colors.taupe} size={14} strokeWidth={1.85} />
                <Text style={styles.clearText}>Limpiar</Text>
              </Pressable>
            ) : null}
          </View>

          {notices.length === 0 ? (
            <Text style={type.meta}>
              Aquí aparecerán los avisos de nuevas OTAs, versiones APK y notificaciones recibidas.
            </Text>
          ) : (
            notices.map((item) => (
              <View key={item.id} style={styles.noticeRow}>
                <View style={styles.noticeDot} />
                <View style={styles.noticeBody}>
                  <Text style={type.itemTitle}>{item.title}</Text>
                  <Text style={type.meta}>{item.body}</Text>
                </View>
              </View>
            ))
          )}
        </View>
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
  headRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  headIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.pinkSoft,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  headMeta: {
    flex: 1,
    gap: 2,
  },
  card: {
    backgroundColor: colors.cream,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 10,
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  checkBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  checkText: {
    fontFamily: fonts.sansBold,
    fontSize: 12,
    color: colors.ink,
  },
  primaryBtn: {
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
  secondaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    backgroundColor: colors.peachSoft,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: 999,
    paddingVertical: 11,
  },
  primaryBtnText: {
    fontFamily: fonts.sansBold,
    fontSize: 14,
    color: colors.ink,
  },
  pushHint: {
    fontFamily: fonts.sans,
    fontSize: 11.5,
    color: colors.taupe,
  },
  tokenBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingTop: 4,
  },
  pushTokenFlex: {
    flex: 1,
  },
  pushTokenText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 11,
    color: colors.ink,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  folderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  folderText: {
    flex: 1,
    fontSize: 13,
  },
  manageBtn: {
    backgroundColor: colors.sageSoft,
    borderWidth: 1,
    borderColor: colors.sage,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  manageText: {
    fontFamily: fonts.sansBold,
    fontSize: 12,
    color: colors.ink,
  },
  clearBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  clearText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 12,
    color: colors.taupe,
  },
  noticeRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
  },
  noticeDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: colors.sageDeep,
    marginTop: 6,
  },
  noticeBody: {
    flex: 1,
    gap: 2,
  },
});
