import { useCallback } from "react";
import { PlayerWidget } from "@/ui/features/player/player-widget";
import { PlayerWidgetCompact } from "@/ui/features/player/player-widget-compact";
import { useUiStore } from "@/core/store/ui.store";
import {
  usePlaybackState,
  usePlayPause,
  useSkipNext,
  useSkipPrevious,
  useToggleShuffle,
  useSetRepeat,
  useSetVolume,
  useSeek,
} from "@/ui/hooks";
const REPEAT_CYCLE: Record<string, "off" | "track" | "context"> = {
  off: "context",
  context: "track",
  track: "off",
};

export function PlayerScreen() {
  const compactMode = useUiStore((s) => s.compactMode);
  const { data: playbackState, isLoading } = usePlaybackState();
  const playPause = usePlayPause();
  const skipNext = useSkipNext();
  const skipPrevious = useSkipPrevious();
  const toggleShuffle = useToggleShuffle();
  const setRepeat = useSetRepeat();
  const setVolume = useSetVolume();
  const seek = useSeek();

  const handlePlayPause = useCallback(() => {
    if (!playbackState) return;
    playPause.mutate(playbackState.is_playing);
  }, [playbackState, playPause]);

  const handleShuffleToggle = useCallback(() => {
    if (!playbackState) return;
    toggleShuffle.mutate(!playbackState.shuffle_state);
  }, [playbackState, toggleShuffle]);

  const handleRepeatToggle = useCallback(() => {
    if (!playbackState) return;
    const next = REPEAT_CYCLE[playbackState.repeat_state] ?? "off";
    setRepeat.mutate(next as "off" | "track" | "context");
  }, [playbackState, setRepeat]);

  const handleVolumeChange = useCallback(
    (volume: number) => setVolume.mutate(volume),
    [setVolume],
  );

  const handleSeek = useCallback(
    (positionMs: number) => seek.mutate(positionMs),
    [seek],
  );

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-glass-text-secondary border-t-glass-text" />
      </div>
    );
  }

  if (!playbackState) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 px-8">
        <p className="text-sm text-glass-text-secondary text-center">
          No hay dispositivo activo
        </p>
        <p className="text-xs text-glass-text-secondary/60 text-center">
          Abre Spotify en algún dispositivo para empezar
        </p>
      </div>
    );
  }

  const Widget = compactMode ? PlayerWidgetCompact : PlayerWidget;

  return (
    <Widget
      playbackState={playbackState}
      onPlayPause={handlePlayPause}
      onNext={() => skipNext.mutate()}
      onPrevious={() => skipPrevious.mutate()}
      onShuffleToggle={handleShuffleToggle}
      onRepeatToggle={handleRepeatToggle}
      onVolumeChange={handleVolumeChange}
      onSeek={handleSeek}
    />
  );
}
