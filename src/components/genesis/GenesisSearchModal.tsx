'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, CornerDownLeft, Star, Download } from 'lucide-react';
import { DesignKit, GENESIS_KITS } from './GenesisKitsData';

interface GenesisSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectKit: (kit: DesignKit) => void;
}

export const GenesisSearchModal: React.FC<GenesisSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectKit,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const filtered = GENESIS_KITS.filter((kit) => {
    const q = query.toLowerCase();
    return (
      kit.name.toLowerCase().includes(q) ||
      kit.description.toLowerCase().includes(q) ||
      kit.category.toLowerCase().includes(q) ||
      kit.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + (filtered.length || 1)) % (filtered.length || 1));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      onSelectKit(filtered[selectedIndex]);
      onClose();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[640px] bg-white rounded-[12px] border border-[#E8E8EC] shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar Input: 14px font, surface bg, subtle border */}
        <div className="relative flex items-center px-4 py-3.5 border-b border-[#E8E8EC]">
          <Search size={18} className="text-[#9C9C9C] mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search design systems, tokens, or categories..."
            className="w-full bg-transparent text-[15px] font-body text-[#0A0A0A] placeholder:text-[#9C9C9C] focus:outline-none"
          />
          <kbd className="text-[11px] font-mono px-2 py-0.5 rounded-[4px] bg-[#FAFAFA] border border-[#E8E8EC] text-[#6B6B6B]">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-[360px] overflow-y-auto p-2 divide-y divide-[#E8E8EC]/40">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-[#6B6B6B] text-[14px]">
              No design systems found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((kit, index) => {
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={kit.id}
                  onClick={() => {
                    onSelectKit(kit);
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`p-3 rounded-[8px] cursor-pointer flex items-center justify-between transition-colors ${
                    isSelected ? 'bg-[#FAFAFA] border border-[#E8E8EC]' : 'hover:bg-[#FAFAFA]'
                  }`}
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: kit.accentColor }}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center space-x-2">
                        <span className="font-display font-semibold text-[14px] text-[#0A0A0A]">
                          {kit.name}
                        </span>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#F3F4F6] text-[#4B5563]">
                          {kit.category}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#6B6B6B] truncate font-body">
                        {kit.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 text-[12px] font-code text-[#9C9C9C]">
                    <span className="hidden sm:inline">{kit.stats.downloads.toLocaleString()} pulls</span>
                    <CornerDownLeft size={14} className={isSelected ? 'text-[#6366F1]' : 'opacity-0'} />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 bg-[#FAFAFA] border-t border-[#E8E8EC] text-[11px] text-[#9C9C9C] flex items-center justify-between font-code">
          <span>Navigate with ↑ ↓ keys</span>
          <span>Press Enter to select</span>
        </div>
      </div>
    </div>
  );
};
