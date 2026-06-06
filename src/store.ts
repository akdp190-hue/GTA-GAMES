import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile } from './types';

interface AppState {
  profile: UserProfile | null;
  favorites: string[]; // List of game IDs
  gamesViewed: number;
  lastOpenedGameId: string | null;
  setProfile: (profile: UserProfile) => void;
  toggleFavorite: (gameId: string) => void;
  recordGameView: (gameId: string) => void;
  clearProfile: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      profile: null,
      favorites: [],
      gamesViewed: 0,
      lastOpenedGameId: null,
      setProfile: (profile) => set({ profile }),
      toggleFavorite: (gameId) =>
        set((state) => ({
          favorites: state.favorites.includes(gameId)
            ? state.favorites.filter((id) => id !== gameId)
            : [...state.favorites, gameId],
        })),
      recordGameView: (gameId) =>
        set((state) => ({
          gamesViewed: state.gamesViewed + 1,
          lastOpenedGameId: gameId,
        })),
      clearProfile: () =>
        set({
          profile: null,
          favorites: [],
          gamesViewed: 0,
          lastOpenedGameId: null,
        }),
    }),
    {
      name: 'gta-cheats-storage',
    }
  )
);
