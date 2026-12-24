import { useMemo } from 'react';
import { ReactFlow, Background, type Node, type Edge, type NodeTypes, type EdgeTypes } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import ServiceNode from './nodes/ServiceNode';
import HypervisorNode from './nodes/HypervisorNode';
import CrtGateNode from './nodes/CrtGateNode';
import GaugeNode from './nodes/GaugeNode';
import ThresholdRulerNode from './nodes/ThresholdRulerNode';
import ElkEdge from './ElkEdge';
import Legend from './Legend';
import layouts from '../../data/diagram-layouts.json';

const nodeTypes: NodeTypes = {
  service:    ServiceNode       as any,
  hypervisor: HypervisorNode    as any,
  'crt-gate': CrtGateNode       as any,
  gauge:      GaugeNode         as any,
  ruler:      ThresholdRulerNode as any,
};
const edgeTypes: EdgeTypes = { elk: ElkEdge as any };

type LaidNode = { x: number; y: number; width: number; height: number };
type LaidEdge = { points: [number, number][]; label?: { x: number; y: number; width: number; height: number } };
type Variant = { width: number; height: number; nodes: Record<string, LaidNode>; edges: Record<string, LaidEdge> };
const LAYOUTS = layouts as unknown as Record<string, { wide: Variant; narrow: Variant }>;

type Props = {
  nodes: Node[];
  edges: Edge[];
  /** Id in components/diagrams/layout/registry.ts → ELK layout from build. */
  diagramId?: string;
  minZoom?: number;
  maxZoom?: number;
};

function applyLayout(nodes: Node[], edges: Edge[], v: Variant): { nodes: Node[]; edges: Edge[] } {
  return {
    nodes: nodes.map((n) => {
      const l = v.nodes[n.id];
      if (!l) return n;
      // width/height let React Flow render (and fitView) before measuring,
      // so the server-rendered HTML already shows the laid-out diagram.
      // z-order: edges (0) < containers (1) < nodes (2). Containers are
      // drawn over the edges that cross them, so a route entering a
      // hypervisor never strikes through its rack plate.
      const zIndex = n.type === 'hypervisor' ? 1 : 2;
      return { ...n, position: { x: l.x, y: l.y }, width: l.width, height: l.height, zIndex,
        style: { ...n.style, width: l.width, height: l.height } };
    }),
    edges: edges.map((e) => {
      const l = v.edges[e.id];
      return l ? { ...e, type: 'elk', zIndex: 0, data: { ...e.data, points: l.points, labelBox: l.label } } : { ...e, type: 'elk' };
    }),
  };
}

function Flow({ nodes, edges, minZoom, maxZoom, width, height, manualZ = false }: {
  nodes: Node[]; edges: Edge[]; minZoom: number; maxZoom: number; width?: number; height?: number; manualZ?: boolean;
}) {
  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      // 'basic' adds the parent's z to edges touching nested nodes, which
      // would lift them over the containers; we set z explicitly instead.
      zIndexMode={manualZ ? 'manual' : 'basic'}
      width={width}
      height={height}
      fitView
      fitViewOptions={{ padding: 0.04, duration: 0 }}
      minZoom={minZoom}
      maxZoom={maxZoom}
      nodesDraggable={false}
      nodesConnectable={false}
      elementsSelectable={false}
      nodesFocusable={false}
      edgesFocusable={false}
      panOnScroll={false}
      zoomOnScroll={false}
      zoomOnPinch={false}
      panOnDrag={false}
      zoomOnDoubleClick={false}
      preventScrolling={false}
      proOptions={{ hideAttribution: true }}
      // The site owns light/dark through CSS tokens; React Flow's own theme
      // follows the OS and would disagree with a manual theme toggle.
      colorMode="light"
    >
      <Background color="var(--color-border)" gap={24} size={1} />
    </ReactFlow>
  );
}

export default function DiagramShell({ nodes, edges, diagramId, minZoom = 0.3, maxZoom = 1 }: Props) {
  const layout = diagramId ? LAYOUTS[diagramId] : undefined;
  const variants = useMemo(() => layout && {
    wide: applyLayout(nodes, edges, layout.wide),
    narrow: applyLayout(nodes, edges, layout.narrow),
  }, [layout, nodes, edges]);

  if (!layout || !variants) {
    // Legacy: hand-positioned diagrams keep React Flow's default edges.
    return <Flow nodes={nodes} edges={edges} minZoom={minZoom} maxZoom={maxZoom} />;
  }

  // Auto-sized: the box takes the diagram's own aspect ratio, so nothing is
  // clipped and there is no dead space. Both variants are server-rendered;
  // CSS shows the one that fits the viewport (no layout shift on hydration).
  return (
    <div className="rf-auto">
      {(['wide', 'narrow'] as const).map((k) => (
        <div
          key={k}
          className={`rf-variant rf-variant-${k}`}
          style={{ aspectRatio: `${layout[k].width} / ${layout[k].height}`, maxWidth: layout[k].width }}
        >
          <Flow nodes={variants[k].nodes} edges={variants[k].edges} minZoom={0.2} maxZoom={1}
                width={layout[k].width} height={layout[k].height} manualZ />
        </div>
      ))}
      <Legend nodes={nodes} edges={edges} />
    </div>
  );
}
