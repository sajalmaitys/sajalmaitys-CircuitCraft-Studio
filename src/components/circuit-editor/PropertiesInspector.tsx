'use client';

import React from 'react';
import { useCircuitStore, circuitStore } from '../../store/circuit-store';
import { COMPONENT_DEFINITIONS } from '../../lib/components-catalog';
import { DEMO_CIRCUITS } from '../../lib/default-circuits';
import { extractNets } from '../../lib/simulation/mna-solver';
import {
  RotateCw,
  Trash2,
  Sliders,
  Activity,
  Zap,
  Info,
  CheckCircle2,
  AlertTriangle,
  FolderOpen,
  Copy,
  Layers,
} from 'lucide-react';

export const PropertiesInspector: React.FC = () => {
  const store = useCircuitStore();
  const {
    components,
    wires,
    selectedComponentId,
    selectedWireId,
    simulationResult,
    ercErrors,
    isSimulating,
  } = store;

  const selectedComp = components.find((c) => c.id === selectedComponentId);
  const selectedWire = wires.find((w) => w.id === selectedWireId);

  // Compute nets for pin connection details
  const { pinToNetMap, nets, groundNetId } = extractNets(components, wires);

  // =========================================================================
  // 1. COMPONENT SELECTED
  // =========================================================================
  if (selectedComp) {
    const def = COMPONENT_DEFINITIONS[selectedComp.definitionId];
    const current = simulationResult.branchCurrents[selectedComp.id] ?? 0;
    const power = simulationResult.powerDissipation[selectedComp.id] ?? 0;
    const vDrop = current > 0 ? power / current : selectedComp.state?.vDrop ?? 0;

    return (
      <aside className="w-80 bg-white border-l border-slate-200 flex flex-col h-full z-10 select-none shadow-sm overflow-y-auto">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-50/60 flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-900 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-600" />
              Component Inspector
            </h3>
            <span className="text-[11px] text-slate-500 font-medium">{def?.name}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => circuitStore.rotateComponent(selectedComp.id)}
              title="Rotate 90° (R)"
              className="p-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 hover:text-cyan-700 border border-slate-200 shadow-xs transition-colors"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => circuitStore.duplicateComponent(selectedComp.id)}
              title="Duplicate Component (Ctrl+D)"
              className="p-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 hover:text-cyan-700 border border-slate-200 shadow-xs transition-colors"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => circuitStore.removeComponent(selectedComp.id)}
              title="Delete Component (Del)"
              className="p-1.5 rounded-lg bg-white hover:bg-red-50 text-slate-600 hover:text-red-600 border border-slate-200 shadow-xs transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Live Operating Point Card */}
        <div className="m-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-emerald-600" />
              Live Operating Point
            </span>
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full font-semibold font-mono ${
                isSimulating ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}
            >
              {isSimulating ? 'Active' : 'Paused'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <span className="text-[10px] text-slate-500 font-medium block mb-0.5">V-Drop</span>
              <span className="text-xs font-mono font-bold text-cyan-700">
                {vDrop >= 1 ? `${vDrop.toFixed(2)} V` : `${(vDrop * 1000).toFixed(0)} mV`}
              </span>
            </div>
            <div className="p-2 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <span className="text-[10px] text-slate-500 font-medium block mb-0.5">Current</span>
              <span className="text-xs font-mono font-bold text-amber-700">
                {current >= 1 ? `${current.toFixed(2)} A` : `${(current * 1000).toFixed(1)} mA`}
              </span>
            </div>
            <div className="p-2 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <span className="text-[10px] text-slate-500 font-medium block mb-0.5">Power</span>
              <span className="text-xs font-mono font-bold text-emerald-700">
                {power >= 1 ? `${power.toFixed(2)} W` : `${(power * 1000).toFixed(1)} mW`}
              </span>
            </div>
          </div>
        </div>

        {/* Editable Properties */}
        <div className="p-4 space-y-4 flex-1">
          {/* Component Reference Label */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Designator / Ref Label
            </label>
            <input
              type="text"
              value={selectedComp.name}
              onChange={(e) => circuitStore.renameComponent(selectedComp.id, e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-900 font-semibold focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none shadow-xs"
            />
          </div>

          {/* Resistor Properties */}
          {selectedComp.definitionId === 'resistor' && (
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Resistance (Ohms)
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="0.1"
                  step="1"
                  value={selectedComp.properties.resistance || 220}
                  onChange={(e) =>
                    circuitStore.updateComponentProperties(selectedComp.id, {
                      resistance: Math.max(0.01, parseFloat(e.target.value) || 1),
                    })
                  }
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-900 font-mono font-bold focus:border-cyan-600 focus:outline-none shadow-xs"
                />
                <span className="px-3.5 py-1.5 bg-slate-100 text-slate-700 text-xs rounded-xl font-bold font-mono flex items-center border border-slate-200">
                  Ω
                </span>
              </div>
              <div className="grid grid-cols-6 gap-1 mt-2">
                {[100, 220, 330, 470, 1000, 10000].map((val) => (
                  <button
                    key={val}
                    onClick={() =>
                      circuitStore.updateComponentProperties(selectedComp.id, { resistance: val })
                    }
                    className="py-1 text-[10px] font-mono font-bold bg-white hover:bg-cyan-50 text-slate-700 hover:text-cyan-700 rounded-lg border border-slate-200 transition-colors shadow-2xs"
                  >
                    {val >= 1000 ? `${val / 1000}k` : val}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* DC Voltage Source & Batteries */}
          {(selectedComp.definitionId === 'dc-voltage-source' ||
            selectedComp.definitionId === 'battery-9v' ||
            selectedComp.definitionId === 'battery-aa' ||
            selectedComp.definitionId === 'battery-coin') && (
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Supply Voltage (Volts)
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={
                    selectedComp.properties.voltage ??
                    (selectedComp.definitionId === 'battery-9v'
                      ? 9
                      : selectedComp.definitionId === 'battery-aa'
                      ? 1.5
                      : selectedComp.definitionId === 'battery-coin'
                      ? 3
                      : 5)
                  }
                  onChange={(e) =>
                    circuitStore.updateComponentProperties(selectedComp.id, {
                      voltage: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-900 font-mono font-bold focus:border-cyan-600 focus:outline-none shadow-xs"
                />
                <span className="px-3.5 py-1.5 bg-slate-100 text-slate-700 text-xs rounded-xl font-bold font-mono flex items-center border border-slate-200">
                  V
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5 mt-2">
                {[1.5, 3.3, 5, 9, 12].map((v) => (
                  <button
                    key={v}
                    onClick={() =>
                      circuitStore.updateComponentProperties(selectedComp.id, { voltage: v })
                    }
                    className="py-1 text-[10px] font-mono font-bold bg-white hover:bg-cyan-50 text-slate-700 hover:text-cyan-700 rounded-lg border border-slate-200 transition-colors shadow-2xs"
                  >
                    {v}V
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Potentiometer */}
          {selectedComp.definitionId === 'potentiometer' && (
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-[11px] font-bold text-slate-700">Wiper Position</label>
                  <span className="text-xs font-mono font-bold text-cyan-700">
                    {selectedComp.properties.position || 50}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={selectedComp.properties.position || 50}
                  onChange={(e) =>
                    circuitStore.updateComponentProperties(selectedComp.id, {
                      position: parseInt(e.target.value),
                    })
                  }
                  className="w-full accent-cyan-600 cursor-pointer"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  Total Resistance (Ω)
                </label>
                <input
                  type="number"
                  value={selectedComp.properties.totalResistance || 10000}
                  onChange={(e) =>
                    circuitStore.updateComponentProperties(selectedComp.id, {
                      totalResistance: parseFloat(e.target.value) || 1000,
                    })
                  }
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-900 font-mono font-bold focus:border-cyan-600 focus:outline-none shadow-xs"
                />
              </div>
            </div>
          )}

          {/* LED Color & Voltage Drop */}
          {selectedComp.definitionId === 'led' && (
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                LED Color & Forward Voltage
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'red', label: 'Red (2.0V)', color: 'bg-red-500', drop: 2.0 },
                  { id: 'green', label: 'Green (2.2V)', color: 'bg-green-500', drop: 2.2 },
                  { id: 'blue', label: 'Blue (3.2V)', color: 'bg-blue-500', drop: 3.2 },
                  { id: 'yellow', label: 'Amber (2.1V)', color: 'bg-yellow-500', drop: 2.1 },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() =>
                      circuitStore.updateComponentProperties(selectedComp.id, {
                        color: item.id,
                        forwardDrop: item.drop,
                      })
                    }
                    className={`p-2 rounded-xl border text-center transition-all ${
                      selectedComp.properties.color === item.id
                        ? 'border-cyan-600 bg-cyan-50 text-cyan-800 font-bold shadow-xs'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 rounded-full ${item.color} mx-auto mb-1 shadow-xs`} />
                    <span className="text-[9px] block capitalize">{item.id}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Capacitor */}
          {(selectedComp.definitionId === 'capacitor' ||
            selectedComp.definitionId === 'capacitor-electrolytic') && (
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Capacitance (µF)
              </label>
              <input
                type="number"
                step="0.1"
                value={(selectedComp.properties.capacitance || 0.0001) * 1e6}
                onChange={(e) =>
                  circuitStore.updateComponentProperties(selectedComp.id, {
                    capacitance: (parseFloat(e.target.value) || 1) * 1e-6,
                  })
                }
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-900 font-mono font-bold focus:border-cyan-600 focus:outline-none shadow-xs"
              />
            </div>
          )}

          {/* Mechanical Switch & Breaker Toggle */}
          {(selectedComp.definitionId === 'spst-switch' ||
            selectedComp.definitionId === 'pushbutton' ||
            selectedComp.definitionId === 'pushbutton-nc' ||
            selectedComp.definitionId === 'mcb-3p' ||
            selectedComp.definitionId === 'thermal-overload' ||
            selectedComp.definitionId === 'contactor-3p') && (
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <label className="text-[11px] font-bold text-slate-700 block mb-2">
                Mechanical State Control
              </label>
              <button
                onClick={() => circuitStore.toggleComponentState(selectedComp.id)}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <Zap className="w-3.5 h-3.5 text-cyan-400" />
                Toggle Switch / Contact State
              </button>
            </div>
          )}

          {/* Pin Connections Details Table */}
          <div className="pt-2">
            <label className="text-[11px] font-bold text-slate-700 block mb-2 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-slate-500" />
              Pin & Net Connections
            </label>
            <div className="rounded-xl border border-slate-200 overflow-hidden text-[11px] font-mono">
              <div className="grid grid-cols-3 bg-slate-100 p-2 font-bold text-slate-600">
                <span>Pin</span>
                <span>Type</span>
                <span>Connected Net</span>
              </div>
              <div className="divide-y divide-slate-100 bg-white">
                {def?.pins.map((pin) => {
                  const netId = pinToNetMap[`${selectedComp.id}:${pin.id}`];
                  const net = nets.find((n) => n.id === netId);
                  const isGnd = netId === groundNetId;
                  const isConnected = net && net.pinRefs.length > 1;

                  return (
                    <div key={pin.id} className="grid grid-cols-3 p-2 text-slate-700 items-center">
                      <span className="font-bold">{pin.label}</span>
                      <span className="text-[10px] text-slate-400 capitalize">{pin.type || 'passive'}</span>
                      <span
                        className={`text-[10px] font-semibold truncate ${
                          isGnd
                            ? 'text-emerald-600'
                            : isConnected
                            ? 'text-cyan-700'
                            : 'text-slate-400 italic'
                        }`}
                      >
                        {isGnd ? '0 (GND)' : isConnected ? net?.name : 'Floating (NC)'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </aside>
    );
  }

  // =========================================================================
  // 2. WIRE SELECTED
  // =========================================================================
  if (selectedWire) {
    const netId = pinToNetMap[`${selectedWire.fromComponentId}:${selectedWire.fromPinId}`];
    const netVoltage = netId !== undefined ? simulationResult.nodeVoltages[netId] ?? 0 : 0;
    const wireCurrent = selectedWire.current || 0;

    return (
      <aside className="w-80 bg-white border-l border-slate-200 flex flex-col h-full z-10 select-none p-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
          <div>
            <h3 className="text-xs font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              Wire Trace Inspector
            </h3>
            <span className="text-[11px] text-slate-400 font-mono">{selectedWire.id}</span>
          </div>
          <button
            onClick={() => circuitStore.removeWire(selectedWire.id)}
            title="Delete Wire (Del)"
            className="p-1.5 rounded-lg bg-white hover:bg-red-50 text-slate-600 hover:text-red-600 border border-slate-200 shadow-xs transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
              Connection Endpoints
            </span>
            <div className="text-xs text-slate-800 font-mono space-y-1">
              <div>
                <span className="text-slate-400">From: </span>
                <span className="font-bold text-cyan-700">{selectedWire.fromComponentId}</span> (
                {selectedWire.fromPinId})
              </div>
              <div>
                <span className="text-slate-400">To: </span>
                <span className="font-bold text-cyan-700">{selectedWire.toComponentId}</span> (
                {selectedWire.toPinId})
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Electrical Potential (Voltage)
            </span>
            <span className="text-base font-mono font-bold text-cyan-700">
              {netVoltage.toFixed(3)} V
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Branch Current
            </span>
            <span className="text-base font-mono font-bold text-amber-700">
              {wireCurrent >= 1 ? `${wireCurrent.toFixed(2)} A` : `${(wireCurrent * 1000).toFixed(2)} mA`}
            </span>
          </div>
        </div>
      </aside>
    );
  }

  // =========================================================================
  // 3. NOTHING SELECTED (Project Overview & Demos)
  // =========================================================================
  return (
    <aside className="w-80 bg-white border-l border-slate-200 flex flex-col h-full z-10 select-none overflow-y-auto shadow-sm">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/60">
        <h3 className="text-xs font-bold text-slate-900 flex items-center gap-2">
          <Info className="w-4 h-4 text-cyan-600" />
          Circuit Project Overview
        </h3>
        <span className="text-[11px] text-slate-500">Select any component or wire to inspect</span>
      </div>

      {/* Circuit Stats Summary */}
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 shadow-2xs">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-0.5">
              Components
            </span>
            <span className="text-xl font-bold text-cyan-700 font-mono">{components.length}</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 shadow-2xs">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-0.5">
              Wires
            </span>
            <span className="text-xl font-bold text-cyan-700 font-mono">{wires.length}</span>
          </div>
        </div>

        {/* Electrical Health Diagnostics */}
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
              {ercErrors.filter((e) => e.type === 'error').length > 0 ? (
                <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              )}
              Electrical Rule Check (ERC)
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              {ercErrors.length} notices
            </span>
          </div>

          {ercErrors.length === 0 ? (
            <p className="text-[11px] text-emerald-700 font-medium">
              All connections validated. No shorts or floating terminals.
            </p>
          ) : (
            <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
              {ercErrors.slice(0, 3).map((err, i) => (
                <div
                  key={i}
                  className={`text-[10px] p-2 rounded-xl flex items-start gap-1.5 ${
                    err.type === 'error'
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}
                >
                  <span className="font-bold uppercase tracking-wider">{err.code}:</span>
                  <span className="line-clamp-2">{err.message}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Preloaded Demo Circuits */}
        <div className="pt-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 mb-2.5">
            <FolderOpen className="w-4 h-4 text-cyan-600" />
            Quick Demo Circuits
          </div>

          <div className="space-y-2">
            {DEMO_CIRCUITS.map((demo) => (
              <button
                key={demo.id}
                onClick={() => circuitStore.loadDemoCircuit(demo.id)}
                className="w-full text-left p-3 rounded-2xl bg-white hover:bg-cyan-50/50 border border-slate-200 hover:border-cyan-400 transition-all group shadow-2xs hover:shadow-xs"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-slate-800 group-hover:text-cyan-700 transition-colors">
                    {demo.name}
                  </span>
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded-full font-mono uppercase font-semibold ${
                      demo.category === 'industrial'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-cyan-100 text-cyan-800'
                    }`}
                  >
                    {demo.category}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                  {demo.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
