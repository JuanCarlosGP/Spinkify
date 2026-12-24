import { Platform } from "react-native";
import * as FileSystem from "expo-file-system/legacy";
import type { Track } from "@/lib/music/types";

function buildCoverQuery(track: Track): string {
  const artist =
    track.artistName && track.artistName !== "Artista local" ? track.artistName : "";
  const raw = `${artist} ${track.title}`.trim();
  return raw.replace(/\s+/g, " ").slice(0, 120);
}

function hashId(value: string): string {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

async function fetchWithTimeout(url: string, timeoutMs = 7000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function searchItunesCover(query: string): Promise<string | null> {
  try {
    const res = await fetchWithTimeout(
      `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&entity=song&limit=1`,
    );
    if (!res.ok) return null;
    const json = (await res.json()) as { results?: { artworkUrl100?: string }[] };
    const raw = json.results?.[0]?.artworkUrl100;
    if (!raw) return null;
    return raw.replace("100x100bb", "600x600bb");
  } catch {
    return null;
  }
}

async function searchDeezerCover(query: string): Promise<string | null> {
  try {
    const res = await fetchWithTimeout(
      `https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=1`,
    );
    if (!res.ok) return null;
    const json = (await res.json()) as {
      data?: { album?: { cover_big?: string; cover_medium?: string } }[];
    };
    return json.data?.[0]?.album?.cover_big ?? json.data?.[0]?.album?.cover_medium ?? null;
  } catch {
    return null;
  }
}

async function searchYoutubeThumb(query: string): Promise<string | null> {
  try {
    const res = await fetchWithTimeout(
      `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
    );
    if (!res.ok) return null;
    const html = await res.text();
    const match = html.match(/"videoId":"([a-zA-Z0-9_-]{11})"/);
    if (!match?.[1]) return null;
    return `https://i.ytimg.com/vi/${match[1]}/hqdefault.jpg`;
  } catch {
    return null;
  }
}

async function cacheCoverLocally(trackId: string, remoteUrl: string): Promise<string> {
  if (Platform.OS === "web") return remoteUrl;
  const baseDir = FileSystem.documentDirectory ?? FileSystem.cacheDirectory;
  if (!baseDir) return remoteUrl;
  const coversDir = `${baseDir}covers/`;
  const dirInfo = await FileSystem.getInfoAsync(coversDir);
  if (!dirInfo.exists) {
    await FileSystem.makeDirectoryAsync(coversDir, { intermediates: true });
  }
  const dest = `${coversDir}cover-${hashId(trackId)}.jpg`;
  const downloaded = await FileSystem.downloadAsync(remoteUrl, dest);
  if (downloaded.status >= 200 && downloaded.status < 300) {
    return downloaded.uri;
  }
  return remoteUrl;
}

export async function findAndCacheTrackCover(track: Track): Promise<string | null> {
  const query = buildCoverQuery(track);
  if (!query) return null;

  const remoteUrl =
    (await searchItunesCover(query)) ??
    (await searchDeezerCover(query)) ??
    (await searchYoutubeThumb(query));

  if (!remoteUrl) return null;

  try {
    return await cacheCoverLocally(track.id, remoteUrl);
  } catch {
    return remoteUrl;
  }
}
