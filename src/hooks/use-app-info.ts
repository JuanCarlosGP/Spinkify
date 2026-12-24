import Constants from "expo-constants";

export function useAppInfo() {
  const name = Constants.expoConfig?.name ?? "Spinkify";
  const version = Constants.expoConfig?.version ?? "0.1.0";
  const versionCode = Constants.expoConfig?.android?.versionCode ?? 1;
  const androidPackage = Constants.expoConfig?.android?.package ?? "app.spinkify.mobile";

  return {
    name,
    version,
    versionCode,
    androidPackage,
  };
}
