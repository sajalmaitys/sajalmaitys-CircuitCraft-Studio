'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Zap, Cpu, Layers, Factory, Sun, ShieldAlert, Check } from 'lucide-react';

interface DrillItem {
  id: string;
  code: string;
  level: string;
  title: string;
  category: 'Industrial' | 'Electronics' | 'Microcontroller' | 'Solar';
  description: string;
  time: string;
  workspaceUrl: string;
  theme: 'white' | 'dark' | 'orange';
  tags: string[];
}

const DRILLS: DrillItem[] = [
  {
    id: 'db-loto',
    code: '14',
    level: 'LEVEL 4',
    title: 'DB Fault Isolation & LOTO Procedure',
    category: 'Industrial',
    description: 'Find earth fault, isolate 63A 4-pole supply, affix master padlock & tagout, prove 0V dead with two-pole calibrated tester.',
    time: '28 min',
    workspaceUrl: '/studio?workspace=industrial-cad',
    theme: 'dark',
    tags: ['415V 3-Phase', 'LOTO Padlock', '0V Proven Dead'],
  },
  {
    id: 'earthing-rccb',
    code: '03',
    level: 'LEVEL 4',
    title: 'Earthing Resistance & RCCB 30mA Test',
    category: 'Industrial',
    description: 'Measure earth pit electrode resistance, simulate 30mA leakage current, calibrate trip curve within 40ms.',
    time: '25 min',
    workspaceUrl: '/studio?workspace=industrial-cad',
    theme: 'white',
    tags: ['Earth Pit PE', 'RCCB Trip', 'IS 732'],
  },
  {
    id: 'solar-rooftop',
    code: '08',
    level: 'LEVEL 4',
    title: 'Solar Rooftop 3 kW String & DC Isolator',
    category: 'Solar',
    description: 'String solar PV modules, set grid-tie inverter MPPT voltage, test DC rotary isolator under open-circuit Voc.',
    time: '40 min',
    workspaceUrl: '/studio?workspace=industrial-cad',
    theme: 'white',
    tags: ['3 kW Array', 'DC Isolator', 'Grid-Tie Inverter'],
  },
  {
    id: 'dol-motor',
    code: '07',
    level: 'LEVEL 3',
    title: '3-Phase DOL Motor Starter & Thermal Relay',
    category: 'Industrial',
    description: 'Wire magnetic contactor KM1 with NO latching auxiliary contacts, emergency stop button, and bimetallic overload relay.',
    time: '30 min',
    workspaceUrl: '/studio?workspace=industrial-cad',
    theme: 'white',
    tags: ['DOL Starter', 'KM1 Contactor', 'Bimetallic Relay'],
  },
  {
    id: 'arduino-firmware',
    code: '04',
    level: 'LEVEL 2',
    title: 'Arduino Uno MCU Virtual Firmware Lab',
    category: 'Microcontroller',
    description: 'Compile virtual C++ code for ATmega328P. Drive GPIO Pin 13, UART 115200 baud streaming, and ultrasonic sensor.',
    time: '20 min',
    workspaceUrl: '/studio?workspace=code-lab',
    theme: 'white',
    tags: ['ATmega328P', 'UART Serial', 'Live C++'],
  },
  {
    id: 'pcb-gerber',
    code: '05',
    level: 'LEVEL 3',
    title: '2-Layer FR4 Electronics CAD & Gerber Export',
    category: 'Electronics',
    description: 'Convert schematic netlists to 1.6mm FR4 copper boards with automated ratnest routing and RS-274X Gerber downloads.',
    time: '35 min',
    workspaceUrl: '/studio?workspace=electronics-cad',
    theme: 'white',
    tags: ['Top/Bottom Copper', 'Design Rules Check', 'Gerber Export'],
  },
];

export const InteractiveDrillCards: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Industrial' | 'Solar' | 'Electronics' | 'Microcontroller'>('All');

  const filteredDrills = DRILLS.filter((d) => filter === 'All' || d.category === filter);

  return (
    <section id="drills" className="py-20 border-b border-neutral-300 relative bg-technical-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-[11px] font-mono font-bold text-[#F2471C] uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#F2471C] rounded-xs" />
              <span>HANDS-ON SIMULATION CURRICULUM</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#111214] tracking-tight leading-[1.08]">
              From a switchboard to a substation.
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 font-sans mt-3 max-w-2xl">
              Real safety procedures, realistic wiring, and genuine electrical failure modes. Run
              them in browser or in headset with zero shock risk.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-full border border-neutral-300 shadow-xs self-start md:self-auto">
            {(['All', 'Industrial', 'Solar', 'Microcontroller', 'Electronics'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-[#111214] text-white shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Drill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDrills.map((drill) => {
            const isDark = drill.theme === 'dark';

            return (
              <div
                key={drill.id}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? 'bg-[#111214] text-white shadow-2xl border border-neutral-800'
                    : 'bg-white text-[#111214] shadow-md border border-neutral-300 hover:shadow-xl'
                }`}
              >
                <div>
                  {/* Top Level & Code Tag */}
                  <div className="flex items-center justify-between text-xs font-mono mb-4">
                    <span
                      className={`font-bold px-2 py-0.5 rounded-sm ${
                        isDark ? 'bg-neutral-800 text-neutral-300' : 'bg-neutral-100 text-neutral-700'
                      }`}
                    >
                      DRILL {drill.code} • {drill.level}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[11px] text-neutral-400">
                      ⏱ {drill.time}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3
                    className={`text-xl font-display font-extrabold tracking-tight mb-2.5 ${
                      isDark ? 'text-white' : 'text-[#111214]'
                    }`}
                  >
                    {drill.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm font-sans leading-relaxed mb-6 ${
                      isDark ? 'text-neutral-400' : 'text-neutral-600'
                    }`}
                  >
                    {drill.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {drill.tags.map((t) => (
                      <span
                        key={t}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                          isDark
                            ? 'bg-neutral-800/80 text-neutral-300 border border-neutral-700'
                            : 'bg-neutral-100 text-neutral-600 border border-neutral-200'
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA Row */}
                <div
                  className={`pt-4 border-t flex items-center justify-between ${
                    isDark ? 'border-neutral-800' : 'border-neutral-100'
                  }`}
                >
                  <span
                    className={`text-xs font-bold ${
                      isDark ? 'text-neutral-400' : 'text-neutral-500'
                    }`}
                  >
                    {drill.category} Studio
                  </span>
                  <Link
                    href={drill.workspaceUrl}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      isDark
                        ? 'bg-[#F2471C] text-white hover:bg-[#E03C12] shadow-md'
                        : 'bg-[#111214] text-white hover:bg-neutral-800 shadow-sm'
                    }`}
                  >
                    <span>Launch Drill</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

