import { useState } from 'react';
import { Bell, Lock, Eye, Monitor, Save } from 'lucide-react';

const Settings = () => {
  // Fake state to make it interactive
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    weekly: true
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-white">Platform Settings</h1>

      {/* 1. Appearance Section */}
      <section className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-gray-800 flex items-center gap-3">
          <Monitor className="text-indigo-400" />
          <h2 className="text-xl font-bold text-white">Appearance</h2>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-medium">Theme Preference</div>
              <div className="text-sm text-gray-500">Choose how the dashboard looks.</div>
            </div>
            <select className="bg-gray-950 border border-gray-800 text-white rounded-lg px-3 py-2 text-sm focus:border-indigo-500 outline-none">
              <option>Midnight Dark (Active)</option>
              <option>Light Mode (Disabled)</option>
              <option>System Sync</option>
            </select>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-medium">Compact Mode</div>
              <div className="text-sm text-gray-500">Decrease whitespace for higher data density.</div>
            </div>
            <Toggle />
          </div>
        </div>
      </section>

      {/* 2. Notifications Section */}
      <section className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-gray-800 flex items-center gap-3">
          <Bell className="text-indigo-400" />
          <h2 className="text-xl font-bold text-white">Notifications</h2>
        </div>
        <div className="p-6 space-y-6">
           <ToggleRow 
             label="Price Alerts" 
             desc="Get notified when watchlist stocks move +/- 5%." 
             active={notifications.push} 
             onClick={() => setNotifications({...notifications, push: !notifications.push})}
           />
           <ToggleRow 
             label="Daily Digest" 
             desc="Receive a morning summary via email." 
             active={notifications.email} 
             onClick={() => setNotifications({...notifications, email: !notifications.email})}
           />
        </div>
      </section>

      {/* 3. Privacy / API */}
      <section className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-gray-800 flex items-center gap-3">
          <Lock className="text-indigo-400" />
          <h2 className="text-xl font-bold text-white">Privacy & Security</h2>
        </div>
        <div className="p-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-300">API Key (Finnhub)</label>
            <div className="flex gap-2">
              <input 
                type="password" 
                value="**************************" 
                disabled
                className="bg-gray-950 border border-gray-800 text-gray-500 rounded-lg px-4 py-2 w-full"
              />
              <button className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 text-sm font-medium">
                Change
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">Your key is stored securely in your local environment.</p>
          </div>
        </div>
      </section>
      
      <div className="flex justify-end">
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20">
          <Save size={18} /> Save Changes
        </button>
      </div>
    </div>
  );
};

// Reusable Components for this page
const Toggle = ({ active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${active ? 'bg-indigo-600' : 'bg-gray-700'}`}
  >
    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${active ? 'translate-x-6' : 'translate-x-0'}`}></div>
  </button>
);

const ToggleRow = ({ label, desc, active, onClick }) => (
  <div className="flex items-center justify-between">
    <div>
      <div className="text-white font-medium">{label}</div>
      <div className="text-sm text-gray-500">{desc}</div>
    </div>
    <Toggle active={active} onClick={onClick} />
  </div>
);

export default Settings;