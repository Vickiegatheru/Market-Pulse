const NewsCard = ({ article }) => {
  return (
    <a 
      href={article.url} 
      target="_blank" 
      rel="noopener noreferrer"
      className="flex gap-4 p-4 bg-gray-900 border border-gray-800 rounded-xl hover:bg-gray-800 transition-colors group"
    >
      {/* Image Thumbnail */}
      <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg bg-gray-800">
        {article.image ? (
          <img 
            src={article.image} 
            alt="News" 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
            onError={(e) => e.target.style.display = 'none'} // Hide if broken
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs">No Image</div>
        )}
      </div>

      {/* Text Content */}
      <div className="flex flex-col justify-between flex-1">
        <div>
          <div className="text-xs text-indigo-400 font-bold uppercase mb-1">{article.source}</div>
          <h3 className="text-white font-semibold text-sm md:text-base leading-tight line-clamp-2">
            {article.headline}
          </h3>
        </div>
        <div className="text-gray-500 text-xs mt-2">
          {new Date(article.datetime * 1000).toLocaleDateString()} • Read more
        </div>
      </div>
    </a>
  );
};

export default NewsCard;