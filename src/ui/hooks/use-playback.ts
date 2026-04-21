import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import SpotifyPlayerService from "@/core/services/spotify-player.service";
import { queryKeys } from "@/ui/hooks/query-keys";
import { useAuthStore } from "@/core/store/auth.store";

export function usePlaybackState() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: queryKeys.playback.state,
    queryFn: () => SpotifyPlayerService.getPlaybackState(),
    refetchInterval: 3000,
    enabled: isAuthenticated,
  });
}

export function usePlayPause() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (isPlaying: boolean) => {
      if (isPlaying) {
        await SpotifyPlayerService.pause();
      } else {
        await SpotifyPlayerService.play();
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.playback.state });
    },
  });
}

export function useSkipNext() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => SpotifyPlayerService.next(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.playback.state });
    },
  });
}

export function useSkipPrevious() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => SpotifyPlayerService.previous(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.playback.state });
    },
  });
}

export function useSetVolume() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (volume: number) => SpotifyPlayerService.setVolume(volume),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.playback.state });
    },
  });
}

export function useToggleShuffle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (state: boolean) => SpotifyPlayerService.toggleShuffle(state),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.playback.state });
    },
  });
}

export function useSetRepeat() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (state: "off" | "track" | "context") =>
      SpotifyPlayerService.setRepeatMode(state),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.playback.state });
    },
  });
}

export function useSeek() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (positionMs: number) => SpotifyPlayerService.seek(positionMs),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.playback.state });
    },
  });
}
