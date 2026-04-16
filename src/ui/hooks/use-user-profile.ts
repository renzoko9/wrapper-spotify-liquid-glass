import { useQuery } from "@tanstack/react-query";
import SpotifyPlayerService from "@/core/services/spotify-player.service";
import { queryKeys } from "@/ui/hooks/query-keys";
import { useAuthStore } from "@/core/store/auth.store";

export function useUserProfile() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: queryKeys.user.profile,
    queryFn: () => SpotifyPlayerService.getUserProfile(),
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000,
  });
}
