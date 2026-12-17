'use client';

import React, { useState } from 'react';
import { COMPONENT_DEFINITIONS } from '../../lib/components-catalog';
import { ComponentCategory } from '../../lib/types';
import { circuitStore } from '../../store/circuit-store';
import { ComponentPaletteIcon } from './symbols/ComponentSymbols';
import {
  Search,
  Zap,
  Layers,
  Radio,
  ToggleLeft,
  Gauge,
  Factory,
  Cpu,
  Activity,
  Compass,
  Plus,
  X,
} from 'lucide-react';

const CATEGORIES: Array<{ id: ComponentCategory; label: string; icon: any }> = [
  { id: 'sources', label: 'Power & Sources', icon: Zap },
  { id: 'passives', label: 'Passives', icon: Layers },
  { id: 'semiconductors', label: 'Semiconductors', icon: Radio },
  { id: 'switches', label: 'Switches & Relays', icon: ToggleLeft },
  { id: 'sensors', label: 'Sensors', icon: Compass },
  { id: 'mcu', label: 'Microcontrollers', icon: Cpu },
  { id: 'motors', label: 'Motors & Actuators', icon: Activity },
  { id: 'instruments', label: 'Instruments', icon: Gauge },
  { id: 'industrial', label: 'Industrial Automation', icon: Factory },
];

export const ComponentPalette: React.FC = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<ComponentCategory | 'all'>('all');

  const componentsList = Object.values(COMPONENT_DEFINITIONS);

  const filteredComponents = componentsList.filter((comp) => {
    const matchesSearch =
      comp.name.toLowerCase().includes(search.toLowerCase()) ||
      comp.description.toLowerCase().includes(search.toLowerCase()) ||
      comp.prefix.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'all' || comp.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddComponent = (definitionId: string) => {
    const jitterX = Math.floor(Math.random() * 60) - 30;
    const jitterY = Math.floor(Math.random() * 60) - 30;
    circuitStore.addComponent(definitionId, 320 + jitterX, 220 + jitterY);
  };

  const handleDragStart = (e: React.DragEvent, definitionId: string) => {
    e.dataTransfer.setData('application/circuit-component', definitionId);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <aside className="w-80 bg-white border-r border-slate-200 flex flex-col h-full z-10 select-none shadow-sm">
      {/* Search Header */}
      <div className="p-3.5 border-b border-slate-200 bg-slate-50/50">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search components (e.g. LED, Resistor, Arduino)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded-xl pl-9 pr-8 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 shadow-sm transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Horizontal Scrollable Pills */}
      <div className="px-3 py-2 border-b border-slate-200 bg-white flex gap-1.5 overflow-x-auto scrollbar-thin">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
            activeCategory === 'all'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          All ({componentsList.length})
        </button>
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          const count = componentsList.filter((c) => c.category === cat.id).length;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition-all ${
                isActive
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
              <span className={`text-[10px] px-1 rounded-full ${isActive ? 'bg-cyan-700 text-white' : 'bg-slate-200 text-slate-600'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Components List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-slate-50/40">
        {filteredComponents.length === 0 ? (
          <div className="text-center py-12 text-xs text-slate-500">
            No components match &quot;{search}&quot;.
          </div>
        ) : (
          filteredComponents.map((def) => {
            return (
              <div
                key={def.id}
                draggable
                onDragStart={(e) => handleDragStart(e, def.id)}
                onClick={() => handleAddComponent(def.id)}
                title="Click or drag onto canvas"
                className="group p-2.5 bg-white hover:bg-cyan-50/40 border border-slate-200 hover:border-cyan-400 rounded-xl cursor-grab active:cursor-grabbing transition-all flex items-center justify-between shadow-xs hover:shadow-md"
              >
                {/* Left: Graphic Icon Preview */}
                <div className="w-12 h-12 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center mr-3 flex-shrink-0 group-hover:scale-105 transition-transform">
                  <ComponentPaletteIcon definitionId={def.id} />
                </div>

                {/* Middle: Details */}
                <div className="flex-1 min-w-0 pr-2">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-xs font-bold text-slate-800 group-hover:text-cyan-700 transition-colors truncate">
                      {def.name}
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 bg-slate-100 text-slate-600 rounded font-semibold flex-shrink-0">
                      {def.prefix}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-1 leading-snug">
                    {def.description}
                  </p>
                  <div className="flex items-center gap-1 mt-1 text-[10px] text-slate-400 font-mono">
                    <span>{def.pins.length} pins</span>
                    <span>•</span>
                    <span className="capitalize">{def.category}</span>
                  </div>
                </div>

                {/* Right: Add button */}
                <button
                  type="button"
                  title="Add to canvas"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddComponent(def.id);
                  }}
                  className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-cyan-600 text-slate-600 group-hover:text-white flex items-center justify-center transition-all flex-shrink-0 shadow-xs"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Palette Footer Help Note */}
      <div className="p-3 border-t border-slate-200 bg-white text-[11px] text-slate-500 flex items-center justify-between">
        <span className="font-medium text-slate-600">Drag or click to place</span>
        <span className="font-mono text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200 font-semibold">
          Press R to Rotate
        </span>
      </div>
    </aside>
  );
};
