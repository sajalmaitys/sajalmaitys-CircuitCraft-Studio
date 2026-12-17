'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Play, Check, ShieldCheck, Sun, Zap, CheckCircle2 } from 'lucide-react';

export const WireSystemShowcase: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const phaseColors = [
    {
      code: 'R',
      name: 'Phase L1',
      hex: '#D62A1E',
      bgClass: 'bg-[#D62A1E]',
      textClass: 'text-white',
      spec: '415V Phase 1 (Red)',
    },
    {
      code: 'Y',
      name: 'Phase L2',
      hex: '#F2B705',
      bgClass: 'bg-[#F2B705]',
      textClass: 'text-neutral-900',
      spec: '415V Phase 2 (Yellow)',
    },
    {
      code: 'B',
      name: 'Phase L3',
      hex: '#2457D6',
      bgClass: 'bg-[#2457D6]',
      textClass: 'text-white',
      spec: '415V Phase 3 (Blue)',
    },
    {
      code: 'N',
      name: 'Neutral',
      hex: '#111214',
      bgClass: 'bg-[#111214]',
      textClass: 'text-white',
      spec: '0V Return Line (Black)',
    },
    {
      code: 'E',
      name: 'Earth',
      hex: '#2E9E4F',
      bgClass: 'bg-[#2E9E4F]',
      textClass: 'text-white',
      spec: 'Protective PE (Green)',
    },
  ];

  const handleCopy = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <section id="system" className="py-20 border-b border-neutral-300 relative bg-technical-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12">
          <div className="text-[11px] font-mono font-bold text-[#F2471C] uppercase tracking-widest mb-2 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-[#F2471C] rounded-xs" />
            <span>SYSTEM DESIGN SPECIFICATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#111214] tracking-tight leading-[1.08] mb-4">
            Wire colours, not decoration.
          </h2>
          <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-sans">
            Red, yellow and blue are the three phases on every Indian board, black is neutral and
            green is earth. The studio uses them <em>only</em> where they mean that. Everything else
            is ink, paper and one safety orange.
          </p>
        </div>

        {/* 1. Five Phase Wire Tokens Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 mb-12">
          {phaseColors.map((color) => (
            <div
              key={color.code}
              onClick={() => handleCopy(color.hex)}
              className="group cursor-pointer bg-white rounded-2xl p-4 border border-neutral-300 shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-44 relative overflow-hidden"
            >
              {/* Colored top header box */}
              <div
                className={`${color.bgClass} ${color.textClass} w-full h-20 rounded-xl flex items-center justify-center font-display font-black text-4xl shadow-inner transition-transform group-hover:scale-102`}
              >
                {color.code}
              </div>

              {/* Specs & Hex */}
              <div className="mt-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-neutral-900">{color.name}</span>
                  <span className="font-mono text-[10px] text-neutral-500 font-semibold uppercase">
                    {copiedHex === color.hex ? 'COPIED!' : color.hex}
                  </span>
                </div>
                <div className="text-[10px] text-neutral-500 font-mono mt-0.5">{color.spec}</div>
              </div>
            </div>
          ))}
        </div>

        {/* 2. System UI Contrast Tokens Row: Safety Orange, Ink, Paper */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
          <div
            onClick={() => handleCopy('#F2471C')}
            className="bg-[#F2471C] text-white p-5 rounded-2xl flex items-center justify-between cursor-pointer hover:brightness-105 transition-all shadow-md"
          >
            <div>
              <div className="font-display font-extrabold text-lg">Safety orange</div>
              <div className="text-xs text-amber-100 font-medium">LOTO tags, primary actions & hazards</div>
            </div>
            <div className="font-mono text-xs font-bold bg-black/20 px-2 py-1 rounded">
              {copiedHex === '#F2471C' ? 'COPIED!' : '#F2471C'}
            </div>
          </div>

          <div
            onClick={() => handleCopy('#111214')}
            className="bg-[#111214] text-white p-5 rounded-2xl flex items-center justify-between cursor-pointer hover:bg-neutral-900 transition-all shadow-md"
          >
            <div>
              <div className="font-display font-extrabold text-lg">Ink</div>
              <div className="text-xs text-neutral-400 font-medium">Typography, dark HUDs & telemetry</div>
            </div>
            <div className="font-mono text-xs font-bold bg-white/10 px-2 py-1 rounded">
              {copiedHex === '#111214' ? 'COPIED!' : '#111214'}
            </div>
          </div>

          <div
            onClick={() => handleCopy('#FFFFFF')}
            className="bg-white text-[#111214] border border-neutral-300 p-5 rounded-2xl flex items-center justify-between cursor-pointer hover:bg-neutral-50 transition-all shadow-sm"
          >
            <div>
              <div className="font-display font-extrabold text-lg">Paper</div>
              <div className="text-xs text-neutral-500 font-medium">Card surfaces, schematic canvases</div>
            </div>
            <div className="font-mono text-xs font-bold bg-neutral-100 px-2 py-1 rounded text-neutral-700">
              {copiedHex === '#FFFFFF' ? 'COPIED!' : '#FFFFFF'}
            </div>
          </div>
        </div>

        {/* 3. Typography & Components Split Showcase (Directly matching Image 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Typography Spec Box (Left 5 Cols) */}
          <div className="lg:col-span-5 bg-white border border-neutral-300 rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider mb-4">
                TYPOGRAPHY SCALE
              </div>

              {/* Display Font Archivo */}
              <div className="border-b border-neutral-200 pb-6 mb-6">
                <div className="flex items-baseline gap-4">
                  <span className="text-6xl font-display font-black text-[#111214] tracking-tight">
                    Aa
                  </span>
                  <div>
                    <h4 className="font-display font-extrabold text-lg text-[#111214]">Archivo</h4>
                    <p className="text-xs text-neutral-500 font-sans">
                      Display at 104–125% width, 800–900 weight. UI at 100%.
                    </p>
                  </div>
                </div>
              </div>

              {/* JetBrains Mono & Hind */}
              <div className="space-y-4">
                <div className="flex items-baseline gap-4">
                  <span className="text-3xl font-mono font-bold text-[#111214]">0 V</span>
                  <div>
                    <h5 className="font-mono font-bold text-xs text-[#111214]">JetBrains Mono</h5>
                    <p className="text-xs text-neutral-500 font-sans">Readings, timers, voltages and telemetry</p>
                  </div>
                </div>

                <div className="flex items-baseline gap-4 pt-3 border-t border-neutral-100">
                  <span className="text-3xl font-sans font-bold text-[#111214]">Text</span>
                  <div>
                    <h5 className="font-sans font-bold text-xs text-[#111214]">Inter Sans</h5>
                    <p className="text-xs text-neutral-500 font-sans">Engineering instructions, labels and body text</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Currency Specs */}
            <div className="mt-8 pt-6 border-t border-neutral-200">
              <span className="text-[10px] font-mono text-neutral-400 block mb-1">
                INDUSTRIAL PRICING FORMAT
              </span>
              <div className="font-mono font-bold text-base sm:text-lg text-neutral-900 tracking-tight">
                ₹499 • ₹24,000 • ₹2,99,000
              </div>
            </div>
          </div>

          {/* Component Primitives Gallery (Right 7 Cols) */}
          <div className="lg:col-span-7 bg-white border border-neutral-300 rounded-3xl p-6 sm:p-8 shadow-lg space-y-6">
            <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider mb-2">
              COMPONENTS & PRIMITIVES
            </div>

            {/* Buttons Row */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/studio"
                className="px-5 py-2.5 rounded-full bg-[#F2471C] hover:bg-[#E03C12] text-white text-xs font-bold inline-flex items-center gap-2 shadow-md transition-all active:scale-95"
              >
                <span>Book a lab demo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href="/studio?demo=industrial-3phase"
                className="px-5 py-2.5 rounded-full bg-white hover:bg-neutral-100 text-neutral-900 border border-neutral-300 text-xs font-bold inline-flex items-center gap-2 transition-all active:scale-95 shadow-2xs"
              >
                <span>Try a drill</span>
                <Play className="w-3 h-3 fill-current" />
              </Link>

              <Link
                href="/studio"
                className="px-5 py-2.5 rounded-full bg-[#111214] hover:bg-neutral-800 text-white text-xs font-bold inline-flex items-center gap-2 transition-all active:scale-95"
              >
                <span>Log in</span>
              </Link>
            </div>

            {/* Segmented Toggle & Tag Badge */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="bg-neutral-200/80 p-1 rounded-full flex items-center">
                <button
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    billingCycle === 'monthly'
                      ? 'bg-white text-neutral-900 shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingCycle('yearly')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    billingCycle === 'yearly'
                      ? 'bg-[#111214] text-white shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Yearly
                </button>
              </div>

              <span className="text-[11px] font-mono text-neutral-600 bg-neutral-100 px-3 py-1 rounded-full border border-neutral-200">
                2 months free
              </span>

              <span className="text-[11px] font-mono font-bold text-[#F2471C] bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                NEW Solar drills
              </span>
            </div>

            {/* Drill Preview Mini Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* Card 1: Earthing and RCCB */}
              <div className="bg-white border border-neutral-300 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#D62A1E]" />
                    <span>03 • LEVEL 4</span>
                  </div>
                  <h4 className="font-display font-extrabold text-base text-[#111214]">
                    Earthing and RCCB
                  </h4>
                  <p className="text-xs text-neutral-600 mt-1 leading-snug">
                    Measure earth resistance, test the RCCB trip at 30 mA.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-mono text-neutral-500">
                  <span>⏱ 28 min</span>
                  <Link
                    href="/studio?workspace=industrial-cad"
                    className="w-7 h-7 rounded-full bg-neutral-100 hover:bg-[#F2471C] hover:text-white transition-colors flex items-center justify-center text-neutral-800"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Card 2: Solar Rooftop (Dark card) */}
              <div className="bg-[#111214] text-white rounded-2xl p-4 shadow-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mb-2">
                    <Sun className="w-3.5 h-3.5 text-[#F2B705]" />
                    <span>04 • LEVEL 4</span>
                  </div>
                  <h4 className="font-display font-extrabold text-base text-white">
                    Solar rooftop
                  </h4>
                  <p className="text-xs text-neutral-400 mt-1 leading-snug">
                    String a 3 kW array, set the inverter and the DC isolator.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-neutral-800 flex items-center justify-between text-xs font-mono text-neutral-400">
                  <span>⏱ 40 min</span>
                  <Link
                    href="/studio?workspace=industrial-cad"
                    className="w-7 h-7 rounded-full bg-neutral-800 hover:bg-[#F2471C] hover:text-white transition-colors flex items-center justify-center text-white"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Voltage Tester Widget */}
            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-neutral-400 block uppercase">
                  VOLTAGE TESTER
                </span>
                <span className="text-2xl font-mono font-black text-neutral-900">0 V</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2E9E4F] text-white text-xs font-mono font-bold shadow-xs">
                <Check className="w-3 h-3 stroke-[3]" />
                <span>DEAD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

