import React, { useState } from 'react';
import { 
  Sparkles, Zap, Shield, Smartphone, Layers, Download, 
  Check, Star, Send, ChevronDown, MessageSquare, ArrowRight,
  MoveUp, MoveDown, Copy, Trash2, Settings, Plus
} from 'lucide-react';
import { EditableText } from './EditableText';

const ICONS = {
  Sparkles,
  Zap,
  Shield,
  Smartphone,
  Layers,
  Download,
  Check,
  Star,
  MessageSquare
};

export const BlockRenderer = ({
  block,
  isSelected,
  onSelect,
  onUpdateBlock,
  onDeleteBlock,
  onDuplicateBlock,
  onMoveUp,
  onMoveDown,
  isEditMode = true,
  theme = {}
}) => {
  const [faqOpen, setFaqOpen] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  const updateField = (field, value) => {
    onUpdateBlock({
      ...block,
      [field]: value
    });
  };

  const updateItemField = (index, field, value) => {
    const newItems = [...(block.items || [])];
    newItems[index] = {
      ...newItems[index],
      [field]: value
    };
    updateField('items', newItems);
  };

  const toggleFaq = (id) => {
    setFaqOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Render Inner Block Content
  const renderContent = () => {
    switch (block.type) {
      case 'hero':
        return (
          <div className="max-w-5xl mx-auto px-6">
            {block.tagline && (
              <div className="mb-4">
                <EditableText
                  value={block.tagline}
                  onChange={(v) => updateField('tagline', v)}
                  isEditingEnabled={isEditMode}
                  className="inline-block px-3.5 py-1 text-xs font-bold rounded-full tracking-wide uppercase"
                  style={{
                    backgroundColor: `${block.accentColor}20`,
                    color: block.accentColor
                  }}
                />
              </div>
            )}

            <EditableText
              as="h1"
              value={block.title}
              onChange={(v) => updateField('title', v)}
              isEditingEnabled={isEditMode}
              multiline
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight"
              style={{ color: block.textColor }}
            />

            <EditableText
              as="p"
              value={block.subtitle}
              onChange={(v) => updateField('subtitle', v)}
              isEditingEnabled={isEditMode}
              multiline
              className="text-lg sm:text-xl opacity-80 max-w-3xl mx-auto mb-8 font-normal leading-relaxed"
              style={{ color: block.textColor }}
            />

            <div className={`flex flex-wrap gap-4 items-center justify-${block.align === 'center' ? 'center' : block.align === 'right' ? 'end' : 'start'}`}>
              {block.buttonText && (
                <div
                  className="px-8 py-3.5 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2 text-white cursor-pointer"
                  style={{ backgroundColor: block.accentColor }}
                >
                  <EditableText
                    value={block.buttonText}
                    onChange={(v) => updateField('buttonText', v)}
                    isEditingEnabled={isEditMode}
                  />
                  <ArrowRight size={18} />
                </div>
              )}

              {block.secondaryButtonText && (
                <div
                  className="px-6 py-3.5 rounded-xl font-semibold border transition-all hover:bg-black/5 inline-flex items-center gap-2 cursor-pointer"
                  style={{ color: block.textColor, borderColor: `${block.textColor}30` }}
                >
                  <EditableText
                    value={block.secondaryButtonText}
                    onChange={(v) => updateField('secondaryButtonText', v)}
                    isEditingEnabled={isEditMode}
                  />
                </div>
              )}
            </div>

            {block.imageUrl && (
              <div className="mt-12 relative group/img">
                <img
                  src={block.imageUrl}
                  alt={block.title}
                  className="rounded-2xl shadow-2xl mx-auto border border-black/10 max-h-[460px] w-full object-cover"
                />
              </div>
            )}
          </div>
        );

      case 'features':
        return (
          <div className="max-w-6xl mx-auto px-6">
            {block.tagline && (
              <div className="mb-3">
                <EditableText
                  value={block.tagline}
                  onChange={(v) => updateField('tagline', v)}
                  isEditingEnabled={isEditMode}
                  className="inline-block px-3 py-1 text-xs font-bold rounded-full uppercase"
                  style={{ backgroundColor: `${block.accentColor}20`, color: block.accentColor }}
                />
              </div>
            )}

            <EditableText
              as="h2"
              value={block.title}
              onChange={(v) => updateField('title', v)}
              isEditingEnabled={isEditMode}
              className="text-3xl sm:text-4xl font-extrabold mb-4"
              style={{ color: block.textColor }}
            />

            <EditableText
              as="p"
              value={block.subtitle}
              onChange={(v) => updateField('subtitle', v)}
              isEditingEnabled={isEditMode}
              className="text-base sm:text-lg opacity-80 max-w-2xl mx-auto mb-12"
              style={{ color: block.textColor }}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(block.items || []).map((item, idx) => {
                const IconComponent = ICONS[item.icon] || Zap;
                return (
                  <div
                    key={item.id || idx}
                    className="p-6 rounded-2xl border transition-all hover:shadow-xl group bg-white/70 backdrop-blur"
                    style={{ borderColor: `${block.textColor}15` }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${block.accentColor}15`, color: block.accentColor }}
                    >
                      <IconComponent size={24} />
                    </div>

                    <EditableText
                      as="h3"
                      value={item.title}
                      onChange={(v) => updateItemField(idx, 'title', v)}
                      isEditingEnabled={isEditMode}
                      className="text-xl font-bold mb-2.5 block"
                      style={{ color: block.textColor }}
                    />

                    <EditableText
                      as="p"
                      value={item.desc}
                      onChange={(v) => updateItemField(idx, 'desc', v)}
                      isEditingEnabled={isEditMode}
                      multiline
                      className="text-sm opacity-80 leading-relaxed block"
                      style={{ color: block.textColor }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'stats':
        return (
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {(block.items || []).map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="p-6 rounded-2xl text-center border backdrop-blur-sm"
                  style={{ borderColor: `${block.textColor}15`, backgroundColor: `${block.textColor}05` }}
                >
                  <EditableText
                    value={item.value}
                    onChange={(v) => updateItemField(idx, 'value', v)}
                    isEditingEnabled={isEditMode}
                    className="text-4xl lg:text-5xl font-black block mb-2 tracking-tight"
                    style={{ color: block.accentColor }}
                  />

                  <EditableText
                    value={item.label}
                    onChange={(v) => updateItemField(idx, 'label', v)}
                    isEditingEnabled={isEditMode}
                    className="text-sm font-bold block uppercase tracking-wider mb-1"
                    style={{ color: block.textColor }}
                  />

                  {item.desc && (
                    <EditableText
                      value={item.desc}
                      onChange={(v) => updateItemField(idx, 'desc', v)}
                      isEditingEnabled={isEditMode}
                      className="text-xs opacity-70 block"
                      style={{ color: block.textColor }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'cta':
        return (
          <div className="max-w-5xl mx-auto px-6">
            {block.tagline && (
              <div className="mb-3">
                <EditableText
                  value={block.tagline}
                  onChange={(v) => updateField('tagline', v)}
                  isEditingEnabled={isEditMode}
                  className="inline-block px-3 py-1 text-xs font-bold rounded-full uppercase bg-white/20 text-white"
                />
              </div>
            )}

            <EditableText
              as="h2"
              value={block.title}
              onChange={(v) => updateField('title', v)}
              isEditingEnabled={isEditMode}
              multiline
              className="text-3xl sm:text-5xl font-extrabold mb-4 leading-tight text-white"
            />

            <EditableText
              as="p"
              value={block.subtitle}
              onChange={(v) => updateField('subtitle', v)}
              isEditingEnabled={isEditMode}
              multiline
              className="text-lg opacity-90 max-w-2xl mx-auto mb-8 text-white font-normal"
            />

            <div className="flex flex-wrap gap-4 items-center justify-center">
              {block.buttonText && (
                <div className="px-8 py-4 rounded-xl font-bold bg-white text-indigo-900 hover:bg-slate-100 shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer">
                  <EditableText
                    value={block.buttonText}
                    onChange={(v) => updateField('buttonText', v)}
                    isEditingEnabled={isEditMode}
                  />
                </div>
              )}

              {block.secondaryButtonText && (
                <div className="px-6 py-4 rounded-xl font-semibold border border-white/40 text-white hover:bg-white/10 transition-all cursor-pointer">
                  <EditableText
                    value={block.secondaryButtonText}
                    onChange={(v) => updateField('secondaryButtonText', v)}
                    isEditingEnabled={isEditMode}
                  />
                </div>
              )}
            </div>
          </div>
        );

      case 'pricing':
        return (
          <div className="max-w-6xl mx-auto px-6">
            {block.tagline && (
              <div className="mb-3">
                <EditableText
                  value={block.tagline}
                  onChange={(v) => updateField('tagline', v)}
                  isEditingEnabled={isEditMode}
                  className="inline-block px-3 py-1 text-xs font-bold rounded-full uppercase"
                  style={{ backgroundColor: `${block.accentColor}20`, color: block.accentColor }}
                />
              </div>
            )}

            <EditableText
              as="h2"
              value={block.title}
              onChange={(v) => updateField('title', v)}
              isEditingEnabled={isEditMode}
              className="text-3xl sm:text-4xl font-extrabold mb-4"
              style={{ color: block.textColor }}
            />

            <EditableText
              as="p"
              value={block.subtitle}
              onChange={(v) => updateField('subtitle', v)}
              isEditingEnabled={isEditMode}
              className="text-base sm:text-lg opacity-80 max-w-2xl mx-auto mb-12"
              style={{ color: block.textColor }}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {(block.items || []).map((item, idx) => (
                <div
                  key={item.id || idx}
                  className={`p-8 rounded-2xl border flex flex-col justify-between transition-all relative ${
                    item.highlight
                      ? 'border-2 shadow-2xl scale-105 bg-white z-10'
                      : 'border shadow-sm hover:shadow-lg bg-white/70'
                  }`}
                  style={{
                    borderColor: item.highlight ? block.accentColor : `${block.textColor}15`
                  }}
                >
                  {item.badge && (
                    <span
                      className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold text-white shadow"
                      style={{ backgroundColor: block.accentColor }}
                    >
                      {item.badge}
                    </span>
                  )}

                  <div>
                    <EditableText
                      as="h3"
                      value={item.name}
                      onChange={(v) => updateItemField(idx, 'name', v)}
                      isEditingEnabled={isEditMode}
                      className="text-lg font-bold mb-4 block"
                      style={{ color: block.textColor }}
                    />

                    <div className="flex items-baseline gap-1 mb-6">
                      <EditableText
                        value={item.price}
                        onChange={(v) => updateItemField(idx, 'price', v)}
                        isEditingEnabled={isEditMode}
                        className="text-4xl font-black"
                        style={{ color: block.textColor }}
                      />
                      <span className="text-xs opacity-60 font-medium">{item.period}</span>
                    </div>

                    <ul className="space-y-3 mb-8 text-left text-sm opacity-80">
                      {(item.features || []).map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-2">
                          <Check size={16} className="text-emerald-500 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    className={`w-full py-3 rounded-xl font-bold transition-all ${
                      item.highlight
                        ? 'text-white shadow-lg'
                        : 'border border-slate-300 hover:bg-slate-100 text-slate-800'
                    }`}
                    style={item.highlight ? { backgroundColor: block.accentColor } : {}}
                  >
                    {item.buttonText || 'Bắt Đầu'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'testimonials':
        return (
          <div className="max-w-5xl mx-auto px-6">
            {block.tagline && (
              <div className="mb-3">
                <EditableText
                  value={block.tagline}
                  onChange={(v) => updateField('tagline', v)}
                  isEditingEnabled={isEditMode}
                  className="inline-block px-3 py-1 text-xs font-bold rounded-full uppercase"
                  style={{ backgroundColor: `${block.accentColor}20`, color: block.accentColor }}
                />
              </div>
            )}

            <EditableText
              as="h2"
              value={block.title}
              onChange={(v) => updateField('title', v)}
              isEditingEnabled={isEditMode}
              className="text-3xl sm:text-4xl font-extrabold mb-4"
              style={{ color: block.textColor }}
            />

            <EditableText
              as="p"
              value={block.subtitle}
              onChange={(v) => updateField('subtitle', v)}
              isEditingEnabled={isEditMode}
              className="text-base sm:text-lg opacity-80 max-w-2xl mx-auto mb-12"
              style={{ color: block.textColor }}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {(block.items || []).map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="p-8 rounded-2xl border bg-white/80 backdrop-blur shadow-sm hover:shadow-md transition"
                  style={{ borderColor: `${block.textColor}15` }}
                >
                  <div className="flex gap-1 mb-4 text-amber-400">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>

                  <EditableText
                    as="p"
                    value={item.quote}
                    onChange={(v) => updateItemField(idx, 'quote', v)}
                    isEditingEnabled={isEditMode}
                    multiline
                    className="text-base italic mb-6 leading-relaxed block"
                    style={{ color: block.textColor }}
                  />

                  <div className="flex items-center gap-3">
                    {item.avatar && (
                      <img
                        src={item.avatar}
                        alt={item.author}
                        className="w-12 h-12 rounded-full object-cover border-2 border-indigo-100"
                      />
                    )}
                    <div>
                      <EditableText
                        value={item.author}
                        onChange={(v) => updateItemField(idx, 'author', v)}
                        isEditingEnabled={isEditMode}
                        className="font-bold text-sm block"
                        style={{ color: block.textColor }}
                      />
                      <EditableText
                        value={item.role}
                        onChange={(v) => updateItemField(idx, 'role', v)}
                        isEditingEnabled={isEditMode}
                        className="text-xs opacity-70 block"
                        style={{ color: block.textColor }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="max-w-4xl mx-auto px-6">
            <EditableText
              as="h2"
              value={block.title}
              onChange={(v) => updateField('title', v)}
              isEditingEnabled={isEditMode}
              className="text-3xl sm:text-4xl font-extrabold mb-3"
              style={{ color: block.textColor }}
            />

            <EditableText
              as="p"
              value={block.subtitle}
              onChange={(v) => updateField('subtitle', v)}
              isEditingEnabled={isEditMode}
              className="text-base opacity-80 max-w-xl mx-auto mb-8"
              style={{ color: block.textColor }}
            />

            <div className="bg-white/90 backdrop-blur rounded-2xl border shadow-xl p-8 max-w-xl mx-auto text-left" style={{ borderColor: `${block.textColor}15` }}>
              {formSubmitted ? (
                <div className="py-8 text-center">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Đã Gửi Thành Công!</h3>
                  <p className="text-sm text-slate-600 mb-6">Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi trong thời gian sớm nhất.</p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-semibold"
                  >
                    Gửi Tin Nhắn Khác
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Họ & Tên</label>
                    <input
                      type="text"
                      required
                      placeholder="Nguyễn Văn A"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Địa Chỉ Email</label>
                    <input
                      type="email"
                      required
                      placeholder="email@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Nội Dung Tin Nhắn</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Nhập nội dung bạn cần hỗ trợ..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl font-bold text-white shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                    style={{ backgroundColor: block.accentColor }}
                  >
                    <Send size={16} />
                    <EditableText
                      value={block.buttonText || 'Gửi Tin Nhắn'}
                      onChange={(v) => updateField('buttonText', v)}
                      isEditingEnabled={isEditMode}
                    />
                  </button>
                </form>
              )}
            </div>
          </div>
        );

      case 'faq':
        return (
          <div className="max-w-4xl mx-auto px-6">
            <EditableText
              as="h2"
              value={block.title}
              onChange={(v) => updateField('title', v)}
              isEditingEnabled={isEditMode}
              className="text-3xl sm:text-4xl font-extrabold mb-3"
              style={{ color: block.textColor }}
            />

            <EditableText
              as="p"
              value={block.subtitle}
              onChange={(v) => updateField('subtitle', v)}
              isEditingEnabled={isEditMode}
              className="text-base opacity-80 max-w-xl mx-auto mb-10"
              style={{ color: block.textColor }}
            />

            <div className="space-y-4 text-left">
              {(block.items || []).map((item, idx) => {
                const isOpen = faqOpen[item.id || idx];
                return (
                  <div
                    key={item.id || idx}
                    className="border rounded-2xl bg-white/70 backdrop-blur overflow-hidden transition-all shadow-sm"
                    style={{ borderColor: `${block.textColor}15` }}
                  >
                    <button
                      onClick={() => toggleFaq(item.id || idx)}
                      className="w-full p-5 flex items-center justify-between font-bold text-left gap-4"
                      style={{ color: block.textColor }}
                    >
                      <EditableText
                        value={item.question}
                        onChange={(v) => updateItemField(idx, 'question', v)}
                        isEditingEnabled={isEditMode}
                        className="text-base font-semibold flex-1"
                      />
                      <ChevronDown
                        size={20}
                        className={`transition-transform duration-300 opacity-60 flex-shrink-0 ${
                          isOpen ? 'rotate-180 text-indigo-600' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-sm opacity-80 border-t border-black/5 leading-relaxed" style={{ color: block.textColor }}>
                        <EditableText
                          value={item.answer}
                          onChange={(v) => updateItemField(idx, 'answer', v)}
                          isEditingEnabled={isEditMode}
                          multiline
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'footer':
        return (
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
              <div className="md:col-span-2">
                <EditableText
                  as="h3"
                  value={block.title}
                  onChange={(v) => updateField('title', v)}
                  isEditingEnabled={isEditMode}
                  className="text-2xl font-black mb-3 block"
                  style={{ color: block.textColor }}
                />
                <EditableText
                  as="p"
                  value={block.subtitle}
                  onChange={(v) => updateField('subtitle', v)}
                  isEditingEnabled={isEditMode}
                  multiline
                  className="text-sm opacity-70 max-w-sm block leading-relaxed"
                  style={{ color: block.textColor }}
                />
              </div>

              {(block.items || []).map((col, idx) => (
                <div key={col.id || idx}>
                  <EditableText
                    as="h4"
                    value={col.title}
                    onChange={(v) => updateItemField(idx, 'title', v)}
                    isEditingEnabled={isEditMode}
                    className="font-bold text-xs uppercase tracking-wider mb-4 block opacity-90"
                    style={{ color: block.textColor }}
                  />
                  <ul className="space-y-2 text-sm opacity-70">
                    {(col.links || []).map((link, lIdx) => (
                      <li key={lIdx} className="hover:opacity-100 transition cursor-pointer">
                        {link}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs opacity-60 gap-4">
              <span>© {new Date().getFullYear()} {block.title}. All rights reserved.</span>
              <span>Được xây dựng với React, Tailwind CSS, Express & MongoDB.</span>
            </div>
          </div>
        );

      default:
        return (
          <div className="p-8 text-center">
            <h3 className="text-xl font-bold">{block.title || block.type}</h3>
          </div>
        );
    }
  };

  return (
    <div
      onClick={onSelect}
      className={`relative transition-all duration-200 group/block ${
        isEditMode ? 'cursor-pointer' : ''
      } ${
        isSelected && isEditMode
          ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-900 z-10'
          : isEditMode
          ? 'hover:ring-1 hover:ring-indigo-400/50'
          : ''
      }`}
    >
      {/* Floating Action Controls on top of Block (Only in Edit Mode) */}
      {isEditMode && (
        <div
          className={`absolute top-3 right-3 z-30 flex items-center gap-1 bg-slate-900/90 backdrop-blur-md p-1.5 rounded-xl border border-slate-700 shadow-xl transition-opacity ${
            isSelected ? 'opacity-100' : 'opacity-0 group-hover/block:opacity-100'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <span className="text-[10px] uppercase font-bold px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/30 mr-1">
            {block.type}
          </span>

          <button
            onClick={onMoveUp}
            title="Di chuyển lên"
            className="p-1 text-slate-300 hover:text-white hover:bg-slate-800 rounded transition"
          >
            <MoveUp size={14} />
          </button>

          <button
            onClick={onMoveDown}
            title="Di chuyển xuống"
            className="p-1 text-slate-300 hover:text-white hover:bg-slate-800 rounded transition"
          >
            <MoveDown size={14} />
          </button>

          <button
            onClick={onDuplicateBlock}
            title="Nhân bản khối này"
            className="p-1 text-slate-300 hover:text-white hover:bg-slate-800 rounded transition"
          >
            <Copy size={14} />
          </button>

          <button
            onClick={onSelect}
            title="Cài đặt thuộc tính"
            className={`p-1 rounded transition ${
              isSelected ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Settings size={14} />
          </button>

          <button
            onClick={onDeleteBlock}
            title="Xóa khối này"
            className="p-1 text-rose-400 hover:text-rose-300 hover:bg-rose-500/20 rounded transition ml-1"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}

      {/* Main Block Container */}
      <section
        className={`${block.paddingY || 'py-16'} transition-colors duration-300`}
        style={{
          backgroundColor: block.bgColor || '#ffffff',
          color: block.textColor || '#0f172a',
          textAlign: block.align || 'center'
        }}
      >
        {renderContent()}
      </section>
    </div>
  );
};
