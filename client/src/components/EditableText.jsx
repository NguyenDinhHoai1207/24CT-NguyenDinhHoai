import React, { useState, useEffect, useRef } from 'react';
import { Edit3 } from 'lucide-react';

export const EditableText = ({
  value = '',
  onChange,
  as: Component = 'span',
  className = '',
  placeholder = 'Nhấp để chỉnh sửa...',
  isEditingEnabled = true,
  multiline = false,
  style = {}
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);
  const inputRef = useRef(null);

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      if (inputRef.current.select) {
        inputRef.current.select();
      }
    }
  }, [isEditing]);

  if (!isEditingEnabled) {
    return (
      <Component className={className} style={style}>
        {value || placeholder}
      </Component>
    );
  }

  const handleCommit = () => {
    setIsEditing(false);
    if (tempValue !== value && onChange) {
      onChange(tempValue);
    }
  };

  const handleKeyDown = (e) => {
    if (!multiline && e.key === 'Enter') {
      e.preventDefault();
      handleCommit();
    } else if (e.key === 'Escape') {
      setTempValue(value);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    if (multiline) {
      return (
        <textarea
          ref={inputRef}
          value={tempValue}
          onChange={(e) => setTempValue(e.target.value)}
          onBlur={handleCommit}
          onKeyDown={handleKeyDown}
          className={`w-full p-2 text-inherit font-inherit bg-slate-800/90 text-white rounded border-2 border-indigo-500 shadow-lg focus:outline-none resize-y min-h-[80px] ${className}`}
          style={style}
          placeholder={placeholder}
        />
      );
    }

    return (
      <input
        ref={inputRef}
        type="text"
        value={tempValue}
        onChange={(e) => setTempValue(e.target.value)}
        onBlur={handleCommit}
        onKeyDown={handleKeyDown}
        className={`w-full px-2 py-1 text-inherit font-inherit bg-slate-800/90 text-white rounded border-2 border-indigo-500 shadow-lg focus:outline-none ${className}`}
        style={style}
        placeholder={placeholder}
      />
    );
  }

  return (
    <Component
      onClick={(e) => {
        e.stopPropagation();
        setIsEditing(true);
      }}
      title="Nhấp để sửa văn bản"
      className={`group relative inline-block transition-all duration-200 editable-hover rounded px-1 -mx-1 ${className}`}
      style={style}
    >
      {value ? (
        value
      ) : (
        <span className="opacity-50 italic">{placeholder}</span>
      )}
      <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-3 -right-3 bg-indigo-600 text-white p-0.5 rounded-full shadow pointer-events-none z-10 scale-75">
        <Edit3 size={12} />
      </span>
    </Component>
  );
};
