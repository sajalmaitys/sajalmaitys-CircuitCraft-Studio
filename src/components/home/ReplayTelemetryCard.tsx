'use client';

import React, { useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface ReplayCheckpoint {
  time: string;
  label: string;
  detail: string;
  safe: boolean;
}

const CHECKPOINTS: ReplayCheckpoint[] = [
  { time: '00:38', label: 'Fault found', detail: 'Identified earth leakage on sub-circuit L2', safe: true },
  { time: '01:02', label: 'Main OFF', detail: 'Disengaged 63A 4-pole distribution isolator', safe: true },
  { time: '01:41', label: 'Locked & tagged', detail: 'Secured master padlock and danger tag', safe: true },
  { time: '02:18', label: '0 V tested', detail: 'Calibrated two-pole tester verified 0.0V phase-to-earth', safe: true },
  { time: '02:41', label: 'Signed off', detail: 'Safety permit cleared and logged in database', safe: true },
];

export const ReplayTelemetryCard: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(3); // 02:18 '0 V tested' selected by default
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const activeCheckpoint = CHECKPOINTS[activeStepIndex];

  return (
    <div className="bg-[#111214] text-white border border-neutral-800 rounded-3xl p-6 sm:p-7 shadow-2xl flex flex-col justify-between">
      {/* Top Replay Badge & Headline */}
      <div>
        <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 uppercase tracking-widest mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#2E9E4F]" />
            <span>REPLAY • TRAINEE 07 • DRILL 14</span>
          </div>
          <span className="text-neutral-500 font-bold">BATCH 14 • NASHIK</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight leading-snug mb-2">
          Scored 86.{' '}
          <span className="text-neutral-400 font-normal">
            Tested dead before touching, every time.
          </span>
        </h3>
      </div>

      {/* Interactive Timeline Scrubber */}
      <div className="my-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-mono text-neutral-400">TELEMETRY TIMELINE</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="text-xs font-mono font-bold flex items-center gap-1 text-[#F2471C] hover:text-white transition-colors"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
              <span>{isPlaying ? 'PAUSE' : 'REPLAY'}</span>
            </button>
          </div>
        </div>

        {/* Timeline Bar */}
        <div className="relative pt-6 pb-2">
          {/* Base Track */}
          <div className="h-1 bg-neutral-800 rounded-full w-full relative">
            {/* Orange Progress Bar */}
            <div
              className="h-full bg-[#F2471C] rounded-full transition-all duration-300"
              style={{
                width: `${(activeStepIndex / (CHECKPOINTS.length - 1)) * 100}%`,
              }}
            />
          </div>

          {/* Node Markers */}
          <div className="absolute top-4.5 left-0 right-0 flex justify-between">
            {CHECKPOINTS.map((cp, idx) => {
              const isActive = idx <= activeStepIndex;
              const isCurrent = idx === activeStepIndex;

              return (
                <div
                  key={cp.time}
                  onClick={() => setActiveStepIndex(idx)}
                  className="flex flex-col items-center cursor-pointer group"
                >
                  {/* Glowing Node Dot */}
                  <div
                    className={`w-4 h-4 rounded-full border-2 transition-all flex items-center justify-center ${
                      isCurrent
                        ? 'bg-[#F2471C] border-white scale-125 shadow-[0_0_12px_#F2471C]'
                        : isActive
                        ? 'bg-[#F2471C] border-[#F2471C]'
                        : 'bg-neutral-900 border-neutral-700 group-hover:border-neutral-500'
                    }`}
                  >
                    {isCurrent && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>

                  {/* Timestamp & Label */}
                  <span
                    className={`text-[10px] font-mono mt-2 transition-colors ${
                      isCurrent
                        ? 'font-bold text-[#F2471C]'
                        : isActive
                        ? 'text-neutral-300'
                        : 'text-neutral-500'
                    }`}
                  >
                    {cp.time}
                  </span>
                  <span
                    className={`text-[11px] font-sans font-medium tracking-tight hidden sm:block whitespace-nowrap mt-0.5 ${
                      isCurrent
                        ? 'font-bold text-white'
                        : isActive
                        ? 'text-neutral-300'
                        : 'text-neutral-500'
                    }`}
                  >
                    {cp.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Step Description Box */}
        <div className="mt-8 bg-neutral-900/80 border border-neutral-800 rounded-xl p-3 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#2E9E4F]" />
            <span className="text-neutral-300">
              <strong className="text-white font-mono">{activeCheckpoint.time}</strong> — {activeCheckpoint.detail}
            </span>
          </div>
          <span className="text-[10px] font-mono text-[#2E9E4F] uppercase font-bold tracking-wider">
            ✓ COMPLIANT
          </span>
        </div>
      </div>

      {/* 4 Telemetry Stats Readouts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-neutral-800/80">
        <div className="bg-neutral-900 border border-neutral-800/70 p-3 rounded-2xl">
          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">
            Time
          </span>
          <span className="text-xl sm:text-2xl font-mono font-bold text-white tracking-tight">
            02:41
          </span>
        </div>

        <div className="bg-neutral-900 border border-neutral-800/70 p-3 rounded-2xl">
          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">
            Steps in order
          </span>
          <span className="text-xl sm:text-2xl font-mono font-bold text-white tracking-tight">
            4 of 4
          </span>
        </div>

        <div className="bg-neutral-900 border border-neutral-800/70 p-3 rounded-2xl">
          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">
            Unsafe touches
          </span>
          <span className="text-xl sm:text-2xl font-mono font-bold text-[#2E9E4F] tracking-tight">
            0
          </span>
        </div>

        <div className="bg-neutral-900 border border-neutral-800/70 p-3 rounded-2xl">
          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">
            Retries
          </span>
          <span className="text-xl sm:text-2xl font-mono font-bold text-white tracking-tight">
            1
          </span>
        </div>
      </div>
    </div>
  );
};

