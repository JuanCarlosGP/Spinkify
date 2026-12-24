import AsyncStorage from "@react-native-async-storage/async-storage";

const SETTINGS_KEY = "spinkify.settings.v1";

export type AppSettings = {
  hapticsEnabled: boolean;
  compactMode: boolean;
  christmasTheme: boolean;
};

export const DEFAULT_APP_SETTINGS: AppSettings = {
  hapticsEnabled: true,
  compactMode: false,
  christmasTheme: true,
};

export async function loadAppSettings(): Promise<AppSettings> {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_APP_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return { ...DEFAULT_APP_SETTINGS, ...parsed };
  } catch {
    return { ...DEFAULT_APP_SETTINGS };
  }
}

export async function saveAppSettings(settings: AppSettings): Promise<void> {
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
