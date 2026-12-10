import { useMemo } from 'react';
import { ReactFlow, Background, type Node, type Edge, type NodeTypes } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import ServiceNode from './nodes/ServiceNode';
import HypervisorNode from './nodes/HypervisorNode';
import CrtGateNode from './nodes/CrtGateNode';
import GaugeNode from './nodes/GaugeNode';
import ThresholdRulerNode from './nodes/ThresholdRulerNode';

const nodeTypes: NodeTypes = {
  service:    ServiceNode       as any,
  hypervisor: HypervisorNode    as any,
  'crt-gate': CrtGateNode       as any,
  gauge:      GaugeNode         as any,
  ruler:      ThresholdRulerNode as any,
};

type Props = {
  nodes: Node[];
  edges: Edge[];
  minZoom?: number;
  maxZoom?: number;
};

export default function DiagramShell({ nodes, edges, minZoom = 0.3, maxZoom = 1.4 }: Props) {
  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
    catch { return false; }
  }, []);

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 0.12, duration: reducedMotion ? 0 : 400 }}
      minZoom={minZoom}
      maxZoom={maxZoom}
      nodesDraggable={false}
      nodesConnectable={false}
      elementsSelectable={false}
      panOnScroll={false}
      zoomOnScroll={false}
      panOnDrag={false}
      zoomOnDoubleClick={false}
      proOptions={{ hideAttribution: true }}
      colorMode="system"
    >
      <Background color="var(--color-border)" gap={24} size={1} />
    </ReactFlow>
  );
}
