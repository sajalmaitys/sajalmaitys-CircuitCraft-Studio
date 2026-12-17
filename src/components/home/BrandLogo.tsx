'use client';

import React from 'react';
import Link from 'next/link';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  inverted?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  inverted = false,
}) => {
  const iconSizes = {
    sm: 'w-7 h-7 rounded-lg',
    md: 'w-9 h-9 rounded-xl',
    lg: 'w-12 h-12 rounded-2xl',
  };

  const titleSizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  return (
    <Link href="/" className="inline-flex items-center gap-3 group select-none">
      {/* Taarshala Busbar Mark: Squircle with copper busbar and 3 dropping phase wires (R, Y, B) */}
      <div
        className={`${iconSizes[size]} bg-[#111214] flex items-center justify-center p-1.5 shadow-md border border-neutral-800 transition-transform group-hover:scale-105 relative overflow-hidden`}
      >
        <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
          {/* Horizontal top busbar (Copper metallic look) */}
          <rect x="5" y="7" width="26" height="5" rx="2.5" fill="#D47B34" />
          <rect x="7" y="8" width="22" height="1.5" rx="0.75" fill="#F49D4A" opacity="0.9" />

          {/* Three dropping phase wires: Red, Yellow, Blue */}
          {/* R Phase - Red wire */}
          <path
            d="M 10 12 L 10 28"
            stroke="#D62A1E"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Y Phase - Yellow wire */}
          <path
            d="M 18 12 L 18 28"
            stroke="#F2B705"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* B Phase - Blue wire */}
          <path
            d="M 26 12 L 26 28"
            stroke="#2457D6"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Brand Text */}
      <div>
        <div className="flex items-baseline gap-1.5 leading-none">
          <span
            className={`${titleSizes[size]} font-display font-extrabold tracking-tight ${
              inverted ? 'text-white' : 'text-[#111214]'
            }`}
          >
            CircuitCraft
          </span>
          {/* The signature Safety Orange square period */}
          <span className="w-1.5 h-1.5 bg-[#F2471C] inline-block rounded-xs translate-y-[-1px]" />
          <span
            className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-sm tracking-wider uppercase ${
              inverted
                ? 'bg-neutral-800 text-neutral-300 border border-neutral-700'
                : 'bg-neutral-200/80 text-[#111214] border border-neutral-300'
            }`}
          >
            Studio
          </span>
        </div>
        {showSubtitle && (
          <p
            className={`text-[11px] font-medium tracking-tight mt-0.5 ${
              inverted ? 'text-neutral-400' : 'text-neutral-600'
            } flex items-center gap-1.5`}
          >
            <span className="font-mono font-semibold text-neutral-900 dark:text-neutral-300">The Wire School</span>
            <span>•</span>
            <span>Electrical CAD & Simulation</span>
          </p>
        )}
      </div>
    </Link>
  );
};

