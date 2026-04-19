import { create } from "zustand";

interface UiState {
  compactMode: boolean;
  toggleCompactMode: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  compactMode: false,
  toggleCompactMode: () =>
    set((state) => ({ compactMode: !state.compactMode })),
}));
