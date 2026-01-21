import { TrendingUp, TrendingDown } from 'lucide-react';
import { Link } from 'react-router-dom'; // Import Link

const StockCard = ({ symbol, price, change, percentChange, name }) => {
  const isPositive = change >= 0;

  return (
    // WRAP EVERYTHING IN A LINK
    <Link 
      to={`/stock/${symbol}`}
      className="block bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-indigo-500/50 hover:-translate-y-1 transition-all duration-200 group relative"
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-indigo-400 transition-colors">
            {symbol}
          </h3>
          <p className="text-xs text-gray-500 font-medium uppercase mt-1">
            {name}
          </p>
        </div>
        
        {/* Percent Pill */}
        <div className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs font-bold tracking-wide ${
          isPositive 
            ? 'bg-emerald-500/10 text-emerald-400' 
            : 'bg-rose-500/10 text-rose-400'
        }`}>
           {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
           {Math.abs(percentChange).toFixed(2)}%
        </div>
      </div>

      {/* Price Section */}
      <div className="flex flex-col">
        <span className="text-3xl font-bold text-white tracking-tight">
          ${price.toFixed(2)}
        </span>
        <span className={`text-sm font-medium mt-2 ${
          isPositive ? 'text-emerald-500' : 'text-rose-500'
        }`}>
          {isPositive ? '+' : ''}{change.toFixed(2)} Today
        </span>
      </div>
    </Link>
  );
};

export default StockCard;