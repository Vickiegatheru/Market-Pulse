import { useQuery } from '@tanstack/react-query';
import { fetchMarketNews } from '../services/api';
import NewsCard from '../components/NewsCard';
import Skeleton from '../components/UI/Skeleton';
import { Newspaper } from 'lucide-react';

const NewsFeed = () => {
  const { data: news, isLoading } = useQuery({
    queryKey: ['marketNewsFull'],
    queryFn: fetchMarketNews,
    staleTime: 60000 * 5, // 5 minutes
  });

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-gray-800 pb-6">
        <div className="p-3 bg-indigo-500/10 rounded-xl">
          <Newspaper size={32} className="text-indigo-400" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Global Market News</h1>
          <p className="text-gray-400 mt-1">Breaking headlines from top financial sources</p>
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          // Show 9 skeletons while loading
          [...Array(9)].map((_, i) => <Skeleton key={i} className="h-64 w-full rounded-xl" />)
        ) : (
          news?.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))
        )}
      </div>
      
      {!isLoading && news?.length === 0 && (
         <div className="text-center text-gray-500 py-20">No news available at the moment.</div>
      )}
    </div>
  );
};

export default NewsFeed;