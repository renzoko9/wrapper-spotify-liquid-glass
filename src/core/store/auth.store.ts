import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { SpotifyUserProfile } from "@/core/dto/spotify.dto";

interface AuthState {
  user: SpotifyUserProfile | null;
  isAuthenticated: boolean;
  setUser: (user: SpotifyUserProfile) => void;
  setAuthenticated: (value: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: true }),
      setAuthenticated: (value) => set({ isAuthenticated: value }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: "spotify-auth-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
