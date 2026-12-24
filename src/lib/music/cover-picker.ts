import { Platform } from "react-native";
import * as FileSystem from "expo-file-system/legacy";
import * as IntentLauncher from "expo-intent-launcher";

const FLAG_GRANT_READ_URI_PERMISSION = 1;

function decodeFileName(uri: string): string {
  try {
    const decoded = decodeURIComponent(uri);
    return decoded.split(/[/:]/).pop() || "imagen";
  } catch {
    return "imagen";
  }
}

/**
 * On web, opens a native file input and returns a compressed JPEG data URL.
 */
async function pickWebCoverImage(): Promise<string | null> {
  if (Platform.OS !== "web" || typeof document === "undefined") return null;

  return new Promise((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.style.display = "none";

    let settled = false;
    const finish = (val: string | null) => {
      if (settled) return;
      settled = true;
      input.remove();
      resolve(val);
    };

    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) {
        finish(null);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const raw = typeof reader.result === "string" ? reader.result : null;
        if (!raw) {
          finish(null);
          return;
        }
        const img = new window.Image();
        img.onload = () => {
          try {
            const maxDim = 720;
            const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
            const w = Math.max(1, Math.round(img.width * scale));
            const h = Math.max(1, Math.round(img.height * scale));
            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d");
            if (!ctx) {
              finish(raw);
              return;
            }
            ctx.drawImage(img, 0, 0, w, h);
            finish(canvas.toDataURL("image/jpeg", 0.85));
          } catch {
            finish(raw);
          }
        };
        img.onerror = () => finish(raw);
        img.src = raw;
      };
      reader.onerror = () => finish(null);
      reader.readAsDataURL(file);
    };

    window.addEventListener(
      "focus",
      () => {
        setTimeout(() => {
          if (!input.files?.length) finish(null);
        }, 450);
      },
      { once: true },
    );

    document.body.appendChild(input);
    input.click();
  });
}

/**
 * Copies a content:// or file:// image URI into Spinkify's private documentDirectory.
 */
async function persistAndroidCoverImage(sourceUri: string): Promise<string> {
  const baseDir = `${FileSystem.documentDirectory ?? ""}playlist-covers/`;
  await FileSystem.makeDirectoryAsync(baseDir, { intermediates: true });
  const extMatch = decodeFileName(sourceUri).match(/\.(jpe?g|png|webp)$/i);
  const ext = extMatch ? extMatch[1].toLowerCase() : "jpg";
  const destUri = `${baseDir}pl-${Date.now()}.${ext}`;
  await FileSystem.copyAsync({ from: sourceUri, to: destUri });
  return destUri;
}

/**
 * Opens the native single-image picker on Web or Android and returns a persistent URI.
 */
export async function pickPlaylistCoverImage(): Promise<string | null> {
  if (Platform.OS === "web") {
    return pickWebCoverImage();
  }
  if (Platform.OS !== "android") return null;

  const result = await IntentLauncher.startActivityAsync("android.intent.action.GET_CONTENT", {
    type: "image/*",
    category: "android.intent.category.OPENABLE",
    flags: FLAG_GRANT_READ_URI_PERMISSION,
  });

  if (result.resultCode !== IntentLauncher.ResultCode.Success || !result.data) {
    return null;
  }

  return persistAndroidCoverImage(result.data);
}
