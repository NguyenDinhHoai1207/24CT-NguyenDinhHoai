import React from 'react';
import { Sun, Moon, LogIn, LogOut, Sparkles, UserPlus } from 'lucide-react';

export const Header = ({ isDarkMode, setIsDarkMode, onOpenAuth, userEmail, onLogout }) => {
  return (
    <header className="h-16 px-8 flex items-center justify-between border-b border-slate-800/80 bg-[#090d16]/80 backdrop-blur sticky top-0 z-20">
      
      {/* Version Tag */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-xs font-semibold text-slate-300 shadow-sm">
          <Sparkles size={14} className="text-purple-400" />
          <span>MERN App v1.0</span>
        </div>
      </div>

      {/* Right Controls: Dark Mode Toggle & Auth Buttons */}
      <div className="flex items-center gap-3">
        {/* Dark/Light mode toggle */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          title={isDarkMode ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối'}
          className="p-2 rounded-xl text-amber-400 hover:text-amber-300 hover:bg-slate-800/60 transition"
        >
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {userEmail ? (
          <>
            <span className="text-xs font-semibold text-slate-300">{userEmail}</span>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-xl transition"
            >
              <LogOut size={15} />
              <span>Đăng xuất</span>
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => onOpenAuth('login')}
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-xl transition"
            >
              <LogIn size={15} />
              <span>Đăng nhập</span>
            </button>
            <button
              onClick={() => onOpenAuth('register')}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl shadow-md shadow-indigo-600/30 transition transform active:scale-95"
            >
              <UserPlus size={14} />
              <span>Đăng ký</span>
            </button>
          </>
        )}
      </div>

    </header>
  );
};