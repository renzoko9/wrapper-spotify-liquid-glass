import type { SpotifyPlaybackState } from "@/core/dto/spotify.dto";
import { Icon } from "@/ui/components/atoms/icon";
import { ProgressBar } from "@/ui/components/atoms/progress-bar";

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
  const repeatIcon = repeat_state === "track" ? "repeat-one" : "repeat-off";
  const volume = device.volume_percent ?? 50;

  return (
    <div className="flex h-full flex-col">
      {/* Album art blurred background */}
      {albumArt && (
        <div
          className="album-bg"
          style={{ backgroundImage: `url(${albumArt})` }}
        />
      )}

      {/* Album art + ambient glow */}
      <div className="relative z-10 flex justify-center px-6 pt-1 pb-4">
        <div className="relative">
          <div className="album-glow" />
          {albumArt ? (
            <img
              src={albumArt}
              alt={item?.album.name}
              className="relative h-[208px] w-[208px] rounded-[20px] object-cover shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
              draggable={false}
            />
          ) : (
            <div className="relative flex h-[208px] w-[208px] items-center justify-center rounded-[20px] bg-white/5">
              <Icon name="spotify" size={48} className="text-white/20" />
            </div>
          )}
        </div>
      </div>

      {/* Track info */}
      <div className="relative z-10 px-7 pb-3 text-center">
        <p className="truncate text-base font-semibold text-[#ffffffe8]">
          {item?.name ?? "Sin reproducir"}
        </p>
        <p className="mt-0.5 truncate text-[13px] text-[#ffffffa0]">
          {artistNames}
        </p>
      </div>

      {/* Progress */}
      <div className="relative z-10 flex flex-col gap-[6px] px-7 pt-3">
        <ProgressBar value={currentMs} max={durationMs} onChange={onSeek} />
        <div className="flex justify-between text-[10px] text-[#ffffff60]">
          <span>{formatTime(currentMs)}</span>
          <span>{formatTime(durationMs)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="relative z-10 flex items-center justify-between px-7 py-1">
        <button
          onClick={onShuffleToggle}
          className={`transition-all duration-200 ${shuffle_state ? "text-glass-accent" : "text-[#ffffff50] hover:text-[#ffffffd0]"}`}
        >
          <Icon name="shuffle" size={18} />
        </button>

        <button
          onClick={onPrevious}
          className="text-[#ffffffe8] transition-all duration-200 hover:scale-110 active:scale-95"
        >
          <Icon name="skip-previous" size={24} />
        </button>

        <button
          onClick={onPlayPause}
          className="glass-pill flex h-14 w-14 items-center justify-center rounded-full shadow-[0_6px_20px_rgba(0,0,0,0.15)] transition-all duration-200 hover:scale-105 active:scale-95"
        >
          <Icon name={is_playing ? "pause" : "play"} size={28} />
        </button>

        <button
          onClick={onNext}
          className="text-[#ffffffe8] transition-all duration-200 hover:scale-110 active:scale-95"
        >
          <Icon name="skip-next" size={24} />
        </button>

        <button
          onClick={onRepeatToggle}
          className={`transition-all duration-200 ${repeat_state !== "off" ? "text-glass-accent" : "text-[#ffffff50] hover:text-[#ffffffd0]"}`}
        >
          <Icon name={repeatIcon} size={18} />
        </button>
      </div>

      {/* Volume */}
      <div className="relative z-10 flex items-center gap-[10px] px-7 pb-5 pt-1">
        <button
          onClick={() => onVolumeChange(volume === 0 ? 50 : 0)}
          className="text-[#ffffff60] transition-colors hover:text-[#ffffffd0]"
        >
          <Icon name={volume === 0 ? "volume-off" : "volume"} size={15} />
        </button>
        <div className="flex-1">
          <ProgressBar value={volume} max={100} onChange={onVolumeChange} />
        </div>
      </div>
    </div>
  );
}
