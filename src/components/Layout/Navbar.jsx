import { Link } from 'react-router-dom';
import { LayoutDashboard, Search } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 border-b border-gray-700 p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-white flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <LayoutDashboard size={20} className="text-white" />
          </div>
          MarketPulse
        </Link>

        {/* Search Bar Placeholder (Functional later) */}
        <div className="relative hidden md:block w-64">
           <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-4 h-4 text-gray-400" />
          </div>
          <input 
            type="text" 
            className="block w-full p-2 pl-10 text-sm text-white bg-gray-900 border border-gray-700 rounded-lg focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400" 
            placeholder="Search stocks..." 
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;