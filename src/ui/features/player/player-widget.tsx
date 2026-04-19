import type { SpotifyPlaybackState } from "@/core/dto/spotify.dto";
import { Icon } from "@/ui/components/atoms/icon";
import { ProgressBar } from "@/ui/components/atoms/progress-bar";
import { PlaybackControls } from "@/ui/components/molecules/playback-controls";
import { TrackInfo } from "@/ui/components/molecules/track-info";
import { VolumeControl } from "@/ui/components/molecules/volume-control";

interface PlayerWidgetProps {
  playbackState: SpotifyPlaybackState;
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onShuffleToggle: () => void;
  onRepeatToggle: () => void;
  onVolumeChange: (volume: number) => void;
  onSeek: (positionMs: number) => void;
}

function formatTime(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function PlayerWidget({
  playbackState,
  onPlayPause,
  onNext,
  onPrevious,
  onShuffleToggle,
  onRepeatToggle,
  onVolumeChange,
  onSeek,
}: PlayerWidgetProps) {
  const { item, is_playing, progress_ms, shuffle_state, repeat_state, device } =
    playbackState;
  const durationMs = item?.duration_ms ?? 0;
  const currentMs = progress_ms ?? 0;
  const albumArt = item?.album.images[0]?.url;
  const artistNames = item?.artists.map((a) => a.name).join(", ") ?? "";
  const volume = device.volume_percent ?? 50;

  return (
    <div className="flex h-full flex-col">
      {/* Album art + ambient glow */}
      <div className="relative z-10 px-6 pt-1 pb-4">
        <div className="relative aspect-square w-full">
          <div className="album-glow" />
          {albumArt ? (
            <img
              src={albumArt}
              alt={item?.album.name}
              className="relative h-full w-full rounded-[20px] object-cover shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
              draggable={false}
            />
          ) : (
            <div className="relative flex h-full w-full items-center justify-center rounded-[20px] bg-white/5">
              <Icon name="spotify" size={48} className="text-white/20" />
            </div>
          )}
        </div>
      </div>

      <TrackInfo name={item?.name ?? "Sin reproducir"} artists={artistNames} />

      {/* Progress */}
      <div className="relative z-10 flex flex-col gap-1.5 px-7 py-2">
        <ProgressBar value={currentMs} max={durationMs} onChange={onSeek} />
        <div className="flex items-center justify-between">
          <span className="text-[12px] text-[#ffffff60]">
            {formatTime(currentMs)}
          </span>
          <span className="text-[12px] text-[#ffffff60]">
            {formatTime(durationMs)}
          </span>
        </div>
      </div>

      <PlaybackControls
        isPlaying={is_playing}
        shuffleState={shuffle_state}
        repeatState={repeat_state}
        onPlayPause={onPlayPause}
        onNext={onNext}
        onPrevious={onPrevious}
        onShuffleToggle={onShuffleToggle}
        onRepeatToggle={onRepeatToggle}
      />

      <VolumeControl volume={volume} onVolumeChange={onVolumeChange} />
    </div>
  );
}
