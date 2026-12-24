const fs = require("node:fs");
const path = require("node:path");
const pkg = require("./package.json");

const EAS_PROJECT_ID = process.env.EAS_PROJECT_ID || "fad50618-d464-4ad9-846b-db0728f5e4d2";
const isExpoGo = process.env.EXPO_GO === "1";
const googleServices = fs.existsSync(path.join(__dirname, "google-services.json"))
  ? "./google-services.json"
  : undefined;

export default {
  expo: {
    name: "Spinkify",
    slug: "spinkify",
    version: pkg.version,
    ...(isExpoGo ? {} : { runtimeVersion: { policy: "appVersion" } }),
    updates: isExpoGo
      ? { enabled: false }
      : {
          url: `https://u.expo.dev/${EAS_PROJECT_ID}`,
          fallbackToCacheTimeout: 0,
          checkAutomatically: "ON_LOAD",
        },
    scheme: "spinkify",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    newArchEnabled: true,
    android: {
      package: process.env.SPINKIFY_ANDROID_PACKAGE || "app.spinkify.mobile",
      versionCode: 4,
      softwareKeyboardLayoutMode: "resize",
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        monochromeImage: "./assets/monochrome-icon.png",
        backgroundColor: "#FDF8F0",
      },
      ...(googleServices ? { googleServicesFile: googleServices } : {}),
      permissions: [
        "android.permission.INTERNET",
        "android.permission.FOREGROUND_SERVICE",
        "android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK",
        "android.permission.WAKE_LOCK",
        "android.permission.POST_NOTIFICATIONS",
        "android.permission.REQUEST_INSTALL_PACKAGES",
      ],
      blockedPermissions: ["android.permission.RECORD_AUDIO"],
    },
    plugins: [
      "./plugins/with-gradle-memory.js",
      ["expo-router", { root: "./src/app" }],
      "expo-font",
      "expo-secure-store",
      "expo-web-browser",
      [
        "expo-splash-screen",
        {
          backgroundColor: "#FDF8F0",
          image: "./assets/splash-icon.png",
          imageWidth: 150,
        },
      ],
      [
        "expo-audio",
        {
          microphonePermission: false,
          recordAudioAndroid: false,
        },
      ],
      "./plugins/with-media-skip-buttons.js",
      "expo-sqlite",
      "expo-updates",
      [
        "expo-notifications",
        {
          icon: "./assets/notification-icon.png",
          color: "#A8CBB1",
          defaultChannel: "ota",
        },
      ],
    ],
    web: {
      output: "single",
    },
    experiments: {
      typedRoutes: true,
    },
    extra: {
      eas: {
        projectId: EAS_PROJECT_ID,
      },
      githubReleases: "https://github.com/JuanCarlosGP/Spinkify/releases/latest",
      githubApk: "https://github.com/JuanCarlosGP/Spinkify/releases/download/apk/Spinkify.apk",
    },
  },
};
