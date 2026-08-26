import React from 'react';
import { 
  BarChart2, PieChart, TrendingUp, CheckCircle, 
  DollarSign, Activity, Calendar, ShieldCheck 
} from 'lucide-react';

export const AnalyticsTab = ({ items = [] }) => {
  const totalCount = items.length;
  const completedCount = items.filter((it) => it.status === 'Completed').length;
  const inProgressCount = items.filter((it) => it.status === 'In Progress').length;
  const pendingCount = items.filter((it) => it.status === 'Pending').length;
  const totalValue = items.reduce((sum, it) => sum + (Number(it.value) || 0), 0);
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const categoryMap = {};
  items.forEach((it) => {
    const cat = it.category || 'Khác';
    categoryMap[cat] = (categoryMap[cat] || 0) + (Number(it.value) || 0);
  });

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-white">Thống Kê & Báo Cáo Chi Tiết</h2>
        <p className="text-xs text-slate-400">Phân tích hiệu suất thực hiện, ngân sách và trạng thái các mục trong MERN App</p>
      </div>

      {/* Top Metric Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-6 rounded-3xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
          <div>
            <div className="text-2xl font-black text-white">{completionRate}%</div>
            <div className="text-xs text-slate-400 font-medium">Tỷ lệ hoàn thành công việc</div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
            <DollarSign size={24} />
          </div>
          <div>
            <div className="text-2xl font-black text-white">${totalValue.toLocaleString()}</div>
            <div className="text-xs text-slate-400 font-medium">Tổng ngân sách các dự án</div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
            <Activity size={24} />
          </div>
          <div>
            <div className="text-2xl font-black text-white">{totalCount} Bản Ghi</div>
            <div className="text-xs text-slate-400 font-medium">Đang theo dõi trong hệ thống</div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Status Distribution */}
        <div className="p-6 rounded-3xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur space-y-4">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <PieChart size={18} className="text-indigo-400" />
            Phân Bố Trạng Thái Công Việc
          </h3>
          
          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-emerald-400">Đã hoàn thành (Completed)</span>
                <span className="text-slate-300">{completedCount} mục ({totalCount > 0 ? Math.round((completedCount/totalCount)*100) : 0}%)</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${totalCount > 0 ? (completedCount/totalCount)*100 : 0}%` }} />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-blue-400">Đang thực hiện (In Progress)</span>
                <span className="text-slate-300">{inProgressCount} mục ({totalCount > 0 ? Math.round((inProgressCount/totalCount)*100) : 0}%)</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: `${totalCount > 0 ? (inProgressCount/totalCount)*100 : 0}%` }} />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-amber-400">Chờ xử lý (Pending)</span>
                <span className="text-slate-300">{pendingCount} mục ({totalCount > 0 ? Math.round((pendingCount/totalCount)*100) : 0}%)</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: `${totalCount > 0 ? (pendingCount/totalCount)*100 : 0}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Budget Allocation by Category */}
        <div className="p-6 rounded-3xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur space-y-4">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <BarChart2 size={18} className="text-purple-400" />
            Phân Bổ Ngân Sách Theo Nhóm
          </h3>

          <div className="space-y-3 pt-2">
            {Object.keys(categoryMap).map((cat) => {
              const val = categoryMap[cat];
              const pct = totalValue > 0 ? Math.round((val / totalValue) * 100) : 0;
              return (
                <div key={cat} className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-slate-800/60">
                  <div>
                    <span className="font-semibold text-xs text-white">{cat}</span>
                    <span className="text-[10px] text-slate-500 block">{pct}% tổng ngân sách</span>
                  </div>
                  <span className="font-bold font-mono text-sm text-indigo-400">
                    ${val.toLocaleString()}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};