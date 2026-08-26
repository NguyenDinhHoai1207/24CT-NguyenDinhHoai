import React, { useState } from 'react';
import { 
  X, Sparkles, Layers, BarChart3, Megaphone, 
  CreditCard, MessageSquareQuote, Mail, HelpCircle, 
  LayoutTemplate, Plus 
} from 'lucide-react';
import { BLOCK_TEMPLATES } from '../data/defaultBlocks';

const ICON_MAP = {
  Sparkles,
  Layers,
  BarChart3,
  Megaphone,
  CreditCard,
  MessageSquareQuote,
  Mail,
  HelpCircle,
  LayoutTemplate
};

export const AddBlockModal = ({ isOpen, onClose, onAddBlock, insertIndex = null }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  if (!isOpen) return null;

  const categories = ['All', 'Header', 'Content', 'Marketing', 'Social Proof', 'Forms', 'Footer'];

  const filteredTemplates = selectedCategory === 'All'
    ? BLOCK_TEMPLATES
    : BLOCK_TEMPLATES.filter((t) => t.category === selectedCategory);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Plus className="text-indigo-400" size={22} />
              Thêm Khối Giao Diện Mới
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Chọn mẫu khối bạn muốn chèn vào trang {insertIndex !== null ? `(Vị trí #${insertIndex + 1})` : ''}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Categories Bar */}
        <div className="px-6 py-3 border-b border-slate-800 bg-slate-950/40 flex gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-slate-800/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {cat === 'All' ? 'Tất Cả' : cat}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
          {filteredTemplates.map((template) => {
            const IconComponent = ICON_MAP[template.icon] || Sparkles;
            return (
              <div
                key={template.type}
                onClick={() => {
                  onAddBlock(template.create(), insertIndex);
                  onClose();
                }}
                className="group p-4 rounded-xl border border-slate-800 bg-slate-800/40 hover:bg-slate-800 hover:border-indigo-500/60 transition-all cursor-pointer flex gap-4 items-start shadow-sm hover:shadow-indigo-500/10 hover:shadow-lg"
              >
                <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <IconComponent size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-white group-hover:text-indigo-300 transition">
                      {template.name}
                    </h3>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                      {template.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {template.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            Đóng
          </button>
        </div>

      </div>
    </div>
  );
};
