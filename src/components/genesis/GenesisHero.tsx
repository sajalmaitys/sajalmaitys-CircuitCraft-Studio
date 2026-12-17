'use client';

import React, { useState } from 'react';
import { Terminal, Copy, Check, ArrowDown, Sparkles } from 'lucide-react';

interface GenesisHeroProps {
  onExploreClick: () => void;
  onOpenSpecs: () => void;
}

export const GenesisHero: React.FC<GenesisHeroProps> = ({ onExploreClick, onOpenSpecs }) => {
  const [copied, setCopied] = useState(false);
  const cliSnippet = 'npx genesis-kit pull @linear/fluid';

  const handleCopyCli = () => {
    navigator.clipboard.writeText(cliSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 border-b border-[#E8E8EC] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-[840px]">
          {/* Overline: 11px uppercase DM Sans */}
          <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6B6B] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#6366F1]"></span>
            <span>COMMUNITY REPOSITORY & REGISTRY</span>
            <span className="text-[#9C9C9C]">•</span>
            <span className="text-[#9C9C9C]">STANDARDIZED TOKENS</span>
          </div>

          {/* Display Heading: 72px General Sans Bold */}
          <h1 className="font-display font-bold text-[44px] sm:text-[58px] lg:text-[72px] leading-[1.04] tracking-[-0.038em] text-[#0A0A0A] mb-6">
            The design system registry for modern software.
          </h1>

          {/* Subhead with EXCLUSIVE #20970B DESIGN.md Brand Highlight */}
          <p className="font-body text-[16px] sm:text-[18px] leading-[1.6] text-[#6B6B6B] mb-8 max-w-[720px]">
            Discover, inspect, and install production-grade design systems with standardized{' '}
            <span className="inline-flex items-center px-2 py-0.5 rounded-[4px] font-code font-medium text-[15px] text-[#20970B] bg-[#20970B]/10 border border-[#20970B]/25 tracking-tight align-baseline">
              DESIGN.md
            </span>{' '}
            tokens, component specifications, and ready-to-import design systems.
          </p>

          {/* Actions: Strictly ONE primary filled indigo button + secondary CLI box */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            {/* Primary Button: 44px large, 6px radius, hover glow and 1px shift */}
            <button
              onClick={onExploreClick}
              className="h-[44px] px-6 rounded-[6px] bg-[#6366F1] hover:bg-[#4F46E5] text-white font-body font-medium text-[15px] transition-all duration-150 hover:-translate-y-[1px] hover:shadow-[0_4px_12px_rgba(99,102,241,0.35)] focus:outline-none focus:ring-[3px] focus:ring-[#6366F1]/15 flex items-center justify-center space-x-2"
            >
              <span>Explore Design Systems</span>
              <ArrowDown size={15} />
            </button>

            {/* CLI Command Box: JetBrains Mono with 1px border & surface background */}
            <div className="h-[44px] px-4 rounded-[6px] bg-white border border-[#E8E8EC] flex items-center justify-between space-x-3 text-[13px] font-code text-[#0A0A0A] shadow-2xs hover:border-[#6366F1]/30 transition-colors">
              <div className="flex items-center space-x-2 text-[#6B6B6B]">
                <Terminal size={14} className="text-[#9C9C9C]" />
                <span className="text-[#0A0A0A] font-medium selection:bg-[#6366F1]/15">{cliSnippet}</span>
              </div>
              <button
                onClick={handleCopyCli}
                className="text-[#6B6B6B] hover:text-[#0A0A0A] p-1 rounded-[4px] hover:bg-[#FAFAFA] transition-colors"
                title="Copy CLI command"
              >
                {copied ? <Check size={14} className="text-[#10B981]" /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          {/* Quick Metrics Bar: 4px grid spacing */}
          <div className="mt-12 pt-8 border-t border-[#E8E8EC] grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <div className="font-display font-bold text-[28px] text-[#0A0A0A] tracking-tight">1,240+</div>
              <div className="font-body text-[13px] text-[#6B6B6B]">DESIGN.md Kits</div>
            </div>
            <div>
              <div className="font-display font-bold text-[28px] text-[#0A0A0A] tracking-tight">850k</div>
              <div className="font-body text-[13px] text-[#6B6B6B]">Monthly Pulls</div>
            </div>
            <div>
              <div className="font-display font-bold text-[28px] text-[#0A0A0A] tracking-tight">100%</div>
              <div className="font-body text-[13px] text-[#6B6B6B]">WCAG AAA Tokens</div>
            </div>
            <div>
              <div className="font-display font-bold text-[28px] text-[#0A0A0A] tracking-tight">&lt; 10ms</div>
              <div className="font-body text-[13px] text-[#6B6B6B]">CLI Sync Latency</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
