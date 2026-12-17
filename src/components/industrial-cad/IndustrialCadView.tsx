'use client';

import React, { useState } from 'react';
import {
  Factory,
  Zap,
  Play,
  RotateCcw,
  AlertTriangle,
  Layers,
  Sliders,
  CheckCircle2,
  Table,
} from 'lucide-react';

export const IndustrialCadView: React.FC = () => {
  // Industrial starter state
  const [mcbClosed, setMcbClosed] = useState(true);
  const [km1Energized, setKm1Energized] = useState(false);
  const [overloadTripped, setOverloadTripped] = useState(false);
  const [mode, setMode] = useState<'dol' | 'stardelta'>('dol');
  const [activeTab, setActiveTab] = useState<'schematic' | 'panel' | 'bom'>('schematic');

  // Pushbutton actions
  const handlePressStart = () => {
    if (!mcbClosed || overloadTripped) return;
    setKm1Energized(true); // Latch
  };

  const handlePressStop = () => {
    setKm1Energized(false); // Unlatch
  };

  const handleTripOverload = () => {
    setOverloadTripped((prev) => {
      const next = !prev;
      if (next) setKm1Energized(false);
      return next;
    });
  };

  const isMotorRunning = mcbClosed && km1Energized && !overloadTripped;

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950 overflow-hidden">
      {/* Industrial Toolbar */}
      <div className="h-12 px-6 border-b border-slate-800 bg-slate-900/90 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Factory className="w-4 h-4 text-amber-400" />
          <h2 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
            Industrial Electrical CAD & Automation
          </h2>

          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
            <button
              onClick={() => setMode('dol')}
              className={`px-2.5 py-1 rounded font-semibold transition-colors ${
                mode === 'dol' ? 'bg-amber-500/20 text-amber-300' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Direct-On-Line (DOL)
            </button>
            <button
              onClick={() => setMode('stardelta')}
              className={`px-2.5 py-1 rounded font-semibold transition-colors ${
                mode === 'stardelta'
                  ? 'bg-amber-500/20 text-amber-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Star-Delta (Wye-Delta)
            </button>
          </div>
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('schematic')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              activeTab === 'schematic'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Power & Control Schematics</span>
          </button>
          <button
            onClick={() => setActiveTab('panel')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              activeTab === 'panel'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>DIN-Rail Panel Layout</span>
          </button>
          <button
            onClick={() => setActiveTab('bom')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              activeTab === 'bom'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Table className="w-3.5 h-3.5" />
            <span>Industrial Parts BOM</span>
          </button>
        </div>
      </div>

      {/* Main View Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* TAB 1: Power & Control Schematics */}
        {activeTab === 'schematic' && (
          <div className="flex-1 flex h-full">
            {/* Left Diagram Canvas */}
            <div className="flex-1 p-6 overflow-auto bg-slate-950 flex flex-col items-center">
              <div className="w-[820px] bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-100 font-mono">
                      {mode === 'dol'
                        ? 'Direct-On-Line (DOL) 3-Phase Induction Motor Starter'
                        : 'Star-Delta Automatic Motor Starter (KM1/KM2/KM3)'}
                    </h3>
                    <span className="text-xs text-slate-400 font-mono">
                      Standard: IEC 60947-4-1 | Voltage: 3~ 400V AC 50Hz
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold font-mono flex items-center gap-1.5 ${
                        isMotorRunning
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isMotorRunning ? 'bg-emerald-400 animate-ping' : 'bg-slate-600'
                        }`}
                      />
                      {isMotorRunning ? 'MOTOR RUNNING (1440 RPM)' : 'MOTOR STOPPED'}
                    </span>
                  </div>
                </div>

                {/* SVG Industrial Schematic Canvas */}
                <svg className="w-full h-[400px] bg-slate-950 rounded-xl border border-slate-800/80">
                  {/* Power Circuit Bus lines: L1 (Red), L2 (Yellow), L3 (Blue), PE (Green) */}
                  <g>
                    <text x="30" y="30" fill="#f87171" fontSize="11" fontWeight="bold">
                      L1 400V
                    </text>
                    <text x="70" y="30" fill="#facc15" fontSize="11" fontWeight="bold">
                      L2 400V
                    </text>
                    <text x="110" y="30" fill="#60a5fa" fontSize="11" fontWeight="bold">
                      L3 400V
                    </text>
                    <text x="150" y="30" fill="#4ade80" fontSize="11" fontWeight="bold">
                      PE
                    </text>

                    {/* Main bus lines */}
                    <line x1="45" y1="40" x2="45" y2="90" stroke="#f87171" strokeWidth="2.5" />
                    <line x1="85" y1="40" x2="85" y2="90" stroke="#facc15" strokeWidth="2.5" />
                    <line x1="125" y1="40" x2="125" y2="90" stroke="#60a5fa" strokeWidth="2.5" />
                    <line x1="160" y1="40" x2="160" y2="340" stroke="#4ade80" strokeWidth="2" strokeDasharray="6,4" />

                    {/* QF1 Circuit Breaker */}
                    <rect x="30" y="90" width="110" height="40" fill="#0f172a" stroke="#64748b" rx="4" />
                    <text x="85" y="115" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="bold">
                      QF1 (16A) [{mcbClosed ? 'CLOSED' : 'OPEN'}]
                    </text>
                    <line x1="45" y1="130" x2="45" y2="160" stroke="#f87171" strokeWidth="2.5" />
                    <line x1="85" y1="130" x2="85" y2="160" stroke="#facc15" strokeWidth="2.5" />
                    <line x1="125" y1="130" x2="125" y2="160" stroke="#60a5fa" strokeWidth="2.5" />

                    {/* KM1 Main Contactor */}
                    <rect
                      x="30"
                      y="160"
                      width="110"
                      height="45"
                      fill={km1Energized ? '#064e3b' : '#0f172a'}
                      stroke={km1Energized ? '#10b981' : '#64748b'}
                      rx="4"
                    />
                    <text x="85" y="187" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="bold">
                      KM1 [{km1Energized ? 'ENERGIZED' : 'DE-ENERGIZED'}]
                    </text>
                    <line x1="45" y1="205" x2="45" y2="235" stroke="#f87171" strokeWidth="2.5" />
                    <line x1="85" y1="205" x2="85" y2="235" stroke="#facc15" strokeWidth="2.5" />
                    <line x1="125" y1="205" x2="125" y2="235" stroke="#60a5fa" strokeWidth="2.5" />

                    {/* FR1 Thermal Overload Relay */}
                    <rect
                      x="30"
                      y="235"
                      width="110"
                      height="45"
                      fill={overloadTripped ? '#7f1d1d' : '#0f172a'}
                      stroke={overloadTripped ? '#ef4444' : '#64748b'}
                      rx="4"
                    />
                    <text x="85" y="262" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="bold">
                      FR1 [{overloadTripped ? 'TRIPPED' : 'NORMAL'}]
                    </text>
                    <line x1="45" y1="280" x2="45" y2="310" stroke="#f87171" strokeWidth="2.5" />
                    <line x1="85" y1="280" x2="85" y2="310" stroke="#facc15" strokeWidth="2.5" />
                    <line x1="125" y1="280" x2="125" y2="310" stroke="#60a5fa" strokeWidth="2.5" />

                    {/* M1 3-Phase Induction Motor */}
                    <circle
                      cx="85"
                      cy="345"
                      r="32"
                      fill="#1e293b"
                      stroke={isMotorRunning ? '#10b981' : '#64748b'}
                      strokeWidth="3"
                    />
                    <text x="85" y="342" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="bold">
                      M 3~
                    </text>
                    <text
                      x="85"
                      y="358"
                      textAnchor="middle"
                      fill={isMotorRunning ? '#34d399' : '#94a3b8'}
                      fontSize="9"
                      fontWeight="bold"
                    >
                      {isMotorRunning ? '1440 RPM' : '0 RPM'}
                    </text>
                  </g>

                  {/* Divider */}
                  <line x1="230" y1="20" x2="230" y2="380" stroke="#334155" strokeWidth="1" strokeDasharray="4,4" />

                  {/* Control Circuit (24VDC / 230VAC Latch) */}
                  <g transform="translate(260, 20)">
                    <text x="0" y="20" fill="#38bdf8" fontSize="11" fontWeight="bold">
                      CONTROL CIRCUIT (24V DC / LATCHING)
                    </text>

                    {/* Power rail +24V */}
                    <line x1="0" y1="40" x2="500" y2="40" stroke="#38bdf8" strokeWidth="2.5" />
                    <text x="510" y="44" fill="#38bdf8" fontSize="10" fontWeight="bold">
                      +24V
                    </text>

                    {/* Vertical line through stop button SB1 */}
                    <line x1="50" y1="40" x2="50" y2="90" stroke="#38bdf8" strokeWidth="2" />
                    <rect x="30" y="90" width="40" height="30" fill="#1e293b" stroke="#ef4444" rx="3" />
                    <text x="50" y="108" textAnchor="middle" fill="#f8fafc" fontSize="9" fontWeight="bold">
                      SB1
                    </text>
                    <text x="50" y="132" textAnchor="middle" fill="#ef4444" fontSize="8">
                      STOP (NC)
                    </text>

                    <line x1="50" y1="120" x2="50" y2="160" stroke="#38bdf8" strokeWidth="2" />

                    {/* Parallel Branch: SB2 Start (NO) and KM1 Aux Contact (13-14) */}
                    <line x1="50" y1="160" x2="130" y2="160" stroke="#38bdf8" strokeWidth="2" />
                    <line x1="50" y1="160" x2="50" y2="180" stroke="#38bdf8" strokeWidth="2" />
                    <line x1="130" y1="160" x2="130" y2="180" stroke="#38bdf8" strokeWidth="2" />

                    {/* Start Button SB2 */}
                    <rect x="30" y="180" width="40" height="30" fill="#1e293b" stroke="#10b981" rx="3" />
                    <text x="50" y="198" textAnchor="middle" fill="#f8fafc" fontSize="9" fontWeight="bold">
                      SB2
                    </text>
                    <text x="50" y="222" textAnchor="middle" fill="#10b981" fontSize="8">
                      START (NO)
                    </text>

                    {/* Latching contact KM1 13-14 */}
                    <rect
                      x="110"
                      y="180"
                      width="40"
                      height="30"
                      fill={km1Energized ? '#064e3b' : '#1e293b'}
                      stroke={km1Energized ? '#34d399' : '#64748b'}
                      rx="3"
                    />
                    <text x="130" y="198" textAnchor="middle" fill="#f8fafc" fontSize="8" fontWeight="bold">
                      KM1
                    </text>
                    <text x="130" y="222" textAnchor="middle" fill="#38bdf8" fontSize="8">
                      13-14 (NO)
                    </text>

                    <line x1="50" y1="210" x2="50" y2="240" stroke="#38bdf8" strokeWidth="2" />
                    <line x1="130" y1="210" x2="130" y2="240" stroke="#38bdf8" strokeWidth="2" />
                    <line x1="50" y1="240" x2="130" y2="240" stroke="#38bdf8" strokeWidth="2" />

                    <line x1="90" y1="240" x2="90" y2="260" stroke="#38bdf8" strokeWidth="2" />

                    {/* Overload NC 95-96 */}
                    <rect
                      x="70"
                      y="260"
                      width="40"
                      height="25"
                      fill={overloadTripped ? '#7f1d1d' : '#1e293b'}
                      stroke={overloadTripped ? '#ef4444' : '#eab308'}
                      rx="3"
                    />
                    <text x="90" y="276" textAnchor="middle" fill="#f8fafc" fontSize="8" fontWeight="bold">
                      FR1 95-96
                    </text>

                    <line x1="90" y1="285" x2="90" y2="305" stroke="#38bdf8" strokeWidth="2" />

                    {/* KM1 Coil A1-A2 */}
                    <circle
                      cx="90"
                      cy="325"
                      r="18"
                      fill={km1Energized ? '#064e3b' : '#1e293b'}
                      stroke={km1Energized ? '#10b981' : '#64748b'}
                      strokeWidth="2"
                    />
                    <text x="90" y="329" textAnchor="middle" fill="#f8fafc" fontSize="9" fontWeight="bold">
                      KM1
                    </text>

                    <line x1="90" y1="343" x2="90" y2="360" stroke="#38bdf8" strokeWidth="2" />

                    {/* Ground Rail 0V */}
                    <line x1="0" y1="360" x2="500" y2="360" stroke="#10b981" strokeWidth="2.5" />
                    <text x="510" y="364" fill="#10b981" fontSize="10" fontWeight="bold">
                      0V
                    </text>

                    {/* Indicator Lamps */}
                    {/* Run Lamp HL1 */}
                    <g transform="translate(240, 240)">
                      <circle
                        cx="0"
                        cy="85"
                        r="14"
                        fill={isMotorRunning ? '#22c55e' : '#1e293b'}
                        stroke="#22c55e"
                        strokeWidth="2"
                      />
                      <line x1="-8" y1="77" x2="8" y2="93" stroke="#ffffff" strokeWidth="1.5" />
                      <line x1="-8" y1="93" x2="8" y2="77" stroke="#ffffff" strokeWidth="1.5" />
                      <text x="0" y="112" textAnchor="middle" fill="#22c55e" fontSize="8" fontWeight="bold">
                        HL1 (RUN)
                      </text>
                    </g>

                    {/* Trip Lamp HL2 */}
                    <g transform="translate(320, 240)">
                      <circle
                        cx="0"
                        cy="85"
                        r="14"
                        fill={overloadTripped ? '#f59e0b' : '#1e293b'}
                        stroke="#f59e0b"
                        strokeWidth="2"
                      />
                      <line x1="-8" y1="77" x2="8" y2="93" stroke="#ffffff" strokeWidth="1.5" />
                      <line x1="-8" y1="93" x2="8" y2="77" stroke="#ffffff" strokeWidth="1.5" />
                      <text x="0" y="112" textAnchor="middle" fill="#f59e0b" fontSize="8" fontWeight="bold">
                        HL2 (TRIP)
                      </text>
                    </g>
                  </g>
                </svg>
              </div>
            </div>

            {/* Right Interactive Control Console */}
            <div className="w-80 bg-slate-900 border-l border-slate-800 p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  Operator Station Controls
                </h3>

                {/* Operator Pushbuttons */}
                <div className="space-y-3">
                  <button
                    onClick={handlePressStart}
                    disabled={!mcbClosed || overloadTripped}
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40 transition-all"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>START MOTOR (SB2)</span>
                  </button>

                  <button
                    onClick={handlePressStop}
                    className="w-full py-3 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-red-950/40 transition-all"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>STOP MOTOR (SB1)</span>
                  </button>

                  <button
                    onClick={handleTripOverload}
                    className={`w-full py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      overloadTripped
                        ? 'bg-amber-500/20 text-amber-400 border-amber-500/50'
                        : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700'
                    }`}
                  >
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <span>{overloadTripped ? 'RESET OVERLOAD' : 'SIMULATE OVERLOAD TRIP'}</span>
                  </button>

                  <div className="pt-2">
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                      Main Circuit Breaker QF1
                    </label>
                    <button
                      onClick={() => setMcbClosed(!mcbClosed)}
                      className={`w-full py-2 rounded-lg text-xs font-bold border transition-colors ${
                        mcbClosed
                          ? 'bg-emerald-950/40 text-emerald-300 border-emerald-800/60'
                          : 'bg-red-950/40 text-red-300 border-red-800/60'
                      }`}
                    >
                      QF1: {mcbClosed ? 'CLOSED (ON)' : 'OPEN (ISOLATED)'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Status HUD */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs space-y-1.5">
                <div className="text-slate-400 font-bold mb-1">Telemetry Status</div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Contactor KM1:</span>
                  <span className={km1Energized ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
                    {km1Energized ? 'LATCHED' : 'OPEN'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Overload FR1:</span>
                  <span className={overloadTripped ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                    {overloadTripped ? 'TRIPPED' : 'NORMAL'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Speed (RPM):</span>
                  <span className="text-amber-400 font-bold">{isMotorRunning ? '1440 RPM' : '0 RPM'}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DIN-Rail Control Panel Layout */}
        {activeTab === 'panel' && (
          <div className="flex-1 p-6 overflow-auto bg-slate-950 flex flex-col items-center">
            <div className="w-[820px] bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
              <h3 className="text-sm font-bold text-slate-100 font-mono mb-4">
                Enclosure Backplate & DIN-Rail Layout (TS35 Rail)
              </h3>

              {/* Steel Enclosure Interior with DIN-Rail */}
              <div className="relative w-full h-[360px] bg-[#1a202c] border-4 border-slate-700 rounded-xl p-6 overflow-hidden">
                {/* Horizontal Slotted Wire Duct Top */}
                <div className="w-full h-8 bg-slate-800 border-y border-slate-600 flex items-center justify-around">
                  <span className="text-[10px] font-mono text-slate-400">SLOTTED WIRE DUCT (TOP)</span>
                </div>

                {/* DIN Rail Metallic Aluminum extrusion */}
                <div className="my-10 w-full h-10 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-400 border-y border-slate-500 shadow-md relative flex items-center px-4">
                  {/* Mounted Components on DIN-Rail */}
                  <div className="absolute flex gap-3 -top-12 left-8">
                    {/* MCB */}
                    <div className="w-20 h-32 bg-slate-900 border-2 border-slate-600 rounded-md p-2 flex flex-col justify-between text-center shadow-2xl">
                      <span className="text-[9px] font-mono font-bold text-slate-200">QF1 16A</span>
                      <div className={`w-4 h-8 mx-auto rounded ${mcbClosed ? 'bg-emerald-500' : 'bg-red-500'}`} />
                      <span className="text-[8px] text-slate-400">MCB 3P</span>
                    </div>

                    {/* Contactor */}
                    <div className="w-28 h-32 bg-slate-900 border-2 border-slate-600 rounded-md p-2 flex flex-col justify-between text-center shadow-2xl">
                      <span className="text-[9px] font-mono font-bold text-slate-200">KM1 24VDC</span>
                      <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center font-bold text-[9px] ${km1Energized ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
                        {km1Energized ? 'ON' : 'OFF'}
                      </div>
                      <span className="text-[8px] text-slate-400">TeSys D 9A</span>
                    </div>

                    {/* Thermal Overload */}
                    <div className="w-24 h-32 bg-slate-900 border-2 border-slate-600 rounded-md p-2 flex flex-col justify-between text-center shadow-2xl">
                      <span className="text-[9px] font-mono font-bold text-slate-200">FR1 (10A)</span>
                      <div className="w-6 h-6 mx-auto rounded bg-amber-500 flex items-center justify-center text-[8px] font-bold text-slate-900">
                        RESET
                      </div>
                      <span className="text-[8px] text-slate-400">LRD Relay</span>
                    </div>

                    {/* Terminal Blocks X1 */}
                    <div className="flex gap-0.5 ml-4">
                      {['L1', 'L2', 'L3', 'PE', '+24', '0V', '101', '102'].map((term, i) => (
                        <div key={i} className="w-5 h-28 bg-amber-600/80 border border-amber-800 rounded-sm text-center flex flex-col justify-between py-1 text-[8px] font-bold text-white">
                          <span>•</span>
                          <span className="transform -rotate-90">{term}</span>
                          <span>•</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Horizontal Slotted Wire Duct Bottom */}
                <div className="w-full h-8 bg-slate-800 border-y border-slate-600 flex items-center justify-around mt-12">
                  <span className="text-[10px] font-mono text-slate-400">SLOTTED WIRE DUCT (BOTTOM)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Industrial BOM */}
        {activeTab === 'bom' && (
          <div className="flex-1 p-6 overflow-auto bg-slate-950 flex flex-col items-center">
            <div className="w-[820px] bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
              <h3 className="text-sm font-bold text-slate-100 font-mono mb-4">
                Industrial Electrical Bill of Materials (BOM)
              </h3>

              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="p-3">Tag</th>
                    <th className="p-3">Description</th>
                    <th className="p-3">Manufacturer Part #</th>
                    <th className="p-3">Specification</th>
                    <th className="p-3 text-center">Qty</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  <tr className="hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-amber-400">QF1</td>
                    <td className="p-3">Miniature Circuit Breaker (MCB)</td>
                    <td className="p-3 text-slate-400">A9F74316</td>
                    <td className="p-3">3-Pole, 16A, Curve C, 10kA</td>
                    <td className="p-3 text-center">1</td>
                  </tr>
                  <tr className="hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-amber-400">KM1</td>
                    <td className="p-3">Magnetic Power Contactor</td>
                    <td className="p-3 text-slate-400">LC1D09BD</td>
                    <td className="p-3">3P NO, 9A AC-3, Coil 24V DC + 1NO Aux</td>
                    <td className="p-3 text-center">1</td>
                  </tr>
                  <tr className="hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-amber-400">FR1</td>
                    <td className="p-3">Bimetallic Thermal Overload Relay</td>
                    <td className="p-3 text-slate-400">LRD14</td>
                    <td className="p-3">Current Range 7-10A, Class 10A</td>
                    <td className="p-3 text-center">1</td>
                  </tr>
                  <tr className="hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-amber-400">M1</td>
                    <td className="p-3">Three-Phase Induction Motor</td>
                    <td className="p-3 text-slate-400">1LE1001-1BB2</td>
                    <td className="p-3">4.0 kW, 400V, 1440 RPM, IP55, IE3</td>
                    <td className="p-3 text-center">1</td>
                  </tr>
                  <tr className="hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-amber-400">SB1 / SB2</td>
                    <td className="p-3">22mm Industrial Pushbuttons</td>
                    <td className="p-3 text-slate-400">XB4BA31 / XB4BA42</td>
                    <td className="p-3">Red (NC) Stop + Green (NO) Start</td>
                    <td className="p-3 text-center">2</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
