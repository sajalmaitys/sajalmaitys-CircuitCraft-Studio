'use client';

import React, { useState } from 'react';
import { useCircuitStore } from '../../store/circuit-store';
import {
  Terminal,
  AlertTriangle,
  Info,
  CheckCircle2,
  ChevronUp,
  ChevronDown,
  XCircle,
} from 'lucide-react';

export const ERCConsole: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const store = useCircuitStore();
  const { ercErrors, simulationResult } = store;

  const errorCount = ercErrors.filter((e) => e.type === 'error').length;
  const warnCount = ercErrors.filter((e) => e.type === 'warning').length;

  return (
    <div
      className={`absolute bottom-0 left-0 right-0 z-20 transition-all duration-200 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-md ${
        isOpen ? 'h-52' : 'h-8'
      }`}
    >
      {/* Header Bar */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="h-8 px-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors select-none"
      >
        <div className="flex items-center gap-4 text-xs font-mono">
          <span className="flex items-center gap-1.5 font-bold text-slate-800">
            <Terminal className="w-3.5 h-3.5 text-cyan-700" />
            Simulation & ERC Diagnostics
          </span>

          <div className="flex items-center gap-2">
            {errorCount > 0 && (
              <span className="flex items-center gap-1 text-[11px] text-red-700 bg-red-50 px-2 py-0.5 rounded-full border border-red-200 font-semibold">
                <XCircle className="w-3 h-3 text-red-500" />
                {errorCount} Error{errorCount > 1 ? 's' : ''}
              </span>
            )}
            {warnCount > 0 && (
              <span className="flex items-center gap-1 text-[11px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 font-semibold">
                <AlertTriangle className="w-3 h-3 text-amber-500" />
                {warnCount} Warning{warnCount > 1 ? 's' : ''}
              </span>
            )}
            {errorCount === 0 && warnCount === 0 && (
              <span className="flex items-center gap-1 text-[11px] text-emerald-700 font-semibold">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                Circuit Validated
              </span>
            )}
          </div>
        </div>

        <button className="text-slate-500 hover:text-slate-800 cursor-pointer">
          {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
      </div>

      {/* Console Content */}
      {isOpen && (
        <div className="h-44 p-3 overflow-y-auto font-mono text-xs space-y-1.5 bg-slate-900 text-slate-200">
          {/* Simulation status logs */}
          {simulationResult.logs.map((log, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-[10px] text-slate-400">
                {new Date(log.timestamp).toLocaleTimeString()}
              </span>
              <span className="text-cyan-400 font-bold">[ENGINE]:</span>
              <span className="text-slate-200">{log.message}</span>
            </div>
          ))}

          {/* ERC Rules */}
          {ercErrors.map((err, i) => {
            const isErr = err.type === 'error';
            return (
              <div
                key={`erc_${i}`}
                className={`p-1.5 rounded-lg flex items-center gap-2 ${
                  isErr
                    ? 'bg-red-950/60 text-red-300 border border-red-800/60'
                    : 'bg-amber-950/50 text-amber-300 border border-amber-800/60'
                }`}
              >
                {isErr ? (
                  <AlertTriangle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                ) : (
                  <Info className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                )}
                <span className="font-bold">[{err.code}]:</span>
                <span>{err.message}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
