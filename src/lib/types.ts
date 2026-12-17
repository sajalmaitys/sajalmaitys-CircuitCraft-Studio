export type WorkspaceType = 'circuit' | 'code-lab' | 'electronics-cad' | 'industrial-cad';

export type ViewMode = 'realistic' | 'schematic';

export type ComponentCategory =
  | 'sources'
  | 'passives'
  | 'semiconductors'
  | 'switches'
  | 'sensors'
  | 'mcu'
  | 'motors'
  | 'instruments'
  | 'industrial';

export type PinDirection = 'top' | 'bottom' | 'left' | 'right';

export interface PinDefinition {
  id: string;
  label: string;
  x: number; // offset from component origin (center or top-left)
  y: number;
  direction: PinDirection;
  type?: 'input' | 'output' | 'passive' | 'power' | 'ground' | 'three-phase';
}

export type CapabilityType = 'drawing' | 'connectivity' | 'simulation' | 'emulation';

export interface ComponentDefinition {
  id: string;
  name: string;
  category: ComponentCategory;
  description: string;
  symbolType: string;
  defaultProperties: Record<string, any>;
  pins: PinDefinition[];
  supportedCapabilities: CapabilityType[];
  width: number;
  height: number;
  prefix: string; // e.g. "R", "C", "V", "D", "KM", "Q"
}

export interface PlacedComponent {
  id: string;
  definitionId: string;
  name: string;
  x: number;
  y: number;
  rotation: number; // 0, 90, 180, 270
  properties: Record<string, any>;
  state?: {
    isOpen?: boolean; // for switches/contacts
    isTripped?: boolean; // for thermal relays
    isEnergized?: boolean; // for relay/contactor coils
    isOn?: boolean; // for LEDs/lamps
    rpm?: number; // for motors
    vDrop?: number;
    current?: number;
    power?: number;
  };
}

export interface WirePoint {
  x: number;
  y: number;
}

export interface Wire {
  id: string;
  fromComponentId: string;
  fromPinId: string;
  toComponentId: string;
  toPinId: string;
  points: WirePoint[];
  color?: string;
  netId?: string;
  current?: number; // calculated branch current in Amps
}

export interface Net {
  id: string;
  name: string;
  isGround: boolean;
  pinRefs: Array<{
    componentId: string;
    pinId: string;
  }>;
  voltage?: number;
}

export interface SimulationResult {
  success: boolean;
  nodeVoltages: Record<string, number>; // netId -> voltage (V)
  branchCurrents: Record<string, number>; // componentId -> current (A)
  powerDissipation: Record<string, number>; // componentId -> power (W)
  logs: Array<{
    type: 'info' | 'warn' | 'error';
    message: string;
    timestamp: number;
  }>;
  groundNetId: string | null;
  timestamp: number;
}

export interface ERCError {
  type: 'error' | 'warning' | 'info';
  code: string;
  message: string;
  componentId?: string;
  pinId?: string;
  netId?: string;
}

export interface ProjectData {
  id: string;
  name: string;
  type: 'electronics' | 'industrial' | 'mixed';
  schemaVersion: number;
  components: PlacedComponent[];
  wires: Wire[];
  viewMode?: ViewMode;
  simulationSettings: {
    analysis: 'dc_op' | 'transient' | 'logic';
    step?: number;
    speed?: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface MultimeterState {
  enabled: boolean;
  targetNetId: string | null;
  targetComponentId: string | null;
  voltage: number | null;
  current: number | null;
  power: number | null;
  resistance: number | null;
}
