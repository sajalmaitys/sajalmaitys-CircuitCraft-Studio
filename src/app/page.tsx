'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Play,
  Pause,
  Check,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Cpu,
  Layers,
  Factory,
  ShieldCheck,
  ExternalLink,
  ChevronDown,
  HelpCircle,
  FileCode,
  Gauge,
  Sliders,
  Video,
} from 'lucide-react';

import { BrandLogo } from '@/components/home/BrandLogo';
import { InteractiveDistributionBoard } from '@/components/home/InteractiveDistributionBoard';
import { TrainerAnalyticsCard } from '@/components/home/TrainerAnalyticsCard';
import { ReplayTelemetryCard } from '@/components/home/ReplayTelemetryCard';
import { WireSystemShowcase } from '@/components/home/WireSystemShowcase';
import { InteractiveDrillCards } from '@/components/home/InteractiveDrillCards';
import { InteractiveOhmTester } from '@/components/home/InteractiveOhmTester';
import { PricingSection } from '@/components/home/PricingSection';

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(true);
  const [videoMode, setVideoMode] = useState<'glass' | 'cinema' | 'vivid'>('glass');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleVideo = () => {
    if (!videoRef.current) return;
    if (isVideoPlaying) {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    } else {
      videoRef.current.play();
      setIsVideoPlaying(true);
    }
  };

  const faqs = [
    {
      question: 'What is CircuitCraft Studio?',
      answer:
        'CircuitCraft Studio is a browser-native electrical engineering and industrial drill platform. It combines a real-time Modified Nodal Analysis (MNA) DC circuit solver with interactive 3-phase industrial distribution board drills, OSHA-compliant Lockout/Tagout (LOTO) procedures, virtual Arduino MCU firmware emulation, and dual-layer PCB CAD.',
    },
    {
      question: 'Why "Wire colours, not decoration"?',
      answer:
        'In electrical engineering, color is functional safety, not visual styling. Red, Yellow, and Blue designate the 415V three-phase conductors (L1, L2, L3 in accordance with Indian IS 732 and international IEC standards). Black is neutral, green is protective earth ground, and safety orange is reserved strictly for warning tags, lockouts, and primary actions.',
    },
    {
      question: 'Does the circuit and drill simulation require any installation?',
      answer:
        'Zero. All matrix nodal calculations, breaker kinematics, multimeter voltage probing, and microcontroller firmware run 100% locally in your browser using client-side JavaScript and WebAssembly. It works offline and preserves complete student and enterprise data privacy.',
    },
    {
      question: 'Can I export standard SPICE netlists and PCB Gerbers?',
      answer:
        'Yes. You can export LTspice/ngspice-compatible .cir netlists, full project JSON bundles, and RS-274X Gerber manufacturing files for custom printed circuit boards.',
    },
    {
      question: 'How do ITIs, polytechnics, and utilities use the Trainer View?',
      answer:
        'Instructors get batch telemetry tracking completion times, sequence order, unsafe touches, and missed steps (such as forgetting to test dead before touching busbars). Full session replay timelines can be audited for certification compliance.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F4F6] text-[#111214] font-sans selection:bg-[#F2471C] selection:text-white">
      {/* 1. TOP ANNOUNCEMENT & PHASE STANDARD BAR */}
      <div className="bg-[#111214] text-neutral-300 text-xs py-2 px-4 border-b border-neutral-800 select-none">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 bg-[#F2471C]/20 text-[#F2471C] border border-[#F2471C]/40 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F2471C] animate-pulse" />
              DRILL PROTOCOL V2.4
            </span>
            <span className="text-neutral-400 hidden sm:inline text-xs">
              Compliant with IS 732:2019, IEC 60364 & NFPA 70E Electrical Safety
            </span>
          </div>

          {/* Phase Color Legend Chips */}
          <div className="flex items-center gap-2 font-mono text-[10px]">
            <span className="text-neutral-500 uppercase tracking-widest hidden md:inline">PHASES:</span>
            <span className="inline-flex items-center gap-1 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded-full text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-[#D62A1E]" /> R
            </span>
            <span className="inline-flex items-center gap-1 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded-full text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-[#F2B705]" /> Y
            </span>
            <span className="inline-flex items-center gap-1 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded-full text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-[#2457D6]" /> B
            </span>
            <span className="inline-flex items-center gap-1 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded-full text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-[#111214] border border-neutral-700" /> N
            </span>
            <span className="inline-flex items-center gap-1 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded-full text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-[#2E9E4F]" /> E
            </span>
          </div>
        </div>
      </div>

      {/* 2. STICKY DRAFTING HEADER - Transparent Navigation Bar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/85 backdrop-blur-md border-b border-neutral-300/80 shadow-xs'
            : videoMode === 'cinema'
            ? 'bg-black/20 backdrop-blur-sm border-b border-white/10'
            : 'bg-white/30 backdrop-blur-md border-b border-neutral-300/20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Official Brand Logo */}
          <BrandLogo size="md" />

          {/* Nav links */}
          <nav
            className={`hidden lg:flex items-center gap-1 text-xs font-bold font-mono ${
              videoMode === 'cinema' && !isScrolled ? 'text-neutral-200' : 'text-neutral-700'
            }`}
          >
            <a
              href="#drills"
              className="px-3.5 py-2 rounded-full hover:text-black hover:bg-neutral-200/70 transition-colors"
            >
              Drills & Curricula
            </a>
            <a
              href="#interactive-panel"
              className="px-3.5 py-2 rounded-full hover:text-black hover:bg-neutral-200/70 transition-colors flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-[#F2471C]" />
              <span>DB Simulator</span>
            </a>
            <a
              href="#system"
              className="px-3.5 py-2 rounded-full hover:text-black hover:bg-neutral-200/70 transition-colors"
            >
              Design System
            </a>
            <a
              href="#bench"
              className="px-3.5 py-2 rounded-full hover:text-black hover:bg-neutral-200/70 transition-colors"
            >
              Ohm&apos;s Bench
            </a>
            <a
              href="#pricing"
              className="px-3.5 py-2 rounded-full hover:text-black hover:bg-neutral-200/70 transition-colors"
            >
              Pricing
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            <Link
              href="/studio?demo=industrial-3phase"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white text-neutral-900 border border-neutral-300 text-xs font-bold font-mono transition-all shadow-2xs backdrop-blur-xs"
            >
              <span>Try a drill</span>
              <Play className="w-3 h-3 fill-current text-neutral-900" />
            </Link>

            <Link
              href="/studio"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#F2471C] hover:bg-[#E03C12] text-white text-xs font-bold font-mono tracking-wide shadow-md transition-all active:scale-95"
            >
              <span>Launch Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* 3. HERO SECTION WITH BACKGROUND VIDEO - FULL SCREEN 100vh */}
      <section className="relative -mt-18 pt-24 pb-4 border-b border-neutral-300 overflow-hidden min-h-screen min-h-[100dvh] w-full flex flex-col justify-between items-center select-none">
        {/* Ambient Video Background Layer (Full Screen Edge-to-Edge) */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className={`w-full h-full object-cover transition-all duration-500 ${
              videoMode === 'cinema'
                ? 'brightness-[0.85] contrast-[1.15]'
                : videoMode === 'vivid'
                ? 'brightness-[1.0] contrast-[1.05]'
                : 'brightness-[0.96] contrast-[1.08]'
            }`}
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>

          {/* Dynamic Overlay depending on Video Mode (No heavy milky fog!) */}
          {videoMode === 'cinema' && (
            <div className="absolute inset-0 bg-neutral-950/65 backdrop-blur-[0.5px]" />
          )}

          {videoMode === 'glass' && (
            <div className="absolute inset-0 bg-gradient-to-b from-[#F4F4F6]/25 via-transparent to-[#F4F4F6]/80" />
          )}

          {videoMode === 'vivid' && (
            <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#F4F4F6]/70" />
          )}

          {/* Blueprint Grid - subtle so it doesn't blur the video */}
          <div
            className={`absolute inset-0 ${
              videoMode === 'cinema' ? 'bg-technical-grid-dark opacity-20' : 'bg-technical-grid opacity-25'
            }`}
          />
        </div>

        {/* Top Spacer for transparent navbar */}
        <div className="w-full h-2" />

        {/* Hero Content Container (Centered Vertically in Full Screen) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full my-auto py-4">
          <div
            className={`max-w-4xl mx-auto text-center transition-all duration-300 ${
              videoMode === 'glass'
                ? 'bg-white/80 backdrop-blur-md border border-white/90 shadow-2xl rounded-3xl p-6 sm:p-10'
                : videoMode === 'cinema'
                ? 'bg-neutral-950/70 backdrop-blur-md border border-neutral-800/80 shadow-2xl rounded-3xl p-6 sm:p-10 text-white'
                : 'p-4 sm:p-8 drop-shadow-md'
            }`}
          >
            {/* Tagline / Vernacular Pill */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full shadow-xs mb-6 text-xs font-mono font-bold ${
                videoMode === 'cinema'
                  ? 'bg-neutral-900 border border-neutral-700 text-neutral-200'
                  : 'bg-white/90 border border-neutral-300 text-neutral-800'
              }`}
            >
              <span className="font-mono font-semibold text-sm">CircuitCraft</span>
              <span className="text-neutral-400">•</span>
              <span className="text-[#F2471C]">The Wire School</span>
              <span className="text-neutral-300">|</span>
              <span className={videoMode === 'cinema' ? 'text-neutral-400 font-normal' : 'text-neutral-600 font-normal'}>
                Electrical CAD & VR Drills
              </span>
            </div>

            {/* Giant Display Headline */}
            <h1
              className={`text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tight leading-[1.02] mb-5 ${
                videoMode === 'cinema' ? 'text-white' : 'text-[#111214]'
              }`}
            >
              Practise on a live panel<span className="text-[#F2471C]">.</span>
              <br />
              <span
                className={videoMode === 'cinema' ? 'text-neutral-400 font-extrabold' : 'text-neutral-600 font-extrabold'}
              >
                Nothing is live.
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className={`text-base sm:text-lg font-sans max-w-2xl mx-auto leading-relaxed mb-8 ${
                videoMode === 'cinema' ? 'text-neutral-300' : 'text-neutral-700'
              }`}
            >
              A browser-native simulation studio and tactile drill suite that teaches electrical
              engineers, wiremen, and linemen to <strong>find a fault, isolate, lock out, and test dead</strong>.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 mb-8">
              <Link
                href="/studio"
                className="px-7 py-3 rounded-full bg-[#F2471C] hover:bg-[#E03C12] text-white text-xs sm:text-sm font-bold font-mono tracking-wide shadow-xl flex items-center gap-2 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Launch Studio & Drills</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#interactive-panel"
                className={`px-5 py-3 rounded-full border text-xs sm:text-sm font-bold font-mono flex items-center gap-2 transition-all shadow-xs ${
                  videoMode === 'cinema'
                    ? 'bg-neutral-900 hover:bg-neutral-800 text-white border-neutral-700'
                    : 'bg-white hover:bg-neutral-100 text-[#111214] border-neutral-300'
                }`}
              >
                <span>Try Live Distribution Panel</span>
                <Play className="w-3.5 h-3.5 fill-current" />
              </a>

              <a
                href="#system"
                className={`px-5 py-3 rounded-full text-xs sm:text-sm font-bold font-mono flex items-center gap-2 transition-all ${
                  videoMode === 'cinema'
                    ? 'bg-white text-neutral-900 hover:bg-neutral-200'
                    : 'bg-[#111214] text-white hover:bg-neutral-800'
                }`}
              >
                <span>System Specs</span>
              </a>
            </div>

            {/* Safety & Standards Strip */}
            <div
              className={`pt-5 border-t flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-mono ${
                videoMode === 'cinema'
                  ? 'border-neutral-800 text-neutral-400'
                  : 'border-neutral-200 text-neutral-600'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2E9E4F]" />
                <span>0 V Proven Dead Protocol</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2E9E4F]" />
                <span>3-Phase 415V / 50Hz Real Dynamics</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2E9E4F]" />
                <span>30 mA RCCB Sensitivity</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2E9E4F]" />
                <span>Zero Shock Hazard</span>
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Full-Screen Toolbar: Status (Left), Scroll Down (Center), Video Controls (Right) */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex flex-col sm:flex-row items-center justify-between gap-3 pb-3">
          {/* Left Status Badge */}
          <div className="hidden md:flex items-center gap-2 text-[11px] font-mono text-neutral-600 dark:text-neutral-400 bg-white/70 dark:bg-black/50 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-neutral-300/60 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#2E9E4F] animate-pulse" />
            <span>Interactive WebXR & Desktop Drill Engine</span>
          </div>

          {/* Center Scroll-Down Button */}
          <a
            href="#interactive-panel"
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-mono font-bold transition-all shadow-xs backdrop-blur-xs cursor-pointer ${
              videoMode === 'cinema'
                ? 'text-neutral-200 hover:text-white bg-black/60 border border-neutral-700/80 hover:bg-black/80'
                : 'text-neutral-700 hover:text-black bg-white/80 border border-neutral-300/80 hover:bg-white'
            }`}
          >
            <span>Explore DB Drill Simulator</span>
            <ChevronDown className="w-3.5 h-3.5 animate-bounce text-[#F2471C]" />
          </a>

          {/* Right Video Mode & Playback Controls Badge */}
          <div className="flex items-center gap-2">
            {/* Quick Style Mode Switcher */}
            <div className="bg-[#111214]/90 text-white p-1 rounded-full text-[11px] font-mono border border-neutral-700/80 shadow-lg backdrop-blur-md flex items-center gap-1">
              <span className="text-neutral-400 pl-2 pr-1 text-[10px] uppercase hidden sm:inline">Theme:</span>
              <button
                onClick={() => setVideoMode('glass')}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  videoMode === 'glass' ? 'bg-[#F2471C] text-white font-bold' : 'text-neutral-300 hover:text-white'
                }`}
                title="Clean Frosted Glass mode (High Video Clarity)"
              >
                Glass
              </button>
              <button
                onClick={() => setVideoMode('cinema')}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  videoMode === 'cinema' ? 'bg-[#F2471C] text-white font-bold' : 'text-neutral-300 hover:text-white'
                }`}
                title="Dark Cinema mode (High Contrast White Text)"
              >
                Cinema
              </button>
              <button
                onClick={() => setVideoMode('vivid')}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  videoMode === 'vivid' ? 'bg-[#F2471C] text-white font-bold' : 'text-neutral-300 hover:text-white'
                }`}
                title="Vivid mode (Video 100% Uncovered)"
              >
                Vivid
              </button>
            </div>

            {/* Play/Pause Button */}
            <button
              onClick={toggleVideo}
              className="flex items-center gap-1.5 bg-[#111214]/90 hover:bg-[#111214] text-white px-3 py-1.5 rounded-full text-[11px] font-mono border border-neutral-700/80 shadow-lg backdrop-blur-md transition-all cursor-pointer"
              title={isVideoPlaying ? 'Pause video' : 'Play video'}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isVideoPlaying ? 'bg-[#2E9E4F] animate-pulse' : 'bg-neutral-500'
                }`}
              />
              {isVideoPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
            </button>
          </div>
        </div>
      </section>

      {/* 4. FEATURED INTERACTIVE DRILL ENVIRONMENT (The Image 1 Experience!) */}
      <section id="interactive-panel" className="py-20 border-b border-neutral-300 relative bg-[#F4F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Subhead */}
          <div className="mb-10 max-w-3xl">
            <div className="text-[11px] font-mono font-bold text-[#F2471C] uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#F2471C] rounded-xs" />
              <span>INTERACTIVE VR & WEB DRILL SUITE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#111214] tracking-tight leading-tight">
              Test dead before touching. Every time.
            </h2>
            <p className="text-neutral-600 font-sans text-sm sm:text-base mt-2">
              Interact directly with the distribution board below: toggle the 63A main isolator,
              press the 30mA RCCB test button, apply the LOTO padlock, and verify 0.0V safe isolation.
            </p>
          </div>

          {/* Grid Layout Matching Image 1 (Left: DB Panel, Right: Trainer View + Telemetry Replay) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Interactive Distribution Board (7 Cols) */}
            <div className="lg:col-span-7">
              <InteractiveDistributionBoard />
            </div>

            {/* Right Column: Trainer View + Replay Telemetry (5 Cols) */}
            <div className="lg:col-span-5 space-y-8">
              {/* Top: Trainer Analytics Bar Chart */}
              <TrainerAnalyticsCard />

              {/* Bottom: Replay Telemetry Card */}
              <ReplayTelemetryCard />
            </div>
          </div>
        </div>
      </section>

      {/* 5. DESIGN SYSTEM: "Wire colours, not decoration." (Directly from Image 3) */}
      <WireSystemShowcase />

      {/* 6. CURRICULUM & DRILLS GRID */}
      <InteractiveDrillCards />

      {/* 7. LIVE OHM'S LAW & DC NODAL BENCH */}
      <section id="bench" className="py-20 border-b border-neutral-300 relative bg-technical-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-10 max-w-3xl">
            <div className="text-[11px] font-mono font-bold text-[#F2471C] uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#F2471C] rounded-xs" />
              <span>NODAL PHYSICS ENGINE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#111214] tracking-tight leading-tight">
              Calculated by physics, not animation.
            </h2>
            <p className="text-neutral-600 font-sans text-sm sm:text-base mt-2">
              Adjust supply voltage and series resistance to observe Kirchhoff&apos;s current law,
              diode forward threshold conduction, and resistor thermal dissipation in real-time.
            </p>
          </div>

          <InteractiveOhmTester />
        </div>
      </section>

      {/* 8. PRICING & INSTITUTIONAL PLANS (Image 2 & 3 aesthetic) */}
      <PricingSection />

      {/* 9. SAFETY STANDARDS & FAQ */}
      <section className="py-20 border-b border-neutral-300 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[11px] font-mono font-bold text-[#F2471C] uppercase tracking-widest block mb-2">
              KNOWLEDGE BASE & COMPLIANCE
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#111214] tracking-tight">
              Frequently Answered Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.question}
                  className="border border-neutral-300 rounded-2xl overflow-hidden transition-all bg-[#FBFBFC]"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full px-6 py-4.5 text-left font-display font-bold text-base text-[#111214] flex items-center justify-between gap-4 cursor-pointer hover:bg-neutral-100 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#F2471C]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-neutral-600 font-sans leading-relaxed border-t border-neutral-200 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. TECHNICAL INDUSTRIAL FOOTER */}
      <footer className="bg-[#111214] text-white pt-16 pb-12 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
            {/* Col 1: Brand & Wire System Manifesto (5 cols) */}
            <div className="md:col-span-5 space-y-4">
              <BrandLogo size="lg" inverted={true} />
              <p className="text-xs text-neutral-400 font-sans leading-relaxed max-w-sm mt-3">
                The wire-first electrical engineering suite. Practise on a live panel where nothing is
                live. Designed for wiremen, electrical engineering trainees, and industrial safety technicians.
              </p>

              {/* Phase Wire Swatches */}
              <div className="pt-2">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-2">
                  INDIAN IS 732 / IEC 60364 STANDARD PHASE CODES
                </span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-[11px] font-mono text-neutral-400">
                    <span className="w-3 h-3 rounded-xs bg-[#D62A1E]" /> R
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-neutral-400">
                    <span className="w-3 h-3 rounded-xs bg-[#F2B705]" /> Y
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-neutral-400">
                    <span className="w-3 h-3 rounded-xs bg-[#2457D6]" /> B
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-neutral-400">
                    <span className="w-3 h-3 rounded-xs bg-[#111214] border border-neutral-700" /> N
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-neutral-400">
                    <span className="w-3 h-3 rounded-xs bg-[#2E9E4F]" /> E
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-neutral-400">
                    <span className="w-3 h-3 rounded-xs bg-[#F2471C]" /> LOTO
                  </div>
                </div>
              </div>
            </div>

            {/* Col 2: Studio Workspaces (2 cols) */}
            <div className="md:col-span-2 space-y-3 font-mono text-xs">
              <span className="text-neutral-500 uppercase tracking-wider block font-bold">
                Workspaces
              </span>
              <ul className="space-y-2">
                <li>
                  <Link href="/studio?workspace=circuit" className="text-neutral-300 hover:text-white transition-colors">
                    Circuit Editor
                  </Link>
                </li>
                <li>
                  <Link href="/studio?workspace=industrial-cad" className="text-neutral-300 hover:text-white transition-colors">
                    Industrial CAD
                  </Link>
                </li>
                <li>
                  <Link href="/studio?workspace=code-lab" className="text-neutral-300 hover:text-white transition-colors">
                    Arduino MCU Lab
                  </Link>
                </li>
                <li>
                  <Link href="/studio?workspace=electronics-cad" className="text-neutral-300 hover:text-white transition-colors">
                    Electronics CAD
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Drills (3 cols) */}
            <div className="md:col-span-3 space-y-3 font-mono text-xs">
              <span className="text-neutral-500 uppercase tracking-wider block font-bold">
                Safety Drills
              </span>
              <ul className="space-y-2">
                <li>
                  <Link href="/studio?demo=industrial-3phase" className="text-neutral-300 hover:text-white transition-colors">
                    DB Fault Isolation (L4)
                  </Link>
                </li>
                <li>
                  <Link href="/studio?workspace=industrial-cad" className="text-neutral-300 hover:text-white transition-colors">
                    30mA RCCB Earth Leakage
                  </Link>
                </li>
                <li>
                  <Link href="/studio?workspace=industrial-cad" className="text-neutral-300 hover:text-white transition-colors">
                    Solar Rooftop DC Isolator
                  </Link>
                </li>
                <li>
                  <Link href="/studio?workspace=industrial-cad" className="text-neutral-300 hover:text-white transition-colors">
                    DOL Contactor Interlock
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Standards & Accreditation (2 cols) */}
            <div className="md:col-span-2 space-y-3 font-mono text-xs">
              <span className="text-neutral-500 uppercase tracking-wider block font-bold">
                Standards
              </span>
              <div className="space-y-1.5 text-neutral-400 text-[11px]">
                <div>IS 732:2019</div>
                <div>IEC 60364-4-41</div>
                <div>NFPA 70E Arc Flash</div>
                <div>OSHA 1910.147 LOTO</div>
              </div>
            </div>
          </div>

          {/* Bottom copyright row */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
            <div>
              © 2026 CircuitCraft Studio. All rights reserved.
            </div>
            <div className="flex items-center gap-4">
              <span>Concept fictional data</span>
              <span>•</span>
              <span className="text-neutral-400 font-bold">Concept • Ganesh G. & CircuitCraft</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
