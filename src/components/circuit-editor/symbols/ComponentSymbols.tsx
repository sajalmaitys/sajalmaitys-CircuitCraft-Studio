'use client';

import React from 'react';
import { PlacedComponent, ViewMode } from '../../../lib/types';
import { COMPONENT_DEFINITIONS } from '../../../lib/components-catalog';

interface SymbolProps {
  component: PlacedComponent;
  isSelected: boolean;
  isSimulating: boolean;
  viewMode?: ViewMode;
}

// Helper to determine resistor color bands from resistance value (Ohms)
function getResistorColorBands(resistance: number): [string, string, string, string] {
  const COLOR_MAP: Record<number, string> = {
    0: '#000000', // Black
    1: '#854d0e', // Brown
    2: '#dc2626', // Red
    3: '#ea580c', // Orange
    4: '#eab308', // Yellow
    5: '#16a34a', // Green
    6: '#2563eb', // Blue
    7: '#7c3aed', // Violet
    8: '#6b7280', // Gray
    9: '#ffffff', // White
  };

  const str = Math.round(resistance).toString();
  const d1 = parseInt(str[0]) || 2;
  const d2 = parseInt(str[1] || '0');
  const multiplier = Math.max(0, str.length - 2);

  const b1 = COLOR_MAP[d1] || '#854d0e';
  const b2 = COLOR_MAP[d2] || '#dc2626';
  const b3 = COLOR_MAP[Math.min(9, multiplier)] || '#854d0e';
  const b4 = '#d97706'; // Gold 5% tolerance

  return [b1, b2, b3, b4];
}

export const ComponentSymbol: React.FC<SymbolProps> = ({
  component,
  isSelected,
  isSimulating,
  viewMode = 'realistic',
}) => {
  const def = COMPONENT_DEFINITIONS[component.definitionId];
  if (!def) return null;

  const isRealistic = viewMode === 'realistic';
  const strokeColor = isSelected ? '#0284c7' : '#334155';
  const fillColor = isSelected ? '#e0f2fe' : '#ffffff';

  // =========================================================================
  // REALISTIC / PHYSICAL LAB MODE GRAPHICS
  // =========================================================================
  if (isRealistic) {
    switch (component.definitionId) {
      // 1. RESISTOR (Realistic beige ceramic body with actual 4-band color code)
      case 'resistor': {
        const r = component.properties.resistance ?? 220;
        const [b1, b2, b3, b4] = getResistorColorBands(r);
        return (
          <g>
            {/* Metallic axial leads */}
            <line x1="0" y1="25" x2="22" y2="25" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            <line x1="78" y1="25" x2="100" y2="25" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />

            {/* Resistor bone body with curved ends */}
            <rect x="22" y="14" width="56" height="22" rx="7" fill="#fde68a" stroke="#d97706" strokeWidth="1.5" />
            <rect x="20" y="16" width="6" height="18" rx="3" fill="#f59e0b" />
            <rect x="74" y="16" width="6" height="18" rx="3" fill="#f59e0b" />

            {/* Color Bands */}
            <rect x="30" y="14" width="4.5" height="22" fill={b1} />
            <rect x="39" y="14" width="4.5" height="22" fill={b2} />
            <rect x="48" y="14" width="4.5" height="22" fill={b3} />
            <rect x="62" y="14" width="4" height="22" fill={b4} />
          </g>
        );
      }

      // 2. LED (5mm realistic colored epoxy dome, lead frame, cathode notch, and radiant glow)
      case 'led': {
        const isLit = isSimulating && Boolean(component.state?.isOn);
        const col = component.properties.color || 'red';
        const hex =
          col === 'green'
            ? '#22c55e'
            : col === 'blue'
            ? '#3b82f6'
            : col === 'yellow'
            ? '#eab308'
            : col === 'white'
            ? '#f8fafc'
            : '#ef4444';

        return (
          <g>
            {/* Radiant glow when powered */}
            {isLit && (
              <circle cx="45" cy="30" r="32" fill={hex} opacity="0.35" className="animate-pulse" />
            )}

            {/* Connecting leads */}
            <line x1="0" y1="30" x2="24" y2="30" stroke="#94a3b8" strokeWidth="3" />
            <line x1="66" y1="30" x2="90" y2="30" stroke="#94a3b8" strokeWidth="3" />

            {/* 5mm LED Body */}
            <circle cx="45" cy="30" r="20" fill={hex} opacity={isLit ? 0.95 : 0.65} stroke={hex} strokeWidth="1.5" />
            {/* Flat notch on cathode side (right) */}
            <line x1="63" y1="20" x2="63" y2="40" stroke="#cbd5e1" strokeWidth="2.5" />
            {/* Inner anvil & post lead frame */}
            <polygon points="40,24 45,28 42,35" fill="#f8fafc" opacity="0.6" />
            <line x1="48" y1="24" x2="48" y2="36" stroke="#f8fafc" strokeWidth="1.5" opacity="0.6" />
            {/* Gloss highlight */}
            <ellipse cx="38" cy="22" rx="4" ry="2.5" fill="#ffffff" opacity="0.75" />
          </g>
        );
      }

      // 3. DC VOLTAGE SOURCE (Clean bench power supply module)
      case 'dc-voltage-source': {
        const v = component.properties.voltage ?? 5;
        return (
          <g>
            {/* Bench Supply Enclosure */}
            <rect x="4" y="10" width="72" height="70" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
            <rect x="10" y="16" width="60" height="26" rx="4" fill="#0f172a" />
            <text x="40" y="34" textAnchor="middle" fill="#38bdf8" fontSize="13" fontFamily="monospace" fontWeight="bold">
              {Number(v).toFixed(1)}V
            </text>

            {/* Lead connectors to pins */}
            <line x1="40" y1="0" x2="40" y2="10" stroke="#ef4444" strokeWidth="3" />
            <line x1="40" y1="80" x2="40" y2="90" stroke="#1e293b" strokeWidth="3" />

            {/* Red (+) and Black (-) binding post jacks */}
            <circle cx="28" cy="58" r="8" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.5" />
            <text x="28" y="62" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
              +
            </text>
            <circle cx="52" cy="58" r="8" fill="#1e293b" stroke="#0f172a" strokeWidth="1.5" />
            <text x="52" y="62" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
              -
            </text>
          </g>
        );
      }

      // 4. 9V BATTERY (Classic black/silver PP3 9V battery with snap terminals)
      case 'battery-9v': {
        return (
          <g>
            {/* Leads up to snap terminals */}
            <line x1="28" y1="0" x2="28" y2="14" stroke="#94a3b8" strokeWidth="3" />
            <line x1="52" y1="0" x2="52" y2="14" stroke="#94a3b8" strokeWidth="3" />

            {/* Main Battery Box */}
            <rect x="10" y="14" width="60" height="82" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="2" />
            {/* Gold/Silver Accent Top Header */}
            <rect x="10" y="14" width="60" height="20" fill="#d97706" />
            <text x="40" y="28" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="sans-serif">
              9V BLOCK
            </text>

            {/* Terminals: + is male octagonal stud, - is female snap cup */}
            <circle cx="28" cy="14" r="6" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
            <circle cx="52" cy="14" r="7" fill="#64748b" stroke="#475569" strokeWidth="1.5" />
            <circle cx="52" cy="14" r="4" fill="#1e293b" />

            {/* Battery Branding */}
            <text x="40" y="55" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="bold">
              9V
            </text>
            <text x="40" y="70" textAnchor="middle" fill="#94a3b8" fontSize="8" letterSpacing="1">
              ALKALINE
            </text>
          </g>
        );
      }

      // 5. 1.5V AA BATTERY
      case 'battery-aa': {
        return (
          <g>
            <line x1="0" y1="25" x2="10" y2="25" stroke="#94a3b8" strokeWidth="3" />
            <line x1="90" y1="25" x2="100" y2="25" stroke="#94a3b8" strokeWidth="3" />

            {/* Cylinder body */}
            <rect x="10" y="10" width="75" height="30" rx="4" fill="#0f172a" stroke="#334155" strokeWidth="2" />
            <rect x="50" y="10" width="35" height="30" fill="#d97706" />

            {/* Positive (+) pip nub */}
            <rect x="85" y="18" width="5" height="14" rx="2" fill="#cbd5e1" stroke="#94a3b8" />

            <text x="45" y="29" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
              AA 1.5V
            </text>
          </g>
        );
      }

      // 6. 3V COIN CELL (CR2032)
      case 'battery-coin': {
        return (
          <g>
            <line x1="35" y1="0" x2="35" y2="10" stroke="#94a3b8" strokeWidth="3" />
            <line x1="35" y1="60" x2="35" y2="70" stroke="#94a3b8" strokeWidth="3" />

            <circle cx="35" cy="35" r="25" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="35" cy="35" r="21" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
            <text x="35" y="32" textAnchor="middle" fill="#1e293b" fontSize="8" fontWeight="bold">
              CR2032
            </text>
            <text x="35" y="44" textAnchor="middle" fill="#64748b" fontSize="7">
              + 3V -
            </text>
          </g>
        );
      }

      // 7. GROUND (GND)
      case 'ground': {
        return (
          <g>
            <line x1="25" y1="0" x2="25" y2="22" stroke="#10b981" strokeWidth="3" />
            <line x1="8" y1="22" x2="42" y2="22" stroke="#10b981" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="14" y1="30" x2="36" y2="30" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
            <line x1="20" y1="38" x2="30" y2="38" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      }

      // 8. POTENTIOMETER (Round rotary pot with metal shaft and wiper tab)
      case 'potentiometer': {
        const pos = component.properties.position ?? 50;
        const angle = -135 + (pos / 100) * 270;
        return (
          <g>
            {/* Solder lugs */}
            <line x1="0" y1="25" x2="20" y2="25" stroke="#94a3b8" strokeWidth="3" />
            <line x1="80" y1="25" x2="100" y2="25" stroke="#94a3b8" strokeWidth="3" />
            <line x1="50" y1="56" x2="50" y2="70" stroke="#eab308" strokeWidth="3" />

            {/* Blue body housing */}
            <circle cx="50" cy="25" r="26" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
            {/* Metal collar */}
            <circle cx="50" cy="25" r="16" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />

            {/* Rotating dial knob with indicator notch */}
            <g transform={`rotate(${angle}, 50, 25)`}>
              <circle cx="50" cy="25" r="11" fill="#1e293b" />
              <line x1="50" y1="14" x2="50" y2="20" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            </g>
            <text x="50" y="47" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">
              {pos}%
            </text>
          </g>
        );
      }

      // 9. DIODE (Black cylinder with silver cathode line)
      case 'diode': {
        return (
          <g>
            <line x1="0" y1="25" x2="20" y2="25" stroke="#94a3b8" strokeWidth="3" />
            <line x1="70" y1="25" x2="90" y2="25" stroke="#94a3b8" strokeWidth="3" />

            {/* Black DO-41 cylindrical package */}
            <rect x="20" y="16" width="50" height="18" rx="4" fill="#1e293b" stroke="#0f172a" strokeWidth="1.5" />
            {/* Silver cathode band */}
            <rect x="58" y="16" width="8" height="18" fill="#e2e8f0" />
            <text x="38" y="28" textAnchor="middle" fill="#cbd5e1" fontSize="7" fontWeight="bold">
              1N4007
            </text>
          </g>
        );
      }

      // 10. TACTILE PUSHBUTTON (Square black button with brass plunger)
      case 'pushbutton': {
        const isOpen = component.state?.isOpen ?? component.properties.isOpen ?? true;
        return (
          <g className="cursor-pointer">
            <line x1="0" y1="25" x2="16" y2="25" stroke="#94a3b8" strokeWidth="3" />
            <line x1="74" y1="25" x2="90" y2="25" stroke="#94a3b8" strokeWidth="3" />

            {/* Square base package */}
            <rect x="16" y="8" width="58" height="34" rx="5" fill="#334155" stroke="#1e293b" strokeWidth="2" />
            <rect x="20" y="12" width="50" height="26" rx="3" fill="#0f172a" />

            {/* Center round button button */}
            <circle
              cx="45"
              cy="25"
              r={isOpen ? 10 : 8}
              fill={isOpen ? '#0284c7' : '#10b981'}
              stroke="#f8fafc"
              strokeWidth="2"
            />
            <text x="45" y="49" textAnchor="middle" fill="#64748b" fontSize="7" fontWeight="bold">
              {isOpen ? 'RELEASED' : 'PRESSED'}
            </text>
          </g>
        );
      }

      // 11. SPST TOGGLE SWITCH
      case 'spst-switch': {
        const isOpen = component.state?.isOpen ?? component.properties.isOpen ?? false;
        return (
          <g className="cursor-pointer">
            <line x1="0" y1="25" x2="20" y2="25" stroke="#94a3b8" strokeWidth="3" />
            <line x1="70" y1="25" x2="90" y2="25" stroke="#94a3b8" strokeWidth="3" />

            <rect x="20" y="12" width="50" height="26" rx="5" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
            {/* Sliding toggle button */}
            <rect
              x={isOpen ? 22 : 46}
              y="14"
              width="22"
              height="22"
              rx="4"
              fill={isOpen ? '#ef4444' : '#10b981'}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="45" y="47" textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="bold">
              {isOpen ? 'OFF' : 'ON'}
            </text>
          </g>
        );
      }

      // 12. DIGITAL MULTIMETER (Yellow rugged handheld DMM with digital display)
      case 'multimeter': {
        const v = component.state?.vDrop ?? 0;
        const current = component.state?.current ?? 0;
        const mode = component.properties.mode || 'voltage';
        const displayVal =
          mode === 'current'
            ? `${(current * 1000).toFixed(1)} mA`
            : `${v.toFixed(2)} V`;

        return (
          <g>
            <line x1="25" y1="120" x2="25" y2="130" stroke="#ef4444" strokeWidth="3" />
            <line x1="55" y1="120" x2="55" y2="130" stroke="#1e293b" strokeWidth="3" />
            <line x1="85" y1="120" x2="85" y2="130" stroke="#f59e0b" strokeWidth="3" />

            {/* Yellow rubberized body holster */}
            <rect x="10" y="8" width="90" height="114" rx="12" fill="#eab308" stroke="#ca8a04" strokeWidth="2.5" />
            <rect x="16" y="14" width="78" height="102" rx="8" fill="#1e293b" />

            {/* Backlit LCD Screen */}
            <rect x="22" y="20" width="66" height="30" rx="3" fill="#99f6e4" stroke="#0f766e" strokeWidth="1.5" />
            <text x="55" y="40" textAnchor="middle" fill="#0f172a" fontSize="13" fontFamily="monospace" fontWeight="bold">
              {displayVal}
            </text>

            {/* Rotary function selector dial */}
            <circle cx="55" cy="74" r="16" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="55" y1="64" x2="55" y2="74" stroke="#eab308" strokeWidth="2.5" strokeLinecap="round" />

            {/* Banana Jacks */}
            <circle cx="25" cy="106" r="4.5" fill="#ef4444" stroke="#f8fafc" strokeWidth="1" />
            <circle cx="55" cy="106" r="4.5" fill="#0f172a" stroke="#f8fafc" strokeWidth="1" />
            <circle cx="85" cy="106" r="4.5" fill="#f59e0b" stroke="#f8fafc" strokeWidth="1" />
          </g>
        );
      }

      // 13. DC MOTOR (Silver round can motor with brass shaft and spinning lines)
      case 'dc-motor': {
        const rpm = component.state?.rpm ?? 0;
        const isSpinning = isSimulating && rpm > 0;
        return (
          <g>
            <line x1="0" y1="40" x2="16" y2="40" stroke="#ef4444" strokeWidth="3" />
            <line x1="84" y1="40" x2="100" y2="40" stroke="#1e293b" strokeWidth="3" />

            {/* Metallic cylinder body */}
            <rect x="16" y="16" width="68" height="48" rx="8" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
            <rect x="22" y="22" width="56" height="36" rx="4" fill="#94a3b8" />

            {/* Shaft & hub */}
            <circle cx="50" cy="40" r="12" fill="#475569" />
            <g className={isSpinning ? 'motor-spinning' : ''} style={{ transformOrigin: '50px 40px' }}>
              <circle cx="50" cy="40" r="5" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
              <line x1="50" y1="30" x2="50" y2="50" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            </g>
            <text x="50" y="73" textAnchor="middle" fill="#0369a1" fontSize="9" fontWeight="bold">
              {isSpinning ? `${rpm} RPM` : '0 RPM'}
            </text>
          </g>
        );
      }

      // 14. MICRO SERVO MOTOR (SG90 classic blue box with horn)
      case 'servo-motor': {
        const angle = component.properties.angle ?? 90;
        return (
          <g>
            {/* 3 bottom wire leads */}
            <line x1="25" y1="70" x2="25" y2="80" stroke="#f59e0b" strokeWidth="2.5" />
            <line x1="55" y1="70" x2="55" y2="80" stroke="#ef4444" strokeWidth="2.5" />
            <line x1="85" y1="70" x2="85" y2="80" stroke="#78350f" strokeWidth="2.5" />

            {/* Blue transparent housing */}
            <rect x="12" y="16" width="86" height="54" rx="5" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
            <rect x="6" y="32" width="98" height="8" rx="2" fill="#0369a1" />

            {/* Servo gear horn arm */}
            <g transform={`rotate(${angle - 90}, 55, 32)`}>
              <circle cx="55" cy="32" r="9" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <rect x="52" y="10" width="6" height="24" rx="3" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            </g>
            <text x="55" y="60" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">
              {angle}° SG90
            </text>
          </g>
        );
      }

      // 15. BREADBOARD (White 400-point solderless breadboard with power buses)
      case 'breadboard': {
        return (
          <g>
            <rect x="4" y="6" width="232" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2.5" />
            {/* Center divider ravine */}
            <line x1="10" y1="60" x2="230" y2="60" stroke="#cbd5e1" strokeWidth="4" />

            {/* Red (+) and Blue (-) power rail stripe lines */}
            <line x1="14" y1="12" x2="226" y2="12" stroke="#ef4444" strokeWidth="2" />
            <line x1="14" y1="108" x2="226" y2="108" stroke="#0284c7" strokeWidth="2" />

            {/* Matrix of tie point holes */}
            {[25, 45, 65, 85, 105, 125, 145, 165, 185, 205].map((x) => (
              <g key={x}>
                <rect x={x - 2} y="22" width="4" height="4" fill="#94a3b8" rx="0.8" />
                <rect x={x - 2} y="32" width="4" height="4" fill="#94a3b8" rx="0.8" />
                <rect x={x - 2} y="42" width="4" height="4" fill="#94a3b8" rx="0.8" />

                <rect x={x - 2} y="74" width="4" height="4" fill="#94a3b8" rx="0.8" />
                <rect x={x - 2} y="84" width="4" height="4" fill="#94a3b8" rx="0.8" />
                <rect x={x - 2} y="94" width="4" height="4" fill="#94a3b8" rx="0.8" />
              </g>
            ))}
          </g>
        );
      }

      // 16. ARDUINO UNO R3
      case 'arduino-uno': {
        return (
          <g>
            {/* Classic Arduino Navy Teal Board */}
            <rect x="4" y="10" width="172" height="210" rx="10" fill="#008184" stroke="#005d5f" strokeWidth="2.5" />

            {/* Silver USB Type-B Port */}
            <rect x="14" y="6" width="34" height="34" rx="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
            {/* Black DC Barrel Power Jack */}
            <rect x="118" y="6" width="44" height="40" rx="4" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />

            {/* Silver 16MHz Crystal Oscillator */}
            <rect x="42" y="58" width="22" height="12" rx="4" fill="#e2e8f0" stroke="#94a3b8" />

            {/* ATmega328P DIP-28 Chip */}
            <rect x="48" y="90" width="84" height="100" rx="4" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="90" y="145" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="bold" fontFamily="monospace">
              ATMEGA328P
            </text>

            {/* Reset Button (Red) */}
            <circle cx="28" cy="62" r="7" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.5" />

            {/* Power ON LED */}
            <circle cx="140" cy="70" r="3.5" fill="#22c55e" className="animate-pulse" />
            <text x="140" y="82" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="bold">
              ON
            </text>

            {/* Pin Header Blocks */}
            <rect x="10" y="80" width="16" height="130" rx="2" fill="#1e293b" />
            <rect x="154" y="60" width="16" height="150" rx="2" fill="#1e293b" />

            {/* Silkscreen text */}
            <text x="90" y="75" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">
              ARDUINO UNO
            </text>
          </g>
        );
      }

      // 17. SENSOR ULTRASONIC (HC-SR04 with dual transducer eyes)
      case 'sensor-ultrasonic': {
        return (
          <g>
            <line x1="20" y1="56" x2="20" y2="70" stroke="#ef4444" strokeWidth="2.5" />
            <line x1="45" y1="56" x2="45" y2="70" stroke="#0284c7" strokeWidth="2.5" />
            <line x1="75" y1="56" x2="75" y2="70" stroke="#0284c7" strokeWidth="2.5" />
            <line x1="100" y1="56" x2="100" y2="70" stroke="#1e293b" strokeWidth="2.5" />

            {/* Blue PCB */}
            <rect x="6" y="8" width="108" height="50" rx="6" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
            {/* Dual ultrasound transducer cans (T and R) */}
            <circle cx="34" cy="32" r="18" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
            <circle cx="34" cy="32" r="12" fill="#0f172a" />
            <text x="34" y="36" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">
              T
            </text>

            <circle cx="86" cy="32" r="18" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
            <circle cx="86" cy="32" r="12" fill="#0f172a" />
            <text x="86" y="36" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">
              R
            </text>
          </g>
        );
      }

      // Default fallback to schematic representation
      default:
        break;
    }
  }

  // =========================================================================
  // SCHEMATIC MODE (Classic Engineering IEEE / IEC standard symbols)
  // =========================================================================
  switch (component.definitionId) {
    case 'dc-voltage-source': {
      const v = component.properties.voltage ?? 5;
      return (
        <g>
          <circle cx="40" cy="45" r="28" stroke={strokeColor} strokeWidth="3" fill={fillColor} />
          <line x1="40" y1="0" x2="40" y2="17" stroke={strokeColor} strokeWidth="3" />
          <line x1="40" y1="73" x2="40" y2="90" stroke={strokeColor} strokeWidth="3" />
          {/* Plus '+' */}
          <line x1="40" y1="28" x2="40" y2="38" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
          <line x1="35" y1="33" x2="45" y2="33" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
          {/* Minus '-' */}
          <line x1="35" y1="58" x2="45" y2="58" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
          <text x="40" y="49" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="bold">
            {v}V
          </text>
        </g>
      );
    }

    case 'battery-9v':
    case 'battery-aa':
    case 'battery-coin': {
      const v = component.properties.voltage ?? (component.definitionId === 'battery-9v' ? 9 : 1.5);
      return (
        <g>
          <line x1="28" y1="0" x2="28" y2="30" stroke={strokeColor} strokeWidth="3" />
          <line x1="52" y1="0" x2="52" y2="30" stroke={strokeColor} strokeWidth="3" />
          {/* Battery long (+ thin) and short (- thick) plates */}
          <line x1="16" y1="30" x2="40" y2="30" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
          <line x1="22" y1="40" x2="34" y2="40" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="16" y1="50" x2="40" y2="50" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
          <line x1="22" y1="60" x2="34" y2="60" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <text x="50" y="50" fill="#0f172a" fontSize="11" fontWeight="bold">
            {v}V
          </text>
        </g>
      );
    }

    case 'ground': {
      return (
        <g>
          <line x1="25" y1="0" x2="25" y2="22" stroke={strokeColor} strokeWidth="3" />
          <line x1="8" y1="22" x2="42" y2="22" stroke={strokeColor} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="14" y1="30" x2="36" y2="30" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
          <line x1="20" y1="38" x2="30" y2="38" stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    }

    case 'resistor': {
      const r = component.properties.resistance ?? 220;
      const rText = r >= 1000000 ? `${r / 1000000}MΩ` : r >= 1000 ? `${r / 1000}kΩ` : `${r}Ω`;
      return (
        <g>
          {/* Left lead */}
          <line x1="0" y1="25" x2="20" y2="25" stroke={strokeColor} strokeWidth="3" />
          {/* Zigzag body */}
          <path
            d="M 20 25 L 26 12 L 38 38 L 50 12 L 62 38 L 74 12 L 80 25"
            stroke={strokeColor}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right lead */}
          <line x1="80" y1="25" x2="100" y2="25" stroke={strokeColor} strokeWidth="3" />
          {/* Readable Resistance Value */}
          <text x="50" y="8" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">
            {rText}
          </text>
        </g>
      );
    }

    case 'potentiometer': {
      const pos = component.properties.position ?? 50;
      return (
        <g>
          <line x1="0" y1="25" x2="22" y2="25" stroke={strokeColor} strokeWidth="3" />
          <path
            d="M 22 25 L 28 14 L 38 36 L 48 14 L 58 36 L 68 14 L 78 25"
            stroke={strokeColor}
            strokeWidth="3"
            fill="none"
            strokeLinejoin="round"
          />
          <line x1="78" y1="25" x2="100" y2="25" stroke={strokeColor} strokeWidth="3" />
          {/* Wiper arrow */}
          <line x1="50" y1="70" x2="50" y2="44" stroke="#eab308" strokeWidth="3" />
          <polygon points="44,44 56,44 50,34" fill="#eab308" />
          <text x="50" y="9" textAnchor="middle" fill="#eab308" fontSize="10" fontWeight="bold">
            {pos}%
          </text>
        </g>
      );
    }

    case 'capacitor':
    case 'capacitor-electrolytic': {
      const isElec = component.definitionId === 'capacitor-electrolytic';
      return (
        <g>
          <line x1="0" y1="25" x2="34" y2="25" stroke={strokeColor} strokeWidth="3" />
          <line x1="34" y1="10" x2="34" y2="40" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />
          {/* Curved plate if electrolytic, straight if ceramic */}
          {isElec ? (
            <path d="M 46 10 Q 42 25 46 40" stroke={strokeColor} strokeWidth="4" fill="none" strokeLinecap="round" />
          ) : (
            <line x1="46" y1="10" x2="46" y2="40" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />
          )}
          <line x1="46" y1="25" x2="80" y2="25" stroke={strokeColor} strokeWidth="3" />
          {isElec && <text x="24" y="20" fill="#ef4444" fontSize="12" fontWeight="bold">+</text>}
        </g>
      );
    }

    case 'inductor': {
      return (
        <g>
          <line x1="0" y1="25" x2="20" y2="25" stroke={strokeColor} strokeWidth="3" />
          <path
            d="M 20 25 A 8 8 0 0 1 35 25 A 8 8 0 0 1 50 25 A 8 8 0 0 1 65 25 A 8 8 0 0 1 80 25"
            stroke={strokeColor}
            strokeWidth="3"
            fill="none"
          />
          <line x1="80" y1="25" x2="100" y2="25" stroke={strokeColor} strokeWidth="3" />
        </g>
      );
    }

    case 'diode': {
      return (
        <g>
          <line x1="0" y1="25" x2="32" y2="25" stroke={strokeColor} strokeWidth="3" />
          <polygon points="32,12 32,38 58,25" stroke={strokeColor} strokeWidth="2.5" fill={fillColor} />
          <line x1="58" y1="12" x2="58" y2="38" stroke={strokeColor} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="58" y1="25" x2="90" y2="25" stroke={strokeColor} strokeWidth="3" />
        </g>
      );
    }

    case 'led': {
      const isLit = isSimulating && Boolean(component.state?.isOn);
      const col = component.properties.color || 'red';
      const hex =
        col === 'green' ? '#22c55e' : col === 'blue' ? '#3b82f6' : col === 'yellow' ? '#eab308' : '#ef4444';

      return (
        <g>
          {isLit && (
            <circle cx="45" cy="30" r="30" fill={hex} opacity="0.3" className="animate-pulse" />
          )}
          <line x1="0" y1="30" x2="32" y2="30" stroke={strokeColor} strokeWidth="3" />
          <polygon
            points="32,17 32,43 58,30"
            stroke={isLit ? hex : strokeColor}
            strokeWidth="2.5"
            fill={isLit ? hex : fillColor}
          />
          <line x1="58" y1="17" x2="58" y2="43" stroke={isLit ? hex : strokeColor} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="58" y1="30" x2="90" y2="30" stroke={strokeColor} strokeWidth="3" />
          {/* Light emission outward arrows */}
          <path d="M 46 16 L 56 6 M 52 6 L 56 6 L 56 10" stroke={isLit ? hex : '#64748b'} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 54 20 L 64 10 M 60 10 L 64 10 L 64 14" stroke={isLit ? hex : '#64748b'} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    }

    case 'transistor-npn': {
      return (
        <g>
          <circle cx="50" cy="45" r="36" stroke={strokeColor} strokeWidth="2" fill="none" strokeDasharray="3,3" />
          {/* Base */}
          <line x1="0" y1="45" x2="35" y2="45" stroke={strokeColor} strokeWidth="3" />
          <line x1="35" y1="20" x2="35" y2="70" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" />
          {/* Collector */}
          <line x1="35" y1="30" x2="65" y2="15" stroke={strokeColor} strokeWidth="3" />
          <line x1="65" y1="15" x2="65" y2="0" stroke={strokeColor} strokeWidth="3" />
          {/* Emitter with arrow pointing outward */}
          <line x1="35" y1="60" x2="65" y2="75" stroke={strokeColor} strokeWidth="3" />
          <line x1="65" y1="75" x2="65" y2="90" stroke={strokeColor} strokeWidth="3" />
          <polygon points="65,75 54,65 62,63" fill={strokeColor} />
        </g>
      );
    }

    case 'transistor-pnp': {
      return (
        <g>
          <circle cx="50" cy="45" r="36" stroke={strokeColor} strokeWidth="2" fill="none" strokeDasharray="3,3" />
          <line x1="0" y1="45" x2="35" y2="45" stroke={strokeColor} strokeWidth="3" />
          <line x1="35" y1="20" x2="35" y2="70" stroke={strokeColor} strokeWidth="4.5" strokeLinecap="round" />
          {/* Emitter with arrow pointing inward */}
          <line x1="35" y1="30" x2="65" y2="15" stroke={strokeColor} strokeWidth="3" />
          <line x1="65" y1="15" x2="65" y2="0" stroke={strokeColor} strokeWidth="3" />
          <polygon points="35,30 46,38 40,43" fill={strokeColor} />
          {/* Collector */}
          <line x1="35" y1="60" x2="65" y2="75" stroke={strokeColor} strokeWidth="3" />
          <line x1="65" y1="75" x2="65" y2="90" stroke={strokeColor} strokeWidth="3" />
        </g>
      );
    }

    case 'mosfet-n': {
      return (
        <g>
          <circle cx="50" cy="45" r="36" stroke={strokeColor} strokeWidth="2" fill="none" strokeDasharray="3,3" />
          {/* Gate */}
          <line x1="0" y1="45" x2="30" y2="45" stroke={strokeColor} strokeWidth="3" />
          <line x1="30" y1="25" x2="30" y2="65" stroke={strokeColor} strokeWidth="3" />
          {/* Channel bars */}
          <line x1="38" y1="20" x2="38" y2="35" stroke={strokeColor} strokeWidth="3" />
          <line x1="38" y1="40" x2="38" y2="50" stroke={strokeColor} strokeWidth="3" />
          <line x1="38" y1="55" x2="38" y2="70" stroke={strokeColor} strokeWidth="3" />
          {/* Drain */}
          <line x1="38" y1="25" x2="65" y2="25" stroke={strokeColor} strokeWidth="3" />
          <line x1="65" y1="25" x2="65" y2="0" stroke={strokeColor} strokeWidth="3" />
          {/* Source */}
          <line x1="38" y1="65" x2="65" y2="65" stroke={strokeColor} strokeWidth="3" />
          <line x1="65" y1="65" x2="65" y2="90" stroke={strokeColor} strokeWidth="3" />
        </g>
      );
    }

    case 'spst-switch': {
      const isOpen = component.state?.isOpen ?? component.properties.isOpen ?? false;
      return (
        <g className="cursor-pointer">
          <line x1="0" y1="25" x2="25" y2="25" stroke={strokeColor} strokeWidth="3" />
          <circle cx="25" cy="25" r="4.5" fill={fillColor} stroke={strokeColor} strokeWidth="2.5" />
          {isOpen ? (
            <line x1="25" y1="25" x2="62" y2="8" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
          ) : (
            <line x1="25" y1="25" x2="65" y2="25" stroke="#10b981" strokeWidth="3.5" strokeLinecap="round" />
          )}
          <circle cx="65" cy="25" r="4.5" fill={fillColor} stroke={strokeColor} strokeWidth="2.5" />
          <line x1="65" y1="25" x2="90" y2="25" stroke={strokeColor} strokeWidth="3" />
          <text x="45" y="47" textAnchor="middle" fill="#64748b" fontSize="9" fontWeight="bold">
            {isOpen ? 'OPEN' : 'CLOSED'}
          </text>
        </g>
      );
    }

    case 'pushbutton': {
      const isOpen = component.state?.isOpen ?? true;
      return (
        <g className="cursor-pointer">
          <line x1="0" y1="25" x2="30" y2="25" stroke={strokeColor} strokeWidth="3" />
          <line x1="60" y1="25" x2="90" y2="25" stroke={strokeColor} strokeWidth="3" />
          <circle cx="30" cy="25" r="4" fill="#0284c7" />
          <circle cx="60" cy="25" r="4" fill="#0284c7" />
          {/* T-bar bridge */}
          <line
            x1="22"
            y1={isOpen ? 14 : 24}
            x2="68"
            y2={isOpen ? 14 : 24}
            stroke={isOpen ? strokeColor : '#10b981'}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <line x1="45" y1={isOpen ? 14 : 24} x2="45" y2="4" stroke={strokeColor} strokeWidth="2.5" />
        </g>
      );
    }

    case 'voltmeter': {
      const v = component.state?.vDrop ?? 0;
      return (
        <g>
          <circle cx="40" cy="40" r="28" stroke={strokeColor} strokeWidth="3" fill={fillColor} />
          <line x1="0" y1="40" x2="12" y2="40" stroke={strokeColor} strokeWidth="3" />
          <line x1="68" y1="40" x2="80" y2="40" stroke={strokeColor} strokeWidth="3" />
          <text x="40" y="45" textAnchor="middle" fill="#0284c7" fontSize="16" fontWeight="bold">
            V
          </text>
          <text x="40" y="58" textAnchor="middle" fill="#0369a1" fontSize="9" fontWeight="bold">
            {v.toFixed(2)}V
          </text>
        </g>
      );
    }

    case 'ammeter': {
      const a = component.state?.current ?? 0;
      return (
        <g>
          <circle cx="40" cy="40" r="28" stroke={strokeColor} strokeWidth="3" fill={fillColor} />
          <line x1="0" y1="40" x2="12" y2="40" stroke={strokeColor} strokeWidth="3" />
          <line x1="68" y1="40" x2="80" y2="40" stroke={strokeColor} strokeWidth="3" />
          <text x="40" y="45" textAnchor="middle" fill="#ea580c" fontSize="16" fontWeight="bold">
            A
          </text>
          <text x="40" y="58" textAnchor="middle" fill="#c2410c" fontSize="9" fontWeight="bold">
            {(a * 1000).toFixed(1)}mA
          </text>
        </g>
      );
    }

    case 'lamp': {
      const isLit = isSimulating && Boolean(component.state?.isOn);
      return (
        <g>
          {isLit && <circle cx="40" cy="40" r="32" fill="#facc15" opacity="0.35" className="animate-pulse" />}
          <circle cx="40" cy="40" r="24" stroke={isLit ? '#eab308' : strokeColor} strokeWidth="3" fill={fillColor} />
          <line x1="0" y1="40" x2="16" y2="40" stroke={strokeColor} strokeWidth="3" />
          <line x1="64" y1="40" x2="80" y2="40" stroke={strokeColor} strokeWidth="3" />
          {/* Filament cross */}
          <line x1="23" y1="23" x2="57" y2="57" stroke={isLit ? '#ca8a04' : strokeColor} strokeWidth="2.5" />
          <line x1="23" y1="57" x2="57" y2="23" stroke={isLit ? '#ca8a04' : strokeColor} strokeWidth="2.5" />
        </g>
      );
    }

    // Default Fallback Box
    default:
      return (
        <rect
          x="4"
          y="4"
          width={def.width - 8}
          height={def.height - 8}
          stroke={strokeColor}
          strokeWidth="2.5"
          fill={fillColor}
          rx="6"
        />
      );
  }
};

// =========================================================================
// PREVIEW ICON COMPONENT FOR PALETTE CARDS
// =========================================================================
export const ComponentPaletteIcon: React.FC<{ definitionId: string }> = ({ definitionId }) => {
  switch (definitionId) {
    case 'resistor':
      return (
        <svg viewBox="0 0 60 30" className="w-10 h-6">
          <line x1="2" y1="15" x2="14" y2="15" stroke="#94a3b8" strokeWidth="2" />
          <line x1="46" y1="15" x2="58" y2="15" stroke="#94a3b8" strokeWidth="2" />
          <rect x="14" y="8" width="32" height="14" rx="4" fill="#fde68a" stroke="#d97706" strokeWidth="1" />
          <rect x="20" y="8" width="3" height="14" fill="#dc2626" />
          <rect x="26" y="8" width="3" height="14" fill="#dc2626" />
          <rect x="32" y="8" width="3" height="14" fill="#854d0e" />
          <rect x="40" y="8" width="2.5" height="14" fill="#d97706" />
        </svg>
      );

    case 'led':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8">
          <circle cx="20" cy="18" r="12" fill="#ef4444" stroke="#dc2626" strokeWidth="1.5" />
          <line x1="16" y1="30" x2="16" y2="38" stroke="#94a3b8" strokeWidth="2" />
          <line x1="24" y1="30" x2="24" y2="36" stroke="#94a3b8" strokeWidth="2" />
          <ellipse cx="16" cy="14" rx="3" ry="1.5" fill="#ffffff" opacity="0.8" />
        </svg>
      );

    case 'battery-9v':
      return (
        <svg viewBox="0 0 36 48" className="w-7 h-9">
          <rect x="6" y="8" width="24" height="38" rx="3" fill="#1e293b" stroke="#334155" />
          <rect x="6" y="8" width="24" height="10" fill="#d97706" />
          <circle cx="13" cy="7" r="2.5" fill="#cbd5e1" />
          <circle cx="23" cy="7" r="3" fill="#64748b" />
          <text x="18" y="32" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">9V</text>
        </svg>
      );

    case 'dc-voltage-source':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8">
          <circle cx="20" cy="20" r="16" fill="#f8fafc" stroke="#0284c7" strokeWidth="2" />
          <text x="20" y="24" textAnchor="middle" fill="#0284c7" fontSize="12" fontWeight="bold">V</text>
        </svg>
      );

    case 'ground':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8">
          <line x1="20" y1="6" x2="20" y2="20" stroke="#10b981" strokeWidth="2.5" />
          <line x1="8" y1="20" x2="32" y2="20" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
          <line x1="12" y1="26" x2="28" y2="26" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="16" y1="32" x2="24" y2="32" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'arduino-uno':
      return (
        <svg viewBox="0 0 40 48" className="w-7 h-8">
          <rect x="4" y="4" width="32" height="40" rx="3" fill="#008184" stroke="#005d5f" />
          <rect x="6" y="4" width="8" height="8" fill="#cbd5e1" />
          <rect x="24" y="4" width="8" height="10" fill="#0f172a" />
          <rect x="14" y="20" width="12" height="18" fill="#0f172a" />
        </svg>
      );

    case 'multimeter':
      return (
        <svg viewBox="0 0 36 44" className="w-7 h-8">
          <rect x="4" y="4" width="28" height="36" rx="4" fill="#eab308" stroke="#ca8a04" />
          <rect x="8" y="8" width="20" height="10" fill="#99f6e4" />
          <circle cx="18" cy="26" r="6" fill="#0f172a" />
        </svg>
      );

    case 'dc-motor':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8">
          <rect x="8" y="10" width="24" height="20" rx="3" fill="#cbd5e1" stroke="#64748b" />
          <circle cx="20" cy="20" r="6" fill="#f59e0b" />
          <line x1="20" y1="4" x2="20" y2="10" stroke="#f59e0b" strokeWidth="2.5" />
        </svg>
      );

    case 'potentiometer':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8">
          <circle cx="20" cy="20" r="14" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" />
          <circle cx="20" cy="20" r="8" fill="#1e293b" />
          <line x1="20" y1="12" x2="20" y2="16" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'battery-aa':
      return (
        <svg viewBox="0 0 44 26" className="w-8 h-5">
          <rect x="4" y="5" width="32" height="16" rx="2" fill="#0f172a" />
          <rect x="20" y="5" width="16" height="16" fill="#d97706" />
          <rect x="36" y="9" width="3" height="8" rx="1" fill="#cbd5e1" />
        </svg>
      );

    case 'battery-coin':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7">
          <circle cx="18" cy="18" r="14" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="18" y="21" textAnchor="middle" fill="#1e293b" fontSize="7" fontWeight="bold">3V</text>
        </svg>
      );

    case 'dc-current-source':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8">
          <circle cx="20" cy="20" r="15" fill="#f8fafc" stroke="#0284c7" strokeWidth="2" />
          <path d="M 20 26 L 20 14 M 17 18 L 20 13 L 23 18" stroke="#0284c7" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'three-phase-source':
      return (
        <svg viewBox="0 0 44 32" className="w-8 h-6">
          <rect x="2" y="4" width="40" height="24" rx="3" fill="#1e1b4b" stroke="#ef4444" strokeWidth="1.5" />
          <text x="22" y="19" textAnchor="middle" fill="#f87171" fontSize="9" fontWeight="bold">3~ 400V</text>
        </svg>
      );

    case 'capacitor':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8">
          <circle cx="20" cy="20" r="12" fill="#fde68a" stroke="#d97706" strokeWidth="1.5" />
          <line x1="16" y1="32" x2="16" y2="38" stroke="#94a3b8" strokeWidth="2" />
          <line x1="24" y1="32" x2="24" y2="38" stroke="#94a3b8" strokeWidth="2" />
        </svg>
      );

    case 'capacitor-electrolytic':
      return (
        <svg viewBox="0 0 36 40" className="w-7 h-8">
          <rect x="8" y="6" width="20" height="26" rx="4" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <rect x="8" y="6" width="6" height="26" fill="#cbd5e1" />
          <line x1="14" y1="32" x2="14" y2="38" stroke="#94a3b8" strokeWidth="2" />
          <line x1="22" y1="32" x2="22" y2="38" stroke="#94a3b8" strokeWidth="2" />
        </svg>
      );

    case 'inductor':
      return (
        <svg viewBox="0 0 44 26" className="w-8 h-5">
          <rect x="8" y="5" width="28" height="16" rx="3" fill="#1e293b" stroke="#0f172a" />
          <line x1="14" y1="5" x2="14" y2="21" stroke="#d97706" strokeWidth="2" />
          <line x1="20" y1="5" x2="20" y2="21" stroke="#d97706" strokeWidth="2" />
          <line x1="26" y1="5" x2="26" y2="21" stroke="#d97706" strokeWidth="2" />
          <line x1="2" y1="13" x2="8" y2="13" stroke="#94a3b8" strokeWidth="2" />
          <line x1="36" y1="13" x2="42" y2="13" stroke="#94a3b8" strokeWidth="2" />
        </svg>
      );

    case 'breadboard':
      return (
        <svg viewBox="0 0 44 32" className="w-8 h-6">
          <rect x="2" y="3" width="40" height="26" rx="3" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="4" y1="7" x2="40" y2="7" stroke="#ef4444" strokeWidth="1" />
          <line x1="4" y1="25" x2="40" y2="25" stroke="#0284c7" strokeWidth="1" />
          <line x1="4" y1="16" x2="40" y2="16" stroke="#cbd5e1" strokeWidth="1.5" />
        </svg>
      );

    case 'diode':
      return (
        <svg viewBox="0 0 44 26" className="w-8 h-5">
          <line x1="2" y1="13" x2="10" y2="13" stroke="#94a3b8" strokeWidth="2" />
          <line x1="34" y1="13" x2="42" y2="13" stroke="#94a3b8" strokeWidth="2" />
          <rect x="10" y="7" width="24" height="12" rx="2" fill="#1e293b" />
          <rect x="28" y="7" width="4" height="12" fill="#cbd5e1" />
        </svg>
      );

    case 'transistor-npn':
    case 'transistor-pnp':
    case 'mosfet-n':
      return (
        <svg viewBox="0 0 36 40" className="w-7 h-8">
          <path d="M 6 12 C 6 6 30 6 30 12 L 30 26 L 6 26 Z" fill="#1e293b" stroke="#0f172a" />
          <line x1="11" y1="26" x2="11" y2="36" stroke="#94a3b8" strokeWidth="2" />
          <line x1="18" y1="26" x2="18" y2="36" stroke="#94a3b8" strokeWidth="2" />
          <line x1="25" y1="26" x2="25" y2="36" stroke="#94a3b8" strokeWidth="2" />
          <text x="18" y="20" textAnchor="middle" fill="#cbd5e1" fontSize="7" fontWeight="bold">BJT</text>
        </svg>
      );

    case 'spst-switch':
    case 'spdt-switch':
      return (
        <svg viewBox="0 0 44 26" className="w-8 h-5">
          <rect x="8" y="5" width="28" height="16" rx="3" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="22" y="7" width="12" height="12" rx="2" fill="#10b981" />
        </svg>
      );

    case 'pushbutton':
    case 'pushbutton-nc':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7">
          <rect x="6" y="6" width="24" height="24" rx="4" fill="#334155" />
          <circle cx="18" cy="18" r="7" fill={definitionId === 'pushbutton-nc' ? '#ef4444' : '#0284c7'} />
        </svg>
      );

    case 'relay-spdt':
      return (
        <svg viewBox="0 0 40 36" className="w-8 h-7">
          <rect x="4" y="4" width="32" height="28" rx="3" fill="#0284c7" stroke="#0369a1" />
          <text x="20" y="21" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">RELAY</text>
        </svg>
      );

    case 'sensor-ultrasonic':
      return (
        <svg viewBox="0 0 44 28" className="w-8 h-5">
          <rect x="2" y="4" width="40" height="20" rx="3" fill="#0284c7" />
          <circle cx="12" cy="14" r="6" fill="#e2e8f0" stroke="#64748b" />
          <circle cx="32" cy="14" r="6" fill="#e2e8f0" stroke="#64748b" />
        </svg>
      );

    case 'sensor-temp':
    case 'sensor-pir':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7">
          <circle cx="18" cy="18" r="14" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
          <path d="M 18 10 L 18 22 M 18 22 A 4 4 0 1 1 18 26" stroke="#ef4444" strokeWidth="2" fill="none" />
        </svg>
      );

    case 'sensor-ldr':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7">
          <circle cx="18" cy="18" r="13" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
          <path d="M 11 18 Q 14 13 18 18 T 25 18" stroke="#ca8a04" strokeWidth="2" fill="none" />
        </svg>
      );

    case 'servo-motor':
      return (
        <svg viewBox="0 0 40 36" className="w-8 h-7">
          <rect x="6" y="8" width="28" height="22" rx="3" fill="#0284c7" stroke="#0369a1" />
          <circle cx="20" cy="14" r="6" fill="#f8fafc" />
          <rect x="18" y="4" width="4" height="12" rx="1" fill="#f8fafc" />
        </svg>
      );

    case 'motor-3phase':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7">
          <circle cx="18" cy="18" r="14" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="18" y="22" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold">M 3~</text>
        </svg>
      );

    case 'voltmeter':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7">
          <circle cx="18" cy="18" r="14" fill="#f8fafc" stroke="#0284c7" strokeWidth="2" />
          <text x="18" y="23" textAnchor="middle" fill="#0284c7" fontSize="13" fontWeight="bold">V</text>
        </svg>
      );

    case 'ammeter':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7">
          <circle cx="18" cy="18" r="14" fill="#f8fafc" stroke="#ea580c" strokeWidth="2" />
          <text x="18" y="23" textAnchor="middle" fill="#ea580c" fontSize="13" fontWeight="bold">A</text>
        </svg>
      );

    case 'oscilloscope':
      return (
        <svg viewBox="0 0 44 32" className="w-8 h-6">
          <rect x="2" y="3" width="40" height="26" rx="3" fill="#1e293b" stroke="#475569" />
          <rect x="6" y="6" width="24" height="18" rx="2" fill="#0f172a" />
          <path d="M 8 15 Q 14 8 18 15 T 28 15" stroke="#10b981" strokeWidth="1.5" fill="none" />
        </svg>
      );

    case 'lamp':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7">
          <circle cx="18" cy="18" r="13" fill="#fef9c3" stroke="#eab308" strokeWidth="1.5" />
          <line x1="10" y1="10" x2="26" y2="26" stroke="#ca8a04" strokeWidth="1.5" />
          <line x1="10" y1="26" x2="26" y2="10" stroke="#ca8a04" strokeWidth="1.5" />
        </svg>
      );

    case 'mcb-3p':
    case 'contactor-3p':
    case 'thermal-overload':
      return (
        <svg viewBox="0 0 40 36" className="w-8 h-7">
          <rect x="4" y="4" width="32" height="28" rx="3" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
          <text x="20" y="21" textAnchor="middle" fill="#10b981" fontSize="8" fontWeight="bold">MCB</text>
        </svg>
      );

    case 'pilot-lamp':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7">
          <circle cx="18" cy="18" r="12" fill="#22c55e" stroke="#16a34a" strokeWidth="2" />
          <line x1="12" y1="12" x2="24" y2="24" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="12" y1="24" x2="24" y2="12" stroke="#ffffff" strokeWidth="1.5" />
        </svg>
      );

    default:
      return (
        <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-300 flex items-center justify-center font-bold text-xs text-slate-700">
          ⚡
        </div>
      );
  }
};
