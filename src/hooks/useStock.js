import { useQuery } from '@tanstack/react-query';
import { fetchStockQuote } from '../services/api';

// 1. Hook to fetch a single stock's data
export const useStockQuote = (symbol) => {
  return useQuery({
    queryKey: ['stock', symbol],
    queryFn: () => fetchStockQuote(symbol),
    refetchInterval: 30000, // Auto-refresh every 30 seconds
    retry: 1, 
    enabled: !!symbol, // Only fetch if we have a symbol
  });
};

// 2. Hook to fetch data for the WHOLE watchlist
// We use "useQueries" to fetch multiple API calls in parallel
import { useQueries } from '@tanstack/react-query';

export const useWatchlistData = (watchlist) => {
  return useQueries({
    queries: watchlist.map((symbol) => ({
      queryKey: ['stock', symbol],
      queryFn: async () => {
        const data = await fetchStockQuote(symbol);
        // We combine the API data with the symbol so we know which is which
        return { 
          symbol, 
          price: data.c,        // c = current price
          change: data.d,       // d = change
          percentChange: data.dp // dp = percent change
        };
      },
      refetchInterval: 30000,
    })),
  });
};
// ... existing imports
import { fetchHistoricalData } from '../services/api';

// ... existing hooks (useStockQuote, useWatchlistData)

// 3. NEW: Hook to fetch Chart Data (Candles)
export const useStockHistory = (symbol, resolution = 'D') => {
  return useQuery({
    queryKey: ['stockHistory', symbol, resolution],
    queryFn: async () => {
      // Calculate timestamps (Finnhub needs UNIX timestamps in seconds)
      const end = Math.floor(Date.now() / 1000);
      let start = end;

      // Logic to determine how far back to go based on resolution
      switch (resolution) {
        case 'D': start = end - (30 * 24 * 60 * 60); break; // Last 30 Days
        case 'W': start = end - (52 * 7 * 24 * 60 * 60); break; // Last Year
        case 'M': start = end - (5 * 365 * 24 * 60 * 60); break; // Last 5 Years
        case '1': start = end - (24 * 60 * 60); break; // Intraday (Last 24h) - Requires Premium usually, but we'll try basic
        default: start = end - (30 * 24 * 60 * 60);
      }

      const data = await fetchHistoricalData(symbol, resolution, start, end);
      
      // Format data for Recharts (Array of objects)
      if (data.s === 'no_data') return [];
      
      return data.t.map((timestamp, index) => ({
        date: new Date(timestamp * 1000).toLocaleDateString(),
        price: data.c[index], // Close price
      }));
    },
    enabled: !!symbol,
  });
};