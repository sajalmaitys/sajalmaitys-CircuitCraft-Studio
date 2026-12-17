import { PlacedComponent, Wire, SimulationResult, Net, ERCError } from '../types';
import { COMPONENT_DEFINITIONS } from '../components-catalog';

interface DisjointSet {
  parent: Record<string, string>;
  find: (x: string) => string;
  union: (x: string, y: string) => void;
}

function createDSU(): DisjointSet {
  const parent: Record<string, string> = {};

  function find(x: string): string {
    if (!parent[x]) parent[x] = x;
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: string, y: string) {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent[rootX] = rootY;
    }
  }

  return { parent, find, union };
}

/**
 * Builds electrical nets (nodes) from components and connecting wires
 */
export function extractNets(
  components: PlacedComponent[],
  wires: Wire[]
): { nets: Net[]; pinToNetMap: Record<string, string>; groundNetId: string | null } {
  const dsu = createDSU();

  // Register all pins in DSU
  components.forEach((comp) => {
    const def = COMPONENT_DEFINITIONS[comp.definitionId];
    if (!def) return;
    def.pins.forEach((pin) => {
      const pinKey = `${comp.id}:${pin.id}`;
      dsu.find(pinKey);
    });

    // Internal breadboard connections
    if (comp.definitionId === 'breadboard') {
      // Tie top row pairs
      dsu.union(`${comp.id}:t_col_1`, `${comp.id}:b_col_1`);
      dsu.union(`${comp.id}:t_col_2`, `${comp.id}:b_col_2`);
      dsu.union(`${comp.id}:t_col_3`, `${comp.id}:b_col_3`);
      dsu.union(`${comp.id}:t_col_4`, `${comp.id}:b_col_4`);
    }
  });

  // Connect pins via wires
  wires.forEach((wire) => {
    const pinA = `${wire.fromComponentId}:${wire.fromPinId}`;
    const pinB = `${wire.toComponentId}:${wire.toPinId}`;
    dsu.union(pinA, pinB);
  });

  // Group by root into nets
  const netGroups: Record<string, Array<{ componentId: string; pinId: string }>> = {};

  components.forEach((comp) => {
    const def = COMPONENT_DEFINITIONS[comp.definitionId];
    if (!def) return;
    def.pins.forEach((pin) => {
      const pinKey = `${comp.id}:${pin.id}`;
      const root = dsu.find(pinKey);
      if (!netGroups[root]) netGroups[root] = [];
      netGroups[root].push({ componentId: comp.id, pinId: pin.id });
    });
  });

  // Identify Ground net
  let groundNetId: string | null = null;
  const pinToNetMap: Record<string, string> = {};

  // Check if any net contains a ground pin or ground component
  for (const root in netGroups) {
    const pinRefs = netGroups[root];
    const hasGround = pinRefs.some((ref) => {
      const comp = components.find((c) => c.id === ref.componentId);
      return comp?.definitionId === 'ground' || ref.pinId === 'gnd' || ref.pinId === 'pe';
    });
    if (hasGround) {
      groundNetId = root;
      break;
    }
  }

  // If no explicit ground, check for negative terminal of primary DC source or battery
  if (!groundNetId) {
    const firstDc = components.find(
      (c) =>
        c.definitionId === 'dc-voltage-source' ||
        c.definitionId === 'battery-9v' ||
        c.definitionId === 'battery-aa' ||
        c.definitionId === 'battery-coin'
    );
    if (firstDc) {
      groundNetId = dsu.find(`${firstDc.id}:neg`);
    }
  }

  const nets: Net[] = Object.keys(netGroups).map((root, index) => {
    const isGround = root === groundNetId;
    const netName = isGround ? '0 (GND)' : `Net_${index + 1}`;
    netGroups[root].forEach((ref) => {
      pinToNetMap[`${ref.componentId}:${ref.pinId}`] = root;
    });
    return {
      id: root,
      name: netName,
      isGround,
      pinRefs: netGroups[root],
    };
  });

  return { nets, pinToNetMap, groundNetId };
}

/**
 * Solves a linear system Ax = b using Gaussian elimination with partial pivoting
 */
function solveLinearSystem(A: number[][], b: number[]): number[] | null {
  const n = A.length;
  const M = A.map((row) => [...row]);
  const x = [...b];

  for (let p = 0; p < n; p++) {
    // Find pivot row
    let maxRow = p;
    for (let i = p + 1; i < n; i++) {
      if (Math.abs(M[i][p]) > Math.abs(M[maxRow][p])) {
        maxRow = i;
      }
    }

    // Swap pivot
    const tempRow = M[p];
    M[p] = M[maxRow];
    M[maxRow] = tempRow;

    const tempB = x[p];
    x[p] = x[maxRow];
    x[maxRow] = tempB;

    if (Math.abs(M[p][p]) < 1e-12) {
      continue;
    }

    // Eliminate below
    for (let i = p + 1; i < n; i++) {
      const factor = M[i][p] / M[p][p];
      x[i] -= factor * x[p];
      for (let j = p; j < n; j++) {
        M[i][j] -= factor * M[p][j];
      }
    }
  }

  // Back substitution
  const result = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = 0;
    for (let j = i + 1; j < n; j++) {
      sum += M[i][j] * result[j];
    }
    if (Math.abs(M[i][i]) > 1e-12) {
      result[i] = (x[i] - sum) / M[i][i];
    } else {
      result[i] = 0;
    }
  }

  return result;
}

/**
 * Performs Modified Nodal Analysis (MNA) to compute all DC node voltages and branch currents
 */
export function solveDCCircuit(
  components: PlacedComponent[],
  wires: Wire[]
): SimulationResult {
  const logs: Array<{ type: 'info' | 'warn' | 'error'; message: string; timestamp: number }> = [];
  const now = Date.now();

  if (components.length === 0) {
    return {
      success: true,
      nodeVoltages: {},
      branchCurrents: {},
      powerDissipation: {},
      logs: [{ type: 'info', message: 'Ready. Place components to begin simulation.', timestamp: now }],
      groundNetId: null,
      timestamp: now,
    };
  }

  const { nets, pinToNetMap, groundNetId } = extractNets(components, wires);

  if (!groundNetId) {
    logs.push({
      type: 'warn',
      message: 'No Ground reference (0V) found. Using negative terminal or Net 0 as reference.',
      timestamp: now,
    });
  }

  // Map non-ground nets to 0..N-1 indices
  const nonGroundNets = nets.filter((n) => n.id !== groundNetId);
  const netIndexMap: Record<string, number> = {};
  nonGroundNets.forEach((net, idx) => {
    netIndexMap[net.id] = idx;
  });

  const numNodes = nonGroundNets.length;

  // Identify Voltage Sources (DC sources, batteries, 3-phase, energized coils)
  const vSources: Array<{
    componentId: string;
    posNetId: string;
    negNetId: string;
    voltage: number;
  }> = [];

  components.forEach((c) => {
    if (c.definitionId === 'dc-voltage-source') {
      const posNet = pinToNetMap[`${c.id}:pos`];
      const negNet = pinToNetMap[`${c.id}:neg`];
      if (posNet && negNet) {
        vSources.push({
          componentId: c.id,
          posNetId: posNet,
          negNetId: negNet,
          voltage: Number(c.properties.voltage ?? 5),
        });
      }
    } else if (c.definitionId === 'battery-9v') {
      const posNet = pinToNetMap[`${c.id}:pos`];
      const negNet = pinToNetMap[`${c.id}:neg`];
      if (posNet && negNet) {
        vSources.push({
          componentId: c.id,
          posNetId: posNet,
          negNetId: negNet,
          voltage: Number(c.properties.voltage ?? 9),
        });
      }
    } else if (c.definitionId === 'battery-aa') {
      const posNet = pinToNetMap[`${c.id}:pos`];
      const negNet = pinToNetMap[`${c.id}:neg`];
      if (posNet && negNet) {
        vSources.push({
          componentId: c.id,
          posNetId: posNet,
          negNetId: negNet,
          voltage: Number(c.properties.voltage ?? 1.5),
        });
      }
    } else if (c.definitionId === 'battery-coin') {
      const posNet = pinToNetMap[`${c.id}:pos`];
      const negNet = pinToNetMap[`${c.id}:neg`];
      if (posNet && negNet) {
        vSources.push({
          componentId: c.id,
          posNetId: posNet,
          negNetId: negNet,
          voltage: Number(c.properties.voltage ?? 3.0),
        });
      }
    } else if (c.definitionId === 'three-phase-source') {
      const l1 = pinToNetMap[`${c.id}:l1`];
      const pe = pinToNetMap[`${c.id}:pe`];
      if (l1 && pe) {
        vSources.push({
          componentId: c.id,
          posNetId: l1,
          negNetId: pe,
          voltage: 230,
        });
      }
    }
  });

  // Check for short circuits across voltage sources
  for (const vs of vSources) {
    if (vs.posNetId === vs.negNetId) {
      logs.push({
        type: 'error',
        message: `Short circuit detected across voltage source terminals!`,
        timestamp: now,
      });
      return {
        success: false,
        nodeVoltages: {},
        branchCurrents: {},
        powerDissipation: {},
        logs,
        groundNetId,
        timestamp: now,
      };
    }
  }

  const numVSources = vSources.length;
  const matrixSize = numNodes + numVSources;

  if (matrixSize === 0) {
    return {
      success: true,
      nodeVoltages: {},
      branchCurrents: {},
      powerDissipation: {},
      logs: [{ type: 'info', message: 'Connect a voltage source and ground.', timestamp: now }],
      groundNetId,
      timestamp: now,
    };
  }

  // Diode / LED initial state
  const diodeStates: Record<string, { on: boolean; vDrop: number; rDyn: number }> = {};
  components.forEach((c) => {
    if (c.definitionId === 'diode') {
      diodeStates[c.id] = { on: false, vDrop: Number(c.properties.forwardDrop ?? 0.7), rDyn: 2 };
    } else if (c.definitionId === 'led') {
      diodeStates[c.id] = { on: false, vDrop: Number(c.properties.forwardDrop ?? 2.0), rDyn: 5 };
    }
  });

  let solution: number[] | null = null;
  let nodeVoltages: Record<string, number> = {};
  if (groundNetId) nodeVoltages[groundNetId] = 0;

  // Run up to 6 iterations for non-linear convergence (diodes/LEDs/transistors)
  for (let iter = 0; iter < 6; iter++) {
    const G: number[][] = Array.from({ length: matrixSize }, () => new Array(matrixSize).fill(0));
    const I: number[] = new Array(matrixSize).fill(0);

    // Helper to add conductance g between two nets
    const addConductance = (netAId: string, netBId: string, g: number) => {
      const idxA = netIndexMap[netAId];
      const idxB = netIndexMap[netBId];

      if (idxA !== undefined) {
        G[idxA][idxA] += g;
      }
      if (idxB !== undefined) {
        G[idxB][idxB] += g;
      }
      if (idxA !== undefined && idxB !== undefined) {
        G[idxA][idxB] -= g;
        G[idxB][idxA] -= g;
      }
    };

    // 1. Stamp Passive & Active Components
    components.forEach((c) => {
      const def = COMPONENT_DEFINITIONS[c.definitionId];
      if (!def) return;

      if (c.definitionId === 'resistor') {
        const net1 = pinToNetMap[`${c.id}:pin1`];
        const net2 = pinToNetMap[`${c.id}:pin2`];
        const r = Math.max(0.001, Number(c.properties.resistance ?? 220));
        if (net1 && net2 && net1 !== net2) {
          addConductance(net1, net2, 1 / r);
        }
      } else if (c.definitionId === 'potentiometer') {
        const net1 = pinToNetMap[`${c.id}:pin1`];
        const net2 = pinToNetMap[`${c.id}:pin2`];
        const netW = pinToNetMap[`${c.id}:wiper`];
        const totalR = Math.max(1, Number(c.properties.totalResistance ?? 10000));
        const pos = Math.min(0.999, Math.max(0.001, Number(c.properties.position ?? 50) / 100));
        const r1 = totalR * pos;
        const r2 = totalR * (1 - pos);

        if (net1 && netW && net1 !== netW) addConductance(net1, netW, 1 / r1);
        if (netW && net2 && netW !== net2) addConductance(netW, net2, 1 / r2);
      } else if (c.definitionId === 'capacitor' || c.definitionId === 'capacitor-electrolytic') {
        // In DC steady state, capacitors act as open circuits
        const pNet = pinToNetMap[`${c.id}:pos`];
        const nNet = pinToNetMap[`${c.id}:neg`];
        if (pNet && nNet && pNet !== nNet) addConductance(pNet, nNet, 1e-9);
      } else if (c.definitionId === 'inductor') {
        // In DC steady state, inductors act as low resistance shorts
        const net1 = pinToNetMap[`${c.id}:pin1`];
        const net2 = pinToNetMap[`${c.id}:pin2`];
        if (net1 && net2 && net1 !== net2) addConductance(net1, net2, 1 / 0.1); // 0.1 ohm DCR
      } else if (c.definitionId === 'lamp') {
        const net1 = pinToNetMap[`${c.id}:pin1`];
        const net2 = pinToNetMap[`${c.id}:pin2`];
        const r = Math.max(1, Number(c.properties.hotResistance ?? 28.8));
        if (net1 && net2 && net1 !== net2) addConductance(net1, net2, 1 / r);
      } else if (c.definitionId === 'dc-motor') {
        const pNet = pinToNetMap[`${c.id}:pos`];
        const nNet = pinToNetMap[`${c.id}:neg`];
        const r = Math.max(1, Number(c.properties.resistance ?? 10));
        if (pNet && nNet && pNet !== nNet) addConductance(pNet, nNet, 1 / r);
      } else if (c.definitionId === 'sensor-ldr') {
        const net1 = pinToNetMap[`${c.id}:pin1`];
        const net2 = pinToNetMap[`${c.id}:pin2`];
        const light = Math.max(0, Math.min(100, Number(c.properties.lightLevel ?? 50)));
        const r = 500000 / (1 + light * 25);
        if (net1 && net2 && net1 !== net2) addConductance(net1, net2, 1 / r);
      } else if (c.definitionId === 'spst-switch') {
        const net1 = pinToNetMap[`${c.id}:pin1`];
        const net2 = pinToNetMap[`${c.id}:pin2`];
        const isOpen = c.state?.isOpen ?? c.properties.isOpen ?? false;
        const g = isOpen ? 1e-9 : 1000;
        if (net1 && net2 && net1 !== net2) addConductance(net1, net2, g);
      } else if (c.definitionId === 'spdt-switch') {
        const com = pinToNetMap[`${c.id}:com`];
        const pin1 = pinToNetMap[`${c.id}:pin1`];
        const pin2 = pinToNetMap[`${c.id}:pin2`];
        const pos = c.properties.position ?? 1;
        if (com && pin1) addConductance(com, pin1, pos === 1 ? 1000 : 1e-9);
        if (com && pin2) addConductance(com, pin2, pos === 2 ? 1000 : 1e-9);
      } else if (c.definitionId === 'pushbutton') {
        const net1 = pinToNetMap[`${c.id}:pin1`];
        const net2 = pinToNetMap[`${c.id}:pin2`];
        const isOpen = c.state?.isOpen ?? c.properties.isOpen ?? true;
        const g = isOpen ? 1e-9 : 1000;
        if (net1 && net2 && net1 !== net2) addConductance(net1, net2, g);
      } else if (c.definitionId === 'pushbutton-nc') {
        const net1 = pinToNetMap[`${c.id}:pin1`];
        const net2 = pinToNetMap[`${c.id}:pin2`];
        const isOpen = c.state?.isOpen ?? c.properties.isOpen ?? false;
        const g = isOpen ? 1e-9 : 1000;
        if (net1 && net2 && net1 !== net2) addConductance(net1, net2, g);
      } else if (c.definitionId === 'relay-spdt') {
        const netA1 = pinToNetMap[`${c.id}:a1`];
        const netA2 = pinToNetMap[`${c.id}:a2`];
        if (netA1 && netA2 && netA1 !== netA2) {
          addConductance(netA1, netA2, 1 / Math.max(1, Number(c.properties.coilResistance ?? 400)));
        }
        const netCom = pinToNetMap[`${c.id}:com`];
        const netNo = pinToNetMap[`${c.id}:no`];
        const netNc = pinToNetMap[`${c.id}:nc`];
        const isEnergized = c.state?.isEnergized ?? false;
        if (netCom && netNo) addConductance(netCom, netNo, isEnergized ? 1000 : 1e-9);
        if (netCom && netNc) addConductance(netCom, netNc, isEnergized ? 1e-9 : 1000);
      } else if (c.definitionId === 'mcb-3p') {
        const isOpen = c.state?.isOpen ?? c.properties.isOpen ?? false;
        const g = isOpen ? 1e-9 : 1000;
        ['1', '2', '3'].forEach((p, idx) => {
          const inNet = pinToNetMap[`${c.id}:in${idx + 1}`];
          const outNet = pinToNetMap[`${c.id}:out${idx + 1}`];
          if (inNet && outNet && inNet !== outNet) addConductance(inNet, outNet, g);
        });
      } else if (c.definitionId === 'contactor-3p') {
        const isClosed = c.state?.isEnergized ?? false;
        const g = isClosed ? 1000 : 1e-9;
        [1, 2, 3].forEach((idx) => {
          const inNet = pinToNetMap[`${c.id}:in${idx}`];
          const outNet = pinToNetMap[`${c.id}:out${idx}`];
          if (inNet && outNet && inNet !== outNet) addConductance(inNet, outNet, g);
        });
        const auxIn = pinToNetMap[`${c.id}:aux_in`];
        const auxOut = pinToNetMap[`${c.id}:aux_out`];
        if (auxIn && auxOut && auxIn !== auxOut) addConductance(auxIn, auxOut, g);
      } else if (c.definitionId === 'thermal-overload') {
        const isTripped = c.state?.isTripped ?? false;
        [1, 2, 3].forEach((idx) => {
          const inNet = pinToNetMap[`${c.id}:in${idx}`];
          const outNet = pinToNetMap[`${c.id}:out${idx}`];
          if (inNet && outNet && inNet !== outNet) addConductance(inNet, outNet, 1000);
        });
        const nc1 = pinToNetMap[`${c.id}:nc1`];
        const nc2 = pinToNetMap[`${c.id}:nc2`];
        if (nc1 && nc2 && nc1 !== nc2) addConductance(nc1, nc2, isTripped ? 1e-9 : 1000);
      } else if (c.definitionId === 'motor-3phase') {
        const u = pinToNetMap[`${c.id}:u`];
        const v = pinToNetMap[`${c.id}:v`];
        const w = pinToNetMap[`${c.id}:w`];
        const pe = pinToNetMap[`${c.id}:pe`];
        const rWinding = 15;
        if (u && pe && u !== pe) addConductance(u, pe, 1 / rWinding);
        if (v && pe && v !== pe) addConductance(v, pe, 1 / rWinding);
        if (w && pe && w !== pe) addConductance(w, pe, 1 / rWinding);
      } else if (c.definitionId === 'pilot-lamp') {
        const x1 = pinToNetMap[`${c.id}:x1`];
        const x2 = pinToNetMap[`${c.id}:x2`];
        if (x1 && x2 && x1 !== x2) addConductance(x1, x2, 1 / 1000);
      } else if (c.definitionId === 'voltmeter') {
        const pNet = pinToNetMap[`${c.id}:pos`];
        const nNet = pinToNetMap[`${c.id}:neg`];
        if (pNet && nNet && pNet !== nNet) addConductance(pNet, nNet, 1e-7);
      } else if (c.definitionId === 'ammeter') {
        const pNet = pinToNetMap[`${c.id}:in`];
        const nNet = pinToNetMap[`${c.id}:out`];
        if (pNet && nNet && pNet !== nNet) addConductance(pNet, nNet, 1000);
      } else if (c.definitionId === 'multimeter') {
        const vNet = pinToNetMap[`${c.id}:v_in`];
        const comNet = pinToNetMap[`${c.id}:com`];
        if (vNet && comNet && vNet !== comNet) addConductance(vNet, comNet, 1e-7);
      } else if (c.definitionId === 'diode' || c.definitionId === 'led') {
        const state = diodeStates[c.id];
        const anNet = pinToNetMap[`${c.id}:anode`];
        const catNet = pinToNetMap[`${c.id}:cathode`];

        if (anNet && catNet && anNet !== catNet) {
          if (state.on) {
            // Forward biased Norton equivalent model:
            // g_d = 1 / rDyn in parallel with I_eq = V_F / rDyn
            // KCL at Anode: +I_eq to RHS; KCL at Cathode: -I_eq to RHS
            const gd = 1 / state.rDyn;
            addConductance(anNet, catNet, gd);
            const idxAn = netIndexMap[anNet];
            const idxCat = netIndexMap[catNet];
            const eqCurrent = state.vDrop * gd;
            if (idxAn !== undefined) I[idxAn] += eqCurrent;
            if (idxCat !== undefined) I[idxCat] -= eqCurrent;
          } else {
            // Reverse biased / off: high reverse resistance
            addConductance(anNet, catNet, 1e-9);
          }
        }
      } else if (c.definitionId === 'transistor-npn') {
        const bNet = pinToNetMap[`${c.id}:base`];
        const cNet = pinToNetMap[`${c.id}:collector`];
        const eNet = pinToNetMap[`${c.id}:emitter`];
        const vB = bNet ? (nodeVoltages[bNet] ?? 0) : 0;
        const vE = eNet ? (nodeVoltages[eNet] ?? 0) : 0;
        if (vB - vE >= 0.65) {
          if (bNet && eNet) addConductance(bNet, eNet, 1 / 100);
          if (cNet && eNet) addConductance(cNet, eNet, 1 / 2);
        } else {
          if (bNet && eNet) addConductance(bNet, eNet, 1e-9);
          if (cNet && eNet) addConductance(cNet, eNet, 1e-9);
        }
      } else if (c.definitionId === 'transistor-pnp') {
        const bNet = pinToNetMap[`${c.id}:base`];
        const cNet = pinToNetMap[`${c.id}:collector`];
        const eNet = pinToNetMap[`${c.id}:emitter`];
        const vB = bNet ? (nodeVoltages[bNet] ?? 0) : 0;
        const vE = eNet ? (nodeVoltages[eNet] ?? 0) : 0;
        if (vE - vB >= 0.65) {
          if (eNet && bNet) addConductance(eNet, bNet, 1 / 100);
          if (eNet && cNet) addConductance(eNet, cNet, 1 / 2);
        } else {
          if (eNet && bNet) addConductance(eNet, bNet, 1e-9);
          if (eNet && cNet) addConductance(eNet, cNet, 1e-9);
        }
      } else if (c.definitionId === 'mosfet-n') {
        const gNet = pinToNetMap[`${c.id}:gate`];
        const dNet = pinToNetMap[`${c.id}:drain`];
        const sNet = pinToNetMap[`${c.id}:source`];
        const vG = gNet ? (nodeVoltages[gNet] ?? 0) : 0;
        const vS = sNet ? (nodeVoltages[sNet] ?? 0) : 0;
        if (vG - vS >= 2.5) {
          if (dNet && sNet) addConductance(dNet, sNet, 1 / 0.05);
        } else {
          if (dNet && sNet) addConductance(dNet, sNet, 1e-9);
        }
      }
    });

    // 2. Stamp Independent Voltage Sources into B & C
    vSources.forEach((vs, k) => {
      const row = numNodes + k;
      const idxPos = netIndexMap[vs.posNetId];
      const idxNeg = netIndexMap[vs.negNetId];

      if (idxPos !== undefined) {
        G[idxPos][row] += 1;
        G[row][idxPos] += 1;
      }
      if (idxNeg !== undefined) {
        G[idxNeg][row] -= 1;
        G[row][idxNeg] -= 1;
      }
      I[row] = vs.voltage;
    });

    // Solve matrix
    solution = solveLinearSystem(G, I);
    if (!solution) break;

    // Extract node voltages
    nonGroundNets.forEach((net, idx) => {
      nodeVoltages[net.id] = solution![idx];
    });

    // Update non-linear diode states
    let stateChanged = false;
    components.forEach((c) => {
      if (c.definitionId === 'diode' || c.definitionId === 'led') {
        const anNet = pinToNetMap[`${c.id}:anode`];
        const catNet = pinToNetMap[`${c.id}:cathode`];
        const vAn = anNet ? (nodeVoltages[anNet] ?? 0) : 0;
        const vCat = catNet ? (nodeVoltages[catNet] ?? 0) : 0;
        const vDiff = vAn - vCat;
        const state = diodeStates[c.id];
        const shouldBeOn = vDiff >= state.vDrop * 0.95;
        if (state.on !== shouldBeOn) {
          state.on = shouldBeOn;
          stateChanged = true;
        }
      }
    });

    if (!stateChanged) break; // Converged
  }

  // Calculate Branch Currents & Power Dissipation accurately
  const branchCurrents: Record<string, number> = {};
  const powerDissipation: Record<string, number> = {};

  components.forEach((c) => {
    let current = 0;
    let vDrop = 0;

    if (c.definitionId === 'resistor') {
      const net1 = pinToNetMap[`${c.id}:pin1`];
      const net2 = pinToNetMap[`${c.id}:pin2`];
      const v1 = net1 ? (nodeVoltages[net1] ?? 0) : 0;
      const v2 = net2 ? (nodeVoltages[net2] ?? 0) : 0;
      vDrop = Math.abs(v1 - v2);
      const r = Math.max(0.001, Number(c.properties.resistance ?? 220));
      current = vDrop / r;
    } else if (
      c.definitionId === 'dc-voltage-source' ||
      c.definitionId === 'battery-9v' ||
      c.definitionId === 'battery-aa' ||
      c.definitionId === 'battery-coin'
    ) {
      const vsIndex = vSources.findIndex((vs) => vs.componentId === c.id);
      if (vsIndex >= 0 && solution) {
        current = Math.abs(solution[numNodes + vsIndex]);
        vDrop = Number(
          c.properties.voltage ??
            (c.definitionId === 'battery-9v'
              ? 9
              : c.definitionId === 'battery-aa'
              ? 1.5
              : c.definitionId === 'battery-coin'
              ? 3.0
              : 5)
        );
      }
    } else if (c.definitionId === 'led' || c.definitionId === 'diode') {
      const anNet = pinToNetMap[`${c.id}:anode`];
      const catNet = pinToNetMap[`${c.id}:cathode`];
      const vAn = anNet ? (nodeVoltages[anNet] ?? 0) : 0;
      const vCat = catNet ? (nodeVoltages[catNet] ?? 0) : 0;
      vDrop = Math.max(0, vAn - vCat);
      const state = diodeStates[c.id];
      current = state?.on ? Math.max(0, (vDrop - state.vDrop) / state.rDyn) : 0;
    } else if (c.definitionId === 'lamp') {
      const net1 = pinToNetMap[`${c.id}:pin1`];
      const net2 = pinToNetMap[`${c.id}:pin2`];
      const v1 = net1 ? (nodeVoltages[net1] ?? 0) : 0;
      const v2 = net2 ? (nodeVoltages[net2] ?? 0) : 0;
      vDrop = Math.abs(v1 - v2);
      const r = Math.max(1, Number(c.properties.hotResistance ?? 28.8));
      current = vDrop / r;
    } else if (c.definitionId === 'dc-motor') {
      const pNet = pinToNetMap[`${c.id}:pos`];
      const nNet = pinToNetMap[`${c.id}:neg`];
      const v1 = pNet ? (nodeVoltages[pNet] ?? 0) : 0;
      const v2 = nNet ? (nodeVoltages[nNet] ?? 0) : 0;
      vDrop = Math.abs(v1 - v2);
      const r = Math.max(1, Number(c.properties.resistance ?? 10));
      current = vDrop / r;
    }

    branchCurrents[c.id] = current;
    powerDissipation[c.id] = vDrop * current;
  });

  // Calculate Wire currents for animated electron flow
  wires.forEach((w) => {
    const cCurrent = branchCurrents[w.fromComponentId] || branchCurrents[w.toComponentId] || 0;
    w.current = cCurrent;
  });

  logs.push({
    type: 'info',
    message: `DC Operating Point solved in ${Date.now() - now}ms. Nodes: ${nets.length}, Branches: ${components.length}`,
    timestamp: Date.now(),
  });

  return {
    success: true,
    nodeVoltages,
    branchCurrents,
    powerDissipation,
    logs,
    groundNetId,
    timestamp: Date.now(),
  };
}

/**
 * Runs Electrical Rule Check (ERC) diagnostic checks
 */
export function runERC(components: PlacedComponent[], wires: Wire[]): ERCError[] {
  const errors: ERCError[] = [];
  const { nets, pinToNetMap, groundNetId } = extractNets(components, wires);

  // 1. Missing ground reference
  if (!groundNetId && components.length > 0) {
    errors.push({
      type: 'warning',
      code: 'NO_GROUND',
      message: 'No Ground (0V) reference placed. Add a Ground symbol to define 0V potential.',
    });
  }

  // 2. Unconnected pins
  components.forEach((c) => {
    const def = COMPONENT_DEFINITIONS[c.definitionId];
    if (!def) return;
    def.pins.forEach((pin) => {
      const netId = pinToNetMap[`${c.id}:${pin.id}`];
      const net = nets.find((n) => n.id === netId);
      if (!net || net.pinRefs.length <= 1) {
        errors.push({
          type: 'info',
          code: 'FLOATING_PIN',
          message: `${c.name} pin "${pin.label}" is unconnected (floating).`,
          componentId: c.id,
          pinId: pin.id,
        });
      }
    });
  });

  // 3. Direct Voltage Source Short Circuit Check
  components.forEach((c) => {
    if (
      c.definitionId === 'dc-voltage-source' ||
      c.definitionId === 'battery-9v' ||
      c.definitionId === 'battery-aa' ||
      c.definitionId === 'battery-coin'
    ) {
      const posNet = pinToNetMap[`${c.id}:pos`];
      const negNet = pinToNetMap[`${c.id}:neg`];
      if (posNet && negNet && posNet === negNet) {
        errors.push({
          type: 'error',
          code: 'SHORT_CIRCUIT',
          message: `CRITICAL: Power Source ${c.name} (+ and -) are shorted together!`,
          componentId: c.id,
        });
      }
    }
  });

  // 4. Over-current warning on LEDs without resistor
  components.forEach((c) => {
    if (c.definitionId === 'led') {
      const anNet = pinToNetMap[`${c.id}:anode`];
      const catNet = pinToNetMap[`${c.id}:cathode`];
      const directSource = components.some(
        (src) =>
          (src.definitionId === 'dc-voltage-source' ||
            src.definitionId === 'battery-9v' ||
            src.definitionId === 'battery-aa' ||
            src.definitionId === 'battery-coin') &&
          pinToNetMap[`${src.id}:pos`] === anNet &&
          pinToNetMap[`${src.id}:neg`] === catNet
      );
      if (directSource) {
        errors.push({
          type: 'error',
          code: 'LED_NO_RESISTOR',
          message: `LED ${c.name} is connected directly across the power supply without a current-limiting resistor!`,
          componentId: c.id,
        });
      }
    }
  });

  return errors;
}

/**
 * Generates industry standard SPICE compatible netlist
 */
export function generateSpiceNetlist(
  projectName: string,
  components: PlacedComponent[],
  wires: Wire[]
): string {
  const { nets, pinToNetMap, groundNetId } = extractNets(components, wires);
  const getNetName = (compPin: string) => {
    const netId = pinToNetMap[compPin];
    if (netId === groundNetId) return '0';
    const net = nets.find((n) => n.id === netId);
    return net ? net.name.replace(/\s+/g, '_') : 'NC';
  };

  const lines: string[] = [];
  lines.push(`* CircuitCraft Studio - SPICE Netlist`);
  lines.push(`* Project: ${projectName}`);
  lines.push(`* Generated: ${new Date().toISOString()}`);
  lines.push('');

  components.forEach((c) => {
    const def = COMPONENT_DEFINITIONS[c.definitionId];
    if (!def) return;

    if (c.definitionId === 'dc-voltage-source') {
      const p = getNetName(`${c.id}:pos`);
      const n = getNetName(`${c.id}:neg`);
      lines.push(`${c.name} ${p} ${n} DC ${c.properties.voltage || 5}V`);
    } else if (c.definitionId === 'battery-9v') {
      const p = getNetName(`${c.id}:pos`);
      const n = getNetName(`${c.id}:neg`);
      lines.push(`${c.name} ${p} ${n} DC 9V`);
    } else if (c.definitionId === 'battery-aa') {
      const p = getNetName(`${c.id}:pos`);
      const n = getNetName(`${c.id}:neg`);
      lines.push(`${c.name} ${p} ${n} DC 1.5V`);
    } else if (c.definitionId === 'resistor') {
      const p1 = getNetName(`${c.id}:pin1`);
      const p2 = getNetName(`${c.id}:pin2`);
      lines.push(`${c.name} ${p1} ${p2} ${c.properties.resistance || 220}`);
    } else if (c.definitionId === 'capacitor' || c.definitionId === 'capacitor-electrolytic') {
      const p1 = getNetName(`${c.id}:pos`);
      const p2 = getNetName(`${c.id}:neg`);
      lines.push(`${c.name} ${p1} ${p2} ${c.properties.capacitance || 1e-6}`);
    } else if (c.definitionId === 'inductor') {
      const p1 = getNetName(`${c.id}:pin1`);
      const p2 = getNetName(`${c.id}:pin2`);
      lines.push(`${c.name} ${p1} ${p2} ${c.properties.inductance || 0.01}`);
    } else if (c.definitionId === 'diode' || c.definitionId === 'led') {
      const a = getNetName(`${c.id}:anode`);
      const k = getNetName(`${c.id}:cathode`);
      lines.push(`${c.name} ${a} ${k} D1N4148`);
    } else if (c.definitionId === 'ground') {
      lines.push(`* ${c.name} connected to 0`);
    }
  });

  lines.push('');
  lines.push('.model D1N4148 D (IS=0.1pA RS=16 CJO=2pF TT=12ns BV=100V IBV=100uA)');
  lines.push('.op');
  lines.push('.end');

  return lines.join('\n');
}
