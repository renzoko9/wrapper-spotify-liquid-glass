export const SPOTIFY_CONFIG = {
  CLIENT_ID: import.meta.env.VITE_SPOTIFY_CLIENT_ID as string,
  REDIRECT_URI: "http://127.0.0.1:5173/callback",
  SCOPES: [
    "user-read-playback-state",
    "user-modify-playback-state",
    "user-read-currently-playing",
    "streaming",
    "user-read-private",
    "user-read-email",
  ].join(" "),
  AUTH_URL: "https://accounts.spotify.com/authorize",
  TOKEN_URL: "https://accounts.spotify.com/api/token",
  API_BASE_URL: "https://api.spotify.com/v1",
} as const;
