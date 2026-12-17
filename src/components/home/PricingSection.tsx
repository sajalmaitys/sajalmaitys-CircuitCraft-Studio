'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';

export const PricingSection: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  const plans = [
    {
      id: 'trainee',
      name: 'Trainee',
      audience: 'Apprentice electricians & engineering students',
      price: billingCycle === 'monthly' ? '₹499' : '₹4,990',
      period: billingCycle === 'monthly' ? '/ month' : '/ year',
      description: 'Access essential single-phase and DC circuit drills with instant nodal matrix simulation.',
      features: [
        'Interactive DC MNA circuit solver',
        'Single-phase distribution panel drills',
        'Basic multimeter & continuity testing',
        'Arduino virtual MCU firmware lab',
        'Community forum support',
      ],
      isFeatured: false,
      ctaText: 'Start Training',
      ctaLink: '/studio',
    },
    {
      id: 'professional',
      name: 'Pro Wireman',
      audience: 'Licensed contractors, wiremen & industrial technicians',
      price: billingCycle === 'monthly' ? '₹2,400' : '₹24,000',
      period: billingCycle === 'monthly' ? '/ month' : '/ year',
      badge: 'MOST POPULAR',
      description: 'Full 3-phase industrial power, lockout/tagout compliance, and high-voltage substation isolation.',
      features: [
        'Everything in Trainee, plus:',
        'Full 415V 3-phase distribution boards',
        'Lockout / Tagout (LOTO) OSHA compliance drills',
        '30mA RCCB earth fault loop simulation',
        'Solar rooftop string & DC inverter isolators',
        'Export SPICE netlists & PCB Gerber files',
        'Individual certificate of safety mastery',
      ],
      isFeatured: true, // The featured dark card in Image 2!
      ctaText: 'Launch Pro Access',
      ctaLink: '/studio?workspace=industrial-cad',
    },
    {
      id: 'institution',
      name: 'ITI & Enterprise',
      audience: 'Polytechnics, ITIs, utilities & substation operators',
      price: billingCycle === 'monthly' ? '₹29,900' : '₹2,99,000',
      period: billingCycle === 'monthly' ? '/ month' : '/ year',
      description: 'Complete batch telemetry, trainer view dashboards, VR headset sync, and custom audit reports.',
      features: [
        'Unlimited trainee seats across all labs',
        'Trainer dashboard with live batch analytics',
        'Time-stamped audit replay & telemetry logs',
        'VR headset WebXR integration',
        'Custom substation switchgear scenarios',
        'LMS SCORM / xAPI export integration',
        'Dedicated SLA & trainer onboarding',
      ],
      isFeatured: false,
      ctaText: 'Book a Lab Demo',
      ctaLink: '/studio',
    },
  ];

  return (
    <section id="pricing" className="py-20 border-b border-neutral-300 relative bg-technical-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-200 text-neutral-800 text-[11px] font-mono font-bold mb-3">
            <span>PRICING & INSTITUTIONAL PLANS</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-display font-extrabold text-[#111214] tracking-tight leading-none mb-4">
            Pricing<span className="text-[#F2471C]">.</span>
          </h2>
          <p className="text-xl sm:text-2xl font-display font-bold text-neutral-800 tracking-tight mb-6">
            Make the mistake here, not on the line.
          </p>

          {/* Toggle Switch */}
          <div className="inline-flex items-center gap-3 bg-white p-1.5 rounded-full border border-neutral-300 shadow-xs">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#111214] text-white shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                billingCycle === 'yearly'
                  ? 'bg-[#111214] text-white shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Yearly
            </button>
            <span className="text-[11px] font-mono text-[#F2471C] font-bold bg-orange-50 px-3 py-1 rounded-full border border-orange-200 mr-1">
              2 months free
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => {
            const isDark = plan.isFeatured;

            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 relative ${
                  isDark
                    ? 'bg-[#111214] text-white shadow-2xl border-2 border-neutral-800 lg:-translate-y-3'
                    : 'bg-white text-[#111214] shadow-md border border-neutral-300 hover:shadow-xl'
                }`}
              >
                {/* Popular Badge */}
                {plan.badge && (
                  <div className="absolute -top-3.5 right-8 bg-[#F2471C] text-white text-[10px] font-mono font-extrabold px-3 py-1 rounded-full shadow-md tracking-wider">
                    {plan.badge}
                  </div>
                )}

                <div>
                  {/* Plan Name & Audience */}
                  <div className="mb-4">
                    <h3 className={`text-2xl font-display font-extrabold ${isDark ? 'text-white' : 'text-[#111214]'}`}>
                      {plan.name}
                    </h3>
                    <p className={`text-xs mt-1 ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      {plan.audience}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1.5 my-6">
                    <span className={`text-4xl sm:text-5xl font-mono font-black ${isDark ? 'text-white' : 'text-[#111214]'}`}>
                      {plan.price}
                    </span>
                    <span className={`text-xs font-mono font-medium ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      {plan.period}
                    </span>
                  </div>

                  <p className={`text-xs leading-relaxed mb-6 ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>
                    {plan.description}
                  </p>

                  <div className={`h-px w-full my-6 ${isDark ? 'bg-neutral-800' : 'bg-neutral-200'}`} />

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs">
                        <Check
                          className={`w-4 h-4 shrink-0 stroke-[3] mt-0.5 ${
                            isDark ? 'text-[#F2471C]' : 'text-emerald-600'
                          }`}
                        />
                        <span className={isDark ? 'text-neutral-300' : 'text-neutral-700'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <Link
                  href={plan.ctaLink}
                  className={`w-full py-3 rounded-full text-xs font-bold font-mono tracking-wider uppercase flex items-center justify-center gap-2 transition-all ${
                    isDark
                      ? 'bg-[#F2471C] hover:bg-[#E03C12] text-white shadow-lg shadow-orange-950/40'
                      : 'bg-[#111214] hover:bg-neutral-800 text-white shadow-sm'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

