import { useStore } from '../store/useStore';
import { useWatchlistData } from '../hooks/useStock';
import StockCard from '../components/StockCard';
import Skeleton from '../components/UI/Skeleton'; // We will build this next

const Dashboard = () => {
  // 1. Get the list of symbols from Zustand (e.g., ['AAPL', 'TSLA'])
  const { watchlist } = useStore();

  // 2. Fetch data for all of them
  const stockQueries = useWatchlistData(watchlist);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white">Market Overview</h1>
          <p className="text-gray-400 mt-1">Real-time performance of your watchlist</p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stockQueries.map((query, index) => {
          const { data, isLoading, isError } = query;
          const symbol = watchlist[index]; // Fallback if data is loading

          // Case A: Loading
          if (isLoading) {
             return <Skeleton key={symbol} className="h-40 w-full rounded-xl" />;
          }

          // Case B: Error (Stock not found or API limit)
          if (isError || !data) {
            return (
              <div key={symbol} className="p-6 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400">
                Error loading {symbol}
              </div>
            );
          }

          // Case C: Success -> Show the Card
          return (
            <StockCard 
              key={symbol}
              symbol={data.symbol}
              name={data.symbol} // Finnhub Quote API doesn't give full name, so we use Symbol for now
              price={data.price}
              change={data.change}
              percentChange={data.percentChange}
            />
          );
        })}
        
        {/* Empty State */}
        {watchlist.length === 0 && (
            <div className="col-span-full text-center py-20 text-gray-500">
                Your watchlist is empty. Search for a stock to add it!
            </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;