'use client';

import React from 'react';
import { Download, ExternalLink, Star, Code2, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { DesignKit } from './GenesisKitsData';

interface GenesisCardProps {
  kit: DesignKit;
  onSelect: (kit: DesignKit) => void;
  onDownloadDesignMd: (kit: DesignKit, e: React.MouseEvent) => void;
}

export const GenesisCard: React.FC<GenesisCardProps> = ({
  kit,
  onSelect,
  onDownloadDesignMd,
}) => {
  return (
    <div
      onClick={() => onSelect(kit)}
      className="group relative cursor-pointer bg-white border border-[#E8E8EC] rounded-[12px] overflow-hidden transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:border-[#6366F1]/30 flex flex-col justify-between"
    >
      {/* Top 200px Visual Preview Area */}
      <div
        className="h-[200px] w-full p-5 relative flex flex-col justify-between border-b border-[#E8E8EC] select-none"
        style={{ backgroundColor: kit.previewBg }}
      >
        {/* Subtle grid pattern background in preview */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(${kit.accentColor} 1px, transparent 1px)`,
            backgroundSize: '16px 16px',
          }}
        />

        {/* Top Badges */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-[4px] bg-white/90 backdrop-blur-xs text-[#0A0A0A] border border-[#E8E8EC] shadow-2xs">
            {kit.version}
          </span>
          <span
            className="text-[11px] font-mono px-2 py-0.5 rounded-full border"
            style={{
              backgroundColor: `${kit.accentColor}15`,
              color: kit.accentColor === '#000000' && kit.previewBg === '#FAFAFA' ? '#0A0A0A' : kit.accentColor,
              borderColor: `${kit.accentColor}30`,
            }}
          >
            {kit.category}
          </span>
        </div>

        {/* Center UI Sample Representation */}
        <div className="relative z-10 my-auto flex flex-col items-center justify-center space-y-2">
          {/* Mock UI Element */}
          <div className="px-4 py-2 rounded-[6px] bg-white border border-[#E8E8EC] shadow-sm flex items-center space-x-3 text-[13px] font-medium text-[#0A0A0A]">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: kit.accentColor }}
            />
            <span className="font-display font-semibold tracking-tight">{kit.name}</span>
            <span className="text-[11px] font-code text-[#6B6B6B]">{kit.stats.componentsCount} components</span>
          </div>

          {/* Color Token Swatch Preview */}
          <div className="flex items-center space-x-1.5 pt-1">
            {kit.colors.slice(0, 5).map((color, idx) => (
              <div
                key={idx}
                className="w-4 h-4 rounded-full border border-white/60 shadow-2xs"
                style={{ backgroundColor: color.hex }}
                title={`${color.name}: ${color.hex}`}
              />
            ))}
          </div>
        </div>

        {/* Bottom hover affordance */}
        <div className="relative z-10 flex items-center justify-between text-[11px] font-code">
          <span className="text-[#6B6B6B] bg-white/80 px-2 py-0.5 rounded-[4px] border border-[#E8E8EC]">
            {kit.stats.tokensCount} tokens
          </span>
          <div className="flex items-center space-x-1 text-[#6366F1] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-150">
            <span>Inspect Spec</span>
            <ArrowUpRight size={13} />
          </div>
        </div>
      </div>

      {/* Bottom Content Area */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Header Row: Name & Author */}
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-display font-bold text-[18px] text-[#0A0A0A] tracking-tight group-hover:text-[#6366F1] transition-colors">
                {kit.name}
              </h3>
              <div className="flex items-center space-x-2 mt-1">
                <img
                  src={kit.author.avatar}
                  alt={kit.author.name}
                  className="w-5 h-5 rounded-full object-cover border border-[#E8E8EC]"
                />
                <span className="font-body text-[13px] text-[#6B6B6B]">
                  {kit.author.name}
                </span>
                {kit.author.verified && (
                  <CheckCircle2 size={13} className="text-[#6366F1]" />
                )}
              </div>
            </div>

            <button
              onClick={(e) => onDownloadDesignMd(kit, e)}
              className="p-1.5 text-[#6B6B6B] hover:text-[#0A0A0A] hover:bg-[#FAFAFA] border border-transparent hover:border-[#E8E8EC] rounded-[6px] transition-all"
              title="Download DESIGN.md"
            >
              <Download size={15} />
            </button>
          </div>

          {/* Description */}
          <p className="font-body text-[14px] text-[#6B6B6B] line-clamp-2 leading-relaxed mb-4">
            {kit.description}
          </p>

          {/* Tag Chips (rounded-full pill shape) */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {kit.tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center text-[12px] font-medium py-[3px] px-[10px] rounded-full bg-[#F3F4F6] text-[#4B5563]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Stats Row & Divider */}
        <div className="pt-3 border-t border-[#E8E8EC] flex items-center justify-between text-[12px] font-body text-[#6B6B6B]">
          <div className="flex items-center space-x-3">
            <span className="flex items-center space-x-1">
              <Download size={12} className="text-[#9C9C9C]" />
              <span>{kit.stats.downloads.toLocaleString()}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Star size={12} className="text-[#9C9C9C]" />
              <span>{kit.stats.stars.toLocaleString()}</span>
            </span>
          </div>
          <span className="text-[11px] text-[#9C9C9C]">{kit.stats.updatedAt}</span>
        </div>
      </div>
    </div>
  );
};
