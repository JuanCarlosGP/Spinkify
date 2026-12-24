import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { usePathname, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FastForward, Pause, Play } from "lucide-react-native";
import { CozyCover } from "@/components/art/cozy-art";
import { webInteractiveStyle } from "@/lib/interactive";
import { usePlayer } from "@/lib/music/player-context";
import { colors, fonts, layout, shadows } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

export function MiniPlayer() {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const router = useRouter();
  const { currentTrack, playing, currentTime, duration, togglePlay, next } = usePlayer();

  if (!currentTrack || pathname.startsWith("/player")) return null;

  const progress = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;
  const bottomOffset =
    layout.navHeight + Math.max(insets.bottom, 10) + 10;

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.host,
        { bottom: bottomOffset },
        Platform.OS === "web" ? ({ position: "fixed" } as object) : null,
      ]}
    >
      <View style={[styles.card, floatingShadow]}>
        <View style={styles.row}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Abrir reproductor: ${currentTrack.title}`}
            onPress={() => {
              triggerUiHaptic();
              router.push("/player");
            }}
            style={({ pressed }) => [
              styles.mainTap,
              webInteractiveStyle(),
              { opacity: pressed ? 0.88 : 1 },
            ]}
          >
            <CozyCover
              coverUri={currentTrack.coverUri}
              artKind={currentTrack.artKind}
              size={44}
              radius={11}
            />
            <View style={styles.meta}>
              <Text numberOfLines={1} style={styles.title}>
                {currentTrack.title}
              </Text>
              <Text numberOfLines={1} style={styles.artist}>
                {currentTrack.artistName}
              </Text>
            </View>
          </Pressable>

          <View style={styles.controls}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={playing ? "Pausar" : "Reproducir"}
              hitSlop={8}
              onPress={() => {
                triggerUiHaptic();
                togglePlay();
              }}
              style={({ pressed }) => [
                styles.ctrlBtn,
                webInteractiveStyle(),
                { opacity: pressed ? 0.7 : 1 },
              ]}
            >
              {playing ? (
                <Pause color={colors.ink} size={20} fill={colors.ink} strokeWidth={1.6} />
              ) : (
                <Play color={colors.ink} size={20} fill={colors.ink} strokeWidth={1.6} />
              )}
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Siguiente canción"
              hitSlop={8}
              onPress={() => {
                triggerUiHaptic();
                void next();
              }}
              style={({ pressed }) => [
                styles.ctrlBtn,
                webInteractiveStyle(),
                { opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <FastForward color={colors.ink} size={20} fill={colors.ink} strokeWidth={1.6} />
            </Pressable>
          </View>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.round(progress * 100)}%` }]} />
        </View>
      </View>
    </View>
  );
}

const floatingShadow = Platform.select({
  web: { boxShadow: "0 6px 20px rgba(74, 52, 40, 0.16)" } as object,
  default: {
    shadowColor: "#4A3428",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 14,
    elevation: 6,
  },
});

const styles = StyleSheet.create({
  host: {
    position: "absolute",
    left: 14,
    right: 14,
    zIndex: 35,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: "#B79B81",
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 10,
  },
  mainTap: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  meta: {
    flex: 1,
    minWidth: 0,
    gap: 1,
  },
  title: {
    fontFamily: fonts.sansBold,
    fontSize: 15,
    lineHeight: 19,
    color: colors.ink,
  },
  artist: {
    fontFamily: fonts.sans,
    fontSize: 12.5,
    lineHeight: 16,
    color: colors.taupe,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  ctrlBtn: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  progressTrack: {
    height: 3,
    backgroundColor: colors.creamWarm,
    width: "100%",
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.sage,
  },
});
