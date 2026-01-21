import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // 1. IMPORT useNavigate
import { useStockQuote, useStockHistory } from '../hooks/useStock';
import { useStore } from '../store/useStore';
import { TrendingUp, TrendingDown, ArrowLeft, Plus, Check } from 'lucide-react';
import Skeleton from '../components/UI/Skeleton';
import StockChart from '../components/Charts/StockChart';

const StockDetail = () => {
  const { symbol } = useParams();
  const navigate = useNavigate(); // 2. ACTIVATE HOOK
  const [resolution, setResolution] = useState('D');
  
  const { watchlist, addToWatchlist, removeFromWatchlist } = useStore();
  const isWatched = watchlist.includes(symbol); 

  const { data: quote, isLoading: quoteLoading } = useStockQuote(symbol);
  const { data: history, isLoading: historyLoading } = useStockHistory(symbol, resolution);

  if (quoteLoading) return <div className="max-w-7xl mx-auto p-6"><Skeleton className="h-96 w-full" /></div>;

  if (!quote || typeof quote.c === 'undefined') {
    return (
      <div className="max-w-7xl mx-auto p-6 text-center mt-20">
        <h2 className="text-2xl font-bold text-white mb-2">Stock Not Found</h2>
        {/* Fix for Error Page Back Button too */}
        <button onClick={() => navigate('/')} className="text-indigo-400 hover:text-indigo-300">
          Back to Dashboard
        </button>
      </div>
    );
  }

  const isPositive = quote.d >= 0;
  const chartColor = isPositive ? "#10b981" : "#f43f5e";

  const toggleWatchlist = () => {
    if (isWatched) {
      removeFromWatchlist(symbol);
    } else {
      addToWatchlist(symbol);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      
      {/* 3. NEW ROBUST BACK BUTTON */}
      <button 
        onClick={() => navigate('/')} 
        className="inline-flex items-center text-gray-500 hover:text-white mb-6 transition-colors cursor-pointer relative z-10"
      >
        <ArrowLeft size={16} className="mr-2" /> Back to Dashboard
      </button>

      {/* Header */}
      <div className="flex justify-between items-end mb-8 border-b border-gray-800 pb-6">
        <div>
          <div className="flex items-center gap-4">
            <h1 className="text-4xl font-bold text-white tracking-tight">{symbol}</h1>
            
            <button 
              onClick={toggleWatchlist}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold transition-all ${
                isWatched 
                  ? 'bg-gray-800 text-gray-400 hover:bg-red-500/10 hover:text-red-400 border border-gray-700'
                  : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/20'
              }`}
            >
              {isWatched ? (
                <> <Check size={16} /> Following </>
              ) : (
                <> <Plus size={16} /> Add to Watchlist </>
              )}
            </button>
          </div>
          <p className="text-gray-400 mt-1 text-lg">Real-Time Market Data</p>
        </div>

        <div className="text-right">
          <div className="text-4xl font-bold text-white">${quote.c.toFixed(2)}</div>
          <div className={`flex items-center justify-end mt-1 text-lg font-medium ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
            {isPositive ? <TrendingUp size={20} className="mr-2" /> : <TrendingDown size={20} className="mr-2" />}
            {quote.d ? quote.d.toFixed(2) : '0.00'} ({quote.dp ? quote.dp.toFixed(2) : '0.00'}%)
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8 h-[500px] flex flex-col">
        <div className="flex justify-end gap-2 mb-4">
          {['D', 'W', 'M'].map((res) => (
            <button
              key={res}
              onClick={() => setResolution(res)}
              className={`px-3 py-1 text-sm font-medium rounded-lg transition-colors ${
                resolution === res 
                  ? 'bg-indigo-600 text-white' 
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              {res === 'D' ? '30 Days' : res === 'W' ? '1 Year' : '5 Years'}
            </button>
          ))}
        </div>
        <div className="h-full w-full min-h-[300px]">
          {historyLoading ? (
            <Skeleton className="w-full h-full opacity-20" />
          ) : (
            <StockChart data={history} color={chartColor} />
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Open" value={`$${quote.o ? quote.o.toFixed(2) : 'N/A'}`} />
        <StatCard label="High" value={`$${quote.h ? quote.h.toFixed(2) : 'N/A'}`} />
        <StatCard label="Low" value={`$${quote.l ? quote.l.toFixed(2) : 'N/A'}`} />
        <StatCard label="Prev Close" value={`$${quote.pc ? quote.pc.toFixed(2) : 'N/A'}`} />
      </div>
    </div>
  );
};

const StatCard = ({ label, value }) => (
  <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl">
    <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">{label}</p>
    <p className="text-2xl font-bold text-white mt-1">{value}</p>
  </div>
);

export default StockDetail;