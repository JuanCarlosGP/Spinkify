import { useEffect, useRef } from "react";
import { Animated, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { usePathname, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FastForward, Pause, Play } from "lucide-react-native";
import { CozyCover } from "@/components/art/cozy-art";
import { webInteractiveStyle } from "@/lib/interactive";
import { useChrome } from "@/lib/layout/chrome-context";
import { usePlayer } from "@/lib/music/player-context";
import { useSettings } from "@/lib/settings/settings-context";
import { colors, fonts, layout } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";
import { USE_NATIVE_DRIVER } from "@/lib/use-native-driver";

const HIDE_SPRING = { damping: 22, stiffness: 280, mass: 0.85 };

export function MiniPlayer() {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const router = useRouter();
  const chrome = useChrome();
  const { settings } = useSettings();
  const isChristmas = settings.christmasTheme;
  const { currentTrack, playing, currentTime, duration, togglePlay, next } = usePlayer();
  const progressAnim = useRef(new Animated.Value(0)).current;

  const reveal = chrome?.reveal;
  useEffect(() => {
    if (currentTrack?.id) reveal?.();
  }, [currentTrack?.id, reveal]);

  const visible = Boolean(currentTrack) && !pathname.startsWith("/player") && (chrome?.visible ?? true);
  const bottomOffset = layout.navHeight + Math.max(insets.bottom, 10) + 10;
  const hiddenOffset = layout.miniPlayerHeight + bottomOffset + 32;

  useEffect(() => {
    Animated.spring(progressAnim, {
      toValue: visible ? 0 : 1,
      ...HIDE_SPRING,
      useNativeDriver: USE_NATIVE_DRIVER,
    }).start();
  }, [progressAnim, visible]);

  if (!currentTrack || pathname.startsWith("/player")) return null;

  const progress = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;
  const translateY = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, hiddenOffset],
  });

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.host,
        { bottom: bottomOffset },
        Platform.OS === "web" ? ({ position: "fixed" } as object) : null,
      ]}
    >
      <Animated.View
        pointerEvents={visible ? "auto" : "none"}
        style={[
          styles.card,
          floatingShadow,
          isChristmas ? { borderColor: "#C98C86", backgroundColor: "#FFF9F7" } : null,
          { transform: [{ translateY }] },
        ]}
      >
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
        <View style={[styles.progressTrack, isChristmas ? { backgroundColor: "#F3DFDC" } : null]}>
          <View
            style={[
              styles.progressFill,
              isChristmas ? { backgroundColor: "#D96B64" } : null,
              { width: `${Math.round(progress * 100)}%` },
            ]}
          />
        </View>
      </Animated.View>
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
