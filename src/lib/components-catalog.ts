import { ComponentDefinition } from './types';

export const COMPONENT_DEFINITIONS: Record<string, ComponentDefinition> = {
  // ==================== 1. POWER SOURCES ====================
  'dc-voltage-source': {
    id: 'dc-voltage-source',
    name: 'DC Voltage Source',
    category: 'sources',
    description: 'Adjustable DC voltage supply (5V, 9V, 12V, 24V)',
    symbolType: 'dc-source',
    prefix: 'V',
    width: 80,
    height: 90,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      voltage: 5,
      unit: 'V',
    },
    pins: [
      { id: 'pos', label: '+', x: 40, y: 0, direction: 'top', type: 'power' },
      { id: 'neg', label: '-', x: 40, y: 90, direction: 'bottom', type: 'ground' },
    ],
  },

  'battery-9v': {
    id: 'battery-9v',
    name: '9V Battery',
    category: 'sources',
    description: 'Standard 9V alkaline block battery with snap terminals',
    symbolType: 'battery-9v',
    prefix: 'BAT',
    width: 80,
    height: 100,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      voltage: 9,
      unit: 'V',
      internalResistance: 1.5,
    },
    pins: [
      { id: 'pos', label: '+ (Male)', x: 28, y: 0, direction: 'top', type: 'power' },
      { id: 'neg', label: '- (Female)', x: 52, y: 0, direction: 'top', type: 'ground' },
    ],
  },

  'battery-aa': {
    id: 'battery-aa',
    name: '1.5V AA Battery',
    category: 'sources',
    description: 'Standard 1.5V cylindrical AA alkaline cell',
    symbolType: 'battery-aa',
    prefix: 'BAT',
    width: 100,
    height: 50,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      voltage: 1.5,
      unit: 'V',
      internalResistance: 0.2,
    },
    pins: [
      { id: 'neg', label: '-', x: 0, y: 25, direction: 'left', type: 'ground' },
      { id: 'pos', label: '+', x: 100, y: 25, direction: 'right', type: 'power' },
    ],
  },

  'battery-coin': {
    id: 'battery-coin',
    name: '3V Coin Cell (CR2032)',
    category: 'sources',
    description: '3V Lithium button coin cell for microelectronics',
    symbolType: 'battery-coin',
    prefix: 'BAT',
    width: 70,
    height: 70,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      voltage: 3.0,
      unit: 'V',
    },
    pins: [
      { id: 'pos', label: '+', x: 35, y: 0, direction: 'top', type: 'power' },
      { id: 'neg', label: '-', x: 35, y: 70, direction: 'bottom', type: 'ground' },
    ],
  },

  'ground': {
    id: 'ground',
    name: 'Ground (0V Reference)',
    category: 'sources',
    description: 'Zero-volt reference potential (GND) required for nodal analysis',
    symbolType: 'ground',
    prefix: 'GND',
    width: 50,
    height: 50,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      voltage: 0,
      unit: 'V',
    },
    pins: [
      { id: 'gnd', label: 'GND', x: 25, y: 0, direction: 'top', type: 'ground' },
    ],
  },

  'dc-current-source': {
    id: 'dc-current-source',
    name: 'DC Current Source',
    category: 'sources',
    description: 'Ideal constant current source',
    symbolType: 'current-source',
    prefix: 'I',
    width: 80,
    height: 90,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      current: 0.02, // 20mA
      unit: 'A',
    },
    pins: [
      { id: 'in', label: 'IN', x: 40, y: 0, direction: 'top', type: 'input' },
      { id: 'out', label: 'OUT', x: 40, y: 90, direction: 'bottom', type: 'output' },
    ],
  },

  'three-phase-source': {
    id: 'three-phase-source',
    name: '3-Phase AC Supply',
    category: 'sources',
    description: '400V AC 50Hz Three-Phase Power Supply (L1, L2, L3, PE)',
    symbolType: 'three-phase-source',
    prefix: 'PWR',
    width: 130,
    height: 80,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      voltageLine: 400,
      frequency: 50,
    },
    pins: [
      { id: 'l1', label: 'L1', x: 25, y: 80, direction: 'bottom', type: 'three-phase' },
      { id: 'l2', label: 'L2', x: 55, y: 80, direction: 'bottom', type: 'three-phase' },
      { id: 'l3', label: 'L3', x: 85, y: 80, direction: 'bottom', type: 'three-phase' },
      { id: 'pe', label: 'PE', x: 115, y: 80, direction: 'bottom', type: 'ground' },
    ],
  },

  // ==================== 2. PASSIVES ====================
  'resistor': {
    id: 'resistor',
    name: 'Resistor',
    category: 'passives',
    description: 'Passive resistor with standard color bands and configurable resistance',
    symbolType: 'resistor',
    prefix: 'R',
    width: 100,
    height: 50,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      resistance: 220,
      unit: 'Ω',
      tolerance: 5,
      powerRating: 0.25,
    },
    pins: [
      { id: 'pin1', label: '1', x: 0, y: 25, direction: 'left', type: 'passive' },
      { id: 'pin2', label: '2', x: 100, y: 25, direction: 'right', type: 'passive' },
    ],
  },

  'potentiometer': {
    id: 'potentiometer',
    name: 'Potentiometer',
    category: 'passives',
    description: '3-terminal variable resistor with adjustable wiper (0-100%)',
    symbolType: 'potentiometer',
    prefix: 'POT',
    width: 100,
    height: 70,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      totalResistance: 10000, // 10k
      position: 50, // 50%
      unit: 'Ω',
    },
    pins: [
      { id: 'pin1', label: '1', x: 0, y: 25, direction: 'left', type: 'passive' },
      { id: 'pin2', label: '2', x: 100, y: 25, direction: 'right', type: 'passive' },
      { id: 'wiper', label: 'W', x: 50, y: 70, direction: 'bottom', type: 'passive' },
    ],
  },

  'capacitor': {
    id: 'capacitor',
    name: 'Ceramic Capacitor',
    category: 'passives',
    description: 'Non-polarized ceramic disc capacitor for filtering and coupling',
    symbolType: 'capacitor',
    prefix: 'C',
    width: 80,
    height: 50,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      capacitance: 0.0000001, // 100nF
      unit: 'nF',
      voltageRating: 50,
    },
    pins: [
      { id: 'pos', label: '1', x: 0, y: 25, direction: 'left', type: 'passive' },
      { id: 'neg', label: '2', x: 80, y: 25, direction: 'right', type: 'passive' },
    ],
  },

  'capacitor-electrolytic': {
    id: 'capacitor-electrolytic',
    name: 'Electrolytic Capacitor',
    category: 'passives',
    description: 'Polarized aluminum electrolytic capacitor with high capacitance',
    symbolType: 'capacitor-electrolytic',
    prefix: 'C',
    width: 80,
    height: 50,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      capacitance: 0.0001, // 100uF
      unit: 'µF',
      voltageRating: 25,
    },
    pins: [
      { id: 'pos', label: '+', x: 0, y: 25, direction: 'left', type: 'passive' },
      { id: 'neg', label: '-', x: 80, y: 25, direction: 'right', type: 'passive' },
    ],
  },

  'inductor': {
    id: 'inductor',
    name: 'Inductor',
    category: 'passives',
    description: 'Wound wire coil inductor for energy storage and filtering',
    symbolType: 'inductor',
    prefix: 'L',
    width: 100,
    height: 50,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      inductance: 0.01, // 10mH
      unit: 'mH',
    },
    pins: [
      { id: 'pin1', label: '1', x: 0, y: 25, direction: 'left', type: 'passive' },
      { id: 'pin2', label: '2', x: 100, y: 25, direction: 'right', type: 'passive' },
    ],
  },

  'breadboard': {
    id: 'breadboard',
    name: 'Half-Size Breadboard',
    category: 'passives',
    description: '400-tie point solderless prototyping breadboard with power rails',
    symbolType: 'breadboard',
    prefix: 'BB',
    width: 240,
    height: 120,
    supportedCapabilities: ['connectivity'],
    defaultProperties: {},
    pins: [
      { id: 'p_plus_top', label: '+ Top', x: 20, y: 15, direction: 'top', type: 'power' },
      { id: 'p_minus_top', label: '- Top', x: 50, y: 15, direction: 'top', type: 'ground' },
      { id: 't_col_1', label: 'Row 1', x: 80, y: 35, direction: 'top', type: 'passive' },
      { id: 't_col_2', label: 'Row 2', x: 120, y: 35, direction: 'top', type: 'passive' },
      { id: 't_col_3', label: 'Row 3', x: 160, y: 35, direction: 'top', type: 'passive' },
      { id: 't_col_4', label: 'Row 4', x: 200, y: 35, direction: 'top', type: 'passive' },
      { id: 'b_col_1', label: 'Row 5', x: 80, y: 85, direction: 'bottom', type: 'passive' },
      { id: 'b_col_2', label: 'Row 6', x: 120, y: 85, direction: 'bottom', type: 'passive' },
      { id: 'b_col_3', label: 'Row 7', x: 160, y: 85, direction: 'bottom', type: 'passive' },
      { id: 'b_col_4', label: 'Row 8', x: 200, y: 85, direction: 'bottom', type: 'passive' },
      { id: 'p_plus_bot', label: '+ Bot', x: 20, y: 105, direction: 'bottom', type: 'power' },
      { id: 'p_minus_bot', label: '- Bot', x: 50, y: 105, direction: 'bottom', type: 'ground' },
    ],
  },

  // ==================== 3. SEMICONDUCTORS ====================
  'led': {
    id: 'led',
    name: 'LED (5mm)',
    category: 'semiconductors',
    description: 'Vibrant Light Emitting Diode with realistic dome, leads, and glow',
    symbolType: 'led',
    prefix: 'LED',
    width: 90,
    height: 60,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      color: 'red', // red, green, blue, yellow, white
      forwardDrop: 2.0, // 2.0V
      maxCurrent: 0.03, // 30mA
    },
    pins: [
      { id: 'anode', label: 'A (+)', x: 0, y: 30, direction: 'left', type: 'passive' },
      { id: 'cathode', label: 'K (-)', x: 90, y: 30, direction: 'right', type: 'passive' },
    ],
  },

  'diode': {
    id: 'diode',
    name: 'Diode (1N4007 / 1N4148)',
    category: 'semiconductors',
    description: 'PN junction diode with 0.7V forward voltage drop and reverse blocking',
    symbolType: 'diode',
    prefix: 'D',
    width: 90,
    height: 50,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      forwardDrop: 0.7,
      maxCurrent: 1.0,
      model: '1N4007',
    },
    pins: [
      { id: 'anode', label: 'A', x: 0, y: 25, direction: 'left', type: 'passive' },
      { id: 'cathode', label: 'K', x: 90, y: 25, direction: 'right', type: 'passive' },
    ],
  },

  'transistor-npn': {
    id: 'transistor-npn',
    name: 'NPN Transistor (2N2222)',
    category: 'semiconductors',
    description: 'Bipolar junction transistor for electronic switching and amplification',
    symbolType: 'bjt-npn',
    prefix: 'Q',
    width: 90,
    height: 90,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      beta: 100, // hFE
      vbe: 0.7,
      model: '2N2222',
    },
    pins: [
      { id: 'base', label: 'B', x: 0, y: 45, direction: 'left', type: 'input' },
      { id: 'collector', label: 'C', x: 65, y: 0, direction: 'top', type: 'passive' },
      { id: 'emitter', label: 'E', x: 65, y: 90, direction: 'bottom', type: 'passive' },
    ],
  },

  'transistor-pnp': {
    id: 'transistor-pnp',
    name: 'PNP Transistor (2N3906)',
    category: 'semiconductors',
    description: 'PNP Bipolar transistor for high-side switching circuits',
    symbolType: 'bjt-pnp',
    prefix: 'Q',
    width: 90,
    height: 90,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      beta: 100,
      vbe: 0.7,
      model: '2N3906',
    },
    pins: [
      { id: 'base', label: 'B', x: 0, y: 45, direction: 'left', type: 'input' },
      { id: 'emitter', label: 'E', x: 65, y: 0, direction: 'top', type: 'passive' },
      { id: 'collector', label: 'C', x: 65, y: 90, direction: 'bottom', type: 'passive' },
    ],
  },

  'mosfet-n': {
    id: 'mosfet-n',
    name: 'N-Channel MOSFET (IRF540N)',
    category: 'semiconductors',
    description: 'Power MOSFET for high-efficiency switching and motor driving',
    symbolType: 'mosfet-n',
    prefix: 'M',
    width: 90,
    height: 90,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      vth: 3.0,
      rdsOn: 0.04,
      model: 'IRF540N',
    },
    pins: [
      { id: 'gate', label: 'G', x: 0, y: 45, direction: 'left', type: 'input' },
      { id: 'drain', label: 'D', x: 65, y: 0, direction: 'top', type: 'passive' },
      { id: 'source', label: 'S', x: 65, y: 90, direction: 'bottom', type: 'passive' },
    ],
  },

  // ==================== 4. SWITCHES & RELAYS ====================
  'spst-switch': {
    id: 'spst-switch',
    name: 'SPST Switch',
    category: 'switches',
    description: 'Single Pole Single Throw toggle switch (click to toggle)',
    symbolType: 'switch',
    prefix: 'SW',
    width: 90,
    height: 50,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      isOpen: false, // default closed
    },
    pins: [
      { id: 'pin1', label: '1', x: 0, y: 25, direction: 'left', type: 'passive' },
      { id: 'pin2', label: '2', x: 90, y: 25, direction: 'right', type: 'passive' },
    ],
  },

  'spdt-switch': {
    id: 'spdt-switch',
    name: 'SPDT Slide Switch',
    category: 'switches',
    description: 'Single Pole Double Throw slide selector switch',
    symbolType: 'spdt-switch',
    prefix: 'SW',
    width: 100,
    height: 60,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      position: 1, // 1 or 2
    },
    pins: [
      { id: 'com', label: 'COM', x: 0, y: 30, direction: 'left', type: 'passive' },
      { id: 'pin1', label: 'L1', x: 100, y: 15, direction: 'right', type: 'passive' },
      { id: 'pin2', label: 'L2', x: 100, y: 45, direction: 'right', type: 'passive' },
    ],
  },

  'pushbutton': {
    id: 'pushbutton',
    name: 'Pushbutton (NO)',
    category: 'switches',
    description: 'Normally Open momentary tactile pushbutton (press to conduct)',
    symbolType: 'pushbutton-no',
    prefix: 'PB',
    width: 90,
    height: 50,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      isOpen: true,
      momentary: true,
    },
    pins: [
      { id: 'pin1', label: '1', x: 0, y: 25, direction: 'left', type: 'passive' },
      { id: 'pin2', label: '2', x: 90, y: 25, direction: 'right', type: 'passive' },
    ],
  },

  'pushbutton-nc': {
    id: 'pushbutton-nc',
    name: 'Emergency Stop / Pushbutton (NC)',
    category: 'switches',
    description: 'Normally Closed emergency stop button (press to break circuit)',
    symbolType: 'pushbutton-nc',
    prefix: 'SB',
    width: 90,
    height: 50,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      isOpen: false,
      momentary: true,
    },
    pins: [
      { id: 'pin1', label: '11', x: 0, y: 25, direction: 'left', type: 'passive' },
      { id: 'pin2', label: '12', x: 90, y: 25, direction: 'right', type: 'passive' },
    ],
  },

  'relay-spdt': {
    id: 'relay-spdt',
    name: 'Electromechanical Relay',
    category: 'switches',
    description: 'SPDT control relay with coil (A1-A2) and changeover contacts',
    symbolType: 'relay',
    prefix: 'K',
    width: 120,
    height: 90,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      coilVoltage: 12,
      coilResistance: 400, // 400 ohms
      isEnergized: false,
    },
    pins: [
      { id: 'a1', label: 'A1', x: 20, y: 0, direction: 'top', type: 'input' },
      { id: 'a2', label: 'A2', x: 20, y: 90, direction: 'bottom', type: 'input' },
      { id: 'com', label: 'COM', x: 65, y: 90, direction: 'bottom', type: 'passive' },
      { id: 'nc', label: 'NC', x: 100, y: 0, direction: 'top', type: 'passive' },
      { id: 'no', label: 'NO', x: 120, y: 45, direction: 'right', type: 'passive' },
    ],
  },

  // ==================== 5. SENSORS ====================
  'sensor-ultrasonic': {
    id: 'sensor-ultrasonic',
    name: 'HC-SR04 Ultrasonic Sensor',
    category: 'sensors',
    description: 'Sonar distance measuring transducer (VCC, TRIG, ECHO, GND)',
    symbolType: 'sensor-ultrasonic',
    prefix: 'US',
    width: 120,
    height: 70,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      distanceCm: 25,
    },
    pins: [
      { id: 'vcc', label: 'VCC', x: 20, y: 70, direction: 'bottom', type: 'power' },
      { id: 'trig', label: 'TRIG', x: 45, y: 70, direction: 'bottom', type: 'input' },
      { id: 'echo', label: 'ECHO', x: 75, y: 70, direction: 'bottom', type: 'output' },
      { id: 'gnd', label: 'GND', x: 100, y: 70, direction: 'bottom', type: 'ground' },
    ],
  },

  'sensor-temp': {
    id: 'sensor-temp',
    name: 'TMP36 Temperature Sensor',
    category: 'sensors',
    description: 'Precision analog voltage temperature sensor (10 mV/°C)',
    symbolType: 'sensor-temp',
    prefix: 'TEMP',
    width: 80,
    height: 70,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      temperatureC: 25,
    },
    pins: [
      { id: 'vcc', label: 'Vs', x: 15, y: 70, direction: 'bottom', type: 'power' },
      { id: 'vout', label: 'Vout', x: 40, y: 70, direction: 'bottom', type: 'output' },
      { id: 'gnd', label: 'GND', x: 65, y: 70, direction: 'bottom', type: 'ground' },
    ],
  },

  'sensor-ldr': {
    id: 'sensor-ldr',
    name: 'Photoresistor (LDR)',
    category: 'sensors',
    description: 'Light Dependent Resistor whose resistance decreases with light',
    symbolType: 'sensor-ldr',
    prefix: 'LDR',
    width: 80,
    height: 50,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      lightLevel: 50, // 0 - 100%
      resistance: 5000,
    },
    pins: [
      { id: 'pin1', label: '1', x: 0, y: 25, direction: 'left', type: 'passive' },
      { id: 'pin2', label: '2', x: 80, y: 25, direction: 'right', type: 'passive' },
    ],
  },

  'sensor-pir': {
    id: 'sensor-pir',
    name: 'PIR Motion Sensor',
    category: 'sensors',
    description: 'Passive infrared human motion sensor with digital output',
    symbolType: 'sensor-pir',
    prefix: 'PIR',
    width: 100,
    height: 80,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      motionDetected: false,
    },
    pins: [
      { id: 'vcc', label: 'VCC', x: 25, y: 80, direction: 'bottom', type: 'power' },
      { id: 'out', label: 'OUT', x: 50, y: 80, direction: 'bottom', type: 'output' },
      { id: 'gnd', label: 'GND', x: 75, y: 80, direction: 'bottom', type: 'ground' },
    ],
  },

  // ==================== 6. MICROCONTROLLERS ====================
  'arduino-uno': {
    id: 'arduino-uno',
    name: 'Arduino Uno R3',
    category: 'mcu',
    description: 'ATmega328P microcontroller board with digital I/O and analog headers',
    symbolType: 'arduino-uno',
    prefix: 'MCU',
    width: 180,
    height: 230,
    supportedCapabilities: ['emulation', 'connectivity', 'simulation'],
    defaultProperties: {
      board: 'Arduino Uno R3',
      clockMhz: 16,
    },
    pins: [
      // Left side: Power & Analog
      { id: 'vin', label: 'VIN', x: 0, y: 40, direction: 'left', type: 'power' },
      { id: '5v', label: '5V', x: 0, y: 65, direction: 'left', type: 'power' },
      { id: '3v3', label: '3.3V', x: 0, y: 90, direction: 'left', type: 'power' },
      { id: 'gnd1', label: 'GND', x: 0, y: 115, direction: 'left', type: 'ground' },
      { id: 'a0', label: 'A0', x: 0, y: 150, direction: 'left', type: 'input' },
      { id: 'a1', label: 'A1', x: 0, y: 170, direction: 'left', type: 'input' },
      { id: 'a2', label: 'A2', x: 0, y: 190, direction: 'left', type: 'input' },
      { id: 'a3', label: 'A3', x: 0, y: 210, direction: 'left', type: 'input' },

      // Right side: Digital pins
      { id: 'd2', label: 'D2', x: 180, y: 40, direction: 'right', type: 'passive' },
      { id: 'd3', label: 'D3~', x: 180, y: 60, direction: 'right', type: 'passive' },
      { id: 'd4', label: 'D4', x: 180, y: 80, direction: 'right', type: 'passive' },
      { id: 'd5', label: 'D5~', x: 180, y: 100, direction: 'right', type: 'passive' },
      { id: 'd7', label: 'D7', x: 180, y: 125, direction: 'right', type: 'passive' },
      { id: 'd8', label: 'D8', x: 180, y: 145, direction: 'right', type: 'passive' },
      { id: 'd9', label: 'D9~', x: 180, y: 165, direction: 'right', type: 'passive' },
      { id: 'd13', label: 'D13', x: 180, y: 190, direction: 'right', type: 'passive' },
      { id: 'gnd2', label: 'GND', x: 180, y: 215, direction: 'right', type: 'ground' },
    ],
  },

  // ==================== 7. MOTORS & ACTUATORS ====================
  'dc-motor': {
    id: 'dc-motor',
    name: 'DC Motor',
    category: 'motors',
    description: 'Permanent magnet DC electric motor with rotating axle shaft',
    symbolType: 'dc-motor',
    prefix: 'M',
    width: 100,
    height: 80,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      nominalVoltage: 6,
      rpm: 0,
      resistance: 10,
    },
    pins: [
      { id: 'pos', label: '+', x: 0, y: 40, direction: 'left', type: 'passive' },
      { id: 'neg', label: '-', x: 100, y: 40, direction: 'right', type: 'passive' },
    ],
  },

  'servo-motor': {
    id: 'servo-motor',
    name: 'Micro Servo Motor (SG90)',
    category: 'motors',
    description: '180° positional servo motor with horn actuator (PWM, VCC, GND)',
    symbolType: 'servo-motor',
    prefix: 'SRV',
    width: 110,
    height: 80,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      angle: 90, // 0 - 180 deg
    },
    pins: [
      { id: 'pwm', label: 'PWM', x: 25, y: 80, direction: 'bottom', type: 'input' },
      { id: 'vcc', label: '5V', x: 55, y: 80, direction: 'bottom', type: 'power' },
      { id: 'gnd', label: 'GND', x: 85, y: 80, direction: 'bottom', type: 'ground' },
    ],
  },

  'motor-3phase': {
    id: 'motor-3phase',
    name: '3-Phase Induction Motor (M1)',
    category: 'motors',
    description: 'Industrial squirrel-cage asynchronous motor with RPM feedback',
    symbolType: 'motor-3phase',
    prefix: 'M',
    width: 120,
    height: 120,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      powerKw: 4.0,
      nominalRpm: 1440,
      ratedVoltage: 400,
    },
    pins: [
      { id: 'u', label: 'U1', x: 25, y: 0, direction: 'top', type: 'three-phase' },
      { id: 'v', label: 'V1', x: 60, y: 0, direction: 'top', type: 'three-phase' },
      { id: 'w', label: 'W1', x: 95, y: 0, direction: 'top', type: 'three-phase' },
      { id: 'pe', label: 'PE', x: 115, y: 60, direction: 'right', type: 'ground' },
    ],
  },

  // ==================== 8. MEASUREMENT INSTRUMENTS ====================
  'multimeter': {
    id: 'multimeter',
    name: 'Digital Multimeter (DMM)',
    category: 'instruments',
    description: 'Realistic digital multimeter with live LCD readout of V, A, and Ω',
    symbolType: 'multimeter',
    prefix: 'DMM',
    width: 110,
    height: 130,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      mode: 'voltage', // 'voltage' | 'current' | 'resistance'
    },
    pins: [
      { id: 'v_in', label: 'V/Ω (+)', x: 25, y: 130, direction: 'bottom', type: 'input' },
      { id: 'com', label: 'COM (-)', x: 55, y: 130, direction: 'bottom', type: 'ground' },
      { id: 'a_in', label: '10A', x: 85, y: 130, direction: 'bottom', type: 'input' },
    ],
  },

  'voltmeter': {
    id: 'voltmeter',
    name: 'DC Voltmeter',
    category: 'instruments',
    description: 'High-impedance voltage measurement instrument (10MΩ)',
    symbolType: 'voltmeter',
    prefix: 'VM',
    width: 80,
    height: 80,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      impedance: 10000000,
    },
    pins: [
      { id: 'pos', label: '+', x: 0, y: 40, direction: 'left', type: 'input' },
      { id: 'neg', label: '-', x: 80, y: 40, direction: 'right', type: 'input' },
    ],
  },

  'ammeter': {
    id: 'ammeter',
    name: 'DC Ammeter',
    category: 'instruments',
    description: 'Ultra low-impedance series current measurement instrument (0.01Ω)',
    symbolType: 'ammeter',
    prefix: 'AM',
    width: 80,
    height: 80,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      impedance: 0.01,
    },
    pins: [
      { id: 'in', label: '+', x: 0, y: 40, direction: 'left', type: 'input' },
      { id: 'out', label: '-', x: 80, y: 40, direction: 'right', type: 'output' },
    ],
  },

  'oscilloscope': {
    id: 'oscilloscope',
    name: 'Oscilloscope',
    category: 'instruments',
    description: 'Dual-channel digital oscilloscope with real-time waveform display',
    symbolType: 'oscilloscope',
    prefix: 'OSC',
    width: 140,
    height: 100,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      timebase: '1ms',
    },
    pins: [
      { id: 'ch1', label: 'CH1', x: 35, y: 100, direction: 'bottom', type: 'input' },
      { id: 'ch2', label: 'CH2', x: 80, y: 100, direction: 'bottom', type: 'input' },
      { id: 'gnd', label: 'GND', x: 120, y: 100, direction: 'bottom', type: 'ground' },
    ],
  },

  'lamp': {
    id: 'lamp',
    name: 'Incandescent Lamp',
    category: 'instruments',
    description: 'Resistive light bulb that glows bright yellow when powered',
    symbolType: 'lamp',
    prefix: 'LP',
    width: 80,
    height: 80,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      nominalVoltage: 12,
      nominalPower: 5,
      hotResistance: 28.8,
    },
    pins: [
      { id: 'pin1', label: '1', x: 0, y: 40, direction: 'left', type: 'passive' },
      { id: 'pin2', label: '2', x: 80, y: 40, direction: 'right', type: 'passive' },
    ],
  },

  // ==================== 9. INDUSTRIAL COMPONENTS ====================
  'mcb-3p': {
    id: 'mcb-3p',
    name: '3-Pole MCB Circuit Breaker',
    category: 'industrial',
    description: 'Miniature Circuit Breaker with clickable toggle lever and trip state',
    symbolType: 'mcb-3p',
    prefix: 'QF',
    width: 120,
    height: 100,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      rating: 16, // 16A
      isOpen: false,
    },
    pins: [
      { id: 'in1', label: '1', x: 25, y: 0, direction: 'top', type: 'three-phase' },
      { id: 'in2', label: '3', x: 60, y: 0, direction: 'top', type: 'three-phase' },
      { id: 'in3', label: '5', x: 95, y: 0, direction: 'top', type: 'three-phase' },
      { id: 'out1', label: '2', x: 25, y: 100, direction: 'bottom', type: 'three-phase' },
      { id: 'out2', label: '4', x: 60, y: 100, direction: 'bottom', type: 'three-phase' },
      { id: 'out3', label: '6', x: 95, y: 100, direction: 'bottom', type: 'three-phase' },
    ],
  },

  'contactor-3p': {
    id: 'contactor-3p',
    name: 'AC Contactor (KM1)',
    category: 'industrial',
    description: '3-Pole Power Contactor with A1-A2 coil and auxiliary latching contacts',
    symbolType: 'contactor-3p',
    prefix: 'KM',
    width: 140,
    height: 110,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      coilVoltage: 24, // 24V control coil
      isEnergized: false,
    },
    pins: [
      { id: 'a1', label: 'A1', x: 15, y: 0, direction: 'top', type: 'input' },
      { id: 'a2', label: 'A2', x: 15, y: 110, direction: 'bottom', type: 'input' },
      { id: 'in1', label: '1/L1', x: 45, y: 0, direction: 'top', type: 'three-phase' },
      { id: 'in2', label: '3/L2', x: 75, y: 0, direction: 'top', type: 'three-phase' },
      { id: 'in3', label: '5/L3', x: 105, y: 0, direction: 'top', type: 'three-phase' },
      { id: 'aux_in', label: '13', x: 130, y: 0, direction: 'top', type: 'passive' },
      { id: 'out1', label: '2/T1', x: 45, y: 110, direction: 'bottom', type: 'three-phase' },
      { id: 'out2', label: '4/T2', x: 75, y: 110, direction: 'bottom', type: 'three-phase' },
      { id: 'out3', label: '6/T3', x: 105, y: 110, direction: 'bottom', type: 'three-phase' },
      { id: 'aux_out', label: '14', x: 130, y: 110, direction: 'bottom', type: 'passive' },
    ],
  },

  'thermal-overload': {
    id: 'thermal-overload',
    name: 'Thermal Overload Relay (FR1)',
    category: 'industrial',
    description: 'Bimetallic overload protection with NC (95-96) and NO (97-98) contacts',
    symbolType: 'thermal-overload',
    prefix: 'FR',
    width: 130,
    height: 100,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      tripCurrent: 10,
      isTripped: false,
    },
    pins: [
      { id: 'in1', label: '1', x: 25, y: 0, direction: 'top', type: 'three-phase' },
      { id: 'in2', label: '3', x: 60, y: 0, direction: 'top', type: 'three-phase' },
      { id: 'in3', label: '5', x: 95, y: 0, direction: 'top', type: 'three-phase' },
      { id: 'out1', label: '2', x: 25, y: 100, direction: 'bottom', type: 'three-phase' },
      { id: 'out2', label: '4', x: 60, y: 100, direction: 'bottom', type: 'three-phase' },
      { id: 'out3', label: '6', x: 95, y: 100, direction: 'bottom', type: 'three-phase' },
      { id: 'nc1', label: '95', x: 115, y: 0, direction: 'top', type: 'passive' },
      { id: 'nc2', label: '96', x: 115, y: 100, direction: 'bottom', type: 'passive' },
    ],
  },

  'pilot-lamp': {
    id: 'pilot-lamp',
    name: 'Industrial Pilot Lamp',
    category: 'industrial',
    description: 'Panel indicator light (Green=Run, Red=Stop, Amber=Trip)',
    symbolType: 'pilot-lamp',
    prefix: 'HL',
    width: 70,
    height: 70,
    supportedCapabilities: ['simulation', 'connectivity'],
    defaultProperties: {
      color: 'green',
      voltage: 24,
    },
    pins: [
      { id: 'x1', label: 'X1', x: 35, y: 0, direction: 'top', type: 'passive' },
      { id: 'x2', label: 'X2', x: 35, y: 70, direction: 'bottom', type: 'passive' },
    ],
  },
};
