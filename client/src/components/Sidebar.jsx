import React from 'react';
import { 
  LayoutDashboard, CheckSquare, BarChart2, User, 
  Layers, Database, Server, Code2 
} from 'lucide-react';

export const Sidebar = ({ currentTab, setCurrentTab, dbStatus }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Bảng điều khiển', icon: LayoutDashboard },
    { id: 'crud', label: 'Quản lý Dữ liệu (CRUD)', icon: CheckSquare },
    { id: 'analytics', label: 'Thống kê & Báo cáo', icon: BarChart2 },
    { id: 'profile', label: 'Tài khoản & Hồ sơ', icon: User }
  ];

  return (
    <aside className="w-64 bg-[#090d16] border-r border-slate-800/80 flex flex-col justify-between select-none h-screen flex-shrink-0 z-30">
      
      {/* Top Logo Section */}
      <div>
        <div className="h-16 px-6 flex items-center gap-3 border-b border-slate-800/60">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <Layers size={20} />
          </div>
          <div>
            <div className="font-extrabold text-sm tracking-wider text-white">MERN STACK</div>
            <div className="text-[10px] tracking-widest font-semibold text-slate-400 uppercase -mt-0.5">APP PLATFORM</div>
          </div>
        </div>

        {/* Menu Navigation */}
        <div className="p-4">
          <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            MENU CHÍNH
          </div>

          <nav className="space-y-1.5 mt-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-xs font-semibold transition-all text-left ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <Icon size={18} className={isActive ? 'text-white' : 'text-slate-400'} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Bottom Stack Status Badges */}
      <div className="p-4 border-t border-slate-800/60 space-y-2 bg-[#060911]/40">
        <div className="flex items-center justify-between text-xs px-2 py-1">
          <span className="flex items-center gap-2 text-slate-400">
            <Database size={14} className="text-emerald-400" />
            Database
          </span>
          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
            dbStatus === 'mongodb' 
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
              : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
          }`}>
            {dbStatus === 'mongodb' ? 'MongoDB' : 'Fallback File'}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs px-2 py-1">
          <span className="flex items-center gap-2 text-slate-400">
            <Server size={14} className="text-indigo-400" />
            Backend
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            Express / Node
          </span>
        </div>

        <div className="flex items-center justify-between text-xs px-2 py-1">
          <span className="flex items-center gap-2 text-slate-400">
            <Code2 size={14} className="text-cyan-400" />
            Frontend
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            React + Vite
          </span>
        </div>
      </div>

    </aside>
  );
};