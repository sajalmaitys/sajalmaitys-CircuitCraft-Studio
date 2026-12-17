'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Sliders, ExternalLink, Sparkles, BookOpen, Terminal, ChevronDown, Check, User } from 'lucide-react';

interface GenesisNavProps {
  onOpenSearch: () => void;
  onOpenPreferences: () => void;
  activeSection: string;
  onSelectSection: (section: string) => void;
}

export const GenesisNav: React.FC<GenesisNavProps> = ({
  onOpenSearch,
  onOpenPreferences,
  activeSection,
  onSelectSection,
}) => {
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full h-[56px] border-b border-[#E8E8EC] bg-white/85 backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto h-full px-6 flex items-center justify-between">
        {/* Left: Brand Identity */}
        <div className="flex items-center space-x-6">
          <Link href="/genesis" className="flex items-center space-x-2.5 group">
            <div className="w-7 h-7 rounded-[6px] bg-[#6366F1] flex items-center justify-center text-white font-display font-bold text-[15px] shadow-[0_2px_8px_rgba(99,102,241,0.35)] transition-transform duration-200 group-hover:scale-105">
              G
            </div>
            <div className="flex items-baseline space-x-1.5">
              <span className="font-display font-bold text-[18px] tracking-tight text-[#0A0A0A]">
                Genesis
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#9C9C9C] font-medium">
                Registry
              </span>
            </div>
          </Link>

          {/* Navigation Pills: Home & Studio */}
          <Link
            href="/"
            className="hidden sm:inline-flex items-center space-x-1 text-[12px] font-medium text-[#6B6B6B] hover:text-[#0A0A0A] bg-[#FAFAFA] hover:bg-white border border-[#E8E8EC] px-2.5 py-1 rounded-[6px] transition-all duration-150 hover:-translate-y-[1px]"
            title="CircuitCraft Home Page"
          >
            <span>Home</span>
          </Link>

          <Link
            href="/studio"
            className="hidden md:inline-flex items-center space-x-1.5 text-[12px] font-medium text-[#6B6B6B] hover:text-[#0A0A0A] bg-[#FAFAFA] hover:bg-white border border-[#E8E8EC] px-2.5 py-1 rounded-[6px] transition-all duration-150 hover:-translate-y-[1px]"
            title="Open CircuitCraft Studio (Simulation & CAD)"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
            <span>Launch Studio</span>
            <ExternalLink size={11} className="text-[#9C9C9C]" />
          </Link>
        </div>

        {/* Center: Desktop Navigation Links (14px medium, hover shows bg-alt) */}
        <nav className="hidden lg:flex items-center space-x-1">
          {[
            { id: 'discover', label: 'Discover' },
            { id: 'showcase', label: 'Component System' },
            { id: 'cli', label: 'CLI & Specs' },
            { id: 'guidelines', label: 'DESIGN.md Rules' },
          ].map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectSection(item.id)}
                className={`px-3 py-1.5 rounded-[6px] text-[14px] font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-[#0A0A0A] bg-[#FAFAFA] border border-[#E8E8EC]'
                    : 'text-[#6B6B6B] hover:text-[#0A0A0A] hover:bg-[#FAFAFA]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Search bar & User controls */}
        <div className="flex items-center space-x-3">
          {/* Global search trigger (⌘K) */}
          <button
            onClick={onOpenSearch}
            className="flex items-center space-x-2 text-[13px] text-[#9C9C9C] bg-[#FAFAFA] hover:bg-white border border-[#E8E8EC] hover:border-[#6366F1]/40 px-3 py-1.5 rounded-[12px] transition-all duration-150 hover:shadow-sm"
          >
            <Search size={14} className="text-[#6B6B6B]" />
            <span className="hidden sm:inline">Search systems...</span>
            <kbd className="hidden sm:inline-flex items-center text-[10px] font-mono px-1.5 py-0.5 rounded-[4px] bg-white border border-[#E8E8EC] text-[#6B6B6B] shadow-2xs">
              ⌘K
            </kbd>
          </button>

          {/* Preferences Button */}
          <button
            onClick={onOpenPreferences}
            className="p-2 rounded-[6px] text-[#6B6B6B] hover:text-[#0A0A0A] hover:bg-[#FAFAFA] border border-transparent hover:border-[#E8E8EC] transition-all duration-150 hover:-translate-y-[1px]"
            title="System Preferences"
          >
            <Sliders size={16} />
          </button>

          {/* User profile avatar dropdown */}
          <div className="relative">
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="flex items-center space-x-1.5 p-1 rounded-full hover:ring-2 hover:ring-[#E8E8EC] transition-all"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden border border-[#E8E8EC] bg-[#FAFAFA] flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face"
                  alt="User Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            </button>

            {userDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-[8px] border border-[#E8E8EC] shadow-lg py-1.5 z-50 text-[13px] font-medium text-[#0A0A0A] divide-y divide-[#E8E8EC]">
                <div className="px-3.5 py-2">
                  <p className="font-semibold text-[#0A0A0A]">Alex Developer</p>
                  <p className="text-[12px] text-[#6B6B6B] font-normal font-mono">alex@genesis.registry</p>
                </div>
                <div className="py-1">
                  <button
                    onClick={() => {
                      onSelectSection('showcase');
                      setUserDropdownOpen(false);
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-[#FAFAFA] text-[#0A0A0A] flex items-center justify-between"
                  >
                    <span>My Published Kits</span>
                    <span className="text-[11px] font-mono text-[#9C9C9C]">3</span>
                  </button>
                  <button
                    onClick={() => {
                      onOpenPreferences();
                      setUserDropdownOpen(false);
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-[#FAFAFA] text-[#0A0A0A]"
                  >
                    Preferences
                  </button>
                </div>
                <div className="py-1">
                  <Link
                    href="/"
                    className="w-full text-left px-3.5 py-1.5 hover:bg-[#FAFAFA] text-[#0A0A0A] flex items-center space-x-1.5 font-medium"
                  >
                    <span>CircuitCraft Home</span>
                  </Link>
                  <Link
                    href="/studio"
                    className="w-full text-left px-3.5 py-1.5 hover:bg-[#FAFAFA] text-[#6366F1] flex items-center space-x-1.5 font-medium"
                  >
                    <span>Launch Studio (Editor & CAD)</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
