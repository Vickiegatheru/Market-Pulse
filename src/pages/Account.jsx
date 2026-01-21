import { User, CreditCard, Shield, Bell } from 'lucide-react';

const Account = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-white">Account Settings</h1>

      {/* Profile Card */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 flex items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-3xl font-bold text-white border-4 border-gray-900 shadow-xl">
          JD
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">John Doe</h2>
          <p className="text-gray-400">Pro Member • Joined Jan 2024</p>
          <div className="flex gap-2 mt-3">
             <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-full border border-emerald-500/20">Active</span>
             <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-bold rounded-full border border-blue-500/20">Plan: Premium</span>
          </div>
        </div>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SettingCard 
          icon={<CreditCard className="text-indigo-400" />} 
          title="Subscription & Billing" 
          desc="Manage your premium plan and payment methods."
        />
        <SettingCard 
          icon={<Shield className="text-emerald-400" />} 
          title="Security & Login" 
          desc="Update your password and 2FA settings."
        />
        <SettingCard 
          icon={<Bell className="text-amber-400" />} 
          title="Notifications" 
          desc="Customize your price alerts and news digest."
        />
        <SettingCard 
          icon={<User className="text-pink-400" />} 
          title="Profile Details" 
          desc="Update your personal information."
        />
      </div>
    </div>
  );
};

const SettingCard = ({ icon, title, desc }) => (
  <button className="flex items-start gap-4 p-6 bg-gray-900 border border-gray-800 rounded-xl hover:bg-gray-800 hover:border-indigo-500/30 transition-all text-left group">
    <div className="p-3 bg-gray-950 rounded-lg group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <div>
      <h3 className="text-white font-semibold group-hover:text-indigo-400 transition-colors">{title}</h3>
      <p className="text-gray-500 text-sm mt-1 leading-relaxed">{desc}</p>
    </div>
  </button>
);

export default Account;