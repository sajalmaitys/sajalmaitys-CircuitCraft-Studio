'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCircuitStore, circuitStore } from '../../store/circuit-store';
import { WorkspaceType, ProjectData } from '../../lib/types';
import { generateSpiceNetlist } from '../../lib/simulation/mna-solver';
import {
  Zap,
  Cpu,
  Layers,
  Factory,
  Save,
  FolderOpen,
  Download,
  HelpCircle,
  FileCode,
  Check,
  Edit2,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';
import { BrandLogo } from '../home/BrandLogo';

interface HeaderProps {
  onOpenShortcuts: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenShortcuts }) => {
  const store = useCircuitStore();
  const { workspace, projectName, components, wires, viewMode } = store;

  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(projectName);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [saveToast, setSaveToast] = useState(false);

  const workspaces: Array<{ id: WorkspaceType; label: string; icon: any; tag?: string }> = [
    { id: 'circuit', label: 'Circuit Editor', icon: Zap },
    { id: 'code-lab', label: 'Code & Hardware Lab', icon: Cpu, tag: 'MCU' },
    { id: 'electronics-cad', label: 'Electronics CAD', icon: Layers, tag: 'PCB' },
    { id: 'industrial-cad', label: 'Industrial Electrical CAD', icon: Factory, tag: '3-Phase' },
  ];

  // Save Project to JSON file
  const handleSaveProject = () => {
    const project: ProjectData = {
      id: `proj_${Date.now()}`,
      name: projectName,
      type: 'mixed',
      schemaVersion: 1,
      components,
      wires,
      viewMode,
      simulationSettings: {
        analysis: 'dc_op',
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectName.toLowerCase().replace(/\s+/g, '_')}.circuitcraft.json`;
    a.click();
    URL.revokeObjectURL(url);

    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
    setShowExportMenu(false);
  };

  // Load Project from JSON file
  const handleLoadProject = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.components && data.wires) {
          circuitStore.loadProject(data);
        } else {
          alert('Invalid CircuitCraft project file format.');
        }
      } catch {
        alert('Failed to parse project JSON file.');
      }
    };
    reader.readAsText(file);
    setShowExportMenu(false);
  };

  // Export SPICE Netlist
  const handleExportNetlist = () => {
    const netlist = generateSpiceNetlist(projectName, components, wires);
    const blob = new Blob([netlist], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectName.toLowerCase().replace(/\s+/g, '_')}.cir`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  };

  return (
    <header className="h-15 bg-white border-b border-neutral-300 px-4 flex items-center justify-between select-none z-30 shadow-xs">
      {/* Brand & Project Name */}
      <div className="flex items-center gap-3">
        <BrandLogo size="sm" showSubtitle={false} />

        <Link
          href="/"
          className="flex items-center gap-1.5 text-xs font-bold font-mono text-neutral-700 hover:text-black bg-neutral-100 hover:bg-neutral-200 px-2.5 py-1 rounded-full transition-colors border border-neutral-300"
          title="Return to Home Page"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-neutral-500" />
          <span>Home</span>
        </Link>

        <div className="h-5 w-px bg-neutral-300 hidden sm:block" />

        {/* Project Title (Inline Editable) */}
        {isEditingName ? (
          <input
            type="text"
            value={nameInput}
            autoFocus
            onChange={(e) => setNameInput(e.target.value)}
            onBlur={() => {
              setIsEditingName(false);
              circuitStore.setProjectName(nameInput || 'Untitled Circuit');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                setIsEditingName(false);
                circuitStore.setProjectName(nameInput || 'Untitled Circuit');
              }
            }}
            className="bg-white border-2 border-[#F2471C] rounded-lg px-2.5 py-1 text-xs text-neutral-900 font-bold focus:outline-none shadow-xs font-mono"
          />
        ) : (
          <div
            onClick={() => {
              setNameInput(projectName);
              setIsEditingName(true);
            }}
            title="Click to rename project"
            className="group text-xs font-bold text-neutral-800 hover:text-black hover:bg-neutral-100 px-2.5 py-1 rounded-lg cursor-pointer transition-colors flex items-center gap-1.5 font-mono"
          >
            <span>{projectName}</span>
            <Edit2 className="w-3 h-3 text-neutral-400 group-hover:text-[#F2471C] opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        )}
      </div>

      {/* 4 Workspace Navigation Switcher */}
      <nav className="hidden md:flex items-center gap-1 bg-neutral-100 p-1 rounded-full border border-neutral-300">
        {workspaces.map((ws) => {
          const Icon = ws.icon;
          const isActive = workspace === ws.id;
          return (
            <button
              key={ws.id}
              onClick={() => circuitStore.setWorkspace(ws.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#111214] text-white shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-white/60'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#F2471C]' : 'text-neutral-500'}`} />
              <span>{ws.label}</span>
              {ws.tag && (
                <span
                  className={`text-[9px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
                    isActive ? 'bg-[#F2471C] text-white' : 'bg-neutral-200 text-neutral-600'
                  }`}
                >
                  {ws.tag}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Action Buttons & Utilities */}
      <div className="flex items-center gap-2">
        {/* Export / Save dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="px-3.5 py-1.5 rounded-full bg-[#111214] hover:bg-neutral-800 text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#F2471C]" />
            <span>Export & Save</span>
          </button>

          {showExportMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-neutral-300 rounded-2xl shadow-xl p-2 z-50 text-xs space-y-1">
              <button
                onClick={handleSaveProject}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-neutral-100 text-neutral-800 flex items-center gap-2 transition-colors font-medium cursor-pointer"
              >
                <Save className="w-4 h-4 text-emerald-600" />
                <span>Save Project JSON</span>
              </button>

              <label className="w-full text-left px-3 py-2 rounded-xl hover:bg-neutral-100 text-neutral-800 flex items-center gap-2 cursor-pointer transition-colors font-medium">
                <FolderOpen className="w-4 h-4 text-[#F2471C]" />
                <span>Open Project JSON</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleLoadProject}
                  className="hidden"
                />
              </label>

              <div className="h-px bg-neutral-200 my-1" />

              <button
                onClick={handleExportNetlist}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-neutral-100 text-neutral-800 flex items-center gap-2 transition-colors font-medium cursor-pointer"
              >
                <FileCode className="w-4 h-4 text-amber-600" />
                <span>Export SPICE Netlist (.cir)</span>
              </button>
            </div>
          )}
        </div>

        {/* Shortcuts Help */}
        <button
          onClick={onOpenShortcuts}
          title="Keyboard Shortcuts & Help"
          className="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 hover:text-black border border-neutral-300 transition-colors cursor-pointer"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Save Toast Notification */}
        {saveToast && (
          <div className="fixed bottom-6 right-6 bg-[#2E9E4F] text-white px-4 py-2.5 rounded-2xl shadow-2xl flex items-center gap-2 text-xs font-mono font-bold z-50">
            <Check className="w-4 h-4 stroke-[3]" />
            <span>Project Saved Successfully!</span>
          </div>
        )}
      </div>
    </header>
  );
};
