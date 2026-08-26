import React, { useState } from 'react';
import { 
  Search, Plus, Filter, Download, Trash2, Edit2, 
  CheckCircle2, Clock, AlertCircle, ArrowUpDown, 
  Check, X, RefreshCw, FileSpreadsheet, DollarSign 
} from 'lucide-react';

export const CrudTab = ({
  items = [],
  onOpenAddItem,
  onEditItem,
  onDeleteItem,
  onQuickToggleStatus,
  onResetItems,
  isLoading
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedIds, setSelectedIds] = useState([]);

  const categories = ['All', 'Development', 'Design', 'Marketing', 'Research', 'General'];

  const formatCreatedAt = (createdAt) => {
    if (!createdAt) return '—';
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZone: 'Asia/Ho_Chi_Minh'
    }).format(new Date(createdAt));
  };
  const statuses = ['All', 'Completed', 'In Progress', 'Pending'];

  // Filter items
  const filteredItems = items.filter((it) => {
    const matchesSearch = it.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (it.assignee && it.assignee.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (it.description && it.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || it.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || it.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(filteredItems.map((it) => it._id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleToggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((itId) => itId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Bạn có chắc muốn xóa ${selectedIds.length} mục đã chọn?`)) {
      selectedIds.forEach((id) => onDeleteItem(id));
      setSelectedIds([]);
    }
  };

  const handleExportCSV = () => {
    const headers = ['ID,Tiêu Đề,Danh Mục,Trạng Thái,Độ Ưu Tiên,Giá Trị ($),Người Phụ Trách,Hạn Chót'];
    const rows = filteredItems.map((it) => 
      `"${it._id}","${it.title.replace(/"/g, '""')}","${it.category}","${it.status}","${it.priority}",${it.value || 0},"${it.assignee || ''}","${it.dueDate || ''}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `mern_items_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Quản Lý Dữ Liệu (MERN CRUD)</h2>
          <p className="text-xs text-slate-400">Thêm, sửa, xóa và lọc các bản ghi trực tiếp trong MongoDB</p>
        </div>

        <div className="flex items-center gap-2">
          {selectedIds.length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/30 transition"
            >
              <Trash2 size={14} />
              <span>Xóa ({selectedIds.length})</span>
            </button>
          )}

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
          >
            <Download size={14} />
            <span>Xuất CSV</span>
          </button>

          <button
            onClick={onResetItems}
            title="Khôi phục dữ liệu mẫu"
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition"
          >
            <RefreshCw size={14} />
          </button>

          <button
            onClick={() => onOpenAddItem()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md shadow-indigo-600/30 transition transform active:scale-95"
          >
            <Plus size={16} />
            <span>Thêm Mục Mới</span>
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="p-4 rounded-2xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur flex flex-col md:flex-row items-center gap-3 justify-between">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Tìm kiếm công việc, mô tả, người phụ trách..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#090d16] border border-slate-700/80 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Category Filter */}
          <div className="flex items-center gap-1">
            <span className="text-xs text-slate-400 font-medium hidden sm:inline">Nhóm:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#090d16] border border-slate-700/80 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c === 'All' ? 'Tất cả danh mục' : c}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1">
            <span className="text-xs text-slate-400 font-medium hidden sm:inline">Trạng thái:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-[#090d16] border border-slate-700/80 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>{s === 'All' ? 'Tất cả trạng thái' : s}</option>
              ))}
            </select>
          </div>
        </div>

      </div>

      {/* Main CRUD Table */}
      <div className="rounded-3xl bg-[#0f172a]/70 border border-slate-800/80 backdrop-blur overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800/80 bg-[#090d16]/40 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 w-10">
                  <input
                    type="checkbox"
                    checked={filteredItems.length > 0 && selectedIds.length === filteredItems.length}
                    onChange={handleSelectAll}
                    className="rounded border-slate-700 text-indigo-600 focus:ring-0 cursor-pointer"
                  />
                </th>
                <th className="py-3.5 pr-4">TIÊU ĐỀ & MÔ TẢ</th>
                <th className="py-3.5 px-4">DANH MỤC</th>
                <th className="py-3.5 px-4">TRẠNG THÁI</th>
                <th className="py-3.5 px-4">ĐỘ ƯU TIÊN</th>
                <th className="py-3.5 px-4">GIÁ TRỊ ($)</th>
                <th className="py-3.5 px-4">PHỤ TRÁCH</th>
                <th className="py-3.5 px-4">NGÀY TẠO</th>
                <th className="py-3.5 pl-4 text-right">THAO TÁC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-500">
                    Không tìm thấy bản ghi nào phù hợp.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-800/30 transition group">
                    <td className="py-4 px-4">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(item._id)}
                        onChange={() => handleToggleSelect(item._id)}
                        className="rounded border-slate-700 text-indigo-600 focus:ring-0 cursor-pointer"
                      />
                    </td>

                    <td className="py-4 pr-4 max-w-xs">
                      <div className="font-semibold text-slate-100 group-hover:text-indigo-300 transition text-sm">
                        {item.title}
                      </div>
                      {item.description && (
                        <p className="text-xs text-slate-400 line-clamp-1 mt-0.5 font-normal">
                          {item.description}
                        </p>
                      )}
                    </td>

                    <td className="py-4 px-4 text-slate-300 font-medium">
                      {item.category}
                    </td>

                    <td className="py-4 px-4">
                      {getStatusBadge(item.status)}
                    </td>

                    <td className="py-4 px-4">
                      <span className={`font-semibold ${
                        item.priority === 'Urgent' ? 'text-rose-400' :
                        item.priority === 'High' ? 'text-amber-400' :
                        item.priority === 'Medium' ? 'text-slate-300' : 'text-slate-400'
                      }`}>
                        {item.priority}
                      </span>
                    </td>

                    <td className="py-4 px-4 font-mono font-bold text-slate-200">
                      ${(Number(item.value) || 0).toLocaleString()}
                    </td>

                    <td className="py-4 px-4 text-slate-400">
                      {item.assignee || '—'}
                    </td>

                    <td className="py-4 px-4 text-slate-400 whitespace-nowrap">
                      {formatCreatedAt(item.createdAt)}
                    </td>

                    <td className="py-4 pl-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onQuickToggleStatus(item)}
                          title="Chuyển trạng thái"
                          className="p-1.5 text-slate-400 hover:text-emerald-400 rounded-lg hover:bg-slate-800 transition"
                        >
                          <Check size={15} />
                        </button>
                        <button
                          onClick={() => onEditItem(item)}
                          title="Sửa bản ghi"
                          className="p-1.5 text-slate-400 hover:text-indigo-300 rounded-lg hover:bg-slate-800 transition"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          onClick={() => onDeleteItem(item._id)}
                          title="Xóa"
                          className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer info */}
        <div className="p-4 bg-[#090d16]/30 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
          <span>Tổng cộng: {filteredItems.length} bản ghi</span>
          <span>Dữ liệu đồng bộ tự động với MongoDB Express Backend</span>
        </div>
      </div>

    </div>
  );
};