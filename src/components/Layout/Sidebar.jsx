import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Newspaper, User, Settings } from 'lucide-react';
import { useStore } from '../../store/useStore';

const Sidebar = () => {
  const location = useLocation();
  const { watchlist } = useStore();

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-[#020617] border-r border-gray-800 overflow-y-auto hidden md:block">
      <div className="p-4 space-y-6">
        
        {/* Main Navigation */}
        <div className="space-y-1">
          <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Menu</p>
          
          <NavItem 
            to="/" 
            icon={<LayoutDashboard size={18} />} 
            label="Dashboard" 
            active={isActive('/')} 
          />
          
          <NavItem 
            to="/account" 
            icon={<User size={18} />} 
            label="Account" 
            active={isActive('/account')} 
          />
          
          {/* UPDATED: Now points to real routes */}
          <NavItem 
            to="/news" 
            icon={<Newspaper size={18} />} 
            label="News Feed" 
            active={isActive('/news')} 
          />
          
          <NavItem 
            to="/settings" 
            icon={<Settings size={18} />} 
            label="Settings" 
            active={isActive('/settings')} 
          />
        </div>

        {/* Quick Watchlist Section */}
        <div className="pt-4 border-t border-gray-800">
          <div className="flex items-center justify-between px-4 mb-2">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">My Stocks</p>
            <span className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded-full">{watchlist.length}</span>
          </div>
          
          <div className="space-y-1">
            {watchlist.map((symbol) => (
              <Link 
                key={symbol}
                to={`/stock/${symbol}`}
                className={`flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  location.pathname === `/stock/${symbol}` 
                    ? 'bg-indigo-500/10 text-indigo-400' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                {symbol}
              </Link>
            ))}
            
            {watchlist.length === 0 && (
              <div className="px-4 text-xs text-gray-600 italic">No stocks added yet.</div>
            )}
          </div>
        </div>

      </div>
    </aside>
  );
};

// Helper Component for Links
const NavItem = ({ to, icon, label, active }) => (
  <Link 
    to={to} 
    className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-all ${
      active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
        : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`}
  >
    {icon}
    {label}
  </Link>
);

export default Sidebar;