#!/usr/bin/env node
/**
 * 1. Fix Expo Go Android duplicate Expo-Platform header.
 * 2. Patch expo-audio with Android lock-screen next/previous skip controls.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const file = path.join(
  root,
  "node_modules/expo/node_modules/@expo/cli/build/src/start/server/middleware/resolvePlatform.js",
);

if (fs.existsSync(file)) {
  const src = fs.readFileSync(file, "utf8");
  const from = "return (Array.isArray(platform) ? platform[0] : platform) ?? null;";
  const to = `const raw = Array.isArray(platform) ? platform[0] : platform;
    return raw ? String(raw).split(",")[0].trim() : null;`;
  if (src.includes(from)) {
    fs.writeFileSync(file, src.replace(from, to));
  }
}

try {
  const withMediaSkip = require("../plugins/with-media-skip-buttons.js");
  if (typeof withMediaSkip.patchExpoAudio === "function") {
    withMediaSkip.patchExpoAudio(root);
  }
} catch (e) {
  console.warn("[postinstall] failed to patch expo-audio:", e);
}
