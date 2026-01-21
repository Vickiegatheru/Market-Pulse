import { useQuery } from '@tanstack/react-query'; // Import useQuery
import { useStore } from '../store/useStore';
import { useWatchlistData } from '../hooks/useStock';
import { fetchMarketNews } from '../services/api'; // Import the new API function
import StockCard from '../components/StockCard';
import NewsCard from '../components/NewsCard'; // Import the component
import Skeleton from '../components/UI/Skeleton';

const Dashboard = () => {
  const { watchlist } = useStore();
  const stockQueries = useWatchlistData(watchlist);

  // 1. Fetch News Data
  const { data: news, isLoading: newsLoading } = useQuery({
    queryKey: ['marketNews'],
    queryFn: fetchMarketNews,
    staleTime: 60000 * 5, // Cache for 5 minutes
  });

  return (
    <div className="space-y-10 max-w-7xl mx-auto px-6 py-8">
      
      {/* SECTION 1: WATCHLIST */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-6">Market Overview</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stockQueries.map((query, index) => {
            const { data, isLoading, isError } = query;
            const symbol = watchlist[index];

            if (isLoading) return <Skeleton key={symbol} className="h-40 w-full rounded-xl" />;
            
            // If error, show a safe fallback
            if (isError || !data) {
              return (
                <div key={symbol} className="p-6 bg-gray-900 border border-red-900/30 rounded-xl text-red-400">
                  Unable to load {symbol}
                </div>
              );
            }

            return (
              <StockCard 
                key={symbol}
                symbol={data.symbol}
                name={data.symbol} 
                price={data.price}
                change={data.change}
                percentChange={data.percentChange}
              />
            );
          })}
          
          {watchlist.length === 0 && (
            <div className="col-span-full text-center py-20 bg-gray-900/50 rounded-xl border border-dashed border-gray-800 text-gray-500">
                Your watchlist is empty. Search for a stock (e.g. NVDA) to add it!
            </div>
          )}
        </div>
      </div>

      {/* SECTION 2: LATEST NEWS */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6 border-l-4 border-indigo-500 pl-4">
          Latest Market News
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {newsLoading ? (
            // Loading Skeletons for News
            [1,2,3,4].map(i => <Skeleton key={i} className="h-32 w-full rounded-xl" />)
          ) : (
            // Show top 6 news articles
            news?.slice(0, 6).map((article) => (
              <NewsCard key={article.id} article={article} />
            ))
          )}
        </div>
      </div>

    </div>
  );
};

export default Dashboard;