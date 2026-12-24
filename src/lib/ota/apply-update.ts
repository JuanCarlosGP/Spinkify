import { Platform } from "react-native";
import * as Updates from "expo-updates";

export type OtaInfo = {
  supported: boolean;
  available: boolean;
  channel: string | null;
  updateId: string | null;
};

export async function getOtaInfo(): Promise<OtaInfo> {
  if (Platform.OS === "web" || !Updates.isEnabled) {
    return { supported: false, available: false, channel: null, updateId: null };
  }
  try {
    const check = await Updates.checkForUpdateAsync();
    return {
      supported: true,
      available: check.isAvailable,
      channel: Updates.channel ?? null,
      updateId: check.manifest?.id ?? null,
    };
  } catch {
    return {
      supported: true,
      available: false,
      channel: Updates.channel ?? null,
      updateId: null,
    };
  }
}

export async function prefetchOtaUpdate(): Promise<boolean> {
  if (Platform.OS === "web" || !Updates.isEnabled) return false;
  try {
    const fetched = await Updates.fetchUpdateAsync();
    return Boolean(fetched.isNew);
  } catch {
    return false;
  }
}

export async function applyOtaUpdate(): Promise<boolean> {
  if (Platform.OS === "web" || !Updates.isEnabled) return false;
  try {
    const check = await Updates.checkForUpdateAsync();
    if (!check.isAvailable) return false;
    const fetched = await Updates.fetchUpdateAsync();
    if (!fetched.isNew) return false;
    await Updates.reloadAsync();
    return true;
  } catch {
    return false;
  }
}

export function isOtaNotification(data: Record<string, unknown> | undefined | null): boolean {
  if (!data) return false;
  const flag = data.ota;
  return flag === true || flag === "true" || flag === "1" || flag === 1;
}

export function isApkNotification(data: Record<string, unknown> | undefined | null): boolean {
  if (!data) return false;
  const flag = data.apk;
  return flag === true || flag === "true" || flag === "1" || flag === 1;
}
