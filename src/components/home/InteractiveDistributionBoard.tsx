'use client';

import React, { useState, useEffect } from 'react';
import { ShieldCheck, AlertTriangle, Lock, Unlock, Play, RotateCcw, Volume2, VolumeX, CheckCircle2 } from 'lucide-react';

export const InteractiveDistributionBoard: React.FC = () => {
  // Drill Simulation State
  const [isMainSwitchOn, setIsMainSwitchOn] = useState<boolean>(false); // Starts isolated for safety or can be energized
  const [isRccbTripped, setIsRccbTripped] = useState<boolean>(false);
  const [isLockedOut, setIsLockedOut] = useState<boolean>(true); // Starts locked & tagged
  const [activeStep, setActiveStep] = useState<number>(3); // 1: Find fault, 2: Isolate, 3: Lock & tag, 4: Test dead
  const [isProbing, setIsProbing] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [seconds, setSeconds] = useState<number>(172); // 02:52
  const [timerRunning, setTimerRunning] = useState<boolean>(true);

  // Timer interval
  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const formatTimer = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Simple Web Audio API click/beep synthesizer
  const playTone = (freq: number, type: OscillatorType = 'sine', duration: number = 0.1) => {
    if (!soundEnabled || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore audio context errors
    }
  };

  const handleToggleMainSwitch = () => {
    if (isLockedOut) {
      playTone(220, 'sawtooth', 0.2); // Reject buzz
      alert('Cannot operate switch: Padlock LOTO hasp is locked. Remove padlock to operate.');
      return;
    }
    const nextState = !isMainSwitchOn;
    setIsMainSwitchOn(nextState);
    playTone(nextState ? 520 : 380, 'square', 0.12);
    if (!nextState && activeStep === 2) {
      setActiveStep(3);
    }
  };

  const handleTestRccb = () => {
    setIsRccbTripped(true);
    playTone(300, 'square', 0.15);
  };

  const handleResetRccb = () => {
    setIsRccbTripped(false);
    playTone(600, 'sine', 0.08);
  };

  const handleToggleLockout = () => {
    if (isMainSwitchOn) {
      playTone(220, 'sawtooth', 0.2);
      alert('Safety Violation: Never apply Lockout/Tagout while the switch is ON. Isolate the main breaker first.');
      return;
    }
    const nextLock = !isLockedOut;
    setIsLockedOut(nextLock);
    playTone(nextLock ? 800 : 440, 'triangle', 0.15);
    if (nextLock && activeStep === 3) {
      setActiveStep(4);
    }
  };

  // Calculated board voltage
  const isBoardLive = isMainSwitchOn && !isRccbTripped;
  const measuredVoltage = isBoardLive ? 415.2 : 0.0;

  return (
    <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-3xl overflow-hidden shadow-xl flex flex-col relative">
      {/* 1. TOP STATUS BAR */}
      <div className="bg-[#111214] text-white px-4 py-2.5 flex items-center justify-between text-xs font-mono border-b border-neutral-800">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 font-bold tracking-wider text-neutral-300">
            <span className="w-2 h-2 rounded-full bg-[#F2471C] animate-pulse" />
            DRILL 14 • DB FAULT ISOLATION • L4
          </span>
          <span className="text-neutral-600 hidden sm:inline">|</span>
          <span className="text-neutral-400 hidden sm:inline">Inside the headset • Trainee 07</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="text-neutral-400 hover:text-white transition-colors"
            title={soundEnabled ? 'Mute Audio' : 'Enable Audio Feedback'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#F2471C]" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          <div className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-700 px-2 py-0.5 rounded-full text-[11px] font-bold text-white">
            <span>⏱</span>
            <span>{formatTimer(seconds)}</span>
          </div>

          <button
            onClick={() => setSeconds(172)}
            className="text-neutral-400 hover:text-white"
            title="Reset Timer"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* 2. MAIN DISTRIBUTION BOARD SVG & INTERACTIVE CANVAS */}
      <div className="p-4 sm:p-6 bg-gradient-to-b from-[#FBFBFC] to-[#F4F4F6] relative overflow-hidden flex-1 select-none">
        {/* Technical Sub-grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        />

        {/* Board Enclosure Frame */}
        <div className="relative z-10 max-w-xl mx-auto bg-white border-2 border-[#D4D4D8] rounded-2xl p-4 sm:p-6 shadow-inner">
          {/* Top Label & DIN Rail Mount */}
          <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 mb-4 pb-2 border-b border-dashed border-neutral-200">
            <div className="flex items-center gap-2">
              <span className="font-bold text-neutral-900">DISTRIBUTION PANEL #DB-04</span>
              <span className="bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded text-[10px]">
                3-PHASE + NEUTRAL + PE
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px]">
              <span className="w-2 h-2 rounded-full bg-[#D62A1E]" />
              <span className="w-2 h-2 rounded-full bg-[#F2B705]" />
              <span className="w-2 h-2 rounded-full bg-[#2457D6]" />
              <span className="font-semibold text-neutral-800">415V / 50Hz</span>
            </div>
          </div>

          {/* Incoming Dropper Wires SVG Representation */}
          <div className="w-full h-16 relative mb-2">
            <svg viewBox="0 0 500 60" className="w-full h-full">
              {/* Conduit opening */}
              <rect x="30" y="0" width="80" height="10" rx="3" fill="#D4D4D8" stroke="#A1A1AA" strokeWidth="1" />
              {/* R Phase wire */}
              <path
                d="M 45 10 C 45 35, 75 30, 75 60"
                stroke="#D62A1E"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              {/* Y Phase wire */}
              <path
                d="M 65 10 C 65 35, 95 30, 95 60"
                stroke="#F2B705"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              {/* B Phase wire */}
              <path
                d="M 85 10 C 85 35, 115 30, 115 60"
                stroke="#2457D6"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              {/* N Neutral wire */}
              <path
                d="M 100 10 C 100 35, 135 30, 135 60"
                stroke="#111214"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />

              {/* Interconnect Jumper Loop across RCCB (Red wire loop shown in sample) */}
              <path
                d="M 210 60 C 210 15, 330 15, 330 60"
                stroke="#D62A1E"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>

          {/* Breaker Chassis & Component Row */}
          <div className="bg-[#F0F0F2] border border-neutral-300 rounded-xl p-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 shadow-xs relative">
            {/* 1. Main 4-Pole 63A Isolator with LOTO Hasp */}
            <div className="relative bg-white border-2 border-neutral-400 rounded-lg p-2.5 flex flex-col items-center min-w-[120px] shadow-sm">
              <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-tight">
                MAIN 63A
              </span>
              <span className="text-[9px] font-mono text-neutral-400 mb-2">4-POLE 415V</span>

              {/* Switch Lever Handle */}
              <button
                onClick={handleToggleMainSwitch}
                disabled={isLockedOut}
                className={`w-14 h-12 rounded flex flex-col items-center justify-center font-mono text-[11px] font-extrabold transition-all duration-200 border-2 shadow-md cursor-pointer ${
                  isMainSwitchOn
                    ? 'bg-[#D62A1E] text-white border-red-800 translate-y-[-2px]'
                    : 'bg-neutral-800 text-neutral-200 border-neutral-900 translate-y-[2px]'
                } ${isLockedOut ? 'opacity-90 cursor-not-allowed' : 'hover:brightness-110 active:scale-95'}`}
                title={isLockedOut ? 'Locked with LOTO padlock' : 'Click to toggle isolator switch'}
              >
                <span>{isMainSwitchOn ? 'ON' : 'OFF'}</span>
                <span className="text-[8px] opacity-80">{isMainSwitchOn ? 'LIVE' : 'ISOLATED'}</span>
              </button>

              {/* LOTO Padlock & Danger Tag Overlay */}
              {isLockedOut && (
                <div
                  onClick={handleToggleLockout}
                  className="absolute -top-3 -right-3 z-30 cursor-pointer group flex flex-col items-center transition-transform hover:scale-105"
                  title="Click to remove or inspect LOTO Padlock"
                >
                  {/* Metal Padlock Body */}
                  <div className="bg-[#D62A1E] text-white p-1 rounded-sm shadow-lg border border-red-900 flex items-center justify-center">
                    <Lock className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  {/* Red Danger Warning Tag */}
                  <div className="bg-[#F2471C] text-white text-[8px] font-mono font-extrabold px-1.5 py-1 rounded-sm shadow-md border border-red-800 mt-0.5 text-center leading-tight">
                    <div>DO NOT</div>
                    <div>OPERATE</div>
                    <div className="text-[7px] text-amber-200 font-normal">Trainee 07</div>
                  </div>
                </div>
              )}

              <button
                onClick={handleToggleLockout}
                className={`mt-2 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border transition-all ${
                  isLockedOut
                    ? 'bg-red-50 text-red-700 border-red-300 hover:bg-red-100'
                    : 'bg-neutral-100 text-neutral-700 border-neutral-300 hover:bg-neutral-200'
                }`}
              >
                {isLockedOut ? 'Locked Out (LOTO)' : 'Apply Lockout'}
              </button>
            </div>

            {/* 2. RCCB 30mA Module */}
            <div className="bg-white border-2 border-neutral-400 rounded-lg p-2.5 flex flex-col items-center min-w-[100px] shadow-sm">
              <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase">
                RCCB 30 mA
              </span>
              <span className="text-[9px] font-mono text-neutral-400 mb-1.5">Δn 0.03A</span>

              {/* Breaker Window Indicator */}
              <div
                className={`w-8 h-4 rounded-xs border border-neutral-600 mb-2 flex items-center justify-center text-[8px] font-mono font-bold ${
                  isRccbTripped ? 'bg-[#2E9E4F] text-white' : 'bg-[#D62A1E] text-white'
                }`}
              >
                {isRccbTripped ? 'TRIP' : 'SET'}
              </div>

              {/* Test Button */}
              <div className="flex gap-1.5">
                <button
                  onClick={handleTestRccb}
                  className="w-6 h-6 rounded-xs bg-[#F2B705] hover:bg-amber-400 active:scale-95 text-[#111214] font-mono text-[9px] font-extrabold flex items-center justify-center border border-amber-600 shadow-2xs"
                  title="Press Test button to simulate 30mA earth leakage trip"
                >
                  T
                </button>
                <button
                  onClick={handleResetRccb}
                  className="px-1.5 h-6 rounded-xs bg-neutral-200 hover:bg-neutral-300 active:scale-95 text-neutral-800 font-mono text-[9px] font-bold border border-neutral-400"
                  title="Reset RCCB"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* 3. Phase MCBs (L1, L2, FAN) */}
            <div className="flex items-center gap-1.5">
              {['L1', 'L2', 'FAN'].map((mcb, idx) => (
                <div
                  key={mcb}
                  className="bg-white border border-neutral-400 rounded-lg p-2 flex flex-col items-center w-12 shadow-2xs"
                >
                  <span className="text-[9px] font-mono font-bold text-neutral-600">{mcb}</span>
                  <div
                    className={`w-5 h-8 my-1 rounded-xs flex items-center justify-center text-[7px] font-mono font-bold text-white shadow-inner ${
                      idx === 0
                        ? 'bg-[#D62A1E]'
                        : idx === 1
                        ? 'bg-[#F2B705] text-neutral-900'
                        : 'bg-[#2457D6]'
                    }`}
                  >
                    16A
                  </div>
                  <span className="text-[7px] font-mono text-neutral-400">C-CURVE</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dropper Cables & Earth Busbar Representation */}
          <div className="w-full mt-4">
            <div className="h-14 relative">
              <svg viewBox="0 0 500 50" className="w-full h-full">
                {/* R dropper */}
                <path d="M 80 0 C 80 20, 120 25, 120 50" stroke="#D62A1E" strokeWidth="5" fill="none" />
                {/* Y dropper */}
                <path d="M 100 0 C 100 20, 160 25, 160 50" stroke="#F2B705" strokeWidth="5" fill="none" />
                {/* B dropper */}
                <path d="M 120 0 C 120 20, 200 25, 200 50" stroke="#2457D6" strokeWidth="5" fill="none" />
                {/* Neutral dropper */}
                <path d="M 140 0 C 140 20, 250 25, 250 50" stroke="#111214" strokeWidth="5" fill="none" />

                {/* Blue load wires */}
                <path d="M 380 0 L 380 50" stroke="#2457D6" strokeWidth="4" fill="none" />
                <path d="M 410 0 L 410 50" stroke="#2457D6" strokeWidth="4" fill="none" />
              </svg>
            </div>

            {/* Earth Ground Busbar with Brass Screws */}
            <div className="bg-[#B8860B]/20 border-2 border-[#B8860B]/60 rounded-md p-1.5 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 rounded-full bg-[#2E9E4F]" />
                <span className="text-[9px] font-mono font-bold text-neutral-700">PE EARTH BUSBAR</span>
              </div>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5, 6].map((screw) => (
                  <div
                    key={screw}
                    className="w-3 h-3 rounded-full bg-[#D4AF37] border border-[#856514] flex items-center justify-center shadow-xs"
                  >
                    <div className="w-1.5 h-0.5 bg-[#59420B]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. MULTIMETER / VOLTAGE TESTER OVERLAY WIDGET */}
        <div className="mt-4 max-w-xl mx-auto bg-[#111214] text-white p-3 rounded-2xl flex items-center justify-between border border-neutral-700 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-neutral-900 border border-neutral-700 flex items-center justify-center text-xs font-mono font-bold text-amber-400">
              V~
            </div>
            <div>
              <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                CALIBRATED PROBE READOUT
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-mono font-extrabold tracking-tight">
                  {measuredVoltage.toFixed(1)} V
                </span>
                <span className="text-[10px] font-mono text-neutral-400">TRMS AC</span>
              </div>
            </div>
          </div>

          <div>
            {measuredVoltage > 50 ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D62A1E] text-white text-xs font-mono font-bold shadow-md animate-pulse">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>⚡ LIVE HAZARD</span>
              </span>
            ) : isLockedOut ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2E9E4F] text-white text-xs font-mono font-bold shadow-md">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>✓ DEAD (PROVEN SAFE)</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold">
                <span>0V • UNLOCKED</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 4. BOTTOM HUD STEP BAR (Image 1 & 3 exact aesthetic) */}
      <div className="bg-[#111214] p-3 border-t border-neutral-800">
        <div className="flex items-center justify-between mb-2 px-1">
          <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400">
            <span className="w-2 h-2 rounded-full bg-[#F2471C] animate-ping" />
            <span>HUD • STEP BAR</span>
          </div>
          <span className="text-[10px] font-mono text-neutral-500">STANDARD DRILL PROTOCOL</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {/* Step 01 */}
          <button
            onClick={() => setActiveStep(1)}
            className={`p-2 rounded-xl text-left font-mono transition-all border cursor-pointer ${
              activeStep === 1
                ? 'bg-[#F2471C] text-white border-[#F2471C] shadow-lg'
                : 'bg-neutral-900/90 hover:bg-neutral-800 text-neutral-300 border-neutral-800'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] text-neutral-400 mb-0.5">
              <span className={activeStep === 1 ? 'text-white' : ''}>01</span>
              <span>✓</span>
            </div>
            <div className="text-xs font-bold truncate">Find the fault</div>
          </button>

          {/* Step 02 */}
          <button
            onClick={() => setActiveStep(2)}
            className={`p-2 rounded-xl text-left font-mono transition-all border cursor-pointer ${
              activeStep === 2
                ? 'bg-[#F2471C] text-white border-[#F2471C] shadow-lg'
                : 'bg-neutral-900/90 hover:bg-neutral-800 text-neutral-300 border-neutral-800'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] text-neutral-400 mb-0.5">
              <span className={activeStep === 2 ? 'text-white' : ''}>02</span>
              <span>{isMainSwitchOn ? '○' : '✓'}</span>
            </div>
            <div className="text-xs font-bold truncate">Isolate</div>
          </button>

          {/* Step 03 */}
          <button
            onClick={() => setActiveStep(3)}
            className={`p-2 rounded-xl text-left font-mono transition-all border cursor-pointer ${
              activeStep === 3
                ? 'bg-[#F2471C] text-white border-[#F2471C] shadow-lg'
                : 'bg-neutral-900/90 hover:bg-neutral-800 text-neutral-300 border-neutral-800'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] text-neutral-400 mb-0.5">
              <span className={activeStep === 3 ? 'text-white' : ''}>03</span>
              <span>{isLockedOut ? '✓' : '●'}</span>
            </div>
            <div className="text-xs font-bold truncate">Lock & tag</div>
          </button>

          {/* Step 04 */}
          <button
            onClick={() => {
              setActiveStep(4);
              setIsProbing(true);
            }}
            className={`p-2 rounded-xl text-left font-mono transition-all border cursor-pointer ${
              activeStep === 4
                ? 'bg-[#F2471C] text-white border-[#F2471C] shadow-lg'
                : 'bg-neutral-900/90 hover:bg-neutral-800 text-neutral-300 border-neutral-800'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] text-neutral-400 mb-0.5">
              <span className={activeStep === 4 ? 'text-white' : ''}>04</span>
              <span>{measuredVoltage === 0 && isLockedOut ? '✓' : '●'}</span>
            </div>
            <div className="text-xs font-bold truncate">Test dead</div>
          </button>
        </div>
      </div>
    </div>
  );
};

