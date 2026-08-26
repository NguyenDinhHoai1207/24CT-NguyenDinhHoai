import React from 'react';
import { 
  Sparkles, Plus, TrendingUp, CheckCircle2, Clock, 
  DollarSign, ArrowUpRight, FileText, ChevronRight, 
  Edit2, Trash2, Check, ExternalLink 
} from 'lucide-react';

export const DashboardTab = ({
  items = [],
  onNavigateTab,
  onOpenAddItem,
  onEditItem,
  onDeleteItem,
  onQuickToggleStatus
}) => {
  // Compute dynamic stats from items
  const totalCount = items.length;
  const completedCount = items.filter((it) => it.status === 'Completed').length;
  const inProgressCount = items.filter((it) => it.status === 'In Progress').length;
  const totalValue = items.reduce((sum, it) => sum + (Number(it.value) || 0), 0);

  // Compute category breakdown
  const categoryMap = {};
  items.forEach((it) => {
    const cat = it.category || 'Khác';
    categoryMap[cat] = (categoryMap[cat] || 0) + 1;
  });

  const categories = Object.keys(categoryMap).map((cat) => ({
    name: cat,
    count: categoryMap[cat],
    percent: totalCount > 0 ? Math.round((categoryMap[cat] / totalCount) * 100) : 0
  }));

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Completed</span>;
      case 'In Progress':
        return <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">In Progress</span>;
      case 'Pending':
        return <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">Pending</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-700 text-slate-300">{status}</span>;
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'Urgent':
        return <span className="text-xs font-bold text-rose-400">Urgent 🔥</span>;
      case 'High':
        return <span className="text-xs font-semibold text-amber-400">High</span>;
      case 'Medium':
        return <span className="text-xs font-medium text-slate-300">Medium</span>;
      case 'Low':
        return <span className="text-xs text-slate-400">Low</span>;
      default:
        return <span className="text-xs text-slate-400">{priority}</span>;
    }
  };

  const getCategoryColor = (index) => {
    const colors = [
      'bg-indigo-500',
      'bg-blue-500',
      'bg-cyan-500',
      'bg-emerald-500',
      'bg-purple-500'
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* 1. Hero / Welcome Gradient Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white shadow-2xl shadow-indigo-600/20">
        
        {/* Glow effect */}
        <div className="absolute -right-10 -top-10 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-10 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          {/* Tagline */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles size={14} className="text-amber-300" />
            <span>MERN STACK FULL ARCHITECTURE</span>
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight mb-3 leading-snug">
            Chào bạn khóa 24CT đến với học phần CNP-DAU
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base opacity-90 font-normal max-w-2xl mb-8 leading-relaxed">
            Ứng dụng mẫu hoàn chỉnh kết hợp sức mạnh của <strong className="font-semibold underline decoration-white/40">MongoDB</strong>, <strong className="font-semibold underline decoration-white/40">Express.js</strong>, <strong className="font-semibold underline decoration-white/40">React</strong> và <strong className="font-semibold underline decoration-white/40">Node.js</strong>.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onOpenAddItem()}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-extrabold bg-white text-slate-900 shadow-xl hover:bg-slate-100 hover:shadow-2xl transition transform hover:-translate-y-0.5 active:scale-95"
            >
              <Plus size={16} />
              <span>+ Quản lý Dữ liệu</span>
            </button>

            <button
              onClick={() => onNavigateTab('analytics')}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold bg-white/10 hover:bg-white/20 backdrop-blur border border-white/30 text-white transition transform hover:-translate-y-0.5 active:scale-95"
            >
              <TrendingUp size={16} />
              <span>📈 Xem Thống kê</span>
            </button>
          </div>
        </div>

      </div>

      {/* 2. Four Summary Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Total items */}
        <div className="p-5 rounded-3xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur shadow-sm hover:border-slate-700 transition flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-400">Tổng công việc / Mục</span>
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <FileText size={18} />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-3xl font-black text-white">{totalCount}</span>
              <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                +12%
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Tất cả dữ liệu trong hệ thống</p>
          </div>
        </div>

        {/* Card 2: Completed */}
        <div className="p-5 rounded-3xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur shadow-sm hover:border-slate-700 transition flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-400">Đã hoàn thành</span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-3xl font-black text-white">{completedCount}</span>
              <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                Tốt
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Các mục đã xử lý xong</p>
          </div>
        </div>

        {/* Card 3: In Progress */}
        <div className="p-5 rounded-3xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur shadow-sm hover:border-slate-700 transition flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-400">Đang thực hiện</span>
            <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
              <Clock size={18} />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-3xl font-black text-white">{inProgressCount}</span>
            </div>
            <p className="text-[11px] text-slate-400">Đang trong tiến trình</p>
          </div>
        </div>

        {/* Card 4: Total Value */}
        <div className="p-5 rounded-3xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur shadow-sm hover:border-slate-700 transition flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-400">Tổng giá trị</span>
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <DollarSign size={18} />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-3xl font-black text-white">
                ${totalValue.toLocaleString()}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Giá trị ngân sách ước tính</p>
          </div>
        </div>

      </div>

      {/* 3. Bottom Grid: Recent Items Table (Left) & Category Breakdown (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Recent Updated Data */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-base text-white">Dữ liệu mới cập nhật</h3>
                <p className="text-xs text-slate-400">Danh sách các bản ghi gần đây nhất</p>
              </div>
              <button
                onClick={() => onNavigateTab('crud')}
                className="flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition"
              >
                <span>Xem tất cả</span>
                <ChevronRight size={14} />
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800/80 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="pb-3 pr-4">TIÊU ĐỀ</th>
                    <th className="pb-3 px-4">DANH MỤC</th>
                    <th className="pb-3 px-4">TRẠNG THÁI</th>
                    <th className="pb-3 px-4">ĐỘ ƯU TIÊN</th>
                    <th className="pb-3 pl-4 text-right">THAO TÁC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {items.slice(0, 5).map((item) => (
                    <tr key={item._id} className="hover:bg-slate-800/30 transition group">
                      <td className="py-3.5 pr-4">
                        <div className="font-semibold text-slate-200 group-hover:text-indigo-300 transition">
                          {item.title}
                        </div>
                        {item.assignee && (
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            Phụ trách: {item.assignee}
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-slate-400 font-medium">
                        {item.category}
                      </td>

                      <td className="py-3.5 px-4">
                        {getStatusBadge(item.status)}
                      </td>

                      <td className="py-3.5 px-4">
                        {getPriorityBadge(item.priority)}
                      </td>

                      <td className="py-3.5 pl-4 text-right">
                        <div className="flex items-center justify-end gap-1.5 opacity-80 group-hover:opacity-100">
                          <button
                            onClick={() => onQuickToggleStatus(item)}
                            title="Đổi nhanh trạng thái"
                            className="p-1 text-slate-400 hover:text-emerald-400 rounded-lg hover:bg-slate-800 transition"
                          >
                            <Check size={14} />
                          </button>
                          <button
                            onClick={() => onEditItem(item)}
                            title="Chỉnh sửa bản ghi"
                            className="p-1 text-slate-400 hover:text-indigo-300 rounded-lg hover:bg-slate-800 transition"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => onDeleteItem(item._id)}
                            title="Xóa bản ghi"
                            className="p-1 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
            <span>Hiển thị {Math.min(5, items.length)} trên tổng số {items.length} mục</span>
            <button
              onClick={() => onOpenAddItem()}
              className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              <Plus size={14} />
              Thêm mục mới
            </button>
          </div>
        </div>

        {/* Right: Category Breakdown */}
        <div className="p-6 rounded-3xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-base text-white mb-1">Phân loại danh mục</h3>
            <p className="text-xs text-slate-400 mb-6">Tỷ trọng công việc theo nhóm</p>

            <div className="space-y-5">
              {categories.map((cat, idx) => (
                <div key={cat.name} className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-300">{cat.name}</span>
                    <span className="text-slate-400">{cat.count} ({cat.percent}%)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${getCategoryColor(idx)}`}
                      style={{ width: `${cat.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/60 text-center">
            <button
              onClick={() => onNavigateTab('analytics')}
              className="w-full py-2.5 text-xs font-bold bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl transition"
            >
              Xem Báo Cáo Chi Tiết
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};