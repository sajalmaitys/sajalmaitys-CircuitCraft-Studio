'use client';

import React, { useState } from 'react';
import { Terminal, Copy, Check, Download, ExternalLink, Code2, Layers, Cpu, ArrowUpRight } from 'lucide-react';

export const GenesisCliSection: React.FC = () => {
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(id);
    setTimeout(() => setCopiedSnippet(null), 2000);
  };

  return (
    <section id="cli" className="py-16 md:py-24 border-b border-[#E8E8EC] bg-[#FAFAFA]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="mb-12">
          <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6B6B] mb-2 font-body">
            DEVELOPER TOOLCHAIN
          </div>
          <h2 className="font-display font-bold text-[32px] text-[#0A0A0A] tracking-tight">
            The Genesis CLI & DESIGN.md Standard
          </h2>
          <p className="font-body text-[15px] text-[#6B6B6B] mt-2 max-w-[640px]">
            Eliminate design debt. Standardize your design tokens and sync them directly to your codebase in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Column 1: Pull Command */}
          <div className="bg-white border border-[#E8E8EC] rounded-[12px] p-6 flex flex-col justify-between hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-[2px] transition-all duration-200">
            <div>
              <div className="w-10 h-10 rounded-[6px] bg-[#6366F1]/10 text-[#6366F1] flex items-center justify-center mb-4">
                <Terminal size={20} />
              </div>
              <h3 className="font-display font-bold text-[18px] text-[#0A0A0A] mb-2">
                1. Pull System
              </h3>
              <p className="font-body text-[14px] text-[#6B6B6B] leading-relaxed mb-4">
                Pull any public or team design system into your local repository with a single terminal command.
              </p>
            </div>

            <div className="p-3 bg-[#0A0A0A] text-white rounded-[6px] font-code text-[13px] flex items-center justify-between">
              <span className="truncate">npx genesis-kit pull @linear/fluid</span>
              <button
                onClick={() => copyToClipboard('npx genesis-kit pull @linear/fluid', 'pull')}
                className="p-1 hover:bg-white/10 rounded-[4px] ml-2 text-slate-400 hover:text-white"
              >
                {copiedSnippet === 'pull' ? <Check size={14} className="text-[#10B981]" /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          {/* Column 2: Validate Tokens */}
          <div className="bg-white border border-[#E8E8EC] rounded-[12px] p-6 flex flex-col justify-between hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-[2px] transition-all duration-200">
            <div>
              <div className="w-10 h-10 rounded-[6px] bg-[#10B981]/10 text-[#10B981] flex items-center justify-center mb-4">
                <Layers size={20} />
              </div>
              <h3 className="font-display font-bold text-[18px] text-[#0A0A0A] mb-2">
                2. Validate DESIGN.md
              </h3>
              <p className="font-body text-[14px] text-[#6B6B6B] leading-relaxed mb-4">
                Lints color contrast, token naming, and font pairings against the official Genesis specification.
              </p>
            </div>

            <div className="p-3 bg-[#0A0A0A] text-white rounded-[6px] font-code text-[13px] flex items-center justify-between">
              <span className="truncate">npx genesis-kit lint DESIGN.md</span>
              <button
                onClick={() => copyToClipboard('npx genesis-kit lint DESIGN.md', 'lint')}
                className="p-1 hover:bg-white/10 rounded-[4px] ml-2 text-slate-400 hover:text-white"
              >
                {copiedSnippet === 'lint' ? <Check size={14} className="text-[#10B981]" /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          {/* Column 3: Compile Code */}
          <div className="bg-white border border-[#E8E8EC] rounded-[12px] p-6 flex flex-col justify-between hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-[2px] transition-all duration-200">
            <div>
              <div className="w-10 h-10 rounded-[6px] bg-[#F59E0B]/10 text-[#F59E0B] flex items-center justify-center mb-4">
                <Cpu size={20} />
              </div>
              <h3 className="font-display font-bold text-[18px] text-[#0A0A0A] mb-2">
                3. Compile Code Tokens
              </h3>
              <p className="font-body text-[14px] text-[#6B6B6B] leading-relaxed mb-4">
                Generates ready-to-import Tailwind v4 configs, CSS variables, and TypeScript token types.
              </p>
            </div>

            <div className="p-3 bg-[#0A0A0A] text-white rounded-[6px] font-code text-[13px] flex items-center justify-between">
              <span className="truncate">npx genesis-kit build --format=tailwind</span>
              <button
                onClick={() => copyToClipboard('npx genesis-kit build --format=tailwind', 'build')}
                className="p-1 hover:bg-white/10 rounded-[4px] ml-2 text-slate-400 hover:text-white"
              >
                {copiedSnippet === 'build' ? <Check size={14} className="text-[#10B981]" /> : <Copy size={14} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
