import axios from 'axios';

// REPLACE 'ct8...' WITH YOUR REAL KEY FROM FINNHUB
const API_KEY = 'd5of4nhr01qjast6c8agd5of4nhr01qjast6c8b0';
const BASE_URL = 'https://finnhub.io/api/v1';

// 1. Create the Axios Instance
export const api = axios.create({
  baseURL: BASE_URL,
  params: {
    token: API_KEY, // This attaches your key to every request
  },
});

// 2. EXPORT the specific function "fetchStockQuote"
// The error happened because this "export" keyword was missing or the function wasn't defined.
export const fetchStockQuote = async (symbol) => {
  const response = await api.get('/quote', { params: { symbol } });
  return response.data;
};

// 3. Export Search function
export const fetchStockSearch = async (query) => {
  if (!query) return [];
  const response = await api.get('/search', { params: { q: query } });
  return response.data.result;
};

// 4. Export Candles function (History)
export const fetchHistoricalData = async (symbol, resolution = 'D', from, to) => {
  const response = await api.get('/stock/candle', {
    params: { symbol, resolution, from, to },
  });
  return response.data;
};
// ... existing exports (fetchStockQuote, fetchHistoricalData, etc.)

// NEW: Fetch general market news
export const fetchMarketNews = async () => {
  const response = await api.get('/news?category=general&minId=10');
  return response.data; // Returns an array of news articles
};