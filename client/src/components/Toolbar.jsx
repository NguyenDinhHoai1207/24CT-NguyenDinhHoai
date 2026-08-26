import React, { useState } from 'react';
import { 
  Plus, Eye, EyeOff, Save, Download, RotateCcw, 
  Monitor, Tablet, Smartphone, Palette, Check, 
  Database, RefreshCw, Undo2, Redo2, Sparkles, ChevronDown 
} from 'lucide-react';
import { THEME_PRESETS } from '../data/defaultBlocks';

export const Toolbar = ({
  isEditMode,
  setIsEditMode,
  viewport,
  setViewport,
  onSave,
  isSaving,
  onOpenAddModal,
  onOpenExportModal,
  onReset,
  onApplyTheme,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  dbStatus
}) => {
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 px-4 flex items-center justify-between sticky top-0 z-40 select-none shadow-lg">
      
      {/* Brand & Status */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
          <Sparkles size={20} />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-extrabold text-sm text-white tracking-wide">MERN EDITABLE APP</h1>
            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              v1.0
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <span className={`w-2 h-2 rounded-full ${dbStatus === 'mongodb' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            <span>{dbStatus === 'mongodb' ? 'MongoDB Online' : 'Local Storage Fallback'}</span>
          </div>
        </div>
      </div>

      {/* Center Controls: Viewport Switcher & Undo/Redo */}
      <div className="hidden md:flex items-center gap-2 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
        
        {/* Viewports */}
        <div className="flex items-center gap-1 border-r border-slate-800 pr-2">
          <button
            onClick={() => setViewport('desktop')}
            title="Xem chuẩn Desktop"
            className={`p-2 rounded-lg transition ${
              viewport === 'desktop' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Monitor size={16} />
          </button>
          <button
            onClick={() => setViewport('tablet')}
            title="Xem chuẩn Tablet"
            className={`p-2 rounded-lg transition ${
              viewport === 'tablet' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Tablet size={16} />
          </button>
          <button
            onClick={() => setViewport('mobile')}
            title="Xem chuẩn Mobile"
            className={`p-2 rounded-lg transition ${
              viewport === 'mobile' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone size={16} />
          </button>
        </div>

        {/* Undo / Redo */}
        <div className="flex items-center gap-1 pl-1">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            title="Hoàn tác (Ctrl+Z)"
            className="p-2 rounded-lg text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 transition"
          >
            <Undo2 size={16} />
          </button>
          <button
            onClick={onRedo}
            disabled={!canRedo}
            title="Làm lại (Ctrl+Y)"
            className="p-2 rounded-lg text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 transition"
          >
            <Redo2 size={16} />
          </button>
        </div>

      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2">
        
        {/* Add Block */}
        {isEditMode && (
          <button
            onClick={() => onOpenAddModal()}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/30 transition transform active:scale-95"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">Thêm Khối</span>
          </button>
        )}

        {/* Theme Palette Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowThemeMenu(!showThemeMenu)}
            title="Đổi bảng màu chủ đề"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
          >
            <Palette size={15} className="text-amber-400" />
            <span className="hidden lg:inline">Chủ Đề</span>
            <ChevronDown size={13} className="text-slate-400" />
          </button>

          {showThemeMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-700 rounded-2xl p-2 shadow-2xl z-50 animate-fade-in">
              <div className="px-3 py-2 text-[11px] font-bold uppercase text-slate-400 tracking-wider border-b border-slate-800">
                Bảng Màu Phong Cách
              </div>
              <div className="mt-1 space-y-1">
                {THEME_PRESETS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      onApplyTheme(t);
                      setShowThemeMenu(false);
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-800 text-left text-xs transition text-slate-200"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-sm"
                        style={{ backgroundColor: t.primaryColor }}
                      />
                      <span>{t.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Export Modal Trigger */}
        <button
          onClick={onOpenExportModal}
          title="Xuất mã HTML hoặc JSON"
          className="p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center gap-1.5"
        >
          <Download size={15} />
          <span className="hidden sm:inline">Xuất Code</span>
        </button>

        {/* Reset Template */}
        <button
          onClick={onReset}
          title="Khôi phục giao diện mẫu ban đầu"
          className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-800 border border-transparent hover:border-rose-500/20 transition"
        >
          <RotateCcw size={16} />
        </button>

        {/* Preview / Edit Toggle */}
        <button
          onClick={() => setIsEditMode(!isEditMode)}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
            isEditMode
              ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md'
          }`}
        >
          {isEditMode ? <Eye size={15} /> : <EyeOff size={15} />}
          <span className="hidden sm:inline">{isEditMode ? 'Xem Trước' : 'Chỉnh Sửa'}</span>
        </button>

        {/* Save to MongoDB Button */}
        <button
          onClick={onSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30 transition transform active:scale-95 disabled:opacity-50"
        >
          {isSaving ? (
            <RefreshCw size={15} className="animate-spin" />
          ) : (
            <Save size={15} />
          )}
          <span>{isSaving ? 'Đang Lưu...' : 'Lưu Giao Diện'}</span>
        </button>

      </div>
    </header>
  );
};
