import { SPOTIFY_CONFIG } from "@/core/config/spotify.config";
import { SPOTIFY_ENDPOINTS } from "@/core/constants/endpoints";
import type {
  SpotifyPlaybackState,
  SpotifyUserProfile,
} from "@/core/dto/spotify.dto";
import SpotifyAuthService from "@/core/services/spotify-auth.service";

class SpotifyPlayerService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
  ): Promise<T> {
    if (SpotifyAuthService.isTokenExpired()) {
      const refreshToken = SpotifyAuthService.getRefreshToken();
      if (!refreshToken) throw new Error("No refresh token available");
      await SpotifyAuthService.refreshAccessToken(refreshToken);
    }

    const token = SpotifyAuthService.getAccessToken();
    if (!token) throw new Error("No access token available");

    const response = await fetch(
      `${SPOTIFY_CONFIG.API_BASE_URL}${endpoint}`,
      {
        ...options,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          ...options.headers,
        },
      },
    );

    if (response.status === 204) return undefined as T;
    if (!response.ok) {
      throw new Error(`Spotify API error: ${response.status}`);
    }

    return response.json();
  }

  getPlaybackState(): Promise<SpotifyPlaybackState | undefined> {
    return this.request<SpotifyPlaybackState | undefined>(
      SPOTIFY_ENDPOINTS.PLAYER,
    );
  }

  getUserProfile(): Promise<SpotifyUserProfile> {
    return this.request<SpotifyUserProfile>(SPOTIFY_ENDPOINTS.ME);
  }

  play(): Promise<void> {
    return this.request(SPOTIFY_ENDPOINTS.PLAY, { method: "PUT" });
  }

  pause(): Promise<void> {
    return this.request(SPOTIFY_ENDPOINTS.PAUSE, { method: "PUT" });
  }

  next(): Promise<void> {
    return this.request(SPOTIFY_ENDPOINTS.NEXT, { method: "POST" });
  }

  previous(): Promise<void> {
    return this.request(SPOTIFY_ENDPOINTS.PREVIOUS, { method: "POST" });
  }

  setVolume(volumePercent: number): Promise<void> {
    return this.request(
      `${SPOTIFY_ENDPOINTS.VOLUME}?volume_percent=${volumePercent}`,
      { method: "PUT" },
    );
  }

  toggleShuffle(state: boolean): Promise<void> {
    return this.request(
      `${SPOTIFY_ENDPOINTS.SHUFFLE}?state=${state}`,
      { method: "PUT" },
    );
  }

  setRepeatMode(state: "off" | "track" | "context"): Promise<void> {
    return this.request(
      `${SPOTIFY_ENDPOINTS.REPEAT}?state=${state}`,
      { method: "PUT" },
    );
  }

  seek(positionMs: number): Promise<void> {
    return this.request(
      `${SPOTIFY_ENDPOINTS.SEEK}?position_ms=${positionMs}`,
      { method: "PUT" },
    );
  }
}

export default new SpotifyPlayerService();
