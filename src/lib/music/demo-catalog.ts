import { Platform } from "react-native";
import * as FileSystem from "expo-file-system/legacy";
import type { Album, CozyArtKind, Playlist, Track } from "@/lib/music/types";

const NOW = 1_760_000_000_000;

export const DEMO_TRACKS: Track[] = [
  {
    id: "demo:caminito-al-sol",
    title: "Caminito al Sol",
    artistName: "The Bear & Bunny Band",
    albumId: "demo-album:melodia-del-lago",
    albumName: "Melodía del Lago",
    durationSec: 225,
    uri: "demo://caminito-al-sol",
    artKind: "lake",
    trackNumber: 1,
    isDemo: true,
    addedAt: NOW - 1000,
    lyrics:
      "Caminando junto al lago bajo el sol,\ncon sandía fresca y dulce canción.\nEl osito tararea sin prisa,\nmientras el viento mueve la brisa.\n\nPasito a pasito por el sendero,\nlas nubes dibujan un cielo entero.",
  },
  {
    id: "demo:tarde-de-helado",
    title: "Tarde de Helado",
    artistName: "Mini Bear Quartet",
    albumId: "demo-album:helado-de-sandia",
    albumName: "Helado de Sandía",
    durationSec: 192,
    uri: "demo://tarde-de-helado",
    artKind: "guitar",
    trackNumber: 1,
    isDemo: true,
    addedAt: NOW - 2000,
    lyrics:
      "Brilla el mar desde el muelle de madera,\nhuele a verano y tarde ligera.\nGaviotas bailan sobre el azul,\ny una guitarra suena en el sur.",
  },
  {
    id: "demo:bajo-las-nubes",
    title: "Bajo las Nubes",
    artistName: "Nube Suave",
    albumId: "demo-album:cancion-de-cuna",
    albumName: "Canción de Cuna",
    durationSec: 248,
    uri: "demo://bajo-las-nubes",
    artKind: "happyCloud",
    trackNumber: 1,
    isDemo: true,
    addedAt: NOW - 3000,
    lyrics:
      "Sobre un colchón de algodón y luna,\nduerme tranquilo sin prisa alguna.\nEstrellitas doradas cuidan tu sueño,\nhasta que asome el sol risueño.",
  },
  {
    id: "demo:mantel-de-cuadros",
    title: "Mantel de Cuadros",
    artistName: "Osito & Amigos",
    albumId: "demo-album:tarde-de-picnic",
    albumName: "Tarde de Picnic",
    durationSec: 204,
    uri: "demo://mantel-de-cuadros",
    artKind: "picnic",
    trackNumber: 1,
    isDemo: true,
    addedAt: NOW - 4000,
    lyrics:
      "Bajo la sombra del viejo roble,\nsuena el vinilo cálido y noble.\nTé de manzanilla, fresas y pan,\nlas horas suaves vienen y van.",
  },
  {
    id: "demo:luciernagas",
    title: "Luciérnagas en el Pinar",
    artistName: "Coro del Bosque",
    albumId: "demo-album:brisa-de-bosque",
    albumName: "Brisa de Bosque",
    durationSec: 215,
    uri: "demo://luciernagas",
    artKind: "forest",
    trackNumber: 1,
    isDemo: true,
    addedAt: NOW - 5000,
    lyrics:
      "Entre los pinos cae la tarde,\ny la fogata suave aún arde.\nPequeñas luces en el sendero,\nmarcan el ritmo de este te quiero.",
  },
  {
    id: "demo:ventanilla-azul",
    title: "Ventanilla Azul",
    artistName: "El Conejo Viajero",
    albumId: "demo-album:viaje-en-tren",
    albumName: "Viaje en Tren",
    durationSec: 186,
    uri: "demo://ventanilla-azul",
    artKind: "train",
    trackNumber: 1,
    isDemo: true,
    addedAt: NOW - 6000,
    lyrics:
      "Va el tren cruzando valles de abril,\nprados verdes, cielo sutil.\nCada estación guarda una historia,\ny una melodia en la memoria.",
  },
];

export const DEMO_ALBUMS: Album[] = [
  {
    id: "demo-album:melodia-del-lago",
    name: "Melodía del Lago",
    artistName: "The Bear & Bunny Band",
    trackCount: 10,
    artKind: "lake",
    addedAt: NOW - 1000,
  },
  {
    id: "demo-album:tarde-de-picnic",
    name: "Tarde de Picnic",
    artistName: "Osito & Amigos",
    trackCount: 12,
    artKind: "picnic",
    addedAt: NOW - 2000,
  },
  {
    id: "demo-album:brisa-de-bosque",
    name: "Brisa de Bosque",
    artistName: "Coro del Bosque",
    trackCount: 8,
    artKind: "forest",
    addedAt: NOW - 3000,
  },
  {
    id: "demo-album:cancion-de-cuna",
    name: "Canción de Cuna",
    artistName: "Nube Suave",
    trackCount: 9,
    artKind: "cloud",
    addedAt: NOW - 4000,
  },
  {
    id: "demo-album:helado-de-sandia",
    name: "Helado de Sandía",
    artistName: "Mini Bear Quartet",
    trackCount: 11,
    artKind: "watermelon",
    addedAt: NOW - 5000,
  },
  {
    id: "demo-album:viaje-en-tren",
    name: "Viaje en Tren",
    artistName: "El Conejo Viajero",
    trackCount: 10,
    artKind: "train",
    addedAt: NOW - 6000,
  },
];

export const DEMO_PLAYLISTS: Playlist[] = [
  {
    id: "demo-pl:paseo-lago",
    name: "Paseo por el Lago",
    subtitle: "Por ti",
    trackIds: ["demo:caminito-al-sol", "demo:tarde-de-helado", "demo:ventanilla-azul"],
    artKind: "lake",
    createdAt: NOW - 1000,
  },
  {
    id: "demo-pl:tarde-picnic",
    name: "Tarde de Picnic",
    subtitle: "Relajante",
    trackIds: ["demo:mantel-de-cuadros", "demo:caminito-al-sol", "demo:bajo-las-nubes"],
    artKind: "picnic",
    createdAt: NOW - 2000,
  },
  {
    id: "demo-pl:brisa-bosque",
    name: "Brisa de Bosque",
    subtitle: "Acústico",
    trackIds: ["demo:luciernagas", "demo:bajo-las-nubes", "demo:mantel-de-cuadros"],
    artKind: "forest",
    createdAt: NOW - 3000,
  },
];

const ART_KINDS: CozyArtKind[] = ["lake", "picnic", "forest", "cloud", "watermelon", "train"];

export function pickCozyArt(seed: string): CozyArtKind {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return ART_KINDS[hash % ART_KINDS.length];
}

const demoAudioCache = new Map<string, string>();

const SCALES: Record<string, number[]> = {
  "demo:caminito-al-sol": [261.63, 293.66, 329.63, 392.0, 440.0, 523.25],
  "demo:tarde-de-helado": [293.66, 329.63, 392.0, 440.0, 523.25, 587.33],
  "demo:bajo-las-nubes": [220.0, 261.63, 293.66, 329.63, 392.0, 440.0],
  "demo:mantel-de-cuadros": [261.63, 329.63, 392.0, 440.0, 523.25, 659.25],
  "demo:luciernagas": [246.94, 293.66, 329.63, 392.0, 493.88, 587.33],
  "demo:ventanilla-azul": [261.63, 293.66, 349.23, 392.0, 440.0, 523.25],
};

function buildCozyChimeWavBytes(trackId: string): Uint8Array {
  const sampleRate = 16000;
  const durationSec = 14;
  const numSamples = sampleRate * durationSec;
  const dataSize = numSamples * 2;
  const buf = new Uint8Array(44 + dataSize);
  const view = new DataView(buf.buffer);

  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i += 1) buf[offset + i] = s.charCodeAt(i);
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, dataSize, true);

  const notes = SCALES[trackId] ?? SCALES["demo:caminito-al-sol"];
  const stepSec = 0.875;
  const pattern = [0, 2, 4, 3, 5, 4, 2, 1, 0, 2, 3, 4, 2, 1, 0, 3];

  for (let i = 0; i < numSamples; i += 1) {
    const t = i / sampleRate;
    const stepIdx = Math.floor(t / stepSec);
    const localT = t - stepIdx * stepSec;
    const freq = notes[pattern[stepIdx % pattern.length]];
    const attack = Math.min(1, localT / 0.025);
    const decay = Math.exp(-localT * 3.1);
    const tone =
      Math.sin(2 * Math.PI * freq * localT) * 0.72 +
      Math.sin(2 * Math.PI * freq * 2 * localT) * 0.18;
    const sample = Math.max(-1, Math.min(1, tone * attack * decay * 0.28));
    view.setInt16(44 + i * 2, Math.round(sample * 32767), true);
  }

  return buf;
}

function bytesToBase64(bytes: Uint8Array): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
    const b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
    const n = (b0 << 16) | (b1 << 8) | b2;
    out += chars[(n >> 18) & 63];
    out += chars[(n >> 12) & 63];
    out += i + 1 < bytes.length ? chars[(n >> 6) & 63] : "=";
    out += i + 2 < bytes.length ? chars[n & 63] : "=";
  }
  return out;
}

export async function resolveDemoAudioUri(trackId: string): Promise<string> {
  const cached = demoAudioCache.get(trackId);
  if (cached) return cached;

  const bytes = buildCozyChimeWavBytes(trackId);
  if (Platform.OS === "web") {
    const copy = new Uint8Array(bytes.byteLength);
    copy.set(bytes);
    const blob = new Blob([copy.buffer], { type: "audio/wav" });
    const url = URL.createObjectURL(blob);
    demoAudioCache.set(trackId, url);
    return url;
  }

  const safeName = trackId.replace(/[^a-zA-Z0-9_-]/g, "_");
  const baseDir = FileSystem.cacheDirectory ?? FileSystem.documentDirectory ?? "";
  const fileUri = `${baseDir}spinkify-demo-${safeName}.wav`;
  const info = await FileSystem.getInfoAsync(fileUri);
  if (!info.exists) {
    await FileSystem.writeAsStringAsync(fileUri, bytesToBase64(bytes), {
      encoding: FileSystem.EncodingType.Base64,
    });
  }
  demoAudioCache.set(trackId, fileUri);
  return fileUri;
}
