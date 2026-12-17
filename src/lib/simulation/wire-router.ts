import { PinDirection, WirePoint, PlacedComponent, Wire } from '../types';
import { COMPONENT_DEFINITIONS } from '../components-catalog';

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface LineSegment {
  p1: WirePoint;
  p2: WirePoint;
  isVertical: boolean;
  wireId: string;
}

export interface WireRouteResult {
  id: string;
  wire: Wire;
  points: WirePoint[];
  start: WirePoint;
  end: WirePoint;
}

/**
 * Computes the real-world pin direction accounting for component rotation (0, 90, 180, 270)
 */
export function getWorldPinDirection(comp: PlacedComponent, pinId: string): PinDirection {
  const def = COMPONENT_DEFINITIONS[comp.definitionId];
  if (!def) return 'right';
  const pin = def.pins.find((p) => p.id === pinId);
  if (!pin) return 'right';

  const directions: PinDirection[] = ['top', 'right', 'bottom', 'left'];
  const rotSteps = Math.round((((comp.rotation % 360) + 360) % 360) / 90);
  const currentIdx = directions.indexOf(pin.direction);
  if (currentIdx === -1) return 'right';

  return directions[(currentIdx + rotSteps) % 4];
}

/**
 * Calculates track offsets for each wire at its start and end pins.
 * When multiple wires connect to the same pin or node, assigning each wire
 * a distinct alternating North/South or East/West channel offset completely prevents
 * collinear overlapping lines.
 */
export function calculateWireOffsets(
  wires: Wire[]
): Map<string, { startOffset: number; endOffset: number }> {
  const pinConnections = new Map<string, string[]>();

  for (const wire of wires) {
    const fromKey = `${wire.fromComponentId}:${wire.fromPinId}`;
    const toKey = `${wire.toComponentId}:${wire.toPinId}`;

    if (!pinConnections.has(fromKey)) pinConnections.set(fromKey, []);
    pinConnections.get(fromKey)!.push(wire.id);

    if (!pinConnections.has(toKey)) pinConnections.set(toKey, []);
    pinConnections.get(toKey)!.push(wire.id);
  }

  // Alternating positive/negative offsets (0, +22, -22, +44, -44, ...)
  const offsetPattern = [0, 22, -22, 44, -44, 66, -66];
  const wireOffsets = new Map<string, { startOffset: number; endOffset: number }>();

  for (const wire of wires) {
    const fromKey = `${wire.fromComponentId}:${wire.fromPinId}`;
    const toKey = `${wire.toComponentId}:${wire.toPinId}`;

    const fromList = pinConnections.get(fromKey) || [wire.id];
    const toList = pinConnections.get(toKey) || [wire.id];

    const fromIdx = fromList.indexOf(wire.id);
    const toIdx = toList.indexOf(wire.id);

    const startOffset = offsetPattern[Math.min(fromIdx, offsetPattern.length - 1)] || 0;
    const endOffset = offsetPattern[Math.min(toIdx, offsetPattern.length - 1)] || 0;

    wireOffsets.set(wire.id, { startOffset, endOffset });
  }

  return wireOffsets;
}

/**
 * Computes a clean, collision-free orthogonal route between two pins with
 * dedicated channel track offsets to avoid parallel wire collisions.
 */
export function routeOrthogonalWire(
  start: WirePoint,
  startDir: PinDirection,
  end: WirePoint,
  endDir: PinDirection,
  startTrackOffset: number = 0,
  endTrackOffset: number = 0
): WirePoint[] {
  const isStartHorizontal = startDir === 'left' || startDir === 'right';
  const isEndHorizontal = endDir === 'left' || endDir === 'right';

  const rawPoints: WirePoint[] = [start];

  if (isStartHorizontal && isEndHorizontal) {
    // Both horizontal pins
    if (
      (startDir === 'right' && endDir === 'left' && start.x <= end.x) ||
      (startDir === 'left' && endDir === 'right' && start.x >= end.x)
    ) {
      // Facing each other with space in between -> midX step with track offset
      const midX = (start.x + end.x) / 2 + endTrackOffset;
      rawPoints.push({ x: midX, y: start.y });
      rawPoints.push({ x: midX, y: end.y });
    } else {
      // C-shape routing around horizontally
      const offset = Math.abs(endTrackOffset);
      const clearX =
        startDir === 'right'
          ? Math.max(start.x, end.x) + 25 + offset
          : Math.min(start.x, end.x) - 25 - offset;
      rawPoints.push({ x: clearX, y: start.y });
      rawPoints.push({ x: clearX, y: end.y });
    }
  } else if (!isStartHorizontal && !isEndHorizontal) {
    // Both vertical pins (e.g. top/bottom)
    if (
      (startDir === 'bottom' && endDir === 'top' && start.y <= end.y) ||
      (startDir === 'top' && endDir === 'bottom' && start.y >= end.y)
    ) {
      // Facing each other with space in between -> midY step with track offset
      const midY = (start.y + end.y) / 2 + endTrackOffset;
      rawPoints.push({ x: start.x, y: midY });
      rawPoints.push({ x: end.x, y: midY });
    } else {
      // C-shape routing vertically
      const offset = Math.abs(endTrackOffset);
      const clearY =
        startDir === 'bottom'
          ? Math.max(start.y, end.y) + 25 + offset
          : Math.min(start.y, end.y) - 25 - offset;
      rawPoints.push({ x: start.x, y: clearY });
      rawPoints.push({ x: end.x, y: clearY });
    }
  } else if (!isStartHorizontal && isEndHorizontal) {
    // Start is vertical (top/bottom), End is horizontal (left/right)
    // E.g. battery top pin connecting to an LED or resistor horizontal pin
    if (endTrackOffset === 0) {
      // Direct clean L-route
      rawPoints.push({ x: start.x, y: end.y });
    } else {
      // Offset channel route: wire stays on its own dedicated horizontal corridor,
      // and steps into the pin perpendicularly without colliding with the main wire!
      const channelY = end.y + endTrackOffset;
      rawPoints.push({ x: start.x, y: channelY });
      rawPoints.push({ x: end.x, y: channelY });
    }
  } else {
    // Start is horizontal (left/right), End is vertical (top/bottom)
    if (startTrackOffset === 0) {
      // Direct clean L-route
      rawPoints.push({ x: end.x, y: start.y });
    } else {
      // Offset channel route
      const channelX = start.x + startTrackOffset;
      rawPoints.push({ x: channelX, y: start.y });
      rawPoints.push({ x: channelX, y: end.y });
    }
  }

  rawPoints.push(end);
  return simplifyOrthogonalPath(rawPoints);
}

/**
 * Removes unnecessary collinear points and 0-length segments
 */
export function simplifyOrthogonalPath(points: WirePoint[]): WirePoint[] {
  if (points.length <= 2) return points;

  const result: WirePoint[] = [points[0]];

  for (let i = 1; i < points.length; i++) {
    const prev = result[result.length - 1];
    const curr = points[i];

    // Skip identical points
    if (Math.abs(curr.x - prev.x) < 0.5 && Math.abs(curr.y - prev.y) < 0.5) {
      continue;
    }

    // Check if next point is collinear with prev and curr
    if (i < points.length - 1) {
      const next = points[i + 1];
      const isCollinearX = Math.abs(prev.x - curr.x) < 0.5 && Math.abs(curr.x - next.x) < 0.5;
      const isCollinearY = Math.abs(prev.y - curr.y) < 0.5 && Math.abs(curr.y - next.y) < 0.5;
      if (isCollinearX || isCollinearY) {
        continue;
      }
    }

    result.push(curr);
  }

  return result;
}

/**
 * Extracts all 2D line segments from a list of wire points for intersection detection
 */
export function extractLineSegments(wireId: string, points: WirePoint[]): LineSegment[] {
  const segments: LineSegment[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    const isVertical = Math.abs(p1.x - p2.x) < 0.5;
    segments.push({ p1, p2, isVertical, wireId });
  }
  return segments;
}

/**
 * Detects any collinear overlaps across wires (two segments sharing the same line and overlapping)
 */
export function detectCollinearConflicts(allRoutes: WireRouteResult[]): Array<{
  type: 'horizontal' | 'vertical';
  s1: LineSegment;
  s2: LineSegment;
  coord: number;
}> {
  const conflicts: Array<{
    type: 'horizontal' | 'vertical';
    s1: LineSegment;
    s2: LineSegment;
    coord: number;
  }> = [];

  const allSegs = allRoutes.flatMap((r) => extractLineSegments(r.wire.id, r.points));

  for (let i = 0; i < allSegs.length; i++) {
    for (let j = i + 1; j < allSegs.length; j++) {
      const s1 = allSegs[i];
      const s2 = allSegs[j];
      if (s1.wireId === s2.wireId) continue;
      if (s1.isVertical !== s2.isVertical) continue;

      if (!s1.isVertical) {
        // Horizontal: check y match
        if (Math.abs(s1.p1.y - s2.p1.y) < 4) {
          const min1 = Math.min(s1.p1.x, s1.p2.x);
          const max1 = Math.max(s1.p1.x, s1.p2.x);
          const min2 = Math.min(s2.p1.x, s2.p2.x);
          const max2 = Math.max(s2.p1.x, s2.p2.x);

          const overlapStart = Math.max(min1, min2);
          const overlapEnd = Math.min(max1, max2);
          if (overlapEnd - overlapStart > 8) {
            conflicts.push({
              type: 'horizontal',
              coord: s1.p1.y,
              s1,
              s2,
            });
          }
        }
      } else {
        // Vertical: check x match
        if (Math.abs(s1.p1.x - s2.p1.x) < 4) {
          const min1 = Math.min(s1.p1.y, s1.p2.y);
          const max1 = Math.max(s1.p1.y, s1.p2.y);
          const min2 = Math.min(s2.p1.y, s2.p2.y);
          const max2 = Math.max(s2.p1.y, s2.p2.y);

          const overlapStart = Math.max(min1, min2);
          const overlapEnd = Math.min(max1, max2);
          if (overlapEnd - overlapStart > 8) {
            conflicts.push({
              type: 'vertical',
              coord: s1.p1.x,
              s1,
              s2,
            });
          }
        }
      }
    }
  }

  return conflicts;
}

/**
 * Global Collinear De-Confliction Pass:
 * Shifts any remaining overlapping parallel wire segments into adjacent clearance channels
 * so that no two wire traces ever draw directly on top of each other.
 */
export function deconflictWireRoutes(routes: WireRouteResult[]): WireRouteResult[] {
  const cloned: WireRouteResult[] = routes.map((r) => ({
    ...r,
    points: r.points.map((p) => ({ ...p })),
  }));

  const maxPasses = 4;
  const channelStep = 18;
  const wireShiftCounts = new Map<string, number>();

  for (let pass = 0; pass < maxPasses; pass++) {
    const conflicts = detectCollinearConflicts(cloned);
    if (conflicts.length === 0) break;

    const conflict = conflicts[0];
    const targetWireId = conflict.s2.wireId;
    const target = cloned.find((r) => r.id === targetWireId);
    if (!target) continue;

    const currentShift = (wireShiftCounts.get(targetWireId) || 0) + 1;
    wireShiftCounts.set(targetWireId, currentShift);

    const sign = currentShift % 2 === 1 ? 1 : -1;
    const multiplier = Math.ceil(currentShift / 2);
    const delta = sign * multiplier * channelStep;

    const pts = target.points;

    if (conflict.type === 'horizontal') {
      const origY = conflict.coord;
      for (let i = 0; i < pts.length; i++) {
        // Only shift internal points that match the conflicting coordinate
        if (i > 0 && i < pts.length - 1 && Math.abs(pts[i].y - origY) < 4) {
          pts[i].y += delta;
        }
      }
    } else {
      const origX = conflict.coord;
      for (let i = 0; i < pts.length; i++) {
        if (i > 0 && i < pts.length - 1 && Math.abs(pts[i].x - origX) < 4) {
          pts[i].x += delta;
        }
      }
    }

    target.points = simplifyOrthogonalPath(pts);
  }

  return cloned;
}

/**
 * Converts a sequence of orthogonal points into SVG path commands.
 * If this wire intersects other perpendicular wires, it draws a clean
 * schematic bridge hop-over arc (radius 6px) to clearly indicate
 * that the wires pass over each other without connecting.
 */
export function generateSvgPathWithBridgeHops(
  wirePoints: WirePoint[],
  currentWireId: string,
  allWireSegments: LineSegment[]
): string {
  if (wirePoints.length < 2) return '';

  let pathD = `M ${wirePoints[0].x} ${wirePoints[0].y}`;

  for (let i = 0; i < wirePoints.length - 1; i++) {
    const p1 = wirePoints[i];
    const p2 = wirePoints[i + 1];
    const isVertical = Math.abs(p1.x - p2.x) < 0.5;

    if (isVertical) {
      const x = p1.x;
      const yMin = Math.min(p1.y, p2.y);
      const yMax = Math.max(p1.y, p2.y);
      const goingDown = p2.y >= p1.y;

      // Find horizontal segments from other wires that cross this vertical segment
      const crossings: number[] = [];
      for (const seg of allWireSegments) {
        if (seg.wireId === currentWireId || seg.isVertical) continue;

        // seg is horizontal: seg.p1.y == seg.p2.y
        const segY = seg.p1.y;
        const segXMin = Math.min(seg.p1.x, seg.p2.x);
        const segXMax = Math.max(seg.p1.x, seg.p2.x);

        // Strict interior crossing check (crossing at least 3px inside bounds)
        if (segY > yMin + 3 && segY < yMax - 3 && x > segXMin + 3 && x < segXMax - 3) {
          crossings.push(segY);
        }
      }

      // Sort crossings along movement direction
      if (goingDown) {
        crossings.sort((a, b) => a - b);
      } else {
        crossings.sort((a, b) => b - a);
      }

      if (crossings.length === 0) {
        pathD += ` L ${p2.x} ${p2.y}`;
      } else {
        const hopRadius = 6;
        for (const crossY of crossings) {
          const beforeY = goingDown ? crossY - hopRadius : crossY + hopRadius;
          const afterY = goingDown ? crossY + hopRadius : crossY - hopRadius;
          const sweepFlag = goingDown ? 1 : 0;

          pathD += ` L ${x} ${beforeY}`;
          // Smooth semicircular hop arc jumping to the right over the crossed horizontal wire
          pathD += ` A ${hopRadius} ${hopRadius} 0 0 ${sweepFlag} ${x} ${afterY}`;
        }
        pathD += ` L ${p2.x} ${p2.y}`;
      }
    } else {
      // Horizontal segment
      pathD += ` L ${p2.x} ${p2.y}`;
    }
  }

  return pathD;
}

/**
 * Finds all genuine junction nodes (T-junctions or star nodes) where 3 or more wire ends/nodes meet.
 * These are rendered with a solid solder dot (junction circle).
 */
export function findJunctionPoints(allWiresPoints: Array<{ id: string; points: WirePoint[] }>): WirePoint[] {
  const coordCount = new Map<string, { count: number; point: WirePoint }>();

  for (const wire of allWiresPoints) {
    for (const pt of wire.points) {
      // Round to nearest 2px for magnetic snap matching
      const key = `${Math.round(pt.x / 2) * 2},${Math.round(pt.y / 2) * 2}`;
      const existing = coordCount.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        coordCount.set(key, { count: 1, point: pt });
      }
    }
  }

  const junctionDots: WirePoint[] = [];
  for (const entry of coordCount.values()) {
    // 3 or more wires meeting at a point forms an electrical T-junction / node
    if (entry.count >= 3) {
      junctionDots.push(entry.point);
    }
  }

  return junctionDots;
}
