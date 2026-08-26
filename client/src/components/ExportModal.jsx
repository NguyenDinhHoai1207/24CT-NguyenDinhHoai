import React, { useState } from 'react';
import { X, Copy, Check, Download, Code, FileJson } from 'lucide-react';

export const ExportModal = ({ isOpen, onClose, layout, onImportJSON }) => {
  const [tab, setTab] = useState('html'); // 'html' or 'json'
  const [copied, setCopied] = useState(false);
  const [importJsonText, setImportJsonText] = useState('');

  if (!isOpen) return null;

  const generateHTML = () => {
    const blocksHtml = (layout.blocks || []).map((b) => {
      if (b.type === 'hero') {
        return `
        <!-- Hero Section -->
        <section class="${b.paddingY} px-6" style="background-color: ${b.bgColor}; color: ${b.textColor}; text-align: ${b.align};">
          <div class="max-w-5xl mx-auto">
            ${b.tagline ? `<span class="inline-block px-3 py-1 text-xs font-bold rounded-full mb-4" style="background-color: ${b.accentColor}20; color: ${b.accentColor}">${b.tagline}</span>` : ''}
            <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">${b.title}</h1>
            <p class="text-lg md:text-xl opacity-80 max-w-2xl mx-auto mb-8">${b.subtitle}</p>
            <div class="flex flex-wrap gap-4 justify-${b.align === 'center' ? 'center' : b.align === 'right' ? 'end' : 'start'}">
              ${b.buttonText ? `<a href="${b.buttonLink}" class="px-6 py-3 rounded-xl font-semibold shadow-lg text-white" style="background-color: ${b.accentColor}">${b.buttonText}</a>` : ''}
              ${b.secondaryButtonText ? `<a href="${b.secondaryButtonLink}" class="px-6 py-3 rounded-xl font-semibold border opacity-80 hover:opacity-100">${b.secondaryButtonText}</a>` : ''}
            </div>
            ${b.imageUrl ? `<img src="${b.imageUrl}" alt="Hero Image" class="mt-12 rounded-2xl shadow-2xl mx-auto max-h-96 object-cover w-full max-w-4xl" />` : ''}
          </div>
        </section>`;
      }
      return `
        <!-- ${b.type.toUpperCase()} Section -->
        <section class="${b.paddingY} px-6" style="background-color: ${b.bgColor}; color: ${b.textColor}; text-align: ${b.align};">
          <div class="max-w-6xl mx-auto">
            ${b.tagline ? `<span class="inline-block px-3 py-1 text-xs font-bold rounded-full mb-3" style="background-color: ${b.accentColor}20; color: ${b.accentColor}">${b.tagline}</span>` : ''}
            <h2 class="text-3xl md:text-4xl font-bold mb-4">${b.title}</h2>
            ${b.subtitle ? `<p class="text-base md:text-lg opacity-80 max-w-2xl mx-auto mb-10">${b.subtitle}</p>` : ''}
            ${b.items && b.items.length > 0 ? `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              ${b.items.map(it => `
                <div class="p-6 rounded-xl border border-black/10 shadow-sm bg-white/50 backdrop-blur">
                  <h3 class="text-xl font-semibold mb-2">${it.title || it.name || it.value || ''}</h3>
                  <p class="text-sm opacity-80">${it.desc || it.label || it.quote || ''}</p>
                </div>
              `).join('')}
            </div>` : ''}
          </div>
        </section>`;
    }).join('\n');

    return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${layout.title || 'My Page'}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
  <style>body { font-family: '${layout.theme?.fontFamily || 'Inter'}', sans-serif; }</style>
</head>
<body class="antialiased" style="background-color: ${layout.theme?.bgColor || '#ffffff'};">
  ${blocksHtml}
</body>
</html>`;
  };

  const currentExportCode = tab === 'html' ? generateHTML() : JSON.stringify(layout, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(currentExportCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const filename = tab === 'html' ? `${layout.slug || 'page'}.html` : `${layout.slug || 'layout'}.json`;
    const mimeType = tab === 'html' ? 'text/html' : 'application/json';
    const blob = new Blob([currentExportCode], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Download size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Xuất Giao Diện & Mã Nguồn</h2>
              <p className="text-xs text-slate-400">Xuất file HTML hoàn chỉnh hoặc sao chép schema JSON</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition">
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 py-3 border-b border-slate-800 bg-slate-950/40 flex justify-between items-center">
          <div className="flex gap-2">
            <button
              onClick={() => setTab('html')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition ${
                tab === 'html' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Code size={14} />
              HTML + Tailwind
            </button>
            <button
              onClick={() => setTab('json')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition ${
                tab === 'json' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <FileJson size={14} />
              Cấu Trúc JSON (Layout Schema)
            </button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              {copied ? 'Đã Sao Chép!' : 'Sao Chép'}
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white shadow transition"
            >
              <Download size={14} />
              Tải Xuống File
            </button>
          </div>
        </div>

        {/* Code Content */}
        <div className="p-6 overflow-y-auto flex-1 bg-slate-950">
          <pre className="text-xs font-mono text-slate-300 leading-relaxed overflow-x-auto p-4 bg-slate-900/90 rounded-xl border border-slate-800 select-all">
            {currentExportCode}
          </pre>
        </div>

        {/* Import section if in JSON mode */}
        {tab === 'json' && (
          <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex items-center gap-3">
            <input
              type="text"
              placeholder="Dán JSON bố cục vào đây để nhập (Import)..."
              value={importJsonText}
              onChange={(e) => setImportJsonText(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={() => {
                try {
                  const parsed = JSON.parse(importJsonText);
                  onImportJSON(parsed);
                  onClose();
                } catch {
                  alert('JSON không hợp lệ!');
                }
              }}
              disabled={!importJsonText.trim()}
              className="px-4 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg transition"
            >
              Nhập Bố Cục
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
