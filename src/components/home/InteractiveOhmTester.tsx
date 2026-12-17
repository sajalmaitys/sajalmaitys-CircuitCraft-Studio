'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sliders, RotateCcw, AlertOctagon, CheckCircle2, ArrowRight } from 'lucide-react';

export const InteractiveOhmTester: React.FC = () => {
  const [voltage, setVoltage] = useState<number>(5.0);
  const [resistance, setResistance] = useState<number>(220);
  const [isSwitchClosed, setIsSwitchClosed] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'realistic' | 'schematic'>('realistic');

  // Electrical computations (Red LED Vf ≈ 2.0V, max safe current 25mA)
  const ledVf = 2.0;
  const isConducting = isSwitchClosed && voltage > ledVf;
  const currentAmps = isConducting ? (voltage - ledVf) / resistance : 0;
  const currentMilliAmps = currentAmps * 1000;
  const resistorPowerMw = isConducting ? Math.pow(currentAmps, 2) * resistance * 1000 : 0;
  const isOvercurrent = currentMilliAmps > 25.0; // Red LED safe limit

  return (
    <div className="bg-white border border-neutral-300 rounded-3xl p-6 sm:p-8 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-neutral-200">
        <div>
          <div className="text-[10px] font-mono font-bold text-[#F2471C] uppercase tracking-wider mb-1">
            CIRCUIT ENGINE • LIVE MNA MATRIX
          </div>
          <h3 className="text-xl sm:text-2xl font-display font-extrabold text-[#111214] tracking-tight">
            Ohm&apos;s Law & Diode Conduction Bench
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-neutral-100 p-1 rounded-full flex items-center border border-neutral-200 text-xs font-mono font-bold">
            <button
              onClick={() => setViewMode('realistic')}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                viewMode === 'realistic' ? 'bg-[#111214] text-white shadow-2xs' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Realistic
            </button>
            <button
              onClick={() => setViewMode('schematic')}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                viewMode === 'schematic' ? 'bg-[#111214] text-white shadow-2xs' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Schematic
            </button>
          </div>

          <button
            onClick={() => {
              setVoltage(5.0);
              setResistance(220);
              setIsSwitchClosed(true);
            }}
            className="p-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 transition-colors cursor-pointer"
            title="Reset default values"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Controls Column (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Voltage Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-neutral-800">DC Supply Voltage (V_in)</label>
              <span className="font-mono text-sm font-extrabold text-[#111214] bg-neutral-100 px-2.5 py-0.5 rounded border border-neutral-200">
                {voltage.toFixed(1)} V
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="12"
              step="0.5"
              value={voltage}
              onChange={(e) => setVoltage(parseFloat(e.target.value))}
              className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-[#F2471C]"
            />
            <div className="flex justify-between text-[10px] font-mono text-neutral-400 mt-1">
              <span>0V (OFF)</span>
              <span>5.0V (TTL)</span>
              <span>12.0V (Automotive)</span>
            </div>
          </div>

          {/* Resistor Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-neutral-800">Current-Limiting Resistor (R1)</label>
              <span className="font-mono text-sm font-extrabold text-[#111214] bg-neutral-100 px-2.5 py-0.5 rounded border border-neutral-200">
                {resistance} Ω
              </span>
            </div>
            <input
              type="range"
              min="47"
              max="1000"
              step="10"
              value={resistance}
              onChange={(e) => setResistance(parseInt(e.target.value))}
              className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-[#111214]"
            />
            <div className="flex justify-between text-[10px] font-mono text-neutral-400 mt-1">
              <span>47 Ω (Danger)</span>
              <span>220 Ω (Standard)</span>
              <span>1k Ω (Muted)</span>
            </div>
          </div>

          {/* Switch Toggle Button */}
          <div className="flex items-center justify-between p-3.5 bg-neutral-50 rounded-2xl border border-neutral-200">
            <div>
              <span className="text-xs font-bold text-neutral-900 block">Knife Switch SW1</span>
              <span className="text-[10px] font-mono text-neutral-500">
                {isSwitchClosed ? 'Circuit Closed (Conducting)' : 'Circuit Open (Air Gap)'}
              </span>
            </div>
            <button
              onClick={() => setIsSwitchClosed(!isSwitchClosed)}
              className={`px-4 py-1.5 rounded-full font-mono text-xs font-bold transition-all cursor-pointer ${
                isSwitchClosed
                  ? 'bg-[#2E9E4F] text-white shadow-sm'
                  : 'bg-neutral-800 text-white'
              }`}
            >
              {isSwitchClosed ? 'CLOSED' : 'OPEN'}
            </button>
          </div>
        </div>

        {/* Visual Circuit Canvas (7 cols) */}
        <div className="lg:col-span-7 bg-[#111214] text-white rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-3 left-4 text-[10px] font-mono text-neutral-400">
            {viewMode === 'realistic' ? 'INTERACTIVE PHYSICAL PROTOTYPE' : 'ENGINEERING SCHEMATIC'}
          </div>

          {/* Circuit Graphics Canvas */}
          <div className="h-52 flex items-center justify-center relative my-2">
            <svg viewBox="0 0 400 180" className="w-full h-full max-w-md">
              {/* Wire Loop with Phase / Circuit Colors */}
              {/* Positive Top Rail */}
              <path
                d="M 60 90 L 60 40 L 160 40"
                stroke="#D62A1E"
                strokeWidth="4"
                strokeLinecap="round"
                className={isConducting ? 'animate-wire-current' : ''}
              />
              <path
                d="M 210 40 L 290 40 L 290 70"
                stroke="#D62A1E"
                strokeWidth="4"
                strokeLinecap="round"
                className={isConducting ? 'animate-wire-current' : ''}
              />

              {/* Bottom Return Rail (Black neutral / blue) */}
              <path
                d="M 290 120 L 290 150 L 60 150 L 60 90"
                stroke="#111214"
                strokeWidth="4"
                strokeLinecap="round"
                className={isConducting ? 'animate-wire-current' : ''}
              />

              {/* DC Battery Symbol */}
              <g transform="translate(60, 90)">
                <rect x="-16" y="-20" width="32" height="40" rx="4" fill="#27272A" stroke="#52525B" strokeWidth="2" />
                <text x="0" y="-5" fill="#EF4444" fontSize="10" fontWeight="bold" textAnchor="middle">+</text>
                <text x="0" y="14" fill="#A1A1AA" fontSize="12" fontWeight="bold" textAnchor="middle">-</text>
                <text x="-24" y="4" fill="#FFFFFF" fontSize="9" fontFamily="monospace" textAnchor="end">
                  {voltage.toFixed(1)}V
                </text>
              </g>

              {/* Switch SW1 */}
              <g transform="translate(185, 40)">
                <circle cx="-25" cy="0" r="4" fill="#F2471C" />
                <circle cx="25" cy="0" r="4" fill="#F2471C" />
                {isSwitchClosed ? (
                  <line x1="-25" y1="0" x2="25" y2="0" stroke="#F2471C" strokeWidth="4" strokeLinecap="round" />
                ) : (
                  <line x1="-25" y1="0" x2="20" y2="-20" stroke="#F2471C" strokeWidth="4" strokeLinecap="round" />
                )}
                <text x="0" y="-12" fill="#A1A1AA" fontSize="8" fontFamily="monospace" textAnchor="middle">
                  SW1
                </text>
              </g>

              {/* Resistor R1 */}
              <g transform="translate(250, 40)">
                <rect x="-18" y="-7" width="36" height="14" rx="2" fill="#D97706" stroke="#92400E" strokeWidth="1.5" />
                <text x="0" y="3" fill="#FFFFFF" fontSize="8" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  {resistance}Ω
                </text>
              </g>

              {/* Red LED D1 */}
              <g transform="translate(290, 95)">
                <circle
                  cx="0"
                  cy="0"
                  r="14"
                  fill={isOvercurrent ? '#991B1B' : isConducting ? '#DC2626' : '#450A0A'}
                  stroke={isConducting ? '#F87171' : '#7F1D1D'}
                  strokeWidth="2"
                  className={isConducting ? (isOvercurrent ? 'led-glow-red' : 'led-glow-red') : ''}
                />
                <text x="24" y="4" fill="#FFFFFF" fontSize="9" fontFamily="monospace">
                  LED1 {isOvercurrent ? '🔥' : isConducting ? '💡' : ''}
                </text>
              </g>
            </svg>
          </div>

          {/* Telemetry Metric Strip */}
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-neutral-800 text-center font-mono">
            <div className="bg-neutral-900 p-2 rounded-xl border border-neutral-800">
              <span className="text-[9px] text-neutral-500 uppercase block">Loop Current</span>
              <span
                className={`text-base font-bold ${
                  isOvercurrent ? 'text-red-400' : isConducting ? 'text-emerald-400' : 'text-neutral-400'
                }`}
              >
                {currentMilliAmps.toFixed(1)} mA
              </span>
            </div>

            <div className="bg-neutral-900 p-2 rounded-xl border border-neutral-800">
              <span className="text-[9px] text-neutral-500 uppercase block">R1 Dissipation</span>
              <span className="text-base font-bold text-neutral-200">
                {resistorPowerMw.toFixed(0)} mW
              </span>
            </div>

            <div className="bg-neutral-900 p-2 rounded-xl border border-neutral-800">
              <span className="text-[9px] text-neutral-500 uppercase block">Diode Status</span>
              <span
                className={`text-xs font-bold block mt-1 ${
                  isOvercurrent
                    ? 'text-red-400'
                    : isConducting
                    ? 'text-emerald-400'
                    : 'text-neutral-500'
                }`}
              >
                {isOvercurrent ? 'OVERCURRENT' : isConducting ? 'CONDUCTING' : 'OFF'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

