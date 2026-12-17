'use client';

import React, { useState, useMemo } from 'react';
import Head from 'next/head';
import { InteractiveDotGrid } from '@/components/genesis/InteractiveDotGrid';
import { GenesisNav } from '@/components/genesis/GenesisNav';
import { GenesisHero } from '@/components/genesis/GenesisHero';
import { GenesisCard } from '@/components/genesis/GenesisCard';
import { GenesisDetailModal } from '@/components/genesis/GenesisDetailModal';
import { GenesisSearchModal } from '@/components/genesis/GenesisSearchModal';
import { GenesisDesignSystemPlayground } from '@/components/genesis/GenesisDesignSystemPlayground';
import { GenesisCliSection } from '@/components/genesis/GenesisCliSection';
import { GenesisPreferencesDrawer } from '@/components/genesis/GenesisPreferencesDrawer';
import { GENESIS_KITS, DesignKit } from '@/components/genesis/GenesisKitsData';
import { Search, SlidersHorizontal, ArrowUpDown, Sparkles, Download, Check, ExternalLink } from 'lucide-react';

export default function GenesisPage() {
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [selectedKit, setSelectedKit] = useState<DesignKit | null>(null);
  const [activeSection, setActiveSection] = useState('discover');

  // Filter & Search states
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchFilter, setSearchFilter] = useState('');
  const [sortBy, setSortBy] = useState<'downloads' | 'stars' | 'name'>('downloads');

  // Preferences
  const [preferences, setPreferences] = useState({
    compactCards: false,
    includeCliSnippets: true,
    autoCopyHex: true,
    showWcagBadges: true,
    verifiedOnly: false,
  });

  const categories = [
    'All',
    'Minimalist',
    'Enterprise',
    'Fintech',
    'DevTools',
    'Consumer',
    'Editorial',
    'High Density',
  ];

  const filteredKits = useMemo(() => {
    return GENESIS_KITS.filter((kit) => {
      const matchesCategory =
        selectedCategory === 'All' || kit.category === selectedCategory;
      const matchesSearch =
        searchFilter === '' ||
        kit.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
        kit.description.toLowerCase().includes(searchFilter.toLowerCase()) ||
        kit.tags.some((t) => t.toLowerCase().includes(searchFilter.toLowerCase()));
      const matchesVerified = !preferences.verifiedOnly || kit.status === 'verified';

      return matchesCategory && matchesSearch && matchesVerified;
    }).sort((a, b) => {
      if (sortBy === 'downloads') return b.stats.downloads - a.stats.downloads;
      if (sortBy === 'stars') return b.stats.stars - a.stats.stars;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [selectedCategory, searchFilter, sortBy, preferences.verifiedOnly]);

  const handleDownloadDesignMd = (kit: DesignKit, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const blob = new Blob([kit.designMdContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${kit.slug}-DESIGN.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleTogglePreference = (key: string) => {
    setPreferences((prev: any) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Keyboard shortcut listener for ⌘K
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#FAFAFA] text-[#0A0A0A] font-body selection:bg-[#6366F1]/15 selection:text-[#6366F1] overflow-x-hidden">
      {/* Interactive Dot Grid Background (Only decorative element allowed) */}
      <InteractiveDotGrid />

      {/* Sticky Navigation (56px) */}
      <GenesisNav
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenPreferences={() => setPreferencesOpen(true)}
        activeSection={activeSection}
        onSelectSection={(sec) => {
          setActiveSection(sec);
          const el = document.getElementById(sec);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Content Area */}
      <main className="relative z-10">
        {/* Hero Section */}
        <GenesisHero
          onExploreClick={() => {
            const el = document.getElementById('discover');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenSpecs={() => {
            const el = document.getElementById('showcase');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Discover & Gallery Section */}
        <section id="discover" className="py-16 md:py-20 border-b border-[#E8E8EC]">
          <div className="max-w-[1280px] mx-auto px-6">
            {/* Filter and Search Bar Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              {/* Category Tag Chips: rounded-full pill shape */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-[12px] font-medium py-[4px] px-[12px] rounded-full whitespace-nowrap transition-all duration-150 ${
                        isActive
                          ? 'bg-[#6366F1] text-white shadow-2xs'
                          : 'bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB] hover:text-[#0A0A0A]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Search filter & Sort dropdown */}
              <div className="flex items-center space-x-3 flex-shrink-0">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9C9C9C]" />
                  <input
                    type="text"
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    placeholder="Filter cards..."
                    className="h-[36px] pl-8 pr-3 bg-white border border-[#E8E8EC] rounded-[6px] text-[13px] font-body text-[#0A0A0A] placeholder:text-[#9C9C9C] focus:border-[#6366F1] focus:ring-[3px] focus:ring-[#6366F1]/12 focus:outline-none transition-all"
                  />
                </div>

                <div className="flex items-center space-x-1.5 h-[36px] px-3 bg-white border border-[#E8E8EC] rounded-[6px] text-[13px] text-[#6B6B6B]">
                  <ArrowUpDown size={13} className="text-[#9C9C9C]" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-transparent text-[#0A0A0A] font-medium focus:outline-none cursor-pointer"
                  >
                    <option value="downloads">Most Downloaded</option>
                    <option value="stars">Highest Rated</option>
                    <option value="name">Alphabetical</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Gallery Cards Grid: 1280px max-width, 20-24px gap */}
            {filteredKits.length === 0 ? (
              <div className="p-16 text-center bg-white border border-[#E8E8EC] rounded-[12px]">
                <p className="font-display font-semibold text-[18px] text-[#0A0A0A]">
                  No design systems matched your filter.
                </p>
                <p className="font-body text-[14px] text-[#6B6B6B] mt-1">
                  Try clearing your search query or selecting a different category.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchFilter('');
                  }}
                  className="mt-4 px-4 py-2 rounded-[6px] bg-[#6366F1] text-white text-[13px] font-medium"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredKits.map((kit) => (
                  <GenesisCard
                    key={kit.id}
                    kit={kit}
                    onSelect={(k) => setSelectedKit(k)}
                    onDownloadDesignMd={(k, e) => handleDownloadDesignMd(k, e)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Live Precision Component Playground */}
        <GenesisDesignSystemPlayground />

        {/* Developer Toolchain / CLI Section */}
        <GenesisCliSection />

        {/* Guidelines & Specification Summary */}
        <section id="guidelines" className="py-16 md:py-24 bg-white border-b border-[#E8E8EC]">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="mb-12">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6B6B] mb-2 font-body">
                SPECIFICATION PRINCIPLES
              </div>
              <h2 className="font-display font-bold text-[32px] text-[#0A0A0A] tracking-tight">
                Genesis Do&apos;s and Don&apos;ts
              </h2>
              <p className="font-body text-[15px] text-[#6B6B6B] mt-2 max-w-[640px]">
                Architectural guidelines for contributing and consuming DESIGN.md systems.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Do's Column */}
              <div className="p-6 bg-[#FAFAFA] border border-[#E8E8EC] rounded-[12px]">
                <div className="flex items-center space-x-2 text-[#10B981] font-display font-bold text-[18px] mb-4">
                  <Check size={20} />
                  <span>Do&apos;s</span>
                </div>
                <ul className="space-y-3 font-body text-[14px] text-[#0A0A0A] leading-relaxed">
                  <li className="flex items-start space-x-2">
                    <span className="text-[#10B981] mt-1 font-bold">•</span>
                    <span>Use indigo (#6366F1) only for interactive elements — never for decoration or static text.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-[#10B981] mt-1 font-bold">•</span>
                    <span>Maintain the strict 4px spacing grid for all padding, margins, and layout gaps.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-[#10B981] mt-1 font-bold">•</span>
                    <span>Use General Sans for headings and DM Sans for body — never swap them.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-[#10B981] mt-1 font-bold">•</span>
                    <span>Keep kit cards at 12px radius and buttons/inputs at 6px.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-[#10B981] mt-1 font-bold">•</span>
                    <span>Provide high-contrast ratios compliant with WCAG AAA in both light and dark modes.</span>
                  </li>
                </ul>
              </div>

              {/* Don'ts Column */}
              <div className="p-6 bg-[#FAFAFA] border border-[#E8E8EC] rounded-[12px]">
                <div className="flex items-center space-x-2 text-[#EF4444] font-display font-bold text-[18px] mb-4">
                  <span className="font-mono text-[18px]">✕</span>
                  <span>Don&apos;ts</span>
                </div>
                <ul className="space-y-3 font-body text-[14px] text-[#0A0A0A] leading-relaxed">
                  <li className="flex items-start space-x-2">
                    <span className="text-[#EF4444] mt-1 font-bold">•</span>
                    <span>Don&apos;t use pure black (#000000) or pure white (#FFFFFF) for text — use palette values.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-[#EF4444] mt-1 font-bold">•</span>
                    <span>Don&apos;t add decorative gradients or illustrations — the interactive dot grid is the only decorative element.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-[#EF4444] mt-1 font-bold">•</span>
                    <span>Don&apos;t use shadows on static elements — reserve shadow elevation for hover and focus states.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-[#EF4444] mt-1 font-bold">•</span>
                    <span>Don&apos;t use more than two font weights on a single screen.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-[#EF4444] mt-1 font-bold">•</span>
                    <span>Don&apos;t place more than one primary (filled indigo) button in the same view section.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E8E8EC] bg-white py-12">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-[13px] font-body text-[#6B6B6B]">
                Registry operational • 1,240+ DESIGN.md files online
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-6 text-[13px] font-medium text-[#6B6B6B]">
            <a href="#discover" className="hover:text-[#0A0A0A] transition-colors">
              Gallery
            </a>
            <a href="#showcase" className="hover:text-[#0A0A0A] transition-colors">
              Playground
            </a>
            <a href="#cli" className="hover:text-[#0A0A0A] transition-colors">
              CLI Toolchain
            </a>
            <a
              href="/"
              className="text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors"
            >
              Home
            </a>
            <a
              href="/studio"
              className="text-[#6366F1] hover:underline flex items-center space-x-1 font-medium"
            >
              <span>Launch CircuitCraft Studio</span>
              <ExternalLink size={12} />
            </a>
          </div>

          <div className="text-[12px] font-mono text-[#9C9C9C]">
            Genesis Editorial Precision © 2026
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <GenesisDetailModal
        kit={selectedKit}
        onClose={() => setSelectedKit(null)}
        onDownload={(k) => handleDownloadDesignMd(k)}
      />

      <GenesisSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectKit={(k) => setSelectedKit(k)}
      />

      <GenesisPreferencesDrawer
        isOpen={preferencesOpen}
        onClose={() => setPreferencesOpen(false)}
        preferences={preferences}
        onTogglePreference={handleTogglePreference}
      />
    </div>
  );
}
