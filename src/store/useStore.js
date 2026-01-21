import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// The error happened because "export const useStore" was missing or incorrect.
export const useStore = create(
  persist(
    (set) => ({
      // Default stocks to show on first load
      watchlist: ['AAPL', 'TSLA', 'NVDA', 'MSFT'], 

      // Action: Add a stock
      addToWatchlist: (symbol) => set((state) => {
        const upperSymbol = symbol.toUpperCase();
        if (state.watchlist.includes(upperSymbol)) return state; // No duplicates
        return { watchlist: [...state.watchlist, upperSymbol] };
      }),

      // Action: Remove a stock
      removeFromWatchlist: (symbol) => set((state) => ({
        watchlist: state.watchlist.filter((s) => s !== symbol)
      })),
    }),
    {
      name: 'market-pulse-storage', // Key in localStorage
    }
  )
);