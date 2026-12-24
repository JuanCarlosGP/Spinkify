import { Platform } from "react-native";
import * as FileSystem from "expo-file-system/legacy";

export type PhoneImageEntry = {
  uri: string;
  name: string;
};

const IMAGE_EXT_RE = /\.(jpe?g|png|webp)$/i;

function decodeFileName(uri: string): string {
  const decoded = decodeURIComponent(uri);
  const tail = decoded.split(/[/:]/).pop() || "imagen";
  return tail;
}

/**
 * On web, opens a native file input and returns a compressed square-friendly JPEG data URL.
 */
export async function pickWebCoverImage(): Promise<string | null> {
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
 * On Android, prompts the user for a folder via SAF and returns image files inside it.
 */
export async function pickAndroidImageFolder(): Promise<PhoneImageEntry[] | null> {
  if (Platform.OS !== "android") return null;
  const { StorageAccessFramework } = FileSystem;
  const perm = await StorageAccessFramework.requestDirectoryPermissionsAsync();
  if (!perm.granted) return null;

  const children = await StorageAccessFramework.readDirectoryAsync(perm.directoryUri);
  const images: PhoneImageEntry[] = [];
  for (const childUri of children) {
    const name = decodeFileName(childUri);
    if (IMAGE_EXT_RE.test(name)) {
      images.push({ uri: childUri, name });
    }
    if (images.length >= 60) break;
  }
  return images;
}

/**
 * Copies a SAF image URI into Spinkify's private documentDirectory so it persists reliably.
 */
export async function persistAndroidCoverImage(sourceUri: string): Promise<string> {
  const baseDir = `${FileSystem.documentDirectory ?? ""}playlist-covers/`;
  await FileSystem.makeDirectoryAsync(baseDir, { intermediates: true });
  const extMatch = decodeFileName(sourceUri).match(/\.(jpe?g|png|webp)$/i);
  const ext = extMatch ? extMatch[1].toLowerCase() : "jpg";
  const destUri = `${baseDir}pl-${Date.now()}.${ext}`;
  await FileSystem.copyAsync({ from: sourceUri, to: destUri });
  return destUri;
}
