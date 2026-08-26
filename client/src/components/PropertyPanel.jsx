import React, { useState } from 'react';
import { 
  X, Palette, Type, Sliders, Image, Link, 
  Trash2, Plus, MoveUp, MoveDown, Layers, AlignLeft, AlignCenter, AlignRight 
} from 'lucide-react';

export const PropertyPanel = ({
  block,
  onUpdateBlock,
  onClose,
  onDeleteBlock,
  onMoveUp,
  onMoveDown
}) => {
  const [activeTab, setActiveTab] = useState('content'); // 'content', 'style', 'items'

  if (!block) return null;

  const handleChange = (field, value) => {
    onUpdateBlock({
      ...block,
      [field]: value
    });
  };

  const handleItemChange = (index, itemField, itemValue) => {
    const newItems = [...(block.items || [])];
    newItems[index] = {
      ...newItems[index],
      [itemField]: itemValue
    };
    handleChange('items', newItems);
  };

  const handleAddItem = () => {
    const newItems = [...(block.items || [])];
    const id = `item-${Date.now()}`;
    if (block.type === 'features') {
      newItems.push({ id, icon: 'Sparkles', title: 'Tính Năng Mới', desc: 'Mô tả ngắn gọn về tính năng này.' });
    } else if (block.type === 'stats') {
      newItems.push({ id, value: '99+', label: 'Chỉ Số Mới', desc: 'Mô tả chỉ số' });
    } else if (block.type === 'pricing') {
      newItems.push({
        id,
        name: 'Gói Mới',
        price: '99.000₫',
        period: '/tháng',
        highlight: false,
        badge: '',
        features: ['Tính năng 1', 'Tính năng 2'],
        buttonText: 'Chọn Gói'
      });
    } else if (block.type === 'testimonials') {
      newItems.push({
        id,
        quote: 'Dịch vụ rất chất lượng và phục vụ nhiệt tình.',
        author: 'Khách Hàng Mới',
        role: 'Khách hàng thân thiết',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
        rating: 5
      });
    } else if (block.type === 'faq') {
      newItems.push({ id, question: 'Câu hỏi mới?', answer: 'Câu trả lời chi tiết cho câu hỏi này.' });
    }
    handleChange('items', newItems);
  };

  const handleDeleteItem = (index) => {
    const newItems = (block.items || []).filter((_, i) => i !== index);
    handleChange('items', newItems);
  };

  const hasItems = ['features', 'stats', 'pricing', 'testimonials', 'faq', 'footer'].includes(block.type);

  return (
    <aside className="w-80 bg-slate-900 border-l border-slate-800 flex flex-col h-full z-20 shadow-2xl flex-shrink-0 animate-slide-left">
      
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
            Khối #{block.id.slice(-4)}
          </span>
          <h3 className="font-bold text-white text-sm capitalize">
            Tùy Chỉnh: {block.type}
          </h3>
        </div>
        <div className="flex items-center gap-1">
          {onMoveUp && (
            <button
              onClick={onMoveUp}
              title="Di chuyển lên"
              className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition"
            >
              <MoveUp size={14} />
            </button>
          )}
          {onMoveDown && (
            <button
              onClick={onMoveDown}
              title="Di chuyển xuống"
              className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition"
            >
              <MoveDown size={14} />
            </button>
          )}
          <button
            onClick={onClose}
            title="Đóng bảng"
            className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition ml-1"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 py-2 border-b border-slate-800 bg-slate-950/20 flex gap-2">
        <button
          onClick={() => setActiveTab('content')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            activeTab === 'content' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Type size={13} />
          Nội Dung
        </button>
        <button
          onClick={() => setActiveTab('style')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            activeTab === 'style' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Palette size={13} />
          Kiểu Dáng
        </button>
        {hasItems && (
          <button
            onClick={() => setActiveTab('items')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'items' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers size={13} />
            Thẻ Phụ ({block.items?.length || 0})
          </button>
        )}
      </div>

      {/* Content Form */}
      <div className="p-4 overflow-y-auto flex-1 space-y-4 text-xs">
        {activeTab === 'content' && (
          <>
            {/* Tagline */}
            {block.tagline !== undefined && (
              <div>
                <label className="block text-slate-400 font-medium mb-1">Huy hiệu (Tagline)</label>
                <input
                  type="text"
                  value={block.tagline}
                  onChange={(e) => handleChange('tagline', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                  placeholder="VD: ✨ GIẢI PHÁP MỚI"
                />
              </div>
            )}

            {/* Title */}
            {block.title !== undefined && (
              <div>
                <label className="block text-slate-400 font-medium mb-1">Tiêu đề chính (Title)</label>
                <input
                  type="text"
                  value={block.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            )}

            {/* Subtitle */}
            {block.subtitle !== undefined && (
              <div>
                <label className="block text-slate-400 font-medium mb-1">Tiêu đề phụ / Mô tả (Subtitle)</label>
                <textarea
                  rows={3}
                  value={block.subtitle}
                  onChange={(e) => handleChange('subtitle', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>
            )}

            {/* Primary Button */}
            {block.buttonText !== undefined && (
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-2">
                <span className="font-semibold text-slate-300 block">Nút Hành Động Chính</span>
                <div>
                  <label className="block text-slate-400 mb-1">Chữ trên nút</label>
                  <input
                    type="text"
                    value={block.buttonText}
                    onChange={(e) => handleChange('buttonText', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Đường dẫn (URL/Anchor)</label>
                  <input
                    type="text"
                    value={block.buttonLink}
                    onChange={(e) => handleChange('buttonLink', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            {/* Secondary Button */}
            {block.secondaryButtonText !== undefined && (
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-2">
                <span className="font-semibold text-slate-300 block">Nút Hành Động Phụ</span>
                <div>
                  <label className="block text-slate-400 mb-1">Chữ trên nút phụ</label>
                  <input
                    type="text"
                    value={block.secondaryButtonText}
                    onChange={(e) => handleChange('secondaryButtonText', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Đường dẫn phụ</label>
                  <input
                    type="text"
                    value={block.secondaryButtonLink}
                    onChange={(e) => handleChange('secondaryButtonLink', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            {/* Image URL */}
            {block.imageUrl !== undefined && (
              <div>
                <label className="block text-slate-400 font-medium mb-1">Đường dẫn ảnh (Image URL)</label>
                <input
                  type="text"
                  value={block.imageUrl}
                  onChange={(e) => handleChange('imageUrl', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
            )}
          </>
        )}

        {activeTab === 'style' && (
          <>
            {/* Background Color */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">Màu Nền (Background)</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={block.bgColor || '#ffffff'}
                  onChange={(e) => handleChange('bgColor', e.target.value)}
                  className="w-8 h-8 rounded border border-slate-700 cursor-pointer bg-transparent"
                />
                <input
                  type="text"
                  value={block.bgColor}
                  onChange={(e) => handleChange('bgColor', e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white uppercase font-mono"
                />
              </div>
            </div>

            {/* Text Color */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">Màu Chữ (Text Color)</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={block.textColor || '#0f172a'}
                  onChange={(e) => handleChange('textColor', e.target.value)}
                  className="w-8 h-8 rounded border border-slate-700 cursor-pointer bg-transparent"
                />
                <input
                  type="text"
                  value={block.textColor}
                  onChange={(e) => handleChange('textColor', e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white uppercase font-mono"
                />
              </div>
            </div>

            {/* Accent Color */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">Màu Điểm Nhấn (Accent / Button)</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={block.accentColor || '#6366f1'}
                  onChange={(e) => handleChange('accentColor', e.target.value)}
                  className="w-8 h-8 rounded border border-slate-700 cursor-pointer bg-transparent"
                />
                <input
                  type="text"
                  value={block.accentColor}
                  onChange={(e) => handleChange('accentColor', e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white uppercase font-mono"
                />
              </div>
            </div>

            {/* Alignment */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">Căn Lề Văn Bản</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'left', label: 'Trái', icon: AlignLeft },
                  { id: 'center', label: 'Giữa', icon: AlignCenter },
                  { id: 'right', label: 'Phải', icon: AlignRight }
                ].map((al) => {
                  const Icon = al.icon;
                  return (
                    <button
                      key={al.id}
                      onClick={() => handleChange('align', al.id)}
                      className={`flex items-center justify-center gap-1 py-2 rounded-lg border text-xs font-medium transition ${
                        block.align === al.id
                          ? 'bg-indigo-600 border-indigo-500 text-white'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <Icon size={14} />
                      {al.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Vertical Padding */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">Khoảng Cách Đệm Trên / Dưới (Padding)</label>
              <select
                value={block.paddingY || 'py-16'}
                onChange={(e) => handleChange('paddingY', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="py-8">Nhỏ (py-8)</option>
                <option value="py-12">Vừa (py-12)</option>
                <option value="py-16">Tiêu Chuẩn (py-16)</option>
                <option value="py-20">Lớn (py-20)</option>
                <option value="py-28">Rộng (py-28)</option>
              </select>
            </div>
          </>
        )}

        {activeTab === 'items' && hasItems && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-slate-300">Danh Sách Thành Phần</span>
              <button
                onClick={handleAddItem}
                className="flex items-center gap-1 px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition"
              >
                <Plus size={12} />
                Thêm Mục
              </button>
            </div>

            <div className="space-y-3">
              {(block.items || []).map((item, index) => (
                <div
                  key={item.id || index}
                  className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2 relative group"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-400 text-[11px]">#{index + 1}</span>
                    <button
                      onClick={() => handleDeleteItem(index)}
                      className="text-rose-400 hover:text-rose-300 p-1 hover:bg-rose-500/10 rounded transition"
                      title="Xóa mục này"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>

                  {item.title !== undefined && (
                    <input
                      type="text"
                      placeholder="Tiêu đề mục..."
                      value={item.title}
                      onChange={(e) => handleItemChange(index, 'title', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white text-xs"
                    />
                  )}

                  {item.name !== undefined && (
                    <input
                      type="text"
                      placeholder="Tên gói..."
                      value={item.name}
                      onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white text-xs"
                    />
                  )}

                  {item.value !== undefined && (
                    <input
                      type="text"
                      placeholder="Giá trị số (VD: 99.9%)..."
                      value={item.value}
                      onChange={(e) => handleItemChange(index, 'value', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white text-xs"
                    />
                  )}

                  {item.price !== undefined && (
                    <input
                      type="text"
                      placeholder="Giá bán..."
                      value={item.price}
                      onChange={(e) => handleItemChange(index, 'price', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white text-xs"
                    />
                  )}

                  {item.desc !== undefined && (
                    <textarea
                      rows={2}
                      placeholder="Mô tả..."
                      value={item.desc}
                      onChange={(e) => handleItemChange(index, 'desc', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white text-xs resize-none"
                    />
                  )}

                  {item.question !== undefined && (
                    <input
                      type="text"
                      placeholder="Câu hỏi..."
                      value={item.question}
                      onChange={(e) => handleItemChange(index, 'question', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white text-xs"
                    />
                  )}

                  {item.answer !== undefined && (
                    <textarea
                      rows={2}
                      placeholder="Câu trả lời..."
                      value={item.answer}
                      onChange={(e) => handleItemChange(index, 'answer', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white text-xs resize-none"
                    />
                  )}

                  {item.quote !== undefined && (
                    <textarea
                      rows={2}
                      placeholder="Lời chứng thực..."
                      value={item.quote}
                      onChange={(e) => handleItemChange(index, 'quote', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white text-xs resize-none"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Delete Block Footer Button */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex justify-between items-center">
        <button
          onClick={onDeleteBlock}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg transition w-full justify-center border border-rose-500/20"
        >
          <Trash2 size={14} />
          Xóa Khối Này
        </button>
      </div>

    </aside>
  );
};
