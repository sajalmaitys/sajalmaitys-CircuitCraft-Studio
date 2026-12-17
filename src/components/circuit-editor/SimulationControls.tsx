'use client';

import React from 'react';
import { useCircuitStore, circuitStore } from '../../store/circuit-store';
import {
  Play,
  Pause,
  RotateCcw,
  Gauge,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Grid,
  Undo2,
  Redo2,
  Trash2,
  Copy,
  ClipboardPaste,
  RotateCw,
  Eye,
  Focus,
} from 'lucide-react';

export const SimulationControls: React.FC = () => {
  const store = useCircuitStore();
  const {
    isSimulating,
    multimeter,
    zoom,
    gridSnap,
    canUndo,
    canRedo,
    selectedComponentId,
    selectedWireId,
    clipboard,
    viewMode,
  } = store;

  return (
    <div className="absolute top-3 left-4 z-20 flex items-center gap-1.5 bg-white/95 backdrop-blur-md border border-slate-200/90 p-1.5 rounded-2xl shadow-lg shadow-slate-200/50 select-none">
      {/* Simulation Play / Pause Button */}
      <button
        onClick={() => circuitStore.toggleSimulation()}
        className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all shadow-xs cursor-pointer ${
          isSimulating
            ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-200'
            : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200'
        }`}
      >
        {isSimulating ? (
          <>
            <Pause className="w-3.5 h-3.5 fill-current" />
            <span>Pause</span>
          </>
        ) : (
          <>
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Simulate</span>
          </>
        )}
      </button>

      {/* Reset State / Re-solve */}
      <button
        onClick={() => circuitStore.runSimulation()}
        title="Re-run DC Operating Point Solver"
        className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-cyan-700 border border-slate-200 transition-colors cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>

      <div className="h-5 w-px bg-slate-200 mx-0.5" />

      {/* View Mode Toggle: Realistic vs Schematic */}
      <div className="flex bg-slate-100 p-0.5 rounded-xl border border-slate-200 text-xs font-semibold">
        <button
          onClick={() => circuitStore.setViewMode('realistic')}
          title="Physical Real-World Electronics View"
          className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
            viewMode === 'realistic'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          Realistic
        </button>
        <button
          onClick={() => circuitStore.setViewMode('schematic')}
          title="Standard Engineering Schematic View"
          className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
            viewMode === 'schematic'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          Schematic
        </button>
      </div>

      <div className="h-5 w-px bg-slate-200 mx-0.5" />

      {/* Multimeter Probe HUD Toggle */}
      <button
        onClick={() => circuitStore.toggleMultimeter()}
        title="Toggle Multimeter Probe HUD (Hover wire/pin to inspect V, I, P)"
        className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
          multimeter.enabled
            ? 'bg-cyan-600 text-white shadow-xs'
            : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
        }`}
      >
        <Gauge className="w-3.5 h-3.5" />
        <span>Probe HUD</span>
      </button>

      <div className="h-5 w-px bg-slate-200 mx-0.5" />

      {/* Edit Actions: Undo, Redo, Copy, Paste, Rotate, Delete */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => circuitStore.undo()}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          className={`p-2 rounded-xl transition-colors ${
            canUndo
              ? 'bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-cyan-700 border border-slate-200 cursor-pointer'
              : 'bg-slate-50 text-slate-300 border border-slate-100 cursor-not-allowed'
          }`}
        >
          <Undo2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => circuitStore.redo()}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
          className={`p-2 rounded-xl transition-colors ${
            canRedo
              ? 'bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-cyan-700 border border-slate-200 cursor-pointer'
              : 'bg-slate-50 text-slate-300 border border-slate-100 cursor-not-allowed'
          }`}
        >
          <Redo2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => circuitStore.copySelectedComponent()}
          disabled={!selectedComponentId}
          title="Copy Component (Ctrl+C)"
          className={`p-2 rounded-xl transition-colors ${
            selectedComponentId
              ? 'bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-cyan-700 border border-slate-200 cursor-pointer'
              : 'bg-slate-50 text-slate-300 border border-slate-100 cursor-not-allowed'
          }`}
        >
          <Copy className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => circuitStore.pasteComponent()}
          disabled={!clipboard}
          title="Paste Component (Ctrl+V)"
          className={`p-2 rounded-xl transition-colors ${
            clipboard
              ? 'bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-cyan-700 border border-slate-200 cursor-pointer'
              : 'bg-slate-50 text-slate-300 border border-slate-100 cursor-not-allowed'
          }`}
        >
          <ClipboardPaste className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => {
            if (selectedComponentId) circuitStore.rotateComponent(selectedComponentId);
          }}
          disabled={!selectedComponentId}
          title="Rotate Selected Component (R)"
          className={`p-2 rounded-xl transition-colors ${
            selectedComponentId
              ? 'bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-cyan-700 border border-slate-200 cursor-pointer'
              : 'bg-slate-50 text-slate-300 border border-slate-100 cursor-not-allowed'
          }`}
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => {
            if (selectedComponentId) circuitStore.removeComponent(selectedComponentId);
            if (selectedWireId) circuitStore.removeWire(selectedWireId);
          }}
          disabled={!selectedComponentId && !selectedWireId}
          title="Delete Selected Element (Del)"
          className={`p-2 rounded-xl transition-colors ${
            selectedComponentId || selectedWireId
              ? 'bg-slate-50 hover:bg-red-50 text-slate-700 hover:text-red-600 border border-slate-200 cursor-pointer'
              : 'bg-slate-50 text-slate-300 border border-slate-100 cursor-not-allowed'
          }`}
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="h-5 w-px bg-slate-200 mx-0.5" />

      {/* Zoom & View Controls */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => circuitStore.setZoom(zoom * 1.15)}
          title="Zoom In"
          className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-cyan-700 border border-slate-200 transition-colors cursor-pointer"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
        <span className="text-[11px] font-mono font-bold text-slate-700 w-11 text-center">
          {Math.round(zoom * 100)}%
        </span>
        <button
          onClick={() => circuitStore.setZoom(zoom / 1.15)}
          title="Zoom Out"
          className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-cyan-700 border border-slate-200 transition-colors cursor-pointer"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => circuitStore.fitToContent()}
          title="Fit Circuit to Content"
          className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-cyan-700 border border-slate-200 transition-colors cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => circuitStore.zoomToSelection()}
          disabled={!selectedComponentId}
          title="Zoom to Selected Component"
          className={`p-2 rounded-xl border transition-colors ${
            selectedComponentId
              ? 'bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-cyan-700 border-slate-200 cursor-pointer'
              : 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed'
          }`}
        >
          <Focus className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="h-5 w-px bg-slate-200 mx-0.5" />

      {/* Grid snap toggle */}
      <button
        onClick={() => circuitStore.setGridSnap(!gridSnap)}
        title={gridSnap ? 'Grid Snap Enabled (20px)' : 'Grid Snap Disabled'}
        className={`p-2 rounded-xl border transition-colors cursor-pointer ${
          gridSnap
            ? 'bg-cyan-50 text-cyan-700 border-cyan-300'
            : 'bg-slate-50 text-slate-400 border-slate-200'
        }`}
      >
        <Grid className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
