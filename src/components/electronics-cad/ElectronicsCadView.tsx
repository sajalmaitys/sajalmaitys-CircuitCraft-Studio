'use client';

import React, { useState } from 'react';
import { useCircuitStore } from '../../store/circuit-store';
import { COMPONENT_DEFINITIONS } from '../../lib/components-catalog';
import { generateSpiceNetlist } from '../../lib/simulation/mna-solver';
import {
  FileText,
  Layers,
  Download,
  CheckCircle2,
  Table,
  Copy,
  Cpu,
  Eye,
} from 'lucide-react';

export const ElectronicsCadView: React.FC = () => {
  const store = useCircuitStore();
  const { components, wires, projectName } = store;

  const [activeTab, setActiveTab] = useState<'schematic' | 'netlist' | 'bom' | 'pcb2d'>('schematic');
  const [copied, setCopied] = useState(false);

  // Generate SPICE netlist
  const netlist = generateSpiceNetlist(projectName, components, wires);

  // Generate Bill of Materials (BOM)
  const bomMap: Record<string, { name: string; prefix: string; value: string; count: number; refs: string[] }> = {};
  components.forEach((c) => {
    const def = COMPONENT_DEFINITIONS[c.definitionId];
    const key = `${c.definitionId}_${JSON.stringify(c.properties)}`;
    if (!bomMap[key]) {
      const val = c.properties.resistance
        ? `${c.properties.resistance}Ω`
        : c.properties.voltage
        ? `${c.properties.voltage}V`
        : c.properties.capacitance
        ? `${c.properties.capacitance * 1e6}µF`
        : c.properties.color || def?.prefix || '-';
      bomMap[key] = {
        name: def?.name || c.definitionId,
        prefix: def?.prefix || 'U',
        value: val,
        count: 0,
        refs: [],
      };
    }
    bomMap[key].count++;
    bomMap[key].refs.push(c.name);
  });

  const handleCopyNetlist = () => {
    navigator.clipboard.writeText(netlist);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadNetlist = () => {
    const blob = new Blob([netlist], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectName.toLowerCase().replace(/\s+/g, '_')}.cir`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadBOM = () => {
    const headers = 'Item,Designators,Component,Value,Quantity\n';
    const rows = Object.values(bomMap)
      .map((item, idx) => `${idx + 1},"${item.refs.join(' ')}","${item.name}","${item.value}",${item.count}`)
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectName.toLowerCase().replace(/\s+/g, '_')}_BOM.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950 overflow-hidden">
      {/* CAD Navigation Header */}
      <div className="h-12 px-6 border-b border-slate-800 bg-slate-900/90 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400" />
          <h2 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
            Electronics CAD & Design
          </h2>
        </div>

        {/* CAD Tabs */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
          {[
            { id: 'schematic', label: 'Schematic Capture', icon: FileText },
            { id: 'pcb2d', label: 'PCB Layout (2D)', icon: Cpu },
            { id: 'netlist', label: 'SPICE Netlist', icon: FileText },
            { id: 'bom', label: 'Bill of Materials (BOM)', icon: Table },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Tab View */}
      <div className="flex-1 p-6 overflow-auto">
        {/* TAB 1: Schematic Sheet */}
        {activeTab === 'schematic' && (
          <div className="max-w-4xl mx-auto bg-slate-900/80 border border-slate-700/80 rounded-2xl p-6 shadow-2xl">
            {/* Sheet Title Block */}
            <div className="border border-slate-700 rounded-xl p-4 mb-6 flex items-center justify-between bg-slate-950/60">
              <div>
                <h3 className="text-sm font-bold text-slate-100 font-mono">{projectName}</h3>
                <span className="text-xs text-slate-400">Sheet: 1 of 1 | Rev: 1.0.0</span>
              </div>
              <div className="text-right text-xs font-mono text-slate-400">
                <div>CircuitCraft Studio EDA</div>
                <div>{new Date().toLocaleDateString()}</div>
              </div>
            </div>

            {/* Schematic Components Table */}
            <h4 className="text-xs font-bold text-slate-300 mb-3">Schematic Reference Hierarchy</h4>
            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="p-3">Ref ID</th>
                    <th className="p-3">Component</th>
                    <th className="p-3">Coordinates</th>
                    <th className="p-3">Pins</th>
                    <th className="p-3">Primary Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {components.map((c) => {
                    const def = COMPONENT_DEFINITIONS[c.definitionId];
                    return (
                      <tr key={c.id} className="hover:bg-slate-800/40">
                        <td className="p-3 font-bold text-cyan-400">{c.name}</td>
                        <td className="p-3">{def?.name}</td>
                        <td className="p-3 text-slate-500">
                          X:{c.x}, Y:{c.y}
                        </td>
                        <td className="p-3 text-slate-400">{def?.pins.length || 0} pins</td>
                        <td className="p-3 text-amber-300">
                          {c.properties.resistance
                            ? `${c.properties.resistance}Ω`
                            : c.properties.voltage
                            ? `${c.properties.voltage}V`
                            : '-'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: PCB Layout 2D Preview */}
        {activeTab === 'pcb2d' && (
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            {/* PCB Board Substrate Container (Classic FR-4 Dark Olive Green) */}
            <div className="relative w-[650px] h-[450px] bg-[#0d2818] border-4 border-[#1e4620] rounded-2xl shadow-2xl p-6 overflow-hidden">
              {/* Copper Ground Plane Stipple */}
              <div
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage: 'radial-gradient(circle, #fbbf24 1px, transparent 1px)',
                  backgroundSize: '12px 12px',
                }}
              />

              {/* Silkscreen Board Title */}
              <div className="absolute top-4 left-6 text-xs font-mono font-bold text-white/90 tracking-widest uppercase">
                {projectName} [TOP COPPER + SILKSCREEN]
              </div>

              {/* PCB Corner Mounting Holes with Gold Immersion Pads */}
              {[
                { top: '16px', left: '16px' },
                { top: '16px', right: '16px' },
                { bottom: '16px', left: '16px' },
                { bottom: '16px', right: '16px' },
              ].map((pos, i) => (
                <div
                  key={i}
                  className="absolute w-7 h-7 rounded-full bg-[#d4af37] border-2 border-white/60 flex items-center justify-center shadow-md"
                  style={pos}
                >
                  <div className="w-3.5 h-3.5 rounded-full bg-[#051108]" />
                </div>
              ))}

              {/* 2D PCB Traces & Component Footprints */}
              <svg className="w-full h-full absolute inset-0 pointer-events-none">
                {/* Copper Traces */}
                {wires.map((w, idx) => {
                  const comp1 = components.find((c) => c.id === w.fromComponentId);
                  const comp2 = components.find((c) => c.id === w.toComponentId);
                  if (!comp1 || !comp2) return null;
                  const x1 = Math.min(580, Math.max(50, comp1.x * 0.9));
                  const y1 = Math.min(380, Math.max(50, comp1.y * 0.9));
                  const x2 = Math.min(580, Math.max(50, comp2.x * 0.9));
                  const y2 = Math.min(380, Math.max(50, comp2.y * 0.9));

                  return (
                    <line
                      key={idx}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#d4af37"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  );
                })}

                {/* Footprint Pads */}
                {components.map((c) => {
                  const x = Math.min(580, Math.max(50, c.x * 0.9));
                  const y = Math.min(380, Math.max(50, c.y * 0.9));
                  return (
                    <g key={c.id} transform={`translate(${x}, ${y})`}>
                      {/* Silkscreen Box */}
                      <rect
                        x="-24"
                        y="-16"
                        width="48"
                        height="32"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="1.2"
                        rx="3"
                      />
                      {/* Pads */}
                      <circle cx="-16" cy="0" r="5" fill="#d4af37" stroke="#ffffff" strokeWidth="0.8" />
                      <circle cx="-16" cy="0" r="2.2" fill="#051108" />

                      <circle cx="16" cy="0" r="5" fill="#d4af37" stroke="#ffffff" strokeWidth="0.8" />
                      <circle cx="16" cy="0" r="2.2" fill="#051108" />

                      {/* Designator */}
                      <text x="0" y="22" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
                        {c.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 flex items-center gap-4 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#0d2818] border border-slate-600" />
                FR4 Substrate
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#d4af37]" />
                ENIG Gold Copper Trace
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-white" />
                White Silkscreen
              </span>
            </div>
          </div>
        )}

        {/* TAB 3: SPICE Netlist */}
        {activeTab === 'netlist' && (
          <div className="max-w-3xl mx-auto bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
              <span className="text-xs font-mono font-bold text-slate-300 flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                Standard SPICE Deck (.cir)
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyNetlist}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-colors"
                >
                  <Copy className="w-3 h-3 text-cyan-400" />
                  <span>{copied ? 'Copied!' : 'Copy Netlist'}</span>
                </button>
                <button
                  onClick={handleDownloadNetlist}
                  className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .cir</span>
                </button>
              </div>
            </div>

            <pre className="p-6 font-mono text-xs text-emerald-400 bg-slate-950 overflow-x-auto leading-relaxed">
              {netlist}
            </pre>
          </div>
        )}

        {/* TAB 4: Bill of Materials (BOM) */}
        {activeTab === 'bom' && (
          <div className="max-w-4xl mx-auto bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
              <div>
                <h3 className="text-xs font-bold text-slate-200">Bill of Materials (BOM)</h3>
                <span className="text-[11px] text-slate-400">
                  Total Component Count: {components.length}
                </span>
              </div>

              <button
                onClick={handleDownloadBOM}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            </div>

            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="p-3 w-16">Item #</th>
                  <th className="p-3">Designators</th>
                  <th className="p-3">Component Name</th>
                  <th className="p-3">Nominal Value</th>
                  <th className="p-3 w-20 text-center">Qty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {Object.values(bomMap).map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/40">
                    <td className="p-3 text-slate-500">{idx + 1}</td>
                    <td className="p-3 font-bold text-cyan-400">{item.refs.join(', ')}</td>
                    <td className="p-3">{item.name}</td>
                    <td className="p-3 text-amber-300">{item.value}</td>
                    <td className="p-3 text-center font-bold text-white bg-slate-950/40">
                      {item.count}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
