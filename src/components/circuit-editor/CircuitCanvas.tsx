'use client';

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { useCircuitStore, circuitStore } from '../../store/circuit-store';
import { COMPONENT_DEFINITIONS } from '../../lib/components-catalog';
import { ComponentSymbol } from './symbols/ComponentSymbols';
import { extractNets } from '../../lib/simulation/mna-solver';
import {
  getWorldPinDirection,
  routeOrthogonalWire,
  generateSvgPathWithBridgeHops,
  extractLineSegments,
  findJunctionPoints,
  calculateWireOffsets,
  deconflictWireRoutes,
} from '../../lib/simulation/wire-router';

export const CircuitCanvas: React.FC = () => {
  const store = useCircuitStore();
  const {
    components,
    wires,
    selectedComponentId,
    selectedWireId,
    zoom,
    pan,
    isSimulating,
    simulationResult,
    multimeter,
    viewMode,
  } = store;

  const containerRef = useRef<HTMLDivElement>(null);

  // Dragging state
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  const [draggingCompId, setDraggingCompId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Wiring state
  const [wiringFrom, setWiringFrom] = useState<{ componentId: string; pinId: string } | null>(null);
  const [wiringMousePos, setWiringMousePos] = useState<{ x: number; y: number } | null>(null);

  // Hovered probe state
  const [probeTooltip, setProbeTooltip] = useState<{
    x: number;
    y: number;
    voltage: number | null;
    current: number | null;
    netName: string;
  } | null>(null);

  // Compute nets for color coding and probe
  const { pinToNetMap, groundNetId } = extractNets(components, wires);

  // Helper to convert screen coords to canvas coords
  const screenToCanvas = useCallback(
    (clientX: number, clientY: number) => {
      if (!containerRef.current) return { x: 0, y: 0 };
      const rect = containerRef.current.getBoundingClientRect();
      const rawX = clientX - rect.left;
      const rawY = clientY - rect.top;
      return {
        x: (rawX - pan.x) / zoom,
        y: (rawY - pan.y) / zoom,
      };
    },
    [pan, zoom]
  );

  // Helper to get absolute coordinates of a component's pin
  const getPinAbsoluteCoords = useCallback(
    (componentId: string, pinId: string) => {
      const comp = components.find((c) => c.id === componentId);
      if (!comp) return { x: 0, y: 0 };
      const def = COMPONENT_DEFINITIONS[comp.definitionId];
      if (!def) return { x: comp.x, y: comp.y };
      const pin = def.pins.find((p) => p.id === pinId);
      if (!pin) return { x: comp.x, y: comp.y };

      // Rotation around component center (def.width / 2, def.height / 2)
      const cx = def.width / 2;
      const cy = def.height / 2;
      const rad = (comp.rotation * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);

      const dx = pin.x - cx;
      const dy = pin.y - cy;

      const rotatedX = cx + dx * cos - dy * sin;
      const rotatedY = cy + dx * sin + dy * cos;

      return {
        x: comp.x + rotatedX,
        y: comp.y + rotatedY,
      };
    },
    [components]
  );

  // Handle Mouse Down
  const handleMouseDown = (e: React.MouseEvent) => {
    // If middle click or space key or canvas background click
    if (e.button === 1 || e.altKey || (e.button === 0 && e.target === containerRef.current)) {
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
      circuitStore.selectComponent(null);
      circuitStore.selectWire(null);
      return;
    }

    if (e.target === containerRef.current || (e.target as HTMLElement).tagName === 'svg') {
      circuitStore.selectComponent(null);
      circuitStore.selectWire(null);
      if (wiringFrom) {
        setWiringFrom(null);
        setWiringMousePos(null);
      }
    }
  };

  // Handle Mouse Move
  const handleMouseMove = (e: React.MouseEvent) => {
    const canvasPos = screenToCanvas(e.clientX, e.clientY);

    if (isPanning) {
      circuitStore.setPan({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y,
      });
      return;
    }

    if (draggingCompId) {
      circuitStore.updateComponentPosition(
        draggingCompId,
        canvasPos.x - dragOffset.x,
        canvasPos.y - dragOffset.y
      );
      return;
    }

    if (wiringFrom) {
      setWiringMousePos(canvasPos);
    }
  };

  // Handle Mouse Up
  const handleMouseUp = () => {
    if (isPanning) setIsPanning(false);
    if (draggingCompId) setDraggingCompId(null);
  };

  // Drag and Drop from Component Palette
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const defId = e.dataTransfer.getData('application/circuit-component');
    if (defId) {
      const pos = screenToCanvas(e.clientX, e.clientY);
      const def = COMPONENT_DEFINITIONS[defId];
      const offsetX = def ? def.width / 2 : 40;
      const offsetY = def ? def.height / 2 : 40;
      circuitStore.addComponent(defId, pos.x - offsetX, pos.y - offsetY);
    }
  };

  // Wheel Zoom towards cursor
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.12 : 0.88;
    const newZoom = Math.min(2.5, Math.max(0.4, zoom * zoomFactor));

    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const newPanX = mouseX - (mouseX - pan.x) * (newZoom / zoom);
      const newPanY = mouseY - (mouseY - pan.y) * (newZoom / zoom);
      circuitStore.setZoom(newZoom);
      circuitStore.setPan({ x: newPanX, y: newPanY });
    }
  };

  // Handle Pin Click for wiring
  const handlePinClick = (e: React.MouseEvent, componentId: string, pinId: string) => {
    e.stopPropagation();

    if (!wiringFrom) {
      // Start wiring
      setWiringFrom({ componentId, pinId });
      const pinCoords = getPinAbsoluteCoords(componentId, pinId);
      setWiringMousePos(pinCoords);
    } else {
      // Complete wiring
      if (wiringFrom.componentId !== componentId || wiringFrom.pinId !== pinId) {
        const start = getPinAbsoluteCoords(wiringFrom.componentId, wiringFrom.pinId);
        const end = getPinAbsoluteCoords(componentId, pinId);

        // Complete wiring dynamically based on pin directions
        circuitStore.addWire(wiringFrom.componentId, wiringFrom.pinId, componentId, pinId);
      }
      setWiringFrom(null);
      setWiringMousePos(null);
    }
  };

  // Keyboard Shortcuts (Delete, Rotate, Copy, Paste, Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedComponentId) circuitStore.removeComponent(selectedComponentId);
        if (selectedWireId) circuitStore.removeWire(selectedWireId);
      } else if (e.key === 'r' || e.key === 'R') {
        if (selectedComponentId) circuitStore.rotateComponent(selectedComponentId);
      } else if (e.key === 'Escape') {
        setWiringFrom(null);
        setWiringMousePos(null);
        circuitStore.selectComponent(null);
        circuitStore.selectWire(null);
      } else if (e.key === 'c' && (e.ctrlKey || e.metaKey)) {
        circuitStore.copySelectedComponent();
      } else if (e.key === 'v' && (e.ctrlKey || e.metaKey)) {
        circuitStore.pasteComponent();
      } else if (e.key === 'd' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (selectedComponentId) circuitStore.duplicateComponent(selectedComponentId);
      } else if (e.key === 'z' && (e.ctrlKey || e.metaKey)) {
        if (e.shiftKey) {
          circuitStore.redo();
        } else {
          circuitStore.undo();
        }
      } else if (e.key === 'y' && (e.ctrlKey || e.metaKey)) {
        circuitStore.redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedComponentId, selectedWireId]);

  // 1. Dynamically compute clean orthogonal routes for all wires with dedicated channel offsets
  const allWireRoutes = useMemo(() => {
    const wireOffsets = calculateWireOffsets(wires);

    const initialRoutes = wires.map((wire) => {
      const fromComp = components.find((c) => c.id === wire.fromComponentId);
      const toComp = components.find((c) => c.id === wire.toComponentId);
      const start = getPinAbsoluteCoords(wire.fromComponentId, wire.fromPinId);
      const end = getPinAbsoluteCoords(wire.toComponentId, wire.toPinId);
      const startDir = fromComp ? getWorldPinDirection(fromComp, wire.fromPinId) : 'right';
      const endDir = toComp ? getWorldPinDirection(toComp, wire.toPinId) : 'left';

      const offsets = wireOffsets.get(wire.id) || { startOffset: 0, endOffset: 0 };

      // Route dynamically with pin track offsets to avoid overlapping parallel paths
      const points = routeOrthogonalWire(
        start,
        startDir,
        end,
        endDir,
        offsets.startOffset,
        offsets.endOffset
      );

      return {
        id: wire.id,
        wire,
        points,
        start,
        end,
      };
    });

    // 2. Run global collinear de-confliction pass so parallel traces never overwrite each other
    return deconflictWireRoutes(initialRoutes);
  }, [wires, components, getPinAbsoluteCoords]);

  // 2. Extract segments across all wires for crossing & bridge detection
  const allSegments = useMemo(() => {
    return allWireRoutes.flatMap((w) => extractLineSegments(w.wire.id, w.points));
  }, [allWireRoutes]);

  // 3. Find multi-wire junctions for solid solder dots
  const junctionDots = useMemo(() => {
    return findJunctionPoints(allWireRoutes);
  }, [allWireRoutes]);

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onWheel={handleWheel}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="relative flex-1 h-full w-full bg-[#f8fafc] overflow-hidden select-none cursor-default"
      style={{
        backgroundImage: `radial-gradient(circle, #cbd5e1 1.2px, transparent 1.2px)`,
        backgroundSize: `${20 * zoom}px ${20 * zoom}px`,
        backgroundPosition: `${pan.x}px ${pan.y}px`,
      }}
    >
      {/* SVG Circuit Canvas */}
      <svg
        className="w-full h-full absolute inset-0 pointer-events-auto"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: '0 0',
        }}
      >
        <defs>
          <filter id="wire-glow-light" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Wires Layer */}
        <g id="wires-layer">
          {allWireRoutes.map(({ wire, points, start, end }) => {
            const isSelected = selectedWireId === wire.id;
            // Generate clean orthogonal polyline path with automatic bridge hop-overs at crossings
            const d = generateSvgPathWithBridgeHops(points, wire.id, allSegments);

            // Determine voltage & current
            const netId = pinToNetMap[`${wire.fromComponentId}:${wire.fromPinId}`];
            const netVoltage = netId !== undefined ? simulationResult.nodeVoltages[netId] ?? 0 : 0;
            const wireCurrent = wire.current || 0;
            const hasCurrent = isSimulating && wireCurrent > 0.0005;

            const isGround = netId === groundNetId;
            const wireColor = isSelected
              ? '#f59e0b'
              : isGround
              ? '#10b981'
              : netVoltage > 0.5
              ? '#ef4444'
              : '#0284c7';

            return (
              <g
                key={wire.id}
                className="cursor-pointer group"
                onClick={(e) => {
                  e.stopPropagation();
                  circuitStore.selectWire(wire.id);
                }}
                onMouseEnter={() => {
                  if (multimeter.enabled) {
                    setProbeTooltip({
                      x: (start.x + end.x) / 2,
                      y: (start.y + end.y) / 2,
                      voltage: netVoltage,
                      current: wireCurrent,
                      netName: isGround ? '0 (GND)' : `Net (${netVoltage.toFixed(2)}V)`,
                    });
                  }
                }}
                onMouseLeave={() => setProbeTooltip(null)}
              >
                {/* Thick invisible hit area for easy clicking */}
                <path d={d} fill="none" stroke="transparent" strokeWidth="16" />

                {/* Base wire trace with bridge hops */}
                <path
                  d={d}
                  fill="none"
                  stroke={wireColor}
                  strokeWidth={isSelected ? '4' : '3'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Animated electron flow dashes when active */}
                {hasCurrent && (
                  <path
                    d={d}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-wire-current"
                    opacity="0.85"
                  />
                )}

                {/* Terminal dots at component pins */}
                <circle cx={start.x} cy={start.y} r="3.5" fill={wireColor} stroke="#ffffff" strokeWidth="1" />
                <circle cx={end.x} cy={end.y} r="3.5" fill={wireColor} stroke="#ffffff" strokeWidth="1" />
              </g>
            );
          })}

          {/* Genuine Solder Junction Dots where 3+ wires connect */}
          {junctionDots.map((pt, idx) => (
            <circle
              key={`junc_${idx}`}
              cx={pt.x}
              cy={pt.y}
              r="4.5"
              fill="#0284c7"
              stroke="#ffffff"
              strokeWidth="1.5"
              className="drop-shadow-xs pointer-events-none"
            />
          ))}

          {/* In-progress wire drawing line with directional stub and bridges */}
          {wiringFrom && wiringMousePos && (
            (() => {
              const start = getPinAbsoluteCoords(wiringFrom.componentId, wiringFrom.pinId);
              const fromComp = components.find((c) => c.id === wiringFrom.componentId);
              const startDir = fromComp ? getWorldPinDirection(fromComp, wiringFrom.pinId) : 'right';
              const tempPoints = routeOrthogonalWire(start, startDir, wiringMousePos, 'left');
              const d = generateSvgPathWithBridgeHops(tempPoints, 'temp_in_progress', allSegments);
              return (
                <path
                  d={d}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="3"
                  strokeDasharray="6,6"
                  className="animate-pulse"
                />
              );
            })()
          )}
        </g>

        {/* 2. Components Layer */}
        <g id="components-layer">
          {components.map((comp) => {
            const def = COMPONENT_DEFINITIONS[comp.definitionId];
            if (!def) return null;
            const isSelected = selectedComponentId === comp.id;
            const cx = def.width / 2;
            const cy = def.height / 2;

            return (
              <g
                key={comp.id}
                transform={`translate(${comp.x}, ${comp.y}) rotate(${comp.rotation}, ${cx}, ${cy})`}
                className="cursor-grab active:cursor-grabbing group"
                onMouseDown={(e) => {
                  e.stopPropagation();
                  circuitStore.selectComponent(comp.id);
                  const canvasPos = screenToCanvas(e.clientX, e.clientY);
                  setDraggingCompId(comp.id);
                  setDragOffset({
                    x: canvasPos.x - comp.x,
                    y: canvasPos.y - comp.y,
                  });
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  // Direct toggle on click for interactive switches and breakers
                  if (
                    comp.definitionId === 'spst-switch' ||
                    comp.definitionId === 'pushbutton' ||
                    comp.definitionId === 'pushbutton-nc' ||
                    comp.definitionId === 'mcb-3p' ||
                    comp.definitionId === 'thermal-overload'
                  ) {
                    circuitStore.toggleComponentState(comp.id);
                  }
                }}
              >
                {/* Selection boundary box with corner handles (snug to component footprint) */}
                {isSelected && (
                  <g>
                    <rect
                      x="-2"
                      y="-2"
                      width={def.width + 4}
                      height={def.height + 4}
                      fill="#0284c7"
                      fillOpacity="0.04"
                      stroke="#0284c7"
                      strokeWidth="1.5"
                      strokeDasharray="4,4"
                      rx="4"
                    />
                    {/* 4 Corner handles */}
                    <rect x="-4" y="-4" width="5" height="5" fill="#0284c7" rx="1" />
                    <rect x={def.width - 1} y="-4" width="5" height="5" fill="#0284c7" rx="1" />
                    <rect x="-4" y={def.height - 1} width="5" height="5" fill="#0284c7" rx="1" />
                    <rect x={def.width - 1} y={def.height - 1} width="5" height="5" fill="#0284c7" rx="1" />
                  </g>
                )}

                {/* Component Symbol Vector Graphics */}
                <ComponentSymbol
                  component={comp}
                  isSelected={isSelected}
                  isSimulating={isSimulating}
                  viewMode={viewMode}
                />

                {/* Component Label & Ref ID - clearly spaced below */}
                <text
                  x={def.width / 2}
                  y={def.height + 18}
                  textAnchor="middle"
                  fill="#1e293b"
                  fontSize="12"
                  fontWeight="bold"
                  className="pointer-events-none select-none font-sans"
                >
                  {comp.name}
                </text>

                {/* Connection Pins */}
                {def.pins.map((pin) => {
                  const isHovered =
                    store.hoveredPin?.componentId === comp.id && store.hoveredPin?.pinId === pin.id;
                  const isWiringStart =
                    wiringFrom?.componentId === comp.id && wiringFrom?.pinId === pin.id;

                  return (
                    <g
                      key={pin.id}
                      transform={`translate(${pin.x}, ${pin.y})`}
                      className="cursor-crosshair group/pin"
                      onMouseEnter={() => circuitStore.setHoveredPin({ componentId: comp.id, pinId: pin.id })}
                      onMouseLeave={() => circuitStore.setHoveredPin(null)}
                      onClick={(e) => handlePinClick(e, comp.id, pin.id)}
                    >
                      {/* Magnetic pin touch circle (enlarged for easy clicking) */}
                      <circle
                        cx="0"
                        cy="0"
                        r={isHovered || isWiringStart ? '9' : '6'}
                        fill={isWiringStart ? '#f59e0b' : isHovered ? '#10b981' : '#0284c7'}
                        stroke="#ffffff"
                        strokeWidth="2"
                        className="transition-all duration-150 drop-shadow-xs"
                      />

                      {/* Pin Label Tooltip on hover */}
                      {isHovered && (
                        <g transform="translate(0, -14)" className="pointer-events-none z-30">
                          <rect
                            x="-18"
                            y="-14"
                            width="36"
                            height="16"
                            fill="#0f172a"
                            rx="4"
                            stroke="#38bdf8"
                            strokeWidth="1"
                          />
                          <text
                            x="0"
                            y="-3"
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="9"
                            fontWeight="bold"
                          >
                            {pin.label}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </g>
      </svg>

      {/* Floating Multimeter Tooltip HUD */}
      {probeTooltip && multimeter.enabled && (
        <div
          className="absolute z-30 pointer-events-none px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-slate-300 shadow-xl text-xs font-mono"
          style={{
            left: `${probeTooltip.x * zoom + pan.x + 15}px`,
            top: `${probeTooltip.y * zoom + pan.y - 45}px`,
          }}
        >
          <div className="text-cyan-700 font-bold mb-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-600 animate-ping" />
            {probeTooltip.netName}
          </div>
          <div className="flex gap-4 text-slate-700 font-semibold">
            <div>
              <span className="text-slate-400">V: </span>
              <span className="text-emerald-600 font-bold">
                {probeTooltip.voltage !== null ? `${probeTooltip.voltage.toFixed(3)} V` : '--'}
              </span>
            </div>
            <div>
              <span className="text-slate-400">I: </span>
              <span className="text-amber-600 font-bold">
                {probeTooltip.current !== null ? `${(probeTooltip.current * 1000).toFixed(1)} mA` : '--'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Helper Banner for In-Progress Wiring */}
      {wiringFrom && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 px-5 py-2.5 bg-slate-900/90 backdrop-blur-md border border-slate-700 rounded-full shadow-2xl text-xs font-semibold text-white flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>Click target pin to complete connection, or press Esc to cancel</span>
        </div>
      )}
    </div>
  );
};
