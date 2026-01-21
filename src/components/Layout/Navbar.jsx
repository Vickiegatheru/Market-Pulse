import { Link } from 'react-router-dom';
import { LayoutDashboard, Search, Bell } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-[#020617] border-b border-gray-800 sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo: Clean & Minimal */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-indigo-500/10 p-2 rounded-lg group-hover:bg-indigo-500/20 transition-colors">
            <LayoutDashboard size={20} className="text-indigo-400" />
          </div>
          <span className="text-lg font-bold text-gray-100 tracking-wide">
            MarketPulse
          </span>
        </Link>

        {/* Search Bar: Blends in better */}
        <div className="hidden md:flex items-center bg-gray-900/50 border border-gray-800 rounded-full px-4 py-1.5 w-96 focus-within:border-indigo-500/50 focus-within:ring-1 focus-within:ring-indigo-500/50 transition-all">
          <Search className="w-4 h-4 text-gray-500 mr-2" />
          <input 
            type="text" 
            className="bg-transparent border-none outline-none text-sm text-gray-200 w-full placeholder-gray-600" 
            placeholder="Search stocks (e.g. NVDA)..." 
          />
        </div>
        
        {/* Right Actions */}
        <div className="flex items-center gap-4">
            <button className="text-gray-400 hover:text-white transition-colors">
                <Bell size={20} />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 border border-white/10"></div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;