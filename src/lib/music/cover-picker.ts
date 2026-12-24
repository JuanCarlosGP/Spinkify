import { Platform } from "react-native";
import { Directory, File, Paths } from "expo-file-system";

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

function getSafeExtension(file: { type?: string | null; name?: string | null; uri?: string }): string {
  const fromName = (file.name ?? file.uri ?? "").match(/\.(jpe?g|png|webp)$/i)?.[0]?.toLowerCase();
  if (fromName) return fromName;
  const type = file.type?.toLowerCase() ?? "";
  if (type.includes("png")) return ".png";
  if (type.includes("webp")) return ".webp";
  return ".jpg";
}

/**
 * Opens the native single-image picker on Web or Android and returns a persistent URI.
 */
export async function pickPlaylistCoverImage(): Promise<string | null> {
  if (Platform.OS === "web") {
    return pickWebCoverImage();
  }
  if (Platform.OS !== "android") return null;

  let pickedRaw: Awaited<ReturnType<typeof File.pickFileAsync>>;
  try {
    pickedRaw = await File.pickFileAsync(undefined, "image/*");
  } catch (err) {
    const msg = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
    if (msg.includes("cancel")) {
      return null;
    }
    throw err;
  }

  const picked = Array.isArray(pickedRaw) ? pickedRaw[0] : pickedRaw;
  if (!picked) return null;

  const coversDir = new Directory(Paths.document, "playlist-covers");
  coversDir.create({ intermediates: true, idempotent: true });

  const dest = new File(coversDir, `pl-${Date.now()}${getSafeExtension(picked)}`);
  try {
    picked.copy(dest);
  } catch {
    const bytes = await picked.bytes();
    dest.create({ intermediates: true, overwrite: true });
    dest.write(bytes);
  }

  return dest.uri;
}
