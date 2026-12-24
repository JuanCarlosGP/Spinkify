export type CozyArtKind =
  | "lake"
  | "picnic"
  | "forest"
  | "cloud"
  | "watermelon"
  | "train"
  | "guitar"
  | "happyCloud"
  | "hero";

export type LocalFolder = {
  uri: string;
  name: string;
  addedAt: number;
  trackCount: number;
};

export type Track = {
  id: string;
  title: string;
  artistName: string;
  albumId: string;
  albumName: string;
  durationSec: number;
  uri: string;
  folderUri?: string;
  coverUri?: string | null;
  artKind: CozyArtKind;
  trackNumber?: number;
  lyrics?: string;
  isDemo?: boolean;
  addedAt: number;
};

export type Album = {
  id: string;
  name: string;
  artistName: string;
  trackCount: number;
  coverUri?: string | null;
  artKind: CozyArtKind;
  addedAt: number;
};

export type Artist = {
  id: string;
  name: string;
  albumCount: number;
  trackCount: number;
  artKind: CozyArtKind;
};

export type Playlist = {
  id: string;
  name: string;
  subtitle: string;
  trackIds: string[];
  coverUri?: string | null;
  artKind: CozyArtKind;
  createdAt: number;
};

export type RepeatMode = "off" | "all" | "one";
