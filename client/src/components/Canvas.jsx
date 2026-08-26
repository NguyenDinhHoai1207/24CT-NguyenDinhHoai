import React from 'react';
import { Plus } from 'lucide-react';
import { BlockRenderer } from './BlockRenderer';

export const Canvas = ({
  blocks = [],
  selectedBlockId,
  onSelectBlock,
  onUpdateBlock,
  onDeleteBlock,
  onDuplicateBlock,
  onMoveBlock,
  onInsertBlockAt,
  isEditMode,
  viewport = 'desktop',
  theme = {}
}) => {
  const getViewportWidth = () => {
    switch (viewport) {
      case 'mobile':
        return 'max-w-[390px] min-h-[844px] my-6 rounded-3xl shadow-2xl border-4 border-slate-700';
      case 'tablet':
        return 'max-w-[768px] min-h-[1024px] my-6 rounded-2xl shadow-2xl border-2 border-slate-700';
      default:
        return 'w-full min-h-screen';
    }
  };

  return (
    <main className="flex-1 bg-slate-950 overflow-y-auto flex flex-col items-center p-0 transition-all">
      <div
        className={`${getViewportWidth()} transition-all duration-300 bg-white overflow-hidden flex flex-col relative shadow-inner`}
        style={{
          fontFamily: theme.fontFamily || 'Inter, sans-serif'
        }}
      >
        {blocks.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-slate-500 bg-slate-50 min-h-[400px]">
            <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
              <Plus size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Trang Chưa Có Khối Nào</h3>
            <p className="text-sm text-slate-500 max-w-md mb-6">
              Bắt đầu bằng cách thêm các khối giao diện như Hero Banner, Danh Sách Tính Năng hoặc Form Liên Hệ.
            </p>
            <button
              onClick={() => onInsertBlockAt(0)}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-xl shadow-lg transition"
            >
              Thêm Khối Đầu Tiên
            </button>
          </div>
        ) : (
          blocks.map((block, index) => (
            <React.Fragment key={block.id || index}>
              
              {/* In-between Add Block Dropzone Button (Only in Edit Mode) */}
              {isEditMode && (
                <div className="relative group/divider h-3 -my-1.5 z-20 flex items-center justify-center">
                  <div className="absolute inset-x-0 h-0.5 bg-transparent group-hover/divider:bg-indigo-500 transition-colors" />
                  <button
                    onClick={() => onInsertBlockAt(index)}
                    title={`Chèn khối mới vào vị trí này`}
                    className="opacity-0 group-hover/divider:opacity-100 transition-all scale-75 group-hover/divider:scale-100 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full p-1 shadow-lg flex items-center gap-1 text-[11px] font-bold px-2.5 z-30"
                  >
                    <Plus size={12} />
                    <span>Chèn Khối</span>
                  </button>
                </div>
              )}

              {/* The Block Itself */}
              <BlockRenderer
                block={block}
                isSelected={selectedBlockId === block.id}
                onSelect={() => onSelectBlock(block.id)}
                onUpdateBlock={onUpdateBlock}
                onDeleteBlock={() => onDeleteBlock(block.id)}
                onDuplicateBlock={() => onDuplicateBlock(block.id)}
                onMoveUp={() => onMoveBlock(index, index - 1)}
                onMoveDown={() => onMoveBlock(index, index + 1)}
                isEditMode={isEditMode}
                theme={theme}
              />
            </React.Fragment>
          ))
        )}

        {/* Bottom Append Dropzone */}
        {isEditMode && blocks.length > 0 && (
          <div className="p-8 bg-slate-100 border-t border-dashed border-slate-300 text-center">
            <button
              onClick={() => onInsertBlockAt(blocks.length)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-dashed border-indigo-400 text-indigo-600 hover:bg-indigo-50 font-bold text-sm transition"
            >
              <Plus size={18} />
              <span>Thêm Khối Ở Cuối Trang</span>
            </button>
          </div>
        )}

      </div>
    </main>
  );
};
