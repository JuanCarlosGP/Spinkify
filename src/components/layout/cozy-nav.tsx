import { useEffect, useRef, type ReactNode } from "react";
import { Animated, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { usePathname, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  BearCassetteIcon,
  HeadphonesNoteIcon,
  HeartFlowerIcon,
  HomeHouseIcon,
  SearchLeafIcon,
} from "@/components/icons/kawaii-icons";
import { webInteractiveStyle } from "@/lib/interactive";
import { useChrome } from "@/lib/layout/chrome-context";
import { colors, fonts, layout, shadows } from "@/lib/theme";
import { triggerSelectionUiHaptic } from "@/lib/ui-haptics";
import { USE_NATIVE_DRIVER } from "@/lib/use-native-driver";

const HIDE_SPRING = { damping: 22, stiffness: 280, mass: 0.85 };

function isHomeRoute(pathname: string): boolean {
  const normalized = pathname.replace(/\/$/, "") || "/";
  return normalized === "/" || normalized === "/index";
}

function NavTab({
  label,
  active,
  onPress,
  icon,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  icon: ReactNode;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateBounce = () => {
    Animated.sequence([
      Animated.spring(scale, {
        toValue: 0.92,
        speed: 35,
        bounciness: 6,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.spring(scale, {
        toValue: 1,
        speed: 24,
        bounciness: 10,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    ]).start();
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      onPress={() => {
        triggerSelectionUiHaptic();
        animateBounce();
        onPress();
      }}
      style={[styles.tabBtn, webInteractiveStyle()]}
    >
      <Animated.View
        style={[
          styles.tabCard,
          active ? styles.tabCardActive : null,
          { transform: [{ scale }] },
        ]}
      >
        {active ? <View style={styles.activeDot} /> : null}
        <View style={styles.iconBox}>{icon}</View>
        <Text
          numberOfLines={1}
          style={[styles.labelText, active ? styles.labelTextActive : null]}
        >
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

export function CozyNav() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();
  const chrome = useChrome();
  const progress = useRef(new Animated.Value(0)).current;

  const homeActive = isHomeRoute(pathname);
  const searchActive = pathname.startsWith("/search");
  const playerActive = pathname.startsWith("/player");
  const favoritesActive = pathname.startsWith("/favorites");
  const libraryActive =
    pathname.startsWith("/library") || pathname.startsWith("/collection");

  const bottomOffset = Math.max(insets.bottom, 10);
  const visible = chrome?.visible ?? true;
  const hiddenOffset = layout.navHeight + bottomOffset + 28;

  useEffect(() => {
    Animated.spring(progress, {
      toValue: visible ? 0 : 1,
      ...HIDE_SPRING,
      useNativeDriver: USE_NATIVE_DRIVER,
    }).start();
  }, [progress, visible]);

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, hiddenOffset],
  });
  const scaleX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.78],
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
          styles.pill,
          shadows.card,
          { transform: [{ translateY }, { scaleX }] },
        ]}
      >
        <NavTab
          label="Inicio"
          active={homeActive}
          onPress={() => router.replace("/")}
          icon={<HomeHouseIcon size={33} />}
        />
        <NavTab
          label="Buscar"
          active={searchActive}
          onPress={() => router.replace("/search")}
          icon={<SearchLeafIcon size={33} />}
        />
        <NavTab
          label="Reproductor"
          active={playerActive}
          onPress={() => router.replace("/player")}
          icon={<HeadphonesNoteIcon size={33} />}
        />
        <NavTab
          label="Favoritos"
          active={favoritesActive}
          onPress={() => router.replace("/favorites")}
          icon={<HeartFlowerIcon size={33} />}
        />
        <NavTab
          label="Mi Música"
          active={libraryActive}
          onPress={() => router.replace("/library")}
          icon={<BearCassetteIcon size={33} />}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  host: {
    position: "absolute",
    left: 12,
    right: 12,
    zIndex: 40,
  },
  pill: {
    backgroundColor: "#FFFDF9",
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: "#CBB59D",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    paddingVertical: 5,
    minHeight: 72,
  },
  tabBtn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  tabCard: {
    width: "100%",
    maxWidth: 74,
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    position: "relative",
  },
  tabCardActive: {
    backgroundColor: "#D1E4D6",
  },
  activeDot: {
    position: "absolute",
    top: 6,
    right: 7,
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: "#94BD9F",
  },
  iconBox: {
    width: 36,
    height: 33,
    alignItems: "center",
    justifyContent: "center",
  },
  labelText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 10,
    lineHeight: 13,
    color: colors.inkSoft,
  },
  labelTextActive: {
    fontFamily: fonts.sansBold,
    color: colors.ink,
  },
});
