export interface ColorToken {
  name: string;
  hex: string;
  role: string;
}

export interface TypographyToken {
  level: string;
  size: string;
  weight: string;
  font: 'display' | 'body' | 'code';
  lineHeight: string;
}

export interface DesignKit {
  id: string;
  name: string;
  slug: string;
  version: string;
  category: 'Minimalist' | 'Enterprise' | 'Fintech' | 'DevTools' | 'Consumer' | 'Editorial' | 'High Density';
  status: 'published' | 'pending' | 'verified';
  description: string;
  author: {
    name: string;
    handle: string;
    avatar: string;
    verified: boolean;
  };
  stats: {
    downloads: number;
    stars: number;
    updatedAt: string;
    componentsCount: number;
    tokensCount: number;
  };
  accentColor: string;
  previewBg: string;
  featured: boolean;
  tags: string[];
  colors: ColorToken[];
  typography: TypographyToken[];
  cliCommand: string;
  designMdContent: string;
}

export const GENESIS_KITS: DesignKit[] = [
  {
    id: 'kit-linear-fluid',
    name: 'Fluid System',
    slug: 'linear-fluid',
    version: 'v2.4.0',
    category: 'High Density',
    status: 'published',
    description: 'Precision high-density interface system built for high-velocity software tools, keyboard-first navigation, and zero-distraction workflows.',
    author: {
      name: 'Linear Core Design',
      handle: '@linear',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
      verified: true,
    },
    stats: {
      downloads: 48200,
      stars: 3410,
      updatedAt: '2 days ago',
      componentsCount: 42,
      tokensCount: 78,
    },
    accentColor: '#5E6AD2',
    previewBg: '#0F1015',
    featured: true,
    tags: ['Keyboard-First', 'High Density', 'Dark Mode', 'Issue Tracking'],
    colors: [
      { name: 'Brand Indigo', hex: '#5E6AD2', role: 'Primary CTA and active borders' },
      { name: 'Surface Deep', hex: '#0F1015', role: 'Main background' },
      { name: 'Surface Raised', hex: '#1C1D24', role: 'Card and modal surfaces' },
      { name: 'Border Subdued', hex: '#2E303E', role: '1px hairline dividers' },
      { name: 'Text High', hex: '#F7F8F8', role: 'Headings and high emphasis' },
      { name: 'Text Muted', hex: '#8A8F98', role: 'Secondary descriptions' },
      { name: 'Status Success', hex: '#4CB782', role: 'Done & closed badges' },
    ],
    typography: [
      { level: 'Display', size: '40px', weight: '600', font: 'display', lineHeight: '1.1' },
      { level: 'Title', size: '20px', weight: '600', font: 'display', lineHeight: '1.25' },
      { level: 'Body', size: '13px', weight: '400', font: 'body', lineHeight: '1.4' },
      { level: 'Code / Shortcut', size: '12px', weight: '500', font: 'code', lineHeight: '1' },
    ],
    cliCommand: 'npx genesis-kit pull @linear/fluid',
    designMdContent: `# DESIGN.md — Linear Fluid System v2.4.0

## Philosophy
Ultra-fast, zero-friction developer interactions. Every pixel and keystroke is engineered for speed and clarity.

## Visual Tokens
- Primary: #5E6AD2
- Surface: #1C1D24
- Background: #0F1015
- Border: #2E303E (hairline 1px)
- Text Primary: #F7F8F8
- Text Secondary: #8A8F98

## Radius
- 6px for interactive buttons & input triggers
- 8px for floating palettes and popovers
- 10px for workspace cards

## Keyboard Conventions
- Global command menu: Cmd+K / Ctrl+K
- Single-letter shortcuts: 'C' (Create), 'E' (Edit), 'X' (Select)`,
  },
  {
    id: 'kit-stripe-aura',
    name: 'Aura Fintech System',
    slug: 'stripe-aura',
    version: 'v3.1.2',
    category: 'Fintech',
    status: 'published',
    description: 'World-class financial design system engineered for checkout clarity, tabular ledger data, and crystal-clear compliance status.',
    author: {
      name: 'Stripe Experience Team',
      handle: '@stripe',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      verified: true,
    },
    stats: {
      downloads: 62400,
      stars: 5120,
      updatedAt: 'Yesterday',
      componentsCount: 56,
      tokensCount: 94,
    },
    accentColor: '#635BFF',
    previewBg: '#F8F9FA',
    featured: true,
    tags: ['Fintech', 'Payments', 'Tabular Data', 'Accessible'],
    colors: [
      { name: 'Stripe Blurple', hex: '#635BFF', role: 'Payment action buttons' },
      { name: 'Slate 900', hex: '#0A2540', role: 'Financial headings' },
      { name: 'Surface Pure', hex: '#FFFFFF', role: 'Transaction cards' },
      { name: 'Border Subtle', hex: '#E3E8EE', role: 'Ledger table lines' },
      { name: 'Success Green', hex: '#00D924', role: 'Settled payments' },
      { name: 'Warning Amber', hex: '#F99F00', role: 'Pending verifications' },
    ],
    typography: [
      { level: 'Headline', size: '48px', weight: '700', font: 'display', lineHeight: '1.15' },
      { level: 'Metric Number', size: '28px', weight: '600', font: 'code', lineHeight: '1.2' },
      { level: 'Body', size: '14px', weight: '400', font: 'body', lineHeight: '1.5' },
      { level: 'Micro Table', size: '12px', weight: '500', font: 'code', lineHeight: '1.3' },
    ],
    cliCommand: 'npx genesis-kit pull @stripe/aura',
    designMdContent: `# DESIGN.md — Stripe Aura Fintech System v3.1.2

## Overview
Confidence, transparency, and numerical accuracy. Every monetary figure has proportional tabular figures.

## Palette
- Brand: #635BFF
- Dark Header: #0A2540
- Border: #E3E8EE
- Background: #F8F9FA
- Success: #00D924

## Tabular Guidelines
- Numbers use font-variant-numeric: tabular-nums.
- Currency symbols are kept at medium weight to prevent visual dominance over numerals.`,
  },
  {
    id: 'kit-vercel-geist',
    name: 'Geist Editorial',
    slug: 'vercel-geist',
    version: 'v4.0.1',
    category: 'Minimalist',
    status: 'published',
    description: 'Monochromatic, typography-driven design system optimized for cloud consoles, deployment pipelines, and edge network dashboards.',
    author: {
      name: 'Vercel Design Guild',
      handle: '@vercel',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
      verified: true,
    },
    stats: {
      downloads: 81900,
      stars: 6730,
      updatedAt: '3 days ago',
      componentsCount: 38,
      tokensCount: 64,
    },
    accentColor: '#000000',
    previewBg: '#FAFAFA',
    featured: true,
    tags: ['Monochrome', 'Cloud Console', 'Minimalist', 'Edge'],
    colors: [
      { name: 'Geist Black', hex: '#000000', role: 'Primary actions and high-contrast text' },
      { name: 'Geist White', hex: '#FFFFFF', role: 'Card surface' },
      { name: 'Gray 100', hex: '#EAEAEA', role: 'Dividers and code block borders' },
      { name: 'Gray 500', hex: '#666666', role: 'Metadata & commit hashes' },
      { name: 'Geist Blue', hex: '#0070F3', role: 'Active link highlights' },
      { name: 'Ready Green', hex: '#50E3C2', role: 'Successful deployment pulse' },
    ],
    typography: [
      { level: 'Hero', size: '56px', weight: '700', font: 'display', lineHeight: '1.05' },
      { level: 'Section', size: '24px', weight: '600', font: 'display', lineHeight: '1.2' },
      { level: 'Body', size: '14px', weight: '400', font: 'body', lineHeight: '1.5' },
      { level: 'Mono Commit', size: '13px', weight: '400', font: 'code', lineHeight: '1.4' },
    ],
    cliCommand: 'npx genesis-kit pull @vercel/geist',
    designMdContent: `# DESIGN.md — Vercel Geist Editorial v4.0.1

## Core Ethos
Zero ornamentation. Typography, whitespace, and sharp 1px borders carry 100% of the hierarchy.

## Elevation
- Flat geometry with 1px hairline borders (#EAEAEA).
- Hover elevation is achieved through subtle border color darkening and -1px lift.`,
  },
  {
    id: 'kit-github-primer',
    name: 'Primer Open System',
    slug: 'github-primer',
    version: 'v5.8.0',
    category: 'Enterprise',
    status: 'published',
    description: 'The foundational design system powering GitHub. Refined over a decade to support billions of code changes, pull requests, and CI workflows.',
    author: {
      name: 'GitHub Design',
      handle: '@github',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
      verified: true,
    },
    stats: {
      downloads: 54100,
      stars: 4290,
      updatedAt: '5 days ago',
      componentsCount: 68,
      tokensCount: 110,
    },
    accentColor: '#1F883D',
    previewBg: '#F6F8FA',
    featured: false,
    tags: ['Open Source', 'Repositories', 'Code Review', 'WCAG AAA'],
    colors: [
      { name: 'Open Green', hex: '#1F883D', role: 'Merge and approve CTA' },
      { name: 'GitHub Canvas', hex: '#F6F8FA', role: 'Main background' },
      { name: 'Panel White', hex: '#FFFFFF', role: 'Pull request discussions' },
      { name: 'Border Default', hex: '#D0D7DE', role: 'Hairline box frames' },
      { name: 'PR Purple', hex: '#8250DF', role: 'Merged state chips' },
      { name: 'Closed Red', hex: '#CF222E', role: 'Closed issues & revert buttons' },
    ],
    typography: [
      { level: 'Repository Header', size: '32px', weight: '600', font: 'display', lineHeight: '1.25' },
      { level: 'Discussion Body', size: '14px', weight: '400', font: 'body', lineHeight: '1.5' },
      { level: 'Diff Monospace', size: '12px', weight: '400', font: 'code', lineHeight: '1.4' },
    ],
    cliCommand: 'npx genesis-kit pull @github/primer',
    designMdContent: `# DESIGN.md — GitHub Primer v5.8.0

## Summary
Utilitarian, durable, and highly accessible across all screen readers and contrast tiers.

## Rules
- Interactive button corners: 6px radius.
- Status badges: pill shape with 12px horizontal padding.`,
  },
  {
    id: 'kit-supabase-studio',
    name: 'Supabase Emerald',
    slug: 'supabase-emerald',
    version: 'v2.1.0',
    category: 'DevTools',
    status: 'published',
    description: 'Postgres database studio design system combining deep obsidian surfaces with electric emerald query indicators and JSON viewers.',
    author: {
      name: 'Supabase UI Guild',
      handle: '@supabase',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop&crop=face',
      verified: true,
    },
    stats: {
      downloads: 39100,
      stars: 3880,
      updatedAt: '1 week ago',
      componentsCount: 46,
      tokensCount: 82,
    },
    accentColor: '#3ECF8E',
    previewBg: '#1C1C1C',
    featured: true,
    tags: ['Database', 'SQL Studio', 'Postgres', 'Emerald'],
    colors: [
      { name: 'Supabase Green', hex: '#3ECF8E', role: 'Run query CTA and active badges' },
      { name: 'Studio Dark', hex: '#1C1C1C', role: 'Workbench backdrop' },
      { name: 'Table Surface', hex: '#242424', role: 'Database table rows' },
      { name: 'Border Hairline', hex: '#343434', role: 'Grid line separations' },
      { name: 'Text High', hex: '#EDEDED', role: 'Query editor text' },
      { name: 'Warning Orange', hex: '#F38020', role: 'Schema mutation alerts' },
    ],
    typography: [
      { level: 'SQL Title', size: '28px', weight: '600', font: 'display', lineHeight: '1.2' },
      { level: 'SQL Editor', size: '14px', weight: '400', font: 'code', lineHeight: '1.6' },
      { level: 'Table Cell', size: '13px', weight: '400', font: 'body', lineHeight: '1.3' },
    ],
    cliCommand: 'npx genesis-kit pull @supabase/emerald',
    designMdContent: `# DESIGN.md — Supabase Emerald Studio v2.1.0

## Concept
Clean database ergonomics. SQL keywords and schema diagrams are rendered with crystal clarity.

## Tokens
- Primary: #3ECF8E
- Dark Canvas: #1C1C1C
- Border: #343434`,
  },
  {
    id: 'kit-raycast-velocity',
    name: 'Raycast Velocity',
    slug: 'raycast-velocity',
    version: 'v1.9.4',
    category: 'Minimalist',
    status: 'published',
    description: 'Ultra-compact, action-oriented launcher interface system with rich list items, inline action bars, and toast notifications.',
    author: {
      name: 'Raycast Team',
      handle: '@raycast',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
      verified: true,
    },
    stats: {
      downloads: 41800,
      stars: 4620,
      updatedAt: '4 days ago',
      componentsCount: 34,
      tokensCount: 58,
    },
    accentColor: '#FF6363',
    previewBg: '#18181A',
    featured: false,
    tags: ['Launcher', 'Command Bar', 'Compact', 'Sub-millisecond'],
    colors: [
      { name: 'Raycast Coral', hex: '#FF6363', role: 'Action trigger and selected item dot' },
      { name: 'Window Frame', hex: '#18181A', role: 'Translucent launcher surface' },
      { name: 'List Hover', hex: '#262629', role: 'Active row selection' },
      { name: 'Border Thin', hex: '#313136', role: 'Panel separation' },
      { name: 'Keycap Gray', hex: '#444449', role: 'Kbd badge backdrop' },
    ],
    typography: [
      { level: 'Prompt', size: '20px', weight: '500', font: 'display', lineHeight: '1.2' },
      { level: 'Item Title', size: '14px', weight: '500', font: 'body', lineHeight: '1.3' },
      { level: 'Item Accessory', size: '12px', weight: '400', font: 'body', lineHeight: '1.2' },
      { level: 'Shortcut Kbd', size: '11px', weight: '600', font: 'code', lineHeight: '1' },
    ],
    cliCommand: 'npx genesis-kit pull @raycast/velocity',
    designMdContent: `# DESIGN.md — Raycast Velocity v1.9.4

## Rules
- List items have 12px vertical and 16px horizontal padding.
- Keycaps are rendered with 4px border radius and 1px inset borders.`,
  },
  {
    id: 'kit-airbnb-dls',
    name: 'Horizon Editorial',
    slug: 'airbnb-horizon',
    version: 'v3.5.0',
    category: 'Editorial',
    status: 'published',
    description: 'Warm, human-centric design system featuring generous imagery viewports, editorial typography, and hospitable micro-interactions.',
    author: {
      name: 'Horizon Lab',
      handle: '@horizon_design',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face',
      verified: true,
    },
    stats: {
      downloads: 29800,
      stars: 2740,
      updatedAt: '6 days ago',
      componentsCount: 44,
      tokensCount: 72,
    },
    accentColor: '#FF385C',
    previewBg: '#FFFFFF',
    featured: false,
    tags: ['Editorial', 'Generous Spacing', 'Warm', 'Gallery'],
    colors: [
      { name: 'Rausch Red', hex: '#FF385C', role: 'Primary booking & reserve CTA' },
      { name: 'Charcoal Text', hex: '#222222', role: 'Editorial titles' },
      { name: 'Surface Pure', hex: '#FFFFFF', role: 'Listing cards' },
      { name: 'Border Soft', hex: '#DDDDDD', role: 'Gallery borders' },
      { name: 'Sand Tint', hex: '#F7F7F7', role: 'Filter pill backgrounds' },
    ],
    typography: [
      { level: 'Headline', size: '48px', weight: '700', font: 'display', lineHeight: '1.1' },
      { level: 'Card Title', size: '16px', weight: '600', font: 'display', lineHeight: '1.3' },
      { level: 'Body', size: '15px', weight: '400', font: 'body', lineHeight: '1.5' },
      { level: 'Price Tag', size: '15px', weight: '600', font: 'body', lineHeight: '1.2' },
    ],
    cliCommand: 'npx genesis-kit pull @horizon/dls',
    designMdContent: `# DESIGN.md — Horizon Editorial v3.5.0

## Editorial Standard
Generous whitespace, photo-first card containers, and rounded 12px frames.`,
  },
  {
    id: 'kit-genesis-official',
    name: 'Genesis Core System',
    slug: 'genesis-official',
    version: 'v1.0.0',
    category: 'Minimalist',
    status: 'verified',
    description: 'The native design system of this registry. Quietly confident, bold display typography, gallery-frame card surfaces, and precision 4px spacing.',
    author: {
      name: 'Genesis Foundation',
      handle: '@genesis',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
      verified: true,
    },
    stats: {
      downloads: 95400,
      stars: 8430,
      updatedAt: 'Today',
      componentsCount: 52,
      tokensCount: 88,
    },
    accentColor: '#6366F1',
    previewBg: '#FAFAFA',
    featured: true,
    tags: ['Official', 'Editorial Precision', 'General Sans', 'DESIGN.md'],
    colors: [
      { name: 'Primary Indigo', hex: '#6366F1', role: 'CTAs, active states, focus rings' },
      { name: 'Primary Hover', hex: '#4F46E5', role: 'Darker indigo for hover states' },
      { name: 'Secondary Green', hex: '#20970B', role: 'Reserved exclusively for DESIGN.md brand highlight' },
      { name: 'Neutral', hex: '#9C9C9C', role: 'Muted text, placeholders, timestamps' },
      { name: 'Background', hex: '#FAFAFA', role: 'Page background, light warm gray' },
      { name: 'Surface', hex: '#FFFFFF', role: 'Cards, panels, modals, nav backdrop' },
      { name: 'Text Primary', hex: '#0A0A0A', role: 'Headings, body text, primary labels' },
      { name: 'Text Secondary', hex: '#6B6B6B', role: 'Descriptions, metadata, secondary labels' },
      { name: 'Border', hex: '#E8E8EC', role: 'Card borders, dividers, input borders' },
      { name: 'Success', hex: '#10B981', role: 'Published status, confirmations' },
      { name: 'Warning', hex: '#F59E0B', role: 'Pending states, caution banners' },
      { name: 'Error', hex: '#EF4444', role: 'Destructive actions, validation errors' },
    ],
    typography: [
      { level: 'Display', size: '72px', weight: '700', font: 'display', lineHeight: '1.05' },
      { level: 'Headline', size: '60px', weight: '700', font: 'display', lineHeight: '1.1' },
      { level: 'Section Heading', size: '32px', weight: '600', font: 'display', lineHeight: '1.2' },
      { level: 'Subhead', size: '24px', weight: '500', font: 'display', lineHeight: '1.3' },
      { level: 'Body', size: '15px', weight: '400', font: 'body', lineHeight: '1.5' },
      { level: 'Small', size: '13px', weight: '400', font: 'body', lineHeight: '1.4' },
      { level: 'Caption', size: '12px', weight: '400', font: 'body', lineHeight: '1.3' },
      { level: 'Overline', size: '11px', weight: '600', font: 'body', lineHeight: '1.2' },
    ],
    cliCommand: 'npx genesis-kit pull @genesis/core',
    designMdContent: `# Genesis

## Overview
An editorial precision interface for a community platform where developers discover, share, and download design system files. The aesthetic is quietly confident — bold display typography, generous spacing, and gallery-frame card surfaces. The mood is professional and modern without being sterile. High information density balanced by breathing room. 

## Colors
- Primary (#6366F1): CTAs, active states, links, focus rings, interactive highlights — indigo
- Primary Hover (#4F46E5): Darker indigo for hover states on primary elements
- Secondary (#20970B): Reserved exclusively for the DESIGN.md brand highlight on the homepage — green
- Neutral (#9C9C9C): Muted text, placeholders, timestamps, disabled states
- Background (#FAFAFA): Page background, light warm gray
- Surface (#FFFFFF): Cards, panels, modals, nav backdrop
- Text Primary (#0A0A0A): Headings, body text, primary labels — near-black
- Text Secondary (#6B6B6B): Descriptions, metadata, secondary labels
- Border (#E8E8EC): Card borders, dividers, input borders — subtle and recessive
- Success (#10B981): Published status, confirmations, positive indicators
- Warning (#F59E0B): Pending states, caution banners
- Error (#EF4444): Destructive actions, validation errors, rejected status

## Typography
- Display Font: General Sans — loaded from Fontshare
- Body Font: DM Sans — loaded from Google Fonts
- Code Font: JetBrains Mono — loaded from Google Fonts`,
  },
];
