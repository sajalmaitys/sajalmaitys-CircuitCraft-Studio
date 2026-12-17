'use client';

import React from 'react';
import { X, Check, Sliders, Moon, Sun, Monitor, Bell, ShieldCheck } from 'lucide-react';

interface GenesisPreferencesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: {
    compactCards: boolean;
    includeCliSnippets: boolean;
    autoCopyHex: boolean;
    showWcagBadges: boolean;
    verifiedOnly: boolean;
  };
  onTogglePreference: (key: string) => void;
}

export const GenesisPreferencesDrawer: React.FC<GenesisPreferencesDrawerProps> = ({
  isOpen,
  onClose,
  preferences,
  onTogglePreference,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[400px] h-full bg-white border-l border-[#E8E8EC] shadow-[0_0_50px_rgba(0,0,0,0.12)] p-6 overflow-y-auto flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-5 border-b border-[#E8E8EC] mb-6">
            <div className="flex items-center space-x-2">
              <Sliders size={18} className="text-[#6366F1]" />
              <h3 className="font-display font-bold text-[18px] text-[#0A0A0A]">
                Preferences
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-[#6B6B6B] hover:text-[#0A0A0A] hover:bg-[#FAFAFA] rounded-[6px] transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Preferences Checklist with 20px rounded-full checkboxes */}
          <div className="space-y-6">
            <div>
              <h4 className="text-[12px] font-mono uppercase tracking-wider text-[#9C9C9C] mb-3">
                Registry Browsing
              </h4>

              <div className="space-y-4">
                {[
                  {
                    key: 'compactCards',
                    title: 'Compact Gallery Cards',
                    desc: 'Display high-density cards for fast scanning',
                  },
                  {
                    key: 'includeCliSnippets',
                    title: 'CLI Quick-Copy Snippet',
                    desc: 'Show npx genesis-kit command on card hover',
                  },
                  {
                    key: 'autoCopyHex',
                    title: 'Instant Token Clipboard',
                    desc: 'Copy hex value directly when clicking swatches',
                  },
                  {
                    key: 'showWcagBadges',
                    title: 'Accessibility Compliance',
                    desc: 'Highlight WCAG AAA contrast ratings',
                  },
                  {
                    key: 'verifiedOnly',
                    title: 'Verified Kits Only',
                    desc: 'Filter results to officially verified authors',
                  },
                ].map((item) => {
                  const isChecked = (preferences as any)[item.key];
                  return (
                    <div
                      key={item.key}
                      onClick={() => onTogglePreference(item.key)}
                      className="flex items-start space-x-3 cursor-pointer p-2.5 rounded-[8px] hover:bg-[#FAFAFA] transition-colors"
                    >
                      {/* Checkbox: 20px, rounded-full, gray-200 unchecked, indigo checked with checkmark */}
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isChecked}
                        className={`w-5 h-5 rounded-full flex-shrink-0 mt-0.5 flex items-center justify-center transition-all ${
                          isChecked
                            ? 'bg-[#6366F1] border border-[#6366F1] text-white shadow-2xs'
                            : 'bg-[#F9FAFB] border border-[#E5E7EB]'
                        }`}
                      >
                        {isChecked && <Check size={12} strokeWidth={3} />}
                      </button>

                      <div className="flex-1">
                        <span className="font-body font-medium text-[14px] text-[#0A0A0A] block">
                          {item.title}
                        </span>
                        <span className="font-body text-[12px] text-[#6B6B6B] leading-tight block mt-0.5">
                          {item.desc}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Design Spec Note */}
            <div className="p-4 bg-[#FAFAFA] border border-[#E8E8EC] rounded-[8px] text-[13px] text-[#6B6B6B] space-y-1">
              <span className="font-medium text-[#0A0A0A] block">
                Genesis Precision Spec
              </span>
              <p className="text-[12px] leading-relaxed">
                Tokens follow strict 4px grid spacing, General Sans headings, and DM Sans humanist body text.
              </p>
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="pt-6 border-t border-[#E8E8EC] flex items-center justify-between">
          <span className="text-[12px] font-mono text-[#9C9C9C]">Genesis v1.0.0</span>
          <button
            onClick={onClose}
            className="h-[32px] px-3 rounded-[6px] bg-[#6366F1] hover:bg-[#4F46E5] text-white font-body font-medium text-[13px] transition-all hover:-translate-y-[1px]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
