'use client';

import React from 'react';
import { X, Keyboard, Zap, Cpu, Layers, Factory } from 'lucide-react';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'R', desc: 'Rotate selected component by 90°' },
    { key: 'Del / Backspace', desc: 'Delete selected component or wire' },
    { key: 'Ctrl + Z', desc: 'Undo previous action' },
    { key: 'Ctrl + Y', desc: 'Redo previously undone action' },
    { key: 'Click Pin', desc: 'Start or complete wire connection' },
    { key: 'Escape', desc: 'Deselect element or cancel wire drawing' },
    { key: 'Scroll Wheel', desc: 'Zoom in and zoom out of canvas' },
    { key: 'Drag Background', desc: 'Pan canvas workspace smoothly' },
    { key: 'Click Switch', desc: 'Directly toggle switch / contact state' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Keyboard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">Keyboard Shortcuts & Guide</h3>
              <p className="text-xs text-slate-400">CircuitCraft Studio Quick Reference</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Shortcuts Table */}
        <div className="p-5 space-y-2 overflow-y-auto max-h-[60vh]">
          {shortcuts.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs"
            >
              <span className="text-slate-300 font-medium">{item.desc}</span>
              <kbd className="px-2.5 py-1 rounded-md bg-slate-800 text-cyan-400 font-mono font-bold text-[11px] border border-slate-700 shadow-sm">
                {item.key}
              </kbd>
            </div>
          ))}

          {/* Workspaces Summary */}
          <div className="mt-4 pt-4 border-t border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-slate-200">Integrated Studio Workspaces</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="font-bold text-cyan-400 flex items-center gap-1.5 mb-1">
                  <Zap className="w-3.5 h-3.5" />
                  Circuit Editor
                </span>
                <p className="text-[11px] text-slate-400">
                  Interactive schematic canvas with real-time MNA DC simulation & electron flow.
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="font-bold text-cyan-400 flex items-center gap-1.5 mb-1">
                  <Cpu className="w-3.5 h-3.5" />
                  Code & Hardware Lab
                </span>
                <p className="text-[11px] text-slate-400">
                  Write Arduino C++ sketches, compile, run on virtual Uno, and inspect serial monitor.
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="font-bold text-cyan-400 flex items-center gap-1.5 mb-1">
                  <Layers className="w-3.5 h-3.5" />
                  Electronics CAD
                </span>
                <p className="text-[11px] text-slate-400">
                  Schematic hierarchy, 2D PCB layout with copper traces, SPICE netlist export & BOM.
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="font-bold text-cyan-400 flex items-center gap-1.5 mb-1">
                  <Factory className="w-3.5 h-3.5" />
                  Industrial CAD
                </span>
                <p className="text-[11px] text-slate-400">
                  3-phase motor control, contactor latching, overload trip, and DIN-rail panel layouts.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs transition-colors"
          >
            Got it, Let's Build!
          </button>
        </div>
      </div>
    </div>
  );
};
