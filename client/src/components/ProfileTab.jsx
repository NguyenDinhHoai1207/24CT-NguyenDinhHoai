import React from 'react';
import { User, Shield, Database, RefreshCcw, Check, Sparkles } from 'lucide-react';

export const ProfileTab = ({ dbStatus, onResetData }) => {
  return (
    <div className="space-y-6 max-w-4xl pb-12 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-white">Tài Khoản & Cấu Hình Hệ Thống</h2>
        <p className="text-xs text-slate-400">Quản lý hồ sơ quản trị viên và trạng thái kết nối cơ sở dữ liệu</p>
      </div>

      {/* User Card */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur flex items-center gap-5">
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-xl shadow-xl">
          AD
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-lg text-white">Admin Quản Trị</h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Super Admin
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">admin@mernplatform.io</p>
          <div className="text-[11px] text-emerald-400 font-semibold mt-2 flex items-center gap-1.5">
            <Check size={14} />
            Đã xác thực và kết nối thành công
          </div>
        </div>
      </div>

      {/* Architecture & DB Settings */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur space-y-4">
        <h3 className="font-bold text-sm text-white flex items-center gap-2">
          <Database size={16} className="text-emerald-400" />
          Trạng Thái Kết Nối Backend & Cơ Sở Dữ Liệu
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs">
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/60 space-y-1">
            <span className="text-slate-500 font-semibold uppercase text-[10px]">CƠ SỞ DỮ LIỆU</span>
            <div className="font-bold text-white flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${dbStatus === 'mongodb' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              {dbStatus === 'mongodb' ? 'MongoDB (Cloud / Local Online)' : 'Local File Storage (Fallback Mode)'}
            </div>
            <p className="text-[11px] text-slate-400">Dữ liệu được lưu trữ và đồng bộ hóa an toàn.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/60 space-y-1">
            <span className="text-slate-500 font-semibold uppercase text-[10px]">API SERVER</span>
            <div className="font-bold text-white">Express.js (Port 5000)</div>
            <p className="text-[11px] text-slate-400">Endpoints: <code>/api/items</code> & <code>/api/layouts</code></p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between">
          <div>
            <div className="font-semibold text-xs text-white">Khôi phục dữ liệu mẫu ban đầu</div>
            <p className="text-[11px] text-slate-500">Đặt lại danh sách công việc và thống kê như ban đầu</p>
          </div>
          <button
            onClick={onResetData}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-rose-300 border border-rose-500/20 transition"
          >
            <RefreshCcw size={14} />
            Khôi Phục Dữ Liệu
          </button>
        </div>
      </div>
    </div>
  );
};