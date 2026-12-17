# CircuitCraft Studio Design System

## Overview
A technical, high-voltage industrial design system engineered for electrical simulation, VR safety drills, and CAD drafting. Inspired by Swiss modernist precision and the strict functional conventions of electrical switchgear engineering.

> **Core Philosophy**: *"Wire colours, not decoration."*
> Red, yellow, and blue are the three 415V phases on every Indian distribution board (IS 732 / IEC 60364). Black is neutral and green is protective earth ground. The studio uses these colors strictly where they convey physical electrical meaning. Everything else is ink, paper, and one safety orange.

---

## 1. Color Palette & Functional Wire Tokens

### Phase & Circuit Conductors
- **Phase R (L1)** (`#D62A1E`): 415V AC Phase 1. Heavy inductive loads, high-voltage active rails, warning indicators.
- **Phase Y (L2)** (`#F2B705`): 415V AC Phase 2. Secondary phase busbar, caution warnings, transformer step-down indicators.
- **Phase B (L3)** (`#2457D6`): 415V AC Phase 3. Tertiary phase busbar, motor branch circuits, control signals.
- **Neutral N** (`#111214`): 0V return conductor. Black insulated copper.
- **Earth PE (Ground)** (`#2E9E4F`): Protective earth ground, low-impedance bonding bar, chassis safety return.

### UI Contrast & Safety Accents
- **Safety Orange** (`#F2471C`): Lockout/Tagout (LOTO) tags, master isolator warning states, primary action pills, and active HUD steps.
- **Safety Orange Hover** (`#E03C12`): Darker shade for pressed/hover button states.
- **Ink** (`#111214`): Deep obsidian charcoal used for dark telemetry cards, HUD enclosures, and high-contrast typography.
- **Paper** (`#FFFFFF`): Crisp white card surfaces and schematic canvases.
- **Paper Grey** (`#F4F4F6`): Blueprint drafting background with technical 24px/32px graph grid.
- **Subtle Border** (`#E4E4E7` / `#D4D4D8`): 1px precise hairline borders separating equipment enclosures.

---

## 2. Typography

1. **Display & Headings**: `Archivo`
   - Weight: 800 (ExtraBold) to 900 (Black).
   - Tracking: `-0.04em` (tight industrial letter-spacing).
   - Display width: 104% to 125% where supported.
   - Purpose: Massive punchy hero titles, section headlines, brand logo (`CircuitCraft.` with the orange period dot).

2. **Telemetry, Timers & Values**: `JetBrains Mono`
   - Weights: 500, 700, 800.
   - Tabular figures (`tnum` on, `zero` on).
   - Purpose: Voltage readouts (`0 V`, `415.2 V`), currents (`13.6 mA`), timestamps (`02:41`), drill codes (`DRILL 14 • L4`), and currency (`₹499`, `₹24,000`, `₹2,99,000`).

3. **Body & UI**: `Inter` / System Sans
   - Weights: 400, 500, 600.
   - Purpose: Descriptive technical paragraphs and standard UI labels.

---

## 3. Elevation & Technical Drafting Grid

- **Drafting Grid**: Subtle 24px × 24px grid lines (`linear-gradient(to right, rgba(17,18,20,0.06) 1px, transparent 1px)`) resembling genuine electrical graph paper.
- **Zero-Fuzzy Elevation**: Sharp 1px borders with crisp drop shadows (`shadow-sm`, `shadow-xl`) rather than blurry decorative glow.
- **High Information Density**: Dense, readable metric boxes showing telemetry (`Time 02:41`, `Steps in order 4 of 4`, `Unsafe touches 0`, `Retries 1`).

---

## 4. Key Interactive Components

### A. The 3-Phase Distribution Board & LOTO Simulator
- **Main 63A 4-Pole Isolator**: Working toggle switch with mechanical lever animation.
- **30mA RCCB**: Functional test button triggering simulated earth leakage trip.
- **Lockout / Tagout (LOTO)**: Padlock hasp and red tag (`"DO NOT OPERATE • Locked by Trainee 07"`) that mechanically locks the switch when applied.
- **HUD Step Bar**:
  - `01 Find the fault` [✓]
  - `02 Isolate` [✓]
  - `03 Lock & tag` [Active vibrant Safety Orange]
  - `04 Test dead`
- **Calibrated Voltage Tester**: Probes showing `415 V LIVE` or `0 V DEAD (PROVEN SAFE)`.

### B. Trainer Analytics & Batch Telemetry
- **Batch 14 Bar Chart**: 12 trainee bars (T01 through T12) comparing scores against the 81 batch average.
- **Safety Risk Highlight**: Trainee T05 highlighted in Safety Orange (`66`) with failure-mode insight: *"Most missed step: Test dead, skipped by 4 of 12"*.
- **Timeline Scrubber**: Interactive scrubber with 5 safety checkpoints tracking execution from fault identification to permit sign-off.

### C. Tactile Pill Buttons
- **Safety Orange CTA**: `Book a lab demo →` / `Launch Studio →` (rounded-full, font-mono, high-contrast).
- **Paper Outline Pill**: `Try a drill ▶` (white bg, 1px border, dark text).
- **Segmented Cycle Switch**: `Monthly` | `Yearly` with `2 months free` badge.
