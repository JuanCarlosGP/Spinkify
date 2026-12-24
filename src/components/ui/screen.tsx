import { type ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePathname } from "expo-router";
import { useChrome } from "@/lib/layout/chrome-context";
import { usePlayer } from "@/lib/music/player-context";
import { useSettings } from "@/lib/settings/settings-context";
import { colors, layout } from "@/lib/theme";

export function Screen({
  children,
  scroll = true,
  flush = false,
}: {
  children: ReactNode;
  scroll?: boolean;
  flush?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const chrome = useChrome();
  const { currentTrack } = usePlayer();
  const { settings } = useSettings();
  const bg = settings.christmasTheme ? "#FAF2EA" : colors.cream;
  const onPlayerScreen = pathname.startsWith("/player");
  const hasMini = Boolean(currentTrack) && !onPlayerScreen;
  const miniExtra = hasMini ? layout.miniPlayerHeight + layout.miniPlayerGap : 0;
  const bottom = insets.bottom + layout.navHeight + miniExtra + 18;

  if (!scroll) {
    return (
      <View
        style={[
          styles.fill,
          {
            backgroundColor: bg,
            paddingTop: flush ? 0 : insets.top + 14,
            paddingBottom: bottom,
            paddingHorizontal: flush ? 0 : layout.screenPad,
          },
        ]}
      >
        {children}
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.fill, { backgroundColor: bg }]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 14, paddingBottom: bottom },
      ]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      onScroll={chrome?.handleScroll}
      scrollEventThrottle={16}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  content: {
    paddingHorizontal: layout.screenPad,
    gap: 18,
  },
});
