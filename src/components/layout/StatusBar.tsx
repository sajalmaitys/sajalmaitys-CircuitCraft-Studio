'use client';

import React from 'react';
import { useCircuitStore } from '../../store/circuit-store';
import { Grid, Maximize, Eye } from 'lucide-react';

export const StatusBar: React.FC = () => {
  const store = useCircuitStore();
  const { components, wires, isSimulating, zoom, gridSnap, simulationResult, viewMode } = store;

  return (
    <footer className="h-7 bg-white border-t border-slate-200 px-4 flex items-center justify-between text-[11px] font-mono text-slate-500 select-none z-20">
      <div className="flex items-center gap-4">
        {/* Simulation Engine Status */}
        <div className="flex items-center gap-1.5">
          <span
            className={`w-2 h-2 rounded-full ${
              isSimulating ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
            }`}
          />
          <span className="text-slate-800 font-bold">
            {isSimulating ? 'MNA Solver: Live' : 'MNA Solver: Paused'}
          </span>
        </div>

        <span className="text-slate-300">|</span>

        {/* Counts */}
        <div className="flex items-center gap-3 text-slate-600">
          <span>
            Components: <strong className="text-slate-900 font-bold">{components.length}</strong>
          </span>
          <span>
            Nets / Wires: <strong className="text-slate-900 font-bold">{wires.length}</strong>
          </span>
          <span>
            Ground Ref:{' '}
            <strong
              className={`font-bold ${
                simulationResult.groundNetId ? 'text-emerald-700' : 'text-amber-700'
              }`}
            >
              {simulationResult.groundNetId ? '0V Connected' : 'Auto'}
            </strong>
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-slate-600">
          <Eye className="w-3 h-3 text-slate-400" />
          <span className="capitalize">View: <strong className="text-slate-800 font-bold">{viewMode}</strong></span>
        </div>

        <span className="text-slate-300">|</span>

        <div className="flex items-center gap-1.5 text-slate-600">
          <Grid className="w-3 h-3 text-slate-400" />
          <span>Grid Snap: <strong className="text-slate-800 font-bold">{gridSnap ? '20px' : 'OFF'}</strong></span>
        </div>

        <span className="text-slate-300">|</span>

        <div className="flex items-center gap-1.5 text-slate-600">
          <Maximize className="w-3 h-3 text-slate-400" />
          <span>Zoom: <strong className="text-slate-800 font-bold">{Math.round(zoom * 100)}%</strong></span>
        </div>

        <span className="text-slate-300">|</span>

        <div className="text-cyan-700 font-bold">CircuitCraft Studio v2.0</div>
      </div>
    </footer>
  );
};
