import fs from "node:fs";
import path from "node:path";

function loadEnvFile(filename) {
  const filePath = path.resolve(process.cwd(), filename);
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

function collectTokens() {
  const raw = [process.env.EXPO_PUSH_TOKEN, process.env.EXPO_PUSH_TOKENS]
    .filter(Boolean)
    .join(",");
  const unique = new Set(
    raw
      .split(/[\s,;]+/)
      .map((item) => item.trim())
      .filter((item) => item.startsWith("ExponentPushToken[") || item.startsWith("ExpoPushToken[")),
  );
  return [...unique];
}

async function sendChunk(messages) {
  const response = await fetch("https://exp.host/--/api/v2/push/send", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Accept-encoding": "gzip, deflate",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(messages),
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(`Expo Push API responded ${response.status}: ${JSON.stringify(payload)}`);
  }
  return payload;
}

async function main() {
  loadEnvFile(".env");
  loadEnvFile(".env.local");

  const mode = (process.argv[2] || "production").trim();
  const tokens = collectTokens();

  if (tokens.length === 0) {
    console.log(`[notify-ota] No EXPO_PUSH_TOKEN(S) configured for "${mode}"; skipping push.`);
    return;
  }

  const isApk = mode.toLowerCase() === "apk";
  const title = isApk ? "Nueva APK de Spinkify lista" : "Nueva actualización de Spinkify";
  const body = isApk
    ? "Hay una nueva versión instalable de Spinkify. Ábrela desde la campanita."
    : `Hay mejoras listas (${mode}). Toca para aplicar la actualización.`;
  const data = isApk
    ? { apk: true, kind: "apk" }
    : { ota: true, kind: "ota", channel: mode };

  const messages = tokens.map((to) => ({
    to,
    sound: "default",
    title,
    body,
    data,
    channelId: "ota",
  }));

  for (let i = 0; i < messages.length; i += 100) {
    const chunk = messages.slice(i, i + 100);
    const result = await sendChunk(chunk);
    console.log(`[notify-ota] Sent ${chunk.length} notification(s) (${mode}):`, JSON.stringify(result));
  }
}

main().catch((error) => {
  console.error("[notify-ota] Failed:", error);
  process.exitCode = 1;
});
