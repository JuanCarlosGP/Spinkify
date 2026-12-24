import { useRef, type ReactNode } from "react";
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
import { colors, fonts, layout, shadows } from "@/lib/theme";
import { triggerSelectionUiHaptic } from "@/lib/ui-haptics";
import { USE_NATIVE_DRIVER } from "@/lib/use-native-driver";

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
        toValue: 0.9,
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
      <Animated.View style={[styles.tabInner, { transform: [{ scale }] }]}>
        <View style={styles.iconBox}>
          {icon}
          {active ? <View style={styles.activeDot} /> : null}
        </View>
        <View style={[styles.labelPill, active ? styles.labelPillActive : null]}>
          <Text
            numberOfLines={1}
            style={[styles.labelText, active ? styles.labelTextActive : null]}
          >
            {label}
          </Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

export function CozyNav() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();

  const homeActive = isHomeRoute(pathname);
  const searchActive = pathname.startsWith("/search");
  const playerActive = pathname.startsWith("/player");
  const favoritesActive = pathname.startsWith("/favorites");
  const libraryActive =
    pathname.startsWith("/library") || pathname.startsWith("/collection");

  return (
    <View
      style={[
        styles.bar,
        shadows.card,
        {
          paddingBottom: Math.max(insets.bottom, 10),
          minHeight: layout.navHeight + Math.max(insets.bottom, 0),
        },
        Platform.OS === "web" ? ({ position: "fixed" } as object) : null,
      ]}
    >
      <NavTab
        label="Inicio"
        active={homeActive}
        onPress={() => router.replace("/")}
        icon={<HomeHouseIcon size={25} />}
      />
      <NavTab
        label="Buscar"
        active={searchActive}
        onPress={() => router.replace("/search")}
        icon={<SearchLeafIcon size={25} />}
      />
      <NavTab
        label="Reproductor"
        active={playerActive}
        onPress={() => router.replace("/player")}
        icon={<HeadphonesNoteIcon size={25} />}
      />
      <NavTab
        label="Favoritos"
        active={favoritesActive}
        onPress={() => router.replace("/favorites")}
        icon={<HeartFlowerIcon size={25} />}
      />
      <NavTab
        label="Mi Música"
        active={libraryActive}
        onPress={() => router.replace("/library")}
        icon={<BearCassetteIcon size={25} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.card,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingTop: 8,
    paddingHorizontal: 8,
    zIndex: 40,
  },
  tabBtn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  tabInner: {
    alignItems: "center",
    gap: 3,
  },
  iconBox: {
    position: "relative",
    width: 30,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  activeDot: {
    position: "absolute",
    top: -1,
    right: -3,
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: colors.sage,
    borderWidth: 1.5,
    borderColor: colors.card,
  },
  labelPill: {
    paddingHorizontal: 9,
    paddingVertical: 2,
    borderRadius: 999,
  },
  labelPillActive: {
    backgroundColor: colors.sageSoft,
  },
  labelText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 11,
    lineHeight: 14,
    color: colors.taupe,
  },
  labelTextActive: {
    fontFamily: fonts.sansBold,
    color: colors.ink,
  },
});
