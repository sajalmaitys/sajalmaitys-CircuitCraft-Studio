'use client';

import { useSyncExternalStore } from 'react';
import {
  WorkspaceType,
  PlacedComponent,
  Wire,
  SimulationResult,
  ERCError,
  MultimeterState,
  ProjectData,
  ViewMode,
} from '../lib/types';
import { COMPONENT_DEFINITIONS } from '../lib/components-catalog';
import { solveDCCircuit, runERC } from '../lib/simulation/mna-solver';
import { DEMO_CIRCUITS } from '../lib/default-circuits';

export interface CircuitState {
  workspace: WorkspaceType;
  projectName: string;
  viewMode: ViewMode;
  components: PlacedComponent[];
  wires: Wire[];
  selectedComponentId: string | null;
  selectedWireId: string | null;
  hoveredPin: { componentId: string; pinId: string } | null;
  isSimulating: boolean;
  simulationSpeed: number;
  simulationResult: SimulationResult;
  ercErrors: ERCError[];
  multimeter: MultimeterState;
  zoom: number;
  pan: { x: number; y: number };
  gridSnap: boolean;
  canUndo: boolean;
  canRedo: boolean;
  clipboard: PlacedComponent | null;
}

// Initial state with LED circuit preloaded
const initialDemo = DEMO_CIRCUITS[0];
const initialSim = solveDCCircuit(initialDemo.components, initialDemo.wires);
const initialERC = runERC(initialDemo.components, initialDemo.wires);

let state: CircuitState = {
  workspace: 'circuit',
  projectName: 'LED Circuit Demo',
  viewMode: 'realistic',
  components: JSON.parse(JSON.stringify(initialDemo.components)),
  wires: JSON.parse(JSON.stringify(initialDemo.wires)),
  selectedComponentId: null,
  selectedWireId: null,
  hoveredPin: null,
  isSimulating: true,
  simulationSpeed: 1,
  simulationResult: initialSim,
  ercErrors: initialERC,
  multimeter: {
    enabled: false,
    targetNetId: null,
    targetComponentId: null,
    voltage: null,
    current: null,
    power: null,
    resistance: null,
  },
  zoom: 1,
  pan: { x: 60, y: 40 },
  gridSnap: true,
  canUndo: false,
  canRedo: false,
  clipboard: null,
};

// History stacks for Undo / Redo
const historyPast: Array<{ components: PlacedComponent[]; wires: Wire[] }> = [];
const historyFuture: Array<{ components: PlacedComponent[]; wires: Wire[] }> = [];

const listeners = new Set<() => void>();

function emitChange() {
  state.canUndo = historyPast.length > 0;
  state.canRedo = historyFuture.length > 0;
  listeners.forEach((listener) => listener());
}

function pushHistory() {
  historyPast.push({
    components: JSON.parse(JSON.stringify(state.components)),
    wires: JSON.parse(JSON.stringify(state.wires)),
  });
  if (historyPast.length > 30) historyPast.shift();
  historyFuture.length = 0; // Clear redo on new action
}

export const circuitStore = {
  getState: () => state,

  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  setWorkspace: (ws: WorkspaceType) => {
    state = { ...state, workspace: ws };
    emitChange();
  },

  setViewMode: (mode: ViewMode) => {
    state = { ...state, viewMode: mode };
    emitChange();
  },

  setProjectName: (name: string) => {
    state = { ...state, projectName: name };
    emitChange();
  },

  setZoom: (zoom: number) => {
    state = { ...state, zoom: Math.min(2.5, Math.max(0.4, zoom)) };
    emitChange();
  },

  setPan: (pan: { x: number; y: number }) => {
    state = { ...state, pan };
    emitChange();
  },

  setGridSnap: (enabled: boolean) => {
    state = { ...state, gridSnap: enabled };
    emitChange();
  },

  selectComponent: (id: string | null) => {
    state = { ...state, selectedComponentId: id, selectedWireId: null };
    emitChange();
  },

  selectWire: (id: string | null) => {
    state = { ...state, selectedWireId: id, selectedComponentId: null };
    emitChange();
  },

  setHoveredPin: (pin: { componentId: string; pinId: string } | null) => {
    state = { ...state, hoveredPin: pin };
    emitChange();
  },

  addComponent: (definitionId: string, x?: number, y?: number) => {
    pushHistory();
    const def = COMPONENT_DEFINITIONS[definitionId];
    if (!def) return;

    const existingCount = state.components.filter((c) => c.definitionId === definitionId).length;
    const name = `${def.prefix}${existingCount + 1}`;
    const id = `comp_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

    // Default to center if coordinates not passed
    let posX = x !== undefined ? x : 300;
    let posY = y !== undefined ? y : 200;

    const finalX = state.gridSnap ? Math.round(posX / 20) * 20 : posX;
    const finalY = state.gridSnap ? Math.round(posY / 20) * 20 : posY;

    const newComponent: PlacedComponent = {
      id,
      definitionId,
      name,
      x: finalX,
      y: finalY,
      rotation: 0,
      properties: { ...def.defaultProperties },
      state: {},
    };

    state = {
      ...state,
      components: [...state.components, newComponent],
      selectedComponentId: id,
      selectedWireId: null,
    };

    circuitStore.runSimulation();
  },

  copySelectedComponent: () => {
    if (!state.selectedComponentId) return;
    const comp = state.components.find((c) => c.id === state.selectedComponentId);
    if (comp) {
      state = { ...state, clipboard: JSON.parse(JSON.stringify(comp)) };
      emitChange();
    }
  },

  pasteComponent: () => {
    if (!state.clipboard) return;
    pushHistory();
    const def = COMPONENT_DEFINITIONS[state.clipboard.definitionId];
    const existingCount = state.components.filter(
      (c) => c.definitionId === state.clipboard!.definitionId
    ).length;
    const name = `${def?.prefix || 'C'}${existingCount + 1}`;
    const id = `comp_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

    const newComponent: PlacedComponent = {
      ...state.clipboard,
      id,
      name,
      x: state.clipboard.x + 30,
      y: state.clipboard.y + 30,
    };

    state = {
      ...state,
      components: [...state.components, newComponent],
      selectedComponentId: id,
      selectedWireId: null,
    };
    circuitStore.runSimulation();
  },

  duplicateComponent: (id: string) => {
    const comp = state.components.find((c) => c.id === id);
    if (!comp) return;
    pushHistory();
    const def = COMPONENT_DEFINITIONS[comp.definitionId];
    const existingCount = state.components.filter((c) => c.definitionId === comp.definitionId).length;
    const name = `${def?.prefix || 'C'}${existingCount + 1}`;
    const newId = `comp_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

    const newComponent: PlacedComponent = {
      ...JSON.parse(JSON.stringify(comp)),
      id: newId,
      name,
      x: comp.x + 40,
      y: comp.y + 40,
    };

    state = {
      ...state,
      components: [...state.components, newComponent],
      selectedComponentId: newId,
      selectedWireId: null,
    };
    circuitStore.runSimulation();
  },

  updateComponentPosition: (id: string, x: number, y: number) => {
    const finalX = state.gridSnap ? Math.round(x / 20) * 20 : x;
    const finalY = state.gridSnap ? Math.round(y / 20) * 20 : y;

    state = {
      ...state,
      components: state.components.map((c) => (c.id === id ? { ...c, x: finalX, y: finalY } : c)),
    };
    emitChange();
  },

  renameComponent: (id: string, name: string) => {
    pushHistory();
    state = {
      ...state,
      components: state.components.map((c) => (c.id === id ? { ...c, name } : c)),
    };
    emitChange();
  },

  rotateComponent: (id: string) => {
    pushHistory();
    state = {
      ...state,
      components: state.components.map((c) =>
        c.id === id ? { ...c, rotation: (c.rotation + 90) % 360 } : c
      ),
    };
    circuitStore.runSimulation();
  },

  updateComponentProperties: (id: string, props: Record<string, any>) => {
    pushHistory();
    state = {
      ...state,
      components: state.components.map((c) =>
        c.id === id ? { ...c, properties: { ...c.properties, ...props } } : c
      ),
    };
    circuitStore.runSimulation();
  },

  toggleComponentState: (id: string) => {
    pushHistory();
    state = {
      ...state,
      components: state.components.map((c) => {
        if (c.id !== id) return c;
        if (
          c.definitionId === 'spst-switch' ||
          c.definitionId === 'pushbutton' ||
          c.definitionId === 'pushbutton-nc' ||
          c.definitionId === 'mcb-3p'
        ) {
          const currentOpen = c.state?.isOpen ?? c.properties.isOpen ?? false;
          return {
            ...c,
            state: { ...c.state, isOpen: !currentOpen },
          };
        }
        if (c.definitionId === 'thermal-overload') {
          const currentTripped = c.state?.isTripped ?? false;
          return {
            ...c,
            state: { ...c.state, isTripped: !currentTripped },
          };
        }
        if (c.definitionId === 'contactor-3p') {
          const currentEnergized = c.state?.isEnergized ?? false;
          return {
            ...c,
            state: { ...c.state, isEnergized: !currentEnergized },
          };
        }
        return c;
      }),
    };
    circuitStore.runSimulation();
  },

  removeComponent: (id: string) => {
    pushHistory();
    state = {
      ...state,
      components: state.components.filter((c) => c.id !== id),
      wires: state.wires.filter((w) => w.fromComponentId !== id && w.toComponentId !== id),
      selectedComponentId: state.selectedComponentId === id ? null : state.selectedComponentId,
    };
    circuitStore.runSimulation();
  },

  addWire: (
    fromCompId: string,
    fromPinId: string,
    toCompId: string,
    toPinId: string,
    points: Array<{ x: number; y: number }> = []
  ) => {
    if (fromCompId === toCompId && fromPinId === toPinId) return;

    const exists = state.wires.some(
      (w) =>
        (w.fromComponentId === fromCompId &&
          w.fromPinId === fromPinId &&
          w.toComponentId === toCompId &&
          w.toPinId === toPinId) ||
        (w.fromComponentId === toCompId &&
          w.fromPinId === toPinId &&
          w.toComponentId === fromCompId &&
          w.toPinId === fromPinId)
    );
    if (exists) return;

    pushHistory();
    const newWire: Wire = {
      id: `wire_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      fromComponentId: fromCompId,
      fromPinId: fromPinId,
      toComponentId: toCompId,
      toPinId: toPinId,
      points,
    };

    state = {
      ...state,
      wires: [...state.wires, newWire],
    };
    circuitStore.runSimulation();
  },

  removeWire: (id: string) => {
    pushHistory();
    state = {
      ...state,
      wires: state.wires.filter((w) => w.id !== id),
      selectedWireId: state.selectedWireId === id ? null : state.selectedWireId,
    };
    circuitStore.runSimulation();
  },

  undo: () => {
    if (historyPast.length === 0) return;
    const previous = historyPast.pop()!;
    historyFuture.push({
      components: JSON.parse(JSON.stringify(state.components)),
      wires: JSON.parse(JSON.stringify(state.wires)),
    });
    state = {
      ...state,
      components: previous.components,
      wires: previous.wires,
    };
    circuitStore.runSimulation();
  },

  redo: () => {
    if (historyFuture.length === 0) return;
    const next = historyFuture.pop()!;
    historyPast.push({
      components: JSON.parse(JSON.stringify(state.components)),
      wires: JSON.parse(JSON.stringify(state.wires)),
    });
    state = {
      ...state,
      components: next.components,
      wires: next.wires,
    };
    circuitStore.runSimulation();
  },

  fitToContent: (containerWidth: number = 800, containerHeight: number = 600) => {
    if (state.components.length === 0) {
      state = { ...state, zoom: 1, pan: { x: 50, y: 50 } };
      emitChange();
      return;
    }

    let minX = Infinity,
      minY = Infinity,
      maxX = -Infinity,
      maxY = -Infinity;

    state.components.forEach((c) => {
      const def = COMPONENT_DEFINITIONS[c.definitionId];
      const w = def?.width || 80;
      const h = def?.height || 80;
      minX = Math.min(minX, c.x);
      minY = Math.min(minY, c.y);
      maxX = Math.max(maxX, c.x + w);
      maxY = Math.max(maxY, c.y + h);
    });

    const padding = 80;
    const circuitW = maxX - minX + padding * 2;
    const circuitH = maxY - minY + padding * 2;

    const scaleX = containerWidth / circuitW;
    const scaleY = containerHeight / circuitH;
    const newZoom = Math.min(1.4, Math.max(0.6, Math.min(scaleX, scaleY)));

    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;

    const panX = containerWidth / 2 - centerX * newZoom;
    const panY = containerHeight / 2 - centerY * newZoom;

    state = {
      ...state,
      zoom: newZoom,
      pan: { x: panX, y: panY },
    };
    emitChange();
  },

  zoomToSelection: (containerWidth: number = 800, containerHeight: number = 600) => {
    if (!state.selectedComponentId) return;
    const comp = state.components.find((c) => c.id === state.selectedComponentId);
    if (!comp) return;

    const def = COMPONENT_DEFINITIONS[comp.definitionId];
    const w = def?.width || 80;
    const h = def?.height || 80;

    const targetZoom = 1.3;
    const panX = containerWidth / 2 - (comp.x + w / 2) * targetZoom;
    const panY = containerHeight / 2 - (comp.y + h / 2) * targetZoom;

    state = {
      ...state,
      zoom: targetZoom,
      pan: { x: panX, y: panY },
    };
    emitChange();
  },

  toggleSimulation: () => {
    state = { ...state, isSimulating: !state.isSimulating };
    if (state.isSimulating) {
      circuitStore.runSimulation();
    } else {
      emitChange();
    }
  },

  setSimulationSpeed: (speed: number) => {
    state = { ...state, simulationSpeed: speed };
    emitChange();
  },

  runSimulation: () => {
    const simResult = solveDCCircuit(state.components, state.wires);
    const ercErrors = runERC(state.components, state.wires);

    // Update active visual states on components based on simulation results
    const updatedComponents = state.components.map((c) => {
      const vDrop =
        simResult.branchCurrents[c.id] !== undefined
          ? simResult.powerDissipation[c.id] / (simResult.branchCurrents[c.id] || 1)
          : 0;
      const current = simResult.branchCurrents[c.id] || 0;
      const power = simResult.powerDissipation[c.id] || 0;

      if (c.definitionId === 'led') {
        return {
          ...c,
          state: {
            ...c.state,
            isOn: current > 0.002,
            current,
            vDrop,
            power,
          },
        };
      }
      if (c.definitionId === 'lamp') {
        return {
          ...c,
          state: {
            ...c.state,
            isOn: vDrop > 3.0,
            current,
            vDrop,
            power,
          },
        };
      }
      if (c.definitionId === 'dc-motor') {
        const rpm = Math.round((vDrop / 6) * 3000);
        return {
          ...c,
          state: {
            ...c.state,
            rpm: rpm > 0 ? rpm : 0,
            current,
            vDrop,
            power,
          },
        };
      }
      if (c.definitionId === 'motor-3phase') {
        const isPowered = !c.state?.isTripped && c.state?.isEnergized !== false;
        return {
          ...c,
          state: {
            ...c.state,
            rpm: isPowered ? 1440 : 0,
          },
        };
      }
      return {
        ...c,
        state: {
          ...c.state,
          current,
          vDrop,
          power,
        },
      };
    });

    state = {
      ...state,
      components: updatedComponents,
      simulationResult: simResult,
      ercErrors,
    };
    emitChange();
  },

  toggleMultimeter: () => {
    state = {
      ...state,
      multimeter: {
        ...state.multimeter,
        enabled: !state.multimeter.enabled,
      },
    };
    emitChange();
  },

  setMultimeterTarget: (netId: string | null, componentId: string | null) => {
    if (!state.multimeter.enabled) return;
    const v = netId ? state.simulationResult.nodeVoltages[netId] ?? null : null;
    const i = componentId ? state.simulationResult.branchCurrents[componentId] ?? null : null;
    const p = componentId ? state.simulationResult.powerDissipation[componentId] ?? null : null;

    state = {
      ...state,
      multimeter: {
        ...state.multimeter,
        targetNetId: netId,
        targetComponentId: componentId,
        voltage: v,
        current: i,
        power: p,
      },
    };
    emitChange();
  },

  loadDemoCircuit: (demoId: string) => {
    const demo = DEMO_CIRCUITS.find((d) => d.id === demoId);
    if (!demo) return;
    pushHistory();

    state = {
      ...state,
      projectName: demo.name,
      components: JSON.parse(JSON.stringify(demo.components)),
      wires: JSON.parse(JSON.stringify(demo.wires)),
      selectedComponentId: null,
      selectedWireId: null,
      workspace: demo.category === 'industrial' ? 'industrial-cad' : 'circuit',
    };
    circuitStore.runSimulation();
  },

  loadProject: (project: ProjectData) => {
    pushHistory();
    state = {
      ...state,
      projectName: project.name,
      components: project.components,
      wires: project.wires,
      viewMode: project.viewMode || 'realistic',
      selectedComponentId: null,
      selectedWireId: null,
    };
    circuitStore.runSimulation();
  },

  clearCanvas: () => {
    pushHistory();
    state = {
      ...state,
      components: [],
      wires: [],
      selectedComponentId: null,
      selectedWireId: null,
    };
    circuitStore.runSimulation();
  },
};

export function useCircuitStore(): CircuitState {
  return useSyncExternalStore(circuitStore.subscribe, circuitStore.getState, circuitStore.getState);
}
