import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from "expo-audio";
import { DEMO_TRACKS, resolveDemoAudioUri } from "@/lib/music/demo-catalog";
import { useLibrary } from "@/lib/music/library-context";
import type { RepeatMode, Track } from "@/lib/music/types";

type PlayerContextValue = {
  queue: Track[];
  currentIndex: number;
  currentTrack: Track | null;
  playing: boolean;
  loading: boolean;
  currentTime: number;
  duration: number;
  shuffle: boolean;
  repeat: RepeatMode;
  playTracks: (list: Track[], startIndex?: number) => Promise<void>;
  playTrack: (track: Track, contextList?: Track[]) => Promise<void>;
  togglePlay: () => void;
  next: () => Promise<void>;
  prev: () => Promise<void>;
  seekTo: (seconds: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  addToQueue: (track: Track) => void;
  removeFromQueue: (index: number) => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

function validLockScreenArt(uri?: string | null): string | undefined {
  if (!uri) return undefined;
  const trimmed = uri.trim();
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("file://")
  ) {
    return trimmed;
  }
  return undefined;
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const { tracks, recordRecent } = useLibrary();
  const [queue, setQueue] = useState<Track[]>(() => DEMO_TRACKS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(DEMO_TRACKS[0]?.durationSec ?? 225);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>("off");

  const playerRef = useRef<AudioPlayer | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const loadGenRef = useRef(0);
  const stateRef = useRef({ queue, currentIndex, shuffle, repeat });
  stateRef.current = { queue, currentIndex, shuffle, repeat };

  const currentTrack = queue[currentIndex] ?? null;

  useEffect(() => {
    if (tracks.length > 0 && queue.length === 0) {
      setQueue(tracks);
      setCurrentIndex(0);
      setDuration(tracks[0].durationSec || 180);
    }
  }, [queue.length, tracks]);

  const disposePlayer = useCallback(() => {
    cleanupRef.current?.();
    cleanupRef.current = null;
    if (playerRef.current) {
      try {
        playerRef.current.clearLockScreenControls();
      } catch {
        // Ignore if not active
      }
      try {
        playerRef.current.remove();
      } catch {
        // Ignore
      }
      playerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => disposePlayer();
  }, [disposePlayer]);

  const loadAndPlay = useCallback(
    async (track: Track, autoPlay: boolean) => {
      const gen = ++loadGenRef.current;
      setLoading(true);
      disposePlayer();
      setCurrentTime(0);
      setDuration(track.durationSec || 0);

      try {
        await setAudioModeAsync({
          playsInSilentMode: true,
          shouldPlayInBackground: true,
          interruptionMode: "doNotMix",
          interruptionModeAndroid: "doNotMix",
        });

        const uri = track.isDemo ? await resolveDemoAudioUri(track.id) : track.uri;
        if (gen !== loadGenRef.current) return;

        const player = createAudioPlayer(uri, { updateInterval: 250 });
        playerRef.current = player;

        const sub = player.addListener("playbackStatusUpdate", (status) => {
          if (gen !== loadGenRef.current) return;
          setCurrentTime(status.currentTime ?? 0);
          if (status.duration && status.duration > 0) {
            setDuration(status.duration);
          }
          setPlaying(Boolean(status.playing));
          if (status.didJustFinish) {
            void handleEnded();
          }
        });

        const skipSub = (
          player as unknown as {
            addListener: (
              event: string,
              cb: (payload: { direction: string }) => void,
            ) => { remove: () => void };
          }
        ).addListener("lockScreenSkip", (payload) => {
          if (payload.direction === "previous") {
            void prevRef.current();
          } else {
            void nextRef.current();
          }
        });

        cleanupRef.current = () => {
          sub.remove();
          skipSub.remove();
        };

        if (autoPlay) {
          player.play();
          recordRecent(track.id);
          try {
            player.setActiveForLockScreen(
              true,
              {
                title: track.title,
                artist: track.artistName,
                albumTitle: track.albumName,
                artworkUrl: validLockScreenArt(track.coverUri),
              },
              {
                showSeekForward: false,
                showSeekBackward: false,
                showNextTrack: true,
                showPreviousTrack: true,
              } as Record<string, boolean>,
            );
          } catch {
            // Lock screen optional in Expo Go / web
          }
        }
      } catch {
        setPlaying(false);
      } finally {
        if (gen === loadGenRef.current) setLoading(false);
      }
    },
    [disposePlayer, recordRecent],
  );

  const next = useCallback(async () => {
    const { queue: q, currentIndex: idx, shuffle: shuf, repeat: rep } = stateRef.current;
    if (q.length === 0) return;

    let nextIdx = idx + 1;
    if (shuf && q.length > 1) {
      let rand = idx;
      while (rand === idx) {
        rand = Math.floor(Math.random() * q.length);
      }
      nextIdx = rand;
    } else if (nextIdx >= q.length) {
      if (rep === "all") nextIdx = 0;
      else {
        setPlaying(false);
        return;
      }
    }

    setCurrentIndex(nextIdx);
    await loadAndPlay(q[nextIdx], true);
  }, [loadAndPlay]);

  const prev = useCallback(async () => {
    const { queue: q, currentIndex: idx } = stateRef.current;
    if (q.length === 0) return;
    if (playerRef.current && currentTime > 3) {
      playerRef.current.seekTo(0);
      setCurrentTime(0);
      return;
    }
    const prevIdx = idx > 0 ? idx - 1 : q.length - 1;
    setCurrentIndex(prevIdx);
    await loadAndPlay(q[prevIdx], true);
  }, [currentTime, loadAndPlay]);

  const nextRef = useRef(next);
  const prevRef = useRef(prev);
  nextRef.current = next;
  prevRef.current = prev;

  const handleEnded = useCallback(async () => {
    const { queue: q, currentIndex: idx, repeat: rep } = stateRef.current;
    if (rep === "one" && q[idx]) {
      if (playerRef.current) {
        playerRef.current.seekTo(0);
        playerRef.current.play();
      } else {
        await loadAndPlay(q[idx], true);
      }
      return;
    }
    await nextRef.current();
  }, [loadAndPlay]);

  const playTracks = useCallback(
    async (list: Track[], startIndex = 0) => {
      if (list.length === 0) return;
      const clamped = Math.max(0, Math.min(startIndex, list.length - 1));
      setQueue(list);
      setCurrentIndex(clamped);
      await loadAndPlay(list[clamped], true);
    },
    [loadAndPlay],
  );

  const playTrack = useCallback(
    async (track: Track, contextList?: Track[]) => {
      const list = contextList && contextList.length > 0 ? contextList : [track];
      const idx = list.findIndex((item) => item.id === track.id);
      if (idx >= 0) {
        await playTracks(list, idx);
      } else {
        await playTracks([track, ...list], 0);
      }
    },
    [playTracks],
  );

  const togglePlay = useCallback(() => {
    const track = stateRef.current.queue[stateRef.current.currentIndex];
    if (!track) return;
    if (!playerRef.current) {
      void loadAndPlay(track, true);
      return;
    }
    if (playing) {
      playerRef.current.pause();
      setPlaying(false);
    } else {
      playerRef.current.play();
      setPlaying(true);
    }
  }, [loadAndPlay, playing]);

  const seekTo = useCallback((seconds: number) => {
    const clamped = Math.max(0, seconds);
    setCurrentTime(clamped);
    if (playerRef.current) {
      playerRef.current.seekTo(clamped);
    }
  }, []);

  const toggleShuffle = useCallback(() => setShuffle((prev) => !prev), []);

  const cycleRepeat = useCallback(
    () => setRepeat((prev) => (prev === "off" ? "all" : prev === "all" ? "one" : "off")),
    [],
  );

  const addToQueue = useCallback((track: Track) => {
    setQueue((prev) => [...prev, track]);
  }, []);

  const removeFromQueue = useCallback((index: number) => {
    setQueue((prev) => {
      if (index < 0 || index >= prev.length || prev.length <= 1) return prev;
      const nextQueue = prev.filter((_, i) => i !== index);
      setCurrentIndex((curr) => (index < curr ? curr - 1 : Math.min(curr, nextQueue.length - 1)));
      return nextQueue;
    });
  }, []);

  const value = useMemo<PlayerContextValue>(
    () => ({
      queue,
      currentIndex,
      currentTrack,
      playing,
      loading,
      currentTime,
      duration,
      shuffle,
      repeat,
      playTracks,
      playTrack,
      togglePlay,
      next,
      prev,
      seekTo,
      toggleShuffle,
      cycleRepeat,
      addToQueue,
      removeFromQueue,
    }),
    [
      addToQueue,
      currentIndex,
      currentTime,
      currentTrack,
      cycleRepeat,
      duration,
      loading,
      next,
      playTrack,
      playTracks,
      playing,
      prev,
      queue,
      removeFromQueue,
      repeat,
      seekTo,
      shuffle,
      togglePlay,
      toggleShuffle,
    ],
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer(): PlayerContextValue {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside PlayerProvider");
  return ctx;
}
