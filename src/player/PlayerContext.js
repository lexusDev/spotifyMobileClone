import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useAudioPlayer, useAudioPlayerStatus, setAudioModeAsync } from 'expo-audio';

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const player = useAudioPlayer(null);
  const status = useAudioPlayerStatus(player);

  const [queue, setQueue] = useState([]);
  const [index, setIndex] = useState(-1);
  const [started, setStarted] = useState(false);

  const current = index >= 0 && index < queue.length ? queue[index] : null;

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
    return () => {
      try {
        player.remove();
      } catch (e) {
        /* noop */
      }
    };
  }, [player]);

  const loadAndPlay = useCallback(
    (track) => {
      if (!track || !track.preview) return;
      try {
        player.replace(track.preview);
        player.play();
        setStarted(true);
      } catch (e) {
        /* noop */
      }
    },
    [player]
  );

  const playTrack = useCallback(
    (track, list) => {
      const list2 = list && list.length ? list : [track];
      const i = list2.findIndex((t) => t.id === track.id);
      setQueue(list2);
      setIndex(i >= 0 ? i : 0);
      loadAndPlay(track);
    },
    [loadAndPlay]
  );

  const toggle = useCallback(() => {
    if (!current) return;
    if (status.playing) player.pause();
    else {
      if (!started) loadAndPlay(current);
      else player.play();
    }
  }, [current, status.playing, player, started, loadAndPlay]);

  const next = useCallback(() => {
    if (queue.length === 0) return;
    const ni = (index + 1) % queue.length;
    setIndex(ni);
    loadAndPlay(queue[ni]);
  }, [queue, index, loadAndPlay]);

  const prev = useCallback(() => {
    if (queue.length === 0) return;
    const pi = (index - 1 + queue.length) % queue.length;
    setIndex(pi);
    loadAndPlay(queue[pi]);
  }, [queue, index, loadAndPlay]);

  const seek = useCallback(
    (seconds) => {
      try {
        player.seekTo(seconds);
      } catch (e) {
        /* noop */
      }
    },
    [player]
  );

  const stop = useCallback(() => {
    try {
      player.pause();
    } catch (e) {
      /* noop */
    }
    setStarted(false);
  }, [player]);

  // Auto-advance when a track finishes
  useEffect(() => {
    if (status.didJustFinish) {
      if (queue.length > 1) next();
      else stop();
    }
  }, [status.didJustFinish, queue.length, next, stop]);

  const value = useMemo(
    () => ({
      current,
      queue,
      status,
      playing: status.playing,
      playTrack,
      toggle,
      next,
      prev,
      seek,
      stop,
    }),
    [current, queue, status, playTrack, toggle, next, prev, seek, stop]
  );

  return (
    <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider');
  return ctx;
}