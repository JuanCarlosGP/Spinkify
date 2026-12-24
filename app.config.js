const pkg = require("./package.json");

export default {
  expo: {
    name: "Spinkify",
    slug: "spinkify",
    version: pkg.version,
    scheme: "spinkify",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "dark",
    newArchEnabled: true,
    android: {
      package: process.env.SPINKIFY_ANDROID_PACKAGE || "app.spinkify.mobile",
      versionCode: 1,
      softwareKeyboardLayoutMode: "resize",
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        monochromeImage: "./assets/monochrome-icon.png",
        backgroundColor: "#0E0D0C",
      },
      permissions: ["android.permission.INTERNET"],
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
          backgroundColor: "#0E0D0C",
          image: "./assets/splash-icon.png",
          imageWidth: 140,
        },
      ],
      "expo-sqlite",
    ],
    web: {
      output: "single",
    },
    experiments: {
      typedRoutes: true,
    },
    extra: process.env.EAS_PROJECT_ID
      ? { eas: { projectId: process.env.EAS_PROJECT_ID } }
      : {},
  },
};
