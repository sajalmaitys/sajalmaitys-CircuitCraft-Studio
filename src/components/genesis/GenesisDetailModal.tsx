'use client';

import React, { useState } from 'react';
import { X, Download, Copy, Check, Terminal, ExternalLink, Sparkles, Sliders, CheckCircle2 } from 'lucide-react';
import { DesignKit } from './GenesisKitsData';

interface GenesisDetailModalProps {
  kit: DesignKit | null;
  onClose: () => void;
  onDownload: (kit: DesignKit) => void;
}

export const GenesisDetailModal: React.FC<GenesisDetailModalProps> = ({
  kit,
  onClose,
  onDownload,
}) => {
  const [activeTab, setActiveTab] = useState<'tokens' | 'design-md' | 'components' | 'cli'>('tokens');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedMd, setCopiedMd] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);

  if (!kit) return null;

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  const handleCopyMd = () => {
    navigator.clipboard.writeText(kit.designMdContent);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  const handleCopyCli = () => {
    navigator.clipboard.writeText(kit.cliCommand);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-[960px] max-h-[90vh] bg-white rounded-[12px] border border-[#E8E8EC] shadow-[0_24px_50px_rgba(0,0,0,0.14)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#E8E8EC] flex items-center justify-between bg-white">
          <div className="flex items-center space-x-3">
            <span
              className="w-3.5 h-3.5 rounded-full"
              style={{ backgroundColor: kit.accentColor }}
            />
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="font-display font-bold text-[20px] text-[#0A0A0A] tracking-tight">
                  {kit.name}
                </h2>
                <span className="text-[12px] font-mono font-medium px-2 py-0.5 rounded-[4px] bg-[#FAFAFA] border border-[#E8E8EC] text-[#6B6B6B]">
                  {kit.version}
                </span>
                <span className="text-[12px] font-mono px-2 py-0.5 rounded-full bg-[#10B981]/10 text-[#047857] border border-[#10B981]/20">
                  {kit.status}
                </span>
              </div>
              <p className="font-body text-[13px] text-[#6B6B6B] mt-0.5">
                Authored by {kit.author.name} ({kit.author.handle})
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Primary Action Button: 38px medium, 6px radius, hover glow */}
            <button
              onClick={() => onDownload(kit)}
              className="h-[38px] px-4 rounded-[6px] bg-[#6366F1] hover:bg-[#4F46E5] text-white font-body font-medium text-[14px] transition-all duration-150 hover:-translate-y-[1px] hover:shadow-[0_4px_12px_rgba(99,102,241,0.35)] flex items-center space-x-2"
            >
              <Download size={14} />
              <span>Download DESIGN.md</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-[#6B6B6B] hover:text-[#0A0A0A] hover:bg-[#FAFAFA] rounded-[6px] transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="px-6 border-b border-[#E8E8EC] bg-[#FAFAFA] flex items-center space-x-6 text-[14px] font-medium">
          {[
            { id: 'tokens', label: 'Design Tokens & Palette' },
            { id: 'design-md', label: 'DESIGN.md Source' },
            { id: 'components', label: 'Component Specs' },
            { id: 'cli', label: 'CLI & Package' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3 relative transition-colors ${
                activeTab === tab.id
                  ? 'text-[#0A0A0A] font-semibold'
                  : 'text-[#6B6B6B] hover:text-[#0A0A0A]'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#6366F1]" />
              )}
            </button>
          ))}
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* TAB 1: TOKENS */}
          {activeTab === 'tokens' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-display font-bold text-[16px] text-[#0A0A0A] mb-3">
                  Color Tokens ({kit.colors.length})
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {kit.colors.map((c, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleCopyHex(c.hex)}
                      className="p-3 bg-white border border-[#E8E8EC] rounded-[8px] hover:border-[#6366F1]/40 hover:shadow-xs transition-all cursor-pointer flex items-center space-x-3 group"
                    >
                      <div
                        className="w-9 h-9 rounded-[6px] border border-[#E8E8EC] shadow-2xs flex-shrink-0"
                        style={{ backgroundColor: c.hex }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-body font-medium text-[13px] text-[#0A0A0A] truncate">
                          {c.name}
                        </div>
                        <div className="font-code text-[12px] text-[#6B6B6B] flex items-center justify-between">
                          <span>{c.hex}</span>
                          <span className="opacity-0 group-hover:opacity-100 text-[#6366F1] text-[11px]">
                            {copiedHex === c.hex ? 'Copied!' : 'Copy'}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#9C9C9C] truncate">{c.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Typography Specs */}
              <div>
                <h4 className="font-display font-bold text-[16px] text-[#0A0A0A] mb-3">
                  Typography Scale
                </h4>
                <div className="border border-[#E8E8EC] rounded-[8px] overflow-hidden divide-y divide-[#E8E8EC] bg-white">
                  {kit.typography.map((t, idx) => (
                    <div key={idx} className="p-3.5 flex items-center justify-between hover:bg-[#FAFAFA]">
                      <div className="flex items-center space-x-4">
                        <span className="font-mono text-[12px] text-[#9C9C9C] w-28">
                          {t.level}
                        </span>
                        <span
                          className={`text-[#0A0A0A] ${
                            t.font === 'display' ? 'font-display' : t.font === 'code' ? 'font-code' : 'font-body'
                          }`}
                          style={{ fontSize: t.size, fontWeight: t.weight }}
                        >
                          Aa Typography
                        </span>
                      </div>
                      <div className="text-[12px] font-mono text-[#6B6B6B]">
                        {t.size} / w{t.weight} / {t.font}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DESIGN.MD SOURCE */}
          {activeTab === 'design-md' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-code text-[#6B6B6B]">
                  Standardized DESIGN.md specification
                </span>
                <button
                  onClick={handleCopyMd}
                  className="px-3 py-1.5 rounded-[6px] border border-[#E8E8EC] bg-white hover:bg-[#FAFAFA] text-[13px] font-medium text-[#0A0A0A] flex items-center space-x-1.5 transition-all"
                >
                  {copiedMd ? <Check size={14} className="text-[#10B981]" /> : <Copy size={14} />}
                  <span>{copiedMd ? 'Copied markdown!' : 'Copy DESIGN.md'}</span>
                </button>
              </div>

              <div className="p-4 bg-[#FAFAFA] border border-[#E8E8EC] rounded-[8px] font-code text-[13px] text-[#0A0A0A] leading-relaxed whitespace-pre-wrap overflow-x-auto select-text">
                {kit.designMdContent}
              </div>
            </div>
          )}

          {/* TAB 3: COMPONENT SPECS */}
          {activeTab === 'components' && (
            <div className="space-y-6">
              <div className="p-4 bg-[#FAFAFA] border border-[#E8E8EC] rounded-[8px]">
                <h4 className="font-display font-semibold text-[15px] text-[#0A0A0A] mb-2">
                  System Tokens & Radius Guidelines
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[13px]">
                  <div>
                    <span className="text-[#9C9C9C] block text-[11px] uppercase">Base Unit</span>
                    <span className="font-code font-medium text-[#0A0A0A]">4px</span>
                  </div>
                  <div>
                    <span className="text-[#9C9C9C] block text-[11px] uppercase">Button Radius</span>
                    <span className="font-code font-medium text-[#0A0A0A]">6px</span>
                  </div>
                  <div>
                    <span className="text-[#9C9C9C] block text-[11px] uppercase">Card Radius</span>
                    <span className="font-code font-medium text-[#0A0A0A]">12px</span>
                  </div>
                  <div>
                    <span className="text-[#9C9C9C] block text-[11px] uppercase">Pill Badges</span>
                    <span className="font-code font-medium text-[#0A0A0A]">9999px</span>
                  </div>
                </div>
              </div>

              {/* Live Mini Preview with Kit Styling */}
              <div>
                <h4 className="font-display font-semibold text-[15px] text-[#0A0A0A] mb-3">
                  Interactive UI Preview
                </h4>
                <div className="p-6 bg-white border border-[#E8E8EC] rounded-[12px] space-y-4">
                  <div className="flex flex-wrap gap-3">
                    <button
                      className="px-4 py-2 rounded-[6px] text-white font-medium text-[14px] shadow-sm transition-transform hover:-translate-y-[1px]"
                      style={{ backgroundColor: kit.accentColor }}
                    >
                      Primary Action
                    </button>
                    <button className="px-4 py-2 rounded-[6px] border border-[#E8E8EC] bg-white text-[#0A0A0A] font-medium text-[14px] hover:bg-[#FAFAFA]">
                      Secondary Action
                    </button>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[12px] font-medium bg-[#10B981]/10 text-[#047857] border border-[#10B981]/20">
                      Active State
                    </span>
                  </div>

                  <div className="p-4 bg-[#FAFAFA] border border-[#E8E8EC] rounded-[8px]">
                    <p className="font-body text-[14px] text-[#6B6B6B]">
                      This preview is compiled directly from the kit&apos;s token schema and complies with the Genesis 4px vertical rhythm.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: CLI */}
          {activeTab === 'cli' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-display font-bold text-[16px] text-[#0A0A0A] mb-2">
                  Command Line Installation
                </h4>
                <p className="font-body text-[14px] text-[#6B6B6B] mb-4">
                  Pull this design system directly into your repository. It unpacks tokens to <code>tokens.json</code>, Tailwind plugins, and <code>DESIGN.md</code>.
                </p>

                <div className="p-4 bg-[#0A0A0A] text-white rounded-[8px] font-code text-[14px] flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-[#10B981]">$</span>
                    <span>{kit.cliCommand}</span>
                  </div>
                  <button
                    onClick={handleCopyCli}
                    className="p-1.5 text-slate-400 hover:text-white rounded-[4px] hover:bg-white/10 transition-colors"
                  >
                    {copiedCli ? <Check size={16} className="text-[#10B981]" /> : <Copy size={16} />}
                  </button>
                </div>
              </div>

              <div className="p-4 bg-white border border-[#E8E8EC] rounded-[8px] space-y-2 text-[13px]">
                <p className="font-medium text-[#0A0A0A]">What gets generated:</p>
                <ul className="list-disc pl-5 text-[#6B6B6B] space-y-1 font-mono text-[12px]">
                  <li>./DESIGN.md (Complete design rules & token documentation)</li>
                  <li>./styles/tokens.css (CSS Custom Properties)</li>
                  <li>./tailwind.config.js (Tailwind color & typography presets)</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
