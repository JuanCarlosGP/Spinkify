import { useEffect, useState } from "react";
import { Platform, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import {
  useFonts,
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
} from "@expo-google-fonts/nunito";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { CozyNav } from "@/components/layout/cozy-nav";
import { MiniPlayer } from "@/components/layout/mini-player";
import { SnowfallOverlay } from "@/components/layout/snowfall-overlay";
import { ChromeProvider } from "@/lib/layout/chrome-context";
import { LibraryProvider } from "@/lib/music/library-context";
import { PlayerProvider } from "@/lib/music/player-context";
import { OtaProvider } from "@/lib/ota/ota-context";
import { SettingsProvider } from "@/lib/settings/settings-context";
import { colors } from "@/lib/theme";

SplashScreen.preventAutoHideAsync().catch(() => {});

const fonts = {
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
};

export default function RootLayout() {
  const [loaded] = useFonts(fonts);
  const [timedOut, setTimedOut] = useState(false);
  const ready = loaded || timedOut;

  useEffect(() => {
    const timer = setTimeout(() => setTimedOut(true), 12_000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (ready) void SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) {
    return <View style={{ flex: 1, backgroundColor: colors.cream }} />;
  }

  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <OtaProvider>
          <LibraryProvider>
            <PlayerProvider>
              <ChromeProvider>
                <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.cream }}>
                  <StatusBar style="dark" />
                  <Stack
                    screenOptions={{
                      headerShown: false,
                      contentStyle: {
                        backgroundColor: colors.cream,
                        elevation: 0,
                        ...(Platform.OS === "web" ? { flex: 1 } : null),
                      },
                    }}
                  >
                    <Stack.Screen name="(tabs)" />
                    <Stack.Screen name="collection/[id]" />
                  </Stack>
                  <MiniPlayer />
                  <CozyNav />
                  <SnowfallOverlay />
                </GestureHandlerRootView>
              </ChromeProvider>
            </PlayerProvider>
          </LibraryProvider>
        </OtaProvider>
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
