import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './pages/Dashboard';
import StockDetail from './pages/StockDetail';
import Account from './pages/Account';
// 1. IMPORT NEW PAGES
import NewsFeed from './pages/NewsFeed';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen bg-[#020617] text-white flex flex-col">
          <Navbar />
          <div className="flex flex-1">
            <Sidebar />
            <main className="flex-1 md:ml-64 p-6 overflow-hidden">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/stock/:symbol" element={<StockDetail />} />
                <Route path="/account" element={<Account />} />
                {/* 2. ADD NEW ROUTES */}
                <Route path="/news" element={<NewsFeed />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
          </div>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;