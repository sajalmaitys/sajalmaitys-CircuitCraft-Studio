'use client';

import React, { useState } from 'react';
import { Check, AlertTriangle, XCircle, ArrowUpRight, Copy, Terminal, Info } from 'lucide-react';

export const GenesisDesignSystemPlayground: React.FC = () => {
  const [toggle1, setToggle1] = useState(true);
  const [toggle2, setToggle2] = useState(false);
  const [activeChip, setActiveChip] = useState('All Systems');
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState(false);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedToken(text);
    setTimeout(() => setCopiedToken(null), 1500);
  };

  return (
    <section id="showcase" className="py-16 md:py-24 border-b border-[#E8E8EC] bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Heading */}
        <div className="mb-12">
          <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6B6B] mb-2 font-body">
            PRECISION COMPONENT SYSTEM
          </div>
          <h2 className="font-display font-bold text-[32px] text-[#0A0A0A] tracking-tight">
            Component Architecture & Live Specs
          </h2>
          <p className="font-body text-[15px] text-[#6B6B6B] mt-2 max-w-[640px]">
            Every element follows strict 4px spacing rhythm, restrained elevation, and General Sans / DM Sans typography pairing.
          </p>
        </div>

        {/* 2-Column Grid of System Elements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Buttons Spec */}
          <div className="bg-white border border-[#E8E8EC] rounded-[12px] p-6 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-[2px] transition-all duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E8EC] mb-6">
              <h3 className="font-display font-bold text-[18px] text-[#0A0A0A]">
                Buttons (3 Sizes, 4 Variants)
              </h3>
              <span className="text-[12px] font-mono text-[#9C9C9C]">Radius: 6px</span>
            </div>

            <div className="space-y-6">
              {/* Primary Buttons: 6px radius, shift up 1px, tinted glow on hover */}
              <div>
                <span className="text-[12px] font-mono text-[#6B6B6B] block mb-2">
                  Primary (#6366F1 fill, tinted glow hover shadow)
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <button className="h-[32px] px-3 rounded-[6px] bg-[#6366F1] hover:bg-[#4F46E5] text-white font-body font-medium text-[13px] transition-all duration-150 hover:-translate-y-[1px] hover:shadow-[0_4px_12px_rgba(99,102,241,0.35)] focus:outline-none focus:ring-[3px] focus:ring-[#6366F1]/12">
                    Small 32px
                  </button>
                  <button className="h-[38px] px-4 rounded-[6px] bg-[#6366F1] hover:bg-[#4F46E5] text-white font-body font-medium text-[14px] transition-all duration-150 hover:-translate-y-[1px] hover:shadow-[0_4px_12px_rgba(99,102,241,0.35)] focus:outline-none focus:ring-[3px] focus:ring-[#6366F1]/12">
                    Medium 38px
                  </button>
                  <button className="h-[44px] px-6 rounded-[6px] bg-[#6366F1] hover:bg-[#4F46E5] text-white font-body font-medium text-[15px] transition-all duration-150 hover:-translate-y-[1px] hover:shadow-[0_4px_12px_rgba(99,102,241,0.35)] focus:outline-none focus:ring-[3px] focus:ring-[#6366F1]/12">
                    Large 44px
                  </button>
                </div>
              </div>

              {/* Secondary, Ghost, Destructive */}
              <div>
                <span className="text-[12px] font-mono text-[#6B6B6B] block mb-2">
                  Secondary, Ghost & Destructive
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <button className="h-[38px] px-4 rounded-[6px] bg-transparent border border-[#E8E8EC] hover:bg-[#FAFAFA] text-[#0A0A0A] font-body font-medium text-[14px] transition-all duration-150 hover:-translate-y-[1px]">
                    Secondary (1px border)
                  </button>
                  <button className="h-[38px] px-3 rounded-[6px] bg-transparent text-[#6B6B6B] hover:text-[#0A0A0A] font-body font-medium text-[14px] transition-colors duration-150">
                    Ghost Link
                  </button>
                  <button className="h-[38px] px-4 rounded-[6px] bg-transparent border border-[#EF4444] text-[#EF4444] hover:bg-[#EF4444]/5 font-body font-medium text-[14px] transition-all duration-150 hover:-translate-y-[1px]">
                    Destructive Action
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Inputs & Focus States */}
          <div className="bg-white border border-[#E8E8EC] rounded-[12px] p-6 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-[2px] transition-all duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E8EC] mb-6">
              <h3 className="font-display font-bold text-[18px] text-[#0A0A0A]">
                Inputs & Focus Rings
              </h3>
              <span className="text-[12px] font-mono text-[#9C9C9C]">Ring: 3px #6366F1/12</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[13px] font-body font-medium text-[#0A0A0A] mb-1.5">
                  Standard Input (10px vert, 14px horiz, 6px radius)
                </label>
                <input
                  type="text"
                  placeholder="e.g. @linear/fluid"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="w-full bg-white border border-[#E8E8EC] rounded-[6px] py-[10px] px-[14px] text-[14px] font-body text-[#0A0A0A] placeholder:text-[#9C9C9C] focus:border-[#6366F1] focus:ring-[3px] focus:ring-[#6366F1]/12 focus:outline-none transition-all"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[13px] font-body font-medium text-[#0A0A0A]">
                    Validation Error State
                  </label>
                  <button
                    onClick={() => setInputError(!inputError)}
                    className="text-[11px] font-mono text-[#6366F1] hover:underline"
                  >
                    Toggle Error
                  </button>
                </div>
                <input
                  type="text"
                  defaultValue="invalid-format-token"
                  className={`w-full bg-white rounded-[6px] py-[10px] px-[14px] text-[14px] font-body text-[#0A0A0A] focus:outline-none transition-all ${
                    inputError
                      ? 'border border-[#EF4444] focus:ring-[3px] focus:ring-[#EF4444]/12'
                      : 'border border-[#E8E8EC] focus:border-[#6366F1] focus:ring-[3px] focus:ring-[#6366F1]/12'
                  }`}
                />
                {inputError && (
                  <span className="text-[12px] text-[#EF4444] mt-1 block font-body">
                    Design token must start with an @ namespace or standard hex code.
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Card 3: Chips & Checkbox Toggles */}
          <div className="bg-white border border-[#E8E8EC] rounded-[12px] p-6 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-[2px] transition-all duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E8EC] mb-6">
              <h3 className="font-display font-bold text-[18px] text-[#0A0A0A]">
                Chips & Checkboxes (Pill & 20px)
              </h3>
              <span className="text-[12px] font-mono text-[#9C9C9C]">Radius: 9999px</span>
            </div>

            <div className="space-y-6">
              {/* Tag Chips */}
              <div>
                <span className="text-[12px] font-mono text-[#6B6B6B] block mb-2">
                  Interactive Tag Chips (rounded-full, 4px vert × 12px horiz, 12px font)
                </span>
                <div className="flex flex-wrap gap-2">
                  {['All Systems', 'Minimalist', 'Enterprise', 'Fintech', 'DevTools'].map((chip) => {
                    const active = activeChip === chip;
                    return (
                      <button
                        key={chip}
                        onClick={() => setActiveChip(chip)}
                        className={`text-[12px] font-medium py-[4px] px-[12px] rounded-full transition-colors ${
                          active
                            ? 'bg-[#6366F1] text-white shadow-2xs'
                            : 'bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB]'
                        }`}
                      >
                        {chip}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Status Chips */}
              <div>
                <span className="text-[12px] font-mono text-[#6B6B6B] block mb-2">
                  Semantic Status Chips
                </span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center space-x-1.5 text-[12px] font-medium py-[4px] px-[12px] rounded-full bg-[#10B981]/10 text-[#047857] border border-[#10B981]/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    <span>Published</span>
                  </span>
                  <span className="inline-flex items-center space-x-1.5 text-[12px] font-medium py-[4px] px-[12px] rounded-full bg-[#F59E0B]/10 text-[#B45309] border border-[#F59E0B]/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                    <span>Pending Verification</span>
                  </span>
                  <span className="inline-flex items-center space-x-1.5 text-[12px] font-medium py-[4px] px-[12px] rounded-full bg-[#EF4444]/10 text-[#B91C1C] border border-[#EF4444]/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
                    <span>Deprecated</span>
                  </span>
                </div>
              </div>

              {/* Checkboxes: 20px size, rounded-full, gray-200 unchecked, indigo checked with white checkmark */}
              <div>
                <span className="text-[12px] font-mono text-[#6B6B6B] block mb-2">
                  Checkboxes (20px, rounded-full, used as toggles)
                </span>
                <div className="space-y-3">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={toggle1}
                      onClick={() => setToggle1(!toggle1)}
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                        toggle1
                          ? 'bg-[#6366F1] border border-[#6366F1] text-white'
                          : 'bg-[#F9FAFB] border border-[#E5E7EB]'
                      }`}
                    >
                      {toggle1 && <Check size={12} strokeWidth={3} />}
                    </button>
                    <span className="text-[14px] font-body text-[#0A0A0A]">
                      Enable automatic token compilation on pull
                    </span>
                  </label>

                  <label className="flex items-center space-x-3 cursor-pointer">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={toggle2}
                      onClick={() => setToggle2(!toggle2)}
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                        toggle2
                          ? 'bg-[#6366F1] border border-[#6366F1] text-white'
                          : 'bg-[#F9FAFB] border border-[#E5E7EB]'
                      }`}
                    >
                      {toggle2 && <Check size={12} strokeWidth={3} />}
                    </button>
                    <span className="text-[14px] font-body text-[#0A0A0A]">
                      Show WCAG AAA contrast badges
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Lists Spec */}
          <div className="bg-white border border-[#E8E8EC] rounded-[12px] p-6 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-[2px] transition-all duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E8EC] mb-6">
              <h3 className="font-display font-bold text-[18px] text-[#0A0A0A]">
                Stacked Lists
              </h3>
              <span className="text-[12px] font-mono text-[#9C9C9C]">12px vert × 16px horiz</span>
            </div>

            <div className="border border-[#E8E8EC] rounded-[8px] overflow-hidden divide-y divide-[#E8E8EC]">
              {[
                { title: 'Color Tokens Engine', version: 'v3.2', status: 'Published', date: 'Oct 26' },
                { title: 'Typography Scale (General Sans)', version: 'v1.4', status: 'Published', date: 'Oct 24' },
                { title: 'CLI Packaging Script', version: 'v2.0', status: 'Pending', date: 'Oct 21' },
                { title: 'Tailwind Plugin Generator', version: 'v0.9', status: 'Published', date: 'Oct 19' },
              ].map((row, idx) => (
                <div
                  key={idx}
                  className="py-[12px] px-[16px] flex items-center justify-between hover:bg-[#FAFAFA] transition-colors cursor-pointer"
                >
                  <div>
                    <span className="font-body font-medium text-[14px] text-[#0A0A0A] block">
                      {row.title}
                    </span>
                    <span className="font-mono text-[12px] text-[#9C9C9C]">
                      {row.version} • Updated {row.date}
                    </span>
                  </div>
                  <span
                    className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                      row.status === 'Published'
                        ? 'bg-[#10B981]/10 text-[#047857]'
                        : 'bg-[#F59E0B]/10 text-[#B45309]'
                    }`}
                  >
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full Type Scale Visualizer */}
        <div className="mt-12 p-8 bg-white border border-[#E8E8EC] rounded-[12px]">
          <h3 className="font-display font-bold text-[20px] text-[#0A0A0A] mb-6">
            Genesis Typography Scale Reference
          </h3>
          <div className="space-y-4 divide-y divide-[#E8E8EC]">
            <div className="pt-3 flex flex-col md:flex-row md:items-baseline justify-between">
              <span className="font-mono text-[12px] text-[#9C9C9C] w-48">Display (72px General Sans)</span>
              <span className="font-display font-bold text-[44px] sm:text-[60px] lg:text-[72px] leading-tight text-[#0A0A0A]">
                Design Systems
              </span>
            </div>
            <div className="pt-3 flex flex-col md:flex-row md:items-baseline justify-between">
              <span className="font-mono text-[12px] text-[#9C9C9C] w-48">Headline (60px General Sans)</span>
              <span className="font-display font-bold text-[36px] sm:text-[48px] lg:text-[60px] leading-tight text-[#0A0A0A]">
                Precision Registry
              </span>
            </div>
            <div className="pt-3 flex flex-col md:flex-row md:items-baseline justify-between">
              <span className="font-mono text-[12px] text-[#9C9C9C] w-48">Section Heading (32px)</span>
              <span className="font-display font-bold text-[28px] sm:text-[32px] text-[#0A0A0A]">
                Standardized Specifications
              </span>
            </div>
            <div className="pt-3 flex flex-col md:flex-row md:items-baseline justify-between">
              <span className="font-mono text-[12px] text-[#9C9C9C] w-48">Subhead (24px)</span>
              <span className="font-display font-medium text-[24px] text-[#0A0A0A]">
                Quietly confident aesthetics
              </span>
            </div>
            <div className="pt-3 flex flex-col md:flex-row md:items-baseline justify-between">
              <span className="font-mono text-[12px] text-[#9C9C9C] w-48">Body (15px DM Sans)</span>
              <span className="font-body text-[15px] text-[#0A0A0A] max-w-[600px] leading-relaxed">
                Body text uses DM Sans at regular weight. The contrast between geometric display and humanist body creates a refined editorial feel.
              </span>
            </div>
            <div className="pt-3 flex flex-col md:flex-row md:items-baseline justify-between">
              <span className="font-mono text-[12px] text-[#9C9C9C] w-48">Code (JetBrains Mono)</span>
              <span className="font-code text-[14px] text-[#0A0A0A]">
                npx genesis-kit pull @genesis/core --tokens=tailwind
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
