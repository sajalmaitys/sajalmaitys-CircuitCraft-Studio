'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useCircuitStore, circuitStore } from '@/store/circuit-store';
import { Header } from '@/components/layout/Header';
import { StatusBar } from '@/components/layout/StatusBar';
import { ShortcutsModal } from '@/components/layout/ShortcutsModal';

import { ComponentPalette } from '@/components/circuit-editor/ComponentPalette';
import { CircuitCanvas } from '@/components/circuit-editor/CircuitCanvas';
import { PropertiesInspector } from '@/components/circuit-editor/PropertiesInspector';
import { SimulationControls } from '@/components/circuit-editor/SimulationControls';
import { ERCConsole } from '@/components/circuit-editor/ERCConsole';

import { CodeHardwareLab } from '@/components/code-lab/CodeHardwareLab';
import { ElectronicsCadView } from '@/components/electronics-cad/ElectronicsCadView';
import { IndustrialCadView } from '@/components/industrial-cad/IndustrialCadView';
import { WorkspaceType } from '@/lib/types';

function StudioContent() {
  const store = useCircuitStore();
  const { workspace } = store;
  const searchParams = useSearchParams();

  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);

  useEffect(() => {
    const wsParam = searchParams.get('workspace') as WorkspaceType | null;
    if (wsParam && ['circuit', 'code-lab', 'electronics-cad', 'industrial-cad'].includes(wsParam)) {
      circuitStore.setWorkspace(wsParam);
    }
    const demoParam = searchParams.get('demo');
    if (demoParam) {
      circuitStore.loadDemoCircuit(demoParam);
    }
  }, [searchParams]);

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-slate-100 text-slate-900 font-sans select-none">
      {/* 1. Studio Header */}
      <Header onOpenShortcuts={() => setIsShortcutsOpen(true)} />

      {/* 2. Main Studio Workspace */}
      <main className="flex-1 flex overflow-hidden relative">
        {/* Workspace 1: Interactive Circuit Editor */}
        {workspace === 'circuit' && (
          <div className="flex-1 flex h-full w-full overflow-hidden relative">
            {/* Left Component Library Palette (Wider, Searchable, Draggable) */}
            <ComponentPalette />

            {/* Center Canvas Area (Large Light Workspace) */}
            <div className="flex-1 flex flex-col h-full relative overflow-hidden">
              <SimulationControls />
              <CircuitCanvas />
              <ERCConsole />
            </div>

            {/* Right Properties & Measurements Inspector */}
            <PropertiesInspector />
          </div>
        )}

        {/* Workspace 2: Code & Hardware Lab */}
        {workspace === 'code-lab' && <CodeHardwareLab />}

        {/* Workspace 3: Electronics CAD */}
        {workspace === 'electronics-cad' && <ElectronicsCadView />}

        {/* Workspace 4: Industrial Electrical CAD */}
        {workspace === 'industrial-cad' && <IndustrialCadView />}
      </main>

      {/* 3. Studio Status Bar */}
      <StatusBar />

      {/* 4. Keyboard Shortcuts Modal */}
      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />
    </div>
  );
}

export default function StudioPage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-900 text-white font-sans">
          <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-sm font-semibold tracking-wide text-slate-400">Loading CircuitCraft Studio...</p>
        </div>
      }
    >
      <StudioContent />
    </Suspense>
  );
}
