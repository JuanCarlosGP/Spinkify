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
import { Platform } from "react-native";
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from "expo-audio";
import { resolveDemoAudioUri } from "@/lib/music/demo-catalog";
import { useLibrary } from "@/lib/music/library-context";
import type { RepeatMode, Track } from "@/lib/music/types";

type PlayerContextValue = {
  queue: Track[];
  currentIndex: number;
  currentTrack: Track | null;
  nextTrack: Track | null;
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

function safeFinite(value: number | undefined | null, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : fallback;
}

let audioModePromise: Promise<void> | null = null;
function ensureAudioMode(): Promise<void> {
  if (!audioModePromise) {
    audioModePromise = setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: "doNotMix",
      interruptionModeAndroid: "doNotMix",
    }).catch((err) => {
      audioModePromise = null;
      throw err;
    });
  }
  return audioModePromise;
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const { ready: libraryReady, tracks, recordRecent } = useLibrary();
  const [queue, setQueue] = useState<Track[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>("off");
  const [nextIndex, setNextIndex] = useState<number | null>(null);

  const playerRef = useRef<AudioPlayer | null>(null);
  const livePlayersRef = useRef<Set<AudioPlayer>>(new Set());
  const cleanupRef = useRef<(() => void) | null>(null);
  const switchReqRef = useRef(0);
  const opQueueRef = useRef<Promise<void>>(Promise.resolve());
  const userActivatedRef = useRef(false);
  const historyRef = useRef<number[]>([]);

  const stateRef = useRef({
    queue,
    currentIndex,
    nextIndex,
    playing,
    currentTime,
    duration,
    shuffle,
    repeat,
  });
  stateRef.current = {
    queue,
    currentIndex,
    nextIndex,
    playing,
    currentTime,
    duration,
    shuffle,
    repeat,
  };

  const currentTrack = queue[currentIndex] ?? null;
  const nextTrack = nextIndex != null ? (queue[nextIndex] ?? null) : null;

  const enqueueOp = useCallback(<T,>(task: () => Promise<T>): Promise<T> => {
    const nextOp = opQueueRef.current.then(task, task);
    opQueueRef.current = nextOp.then(
      () => undefined,
      () => undefined,
    );
    return nextOp;
  }, []);

  const disposeAllPlayers = useCallback(() => {
    cleanupRef.current?.();
    cleanupRef.current = null;
    playerRef.current = null;

    for (const p of livePlayersRef.current) {
      try {
        p.pause();
      } catch {
        // Ignore if already stopped
      }
      try {
        p.clearLockScreenControls();
      } catch {
        // Ignore if not active
      }
      try {
        p.remove();
      } catch {
        // Ignore if already removed
      }
    }
    livePlayersRef.current.clear();
  }, []);

  useEffect(() => {
    return () => {
      switchReqRef.current += 1;
      disposeAllPlayers();
    };
  }, [disposeAllPlayers]);

  // Sync default queue with library once loaded if the user hasn't started playback yet.
  useEffect(() => {
    if (!libraryReady || userActivatedRef.current || playerRef.current) return;
    if (tracks.length === 0) {
      stateRef.current.queue = [];
      stateRef.current.currentIndex = 0;
      setQueue([]);
      setCurrentIndex(0);
      setCurrentTime(0);
      setDuration(0);
      return;
    }
    const first = tracks[0];
    stateRef.current.queue = tracks;
    stateRef.current.currentIndex = 0;
    setQueue(tracks);
    setCurrentIndex(0);
    setCurrentTime(0);
    setDuration(first.durationSec || 0);
  }, [libraryReady, tracks]);

  const applyLockScreen = useCallback((player: AudioPlayer, track: Track) => {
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
          showNextTrack: false,
          showPreviousTrack: false,
        } as Record<string, boolean>,
      );
    } catch {
      // Lock screen controls optional in Expo Go / web
    }
  }, []);

  const handleEndedRef = useRef<() => Promise<void>>(async () => {});
  const nextRef = useRef<() => Promise<void>>(async () => {});
  const prevRef = useRef<() => Promise<void>>(async () => {});

  const performLoadAndPlay = useCallback(
    async (track: Track, autoPlay: boolean, reqId: number) => {
      if (reqId !== switchReqRef.current) return;

      disposeAllPlayers();
      setLoading(true);
      setCurrentTime(0);
      setDuration(track.durationSec || 0);

      let createdPlayer: AudioPlayer | null = null;
      try {
        await ensureAudioMode();
        if (reqId !== switchReqRef.current) return;

        const uri = track.isDemo ? await resolveDemoAudioUri(track.id) : track.uri;
        if (reqId !== switchReqRef.current) return;

        // Ensure nothing started while awaiting URI/audio mode.
        disposeAllPlayers();

        const player = createAudioPlayer(uri, { updateInterval: 250 });
        createdPlayer = player;
        livePlayersRef.current.add(player);
        playerRef.current = player;

        let endedOnce = false;
        let sawPlayback = false;

        const sub = player.addListener("playbackStatusUpdate", (status) => {
          if (reqId !== switchReqRef.current || playerRef.current !== player) return;

          const pos = safeFinite(status.currentTime, 0);
          const dur = safeFinite(status.duration, 0);
          const isNowPlaying = Boolean(status.playing);
          if (isNowPlaying) sawPlayback = true;

          setCurrentTime(pos);
          if (dur > 0) setDuration(dur);
          setPlaying(isNowPlaying);

          const reachedEnd =
            Boolean(status.didJustFinish) ||
            (sawPlayback && !isNowPlaying && dur > 0.5 && pos >= dur - 0.35);

          if (reachedEnd && !endedOnce) {
            endedOnce = true;
            void handleEndedRef.current();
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
          if (playerRef.current !== player) return;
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

        // On native Android, wait briefly until ExoPlayer finishes preparing so rapid
        // track changes can abort cleanly before calling play().
        if (Platform.OS !== "web") {
          const deadline = Date.now() + 10_000;
          while (!player.isLoaded) {
            if (reqId !== switchReqRef.current || playerRef.current !== player) {
              disposeAllPlayers();
              return;
            }
            if (player.currentStatus?.playbackState === "error" || Date.now() > deadline) {
              throw new Error("No se pudo cargar el audio.");
            }
            await new Promise((resolve) => setTimeout(resolve, 40));
          }
        }

        if (reqId !== switchReqRef.current || playerRef.current !== player) {
          disposeAllPlayers();
          return;
        }

        const loadedDur = safeFinite(player.duration, 0);
        if (loadedDur > 0) setDuration(loadedDur);

        if (autoPlay) {
          player.play();
          setPlaying(true);
          recordRecent(track.id);
          applyLockScreen(player, track);
        } else {
          setPlaying(false);
        }
      } catch {
        if (createdPlayer && livePlayersRef.current.has(createdPlayer)) {
          disposeAllPlayers();
        }
        if (reqId === switchReqRef.current) {
          setPlaying(false);
        }
      } finally {
        if (reqId === switchReqRef.current) {
          setLoading(false);
        }
      }
    },
    [applyLockScreen, disposeAllPlayers, recordRecent],
  );

  const scheduleTrackSwitch = useCallback(
    (nextQueue: Track[], nextIndex: number, autoPlay: boolean) => {
      userActivatedRef.current = true;
      const clamped = Math.max(0, Math.min(nextIndex, nextQueue.length - 1));
      const target = nextQueue[clamped];
      if (!target) return Promise.resolve();

      const reqId = ++switchReqRef.current;

      // Immediately reflect intended track in state so rapid taps show the latest selection.
      stateRef.current.queue = nextQueue;
      stateRef.current.currentIndex = clamped;
      stateRef.current.playing = autoPlay;
      stateRef.current.currentTime = 0;
      stateRef.current.duration = target.durationSec || 0;

      setQueue(nextQueue);
      setCurrentIndex(clamped);
      setCurrentTime(0);
      setDuration(target.durationSec || 0);
      setPlaying(autoPlay);
      setLoading(true);

      // Pause any currently audible player immediately rather than waiting for the queue.
      if (playerRef.current) {
        try {
          playerRef.current.pause();
        } catch {
          // Ignore
        }
      }

      return enqueueOp(() => performLoadAndPlay(target, autoPlay, reqId));
    },
    [enqueueOp, performLoadAndPlay],
  );

  const pickNextIndex = useCallback(
    (q: Track[], idx: number, shuf: boolean, rep: RepeatMode, fromEnd: boolean): number | null => {
      if (q.length === 0) return null;
      if (fromEnd && rep === "one") return idx;
      if (shuf && q.length > 1) {
        const recentWindow = new Set(historyRef.current.slice(-Math.min(q.length - 1, 6)));
        recentWindow.add(idx);
        const candidates = q
          .map((_, i) => i)
          .filter((i) => !recentWindow.has(i));
        if (candidates.length > 0) {
          return candidates[Math.floor(Math.random() * candidates.length)];
        }
        let rand = idx;
        while (rand === idx) {
          rand = Math.floor(Math.random() * q.length);
        }
        return rand;
      }
      const nextIdx = idx + 1;
      if (nextIdx >= q.length) {
        return rep === "all" ? 0 : null;
      }
      return nextIdx;
    },
    [],
  );

  useEffect(() => {
    const computed =
      repeat === "one" && queue.length > 0
        ? currentIndex
        : pickNextIndex(queue, currentIndex, shuffle, repeat, false);
    stateRef.current.nextIndex = computed;
    setNextIndex(computed);
  }, [queue, currentIndex, shuffle, repeat, pickNextIndex]);

  const next = useCallback(async () => {
    const {
      queue: q,
      currentIndex: idx,
      nextIndex: plannedIdx,
      shuffle: shuf,
      repeat: rep,
    } = stateRef.current;
    if (q.length === 0) return;

    const nextIdx =
      rep !== "one" && plannedIdx != null && plannedIdx < q.length
        ? plannedIdx
        : pickNextIndex(q, idx, shuf, rep, false);
    if (nextIdx == null) {
      await enqueueOp(async () => {
        disposeAllPlayers();
        stateRef.current.playing = false;
        stateRef.current.currentTime = 0;
        setPlaying(false);
        setCurrentTime(0);
      });
      return;
    }

    historyRef.current.push(idx);
    if (historyRef.current.length > 40) {
      historyRef.current = historyRef.current.slice(-40);
    }
    await scheduleTrackSwitch(q, nextIdx, true);
  }, [disposeAllPlayers, enqueueOp, pickNextIndex, scheduleTrackSwitch]);

  const prev = useCallback(async () => {
    const { queue: q, currentIndex: idx, shuffle: shuf, repeat: rep } = stateRef.current;
    if (q.length === 0) return;

    const livePos = safeFinite(playerRef.current?.currentTime, stateRef.current.currentTime);
    if (playerRef.current && livePos > 3) {
      await enqueueOp(async () => {
        if (!playerRef.current) return;
        await playerRef.current.seekTo(0);
        setCurrentTime(0);
      });
      return;
    }

    let prevIdx: number;
    if (shuf && historyRef.current.length > 0) {
      const popped = historyRef.current.pop()!;
      prevIdx = popped >= 0 && popped < q.length ? popped : idx > 0 ? idx - 1 : 0;
    } else if (idx > 0) {
      prevIdx = idx - 1;
    } else if (rep === "all" || q.length > 1) {
      prevIdx = q.length - 1;
    } else {
      prevIdx = 0;
    }

    await scheduleTrackSwitch(q, prevIdx, true);
  }, [enqueueOp, scheduleTrackSwitch]);

  const handleEnded = useCallback(async () => {
    const {
      queue: q,
      currentIndex: idx,
      nextIndex: plannedIdx,
      shuffle: shuf,
      repeat: rep,
    } = stateRef.current;
    if (q.length === 0) return;

    if (rep === "one" && q[idx]) {
      const activePlayer = playerRef.current;
      const reqId = switchReqRef.current;
      if (activePlayer) {
        await enqueueOp(async () => {
          if (reqId !== switchReqRef.current || playerRef.current !== activePlayer) return;
          try {
            await activePlayer.seekTo(0);
            activePlayer.play();
            setCurrentTime(0);
            setPlaying(true);
            return;
          } catch {
            // Fall back to reloading
          }
          await performLoadAndPlay(q[idx], true, reqId);
        });
        return;
      }
      await scheduleTrackSwitch(q, idx, true);
      return;
    }

    const nextIdx =
      plannedIdx != null && plannedIdx < q.length
        ? plannedIdx
        : pickNextIndex(q, idx, shuf, rep, true);
    if (nextIdx == null) {
      await enqueueOp(async () => {
        disposeAllPlayers();
        stateRef.current.playing = false;
        stateRef.current.currentTime = 0;
        setPlaying(false);
        setCurrentTime(0);
      });
      return;
    }

    historyRef.current.push(idx);
    if (historyRef.current.length > 40) {
      historyRef.current = historyRef.current.slice(-40);
    }
    await scheduleTrackSwitch(q, nextIdx, true);
  }, [enqueueOp, performLoadAndPlay, pickNextIndex, scheduleTrackSwitch]);

  nextRef.current = next;
  prevRef.current = prev;
  handleEndedRef.current = handleEnded;

  const playTracks = useCallback(
    async (list: Track[], startIndex = 0) => {
      if (list.length === 0) return;
      historyRef.current = [];
      await scheduleTrackSwitch(list, startIndex, true);
    },
    [scheduleTrackSwitch],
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
    void enqueueOp(async () => {
      const { queue: q, currentIndex: idx, playing: wasPlaying } = stateRef.current;
      const track = q[idx];
      if (!track) return;

      const p = playerRef.current;
      if (!p) {
        userActivatedRef.current = true;
        const reqId = ++switchReqRef.current;
        await performLoadAndPlay(track, true, reqId);
        return;
      }

      const isCurrentlyPlaying = Boolean(p.playing || wasPlaying);
      if (isCurrentlyPlaying) {
        p.pause();
        stateRef.current.playing = false;
        setPlaying(false);
      } else {
        p.play();
        stateRef.current.playing = true;
        setPlaying(true);
        applyLockScreen(p, track);
      }
    });
  }, [applyLockScreen, enqueueOp, performLoadAndPlay]);

  const seekTo = useCallback(
    (seconds: number) => {
      const maxDur = safeFinite(playerRef.current?.duration, stateRef.current.duration);
      const clamped = maxDur > 0 ? Math.min(maxDur, Math.max(0, seconds)) : Math.max(0, seconds);
      stateRef.current.currentTime = clamped;
      setCurrentTime(clamped);

      void enqueueOp(async () => {
        if (!playerRef.current) return;
        try {
          await playerRef.current.seekTo(clamped);
        } catch {
          // Ignore seek errors on unready stream
        }
      });
    },
    [enqueueOp],
  );

  const toggleShuffle = useCallback(() => setShuffle((prev) => !prev), []);

  const cycleRepeat = useCallback(
    () => setRepeat((prev) => (prev === "off" ? "all" : prev === "all" ? "one" : "off")),
    [],
  );

  const addToQueue = useCallback((track: Track) => {
    setQueue((prev) => {
      const nextQueue = [...prev, track];
      stateRef.current.queue = nextQueue;
      return nextQueue;
    });
  }, []);

  const removeFromQueue = useCallback(
    (index: number) => {
      const { queue: prevQueue, currentIndex: curr, playing: wasPlaying } = stateRef.current;
      if (index < 0 || index >= prevQueue.length || prevQueue.length <= 1) return;

      const nextQueue = prevQueue.filter((_, i) => i !== index);
      const nextIdx = index < curr ? curr - 1 : Math.min(curr, nextQueue.length - 1);
      historyRef.current = [];

      if (index === curr) {
        void scheduleTrackSwitch(nextQueue, nextIdx, wasPlaying);
      } else {
        stateRef.current.queue = nextQueue;
        stateRef.current.currentIndex = nextIdx;
        setQueue(nextQueue);
        setCurrentIndex(nextIdx);
      }
    },
    [scheduleTrackSwitch],
  );

  const value = useMemo<PlayerContextValue>(
    () => ({
      queue,
      currentIndex,
      currentTrack,
      nextTrack,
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
      nextTrack,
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
