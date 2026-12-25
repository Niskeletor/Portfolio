// Every diagram laid out by ELK at build time is registered here.
// Imported by scripts/layout-diagrams.ts (Node, type-stripped) — so keep
// relative imports with explicit `.ts` extensions and no runtime deps.
//
// Opting a diagram in is one line: give it an id here and pass the same id
// as `diagramId` to <DiagramShell>. Diagrams not registered keep their
// hand-written `position` values (legacy fallback).

import type { Edge, Node } from '@xyflow/react';
import {
  topologyNodes, topologyEdges,
  laLigaNodes, laLigaEdges,
  gitopsNodes, gitopsEdges,
  omniusNodes, omniusEdges,
} from '../../../data/landsraad.ts';
import {
  landsraadObservabilityNodes, landsraadObservabilityEdges,
  prodRagObservabilityNodes, prodRagObservabilityEdges,
  prodRagGitopsNodes, prodRagGitopsEdges,
} from '../../../data/observability.ts';
import { fleetNodes, fleetEdges } from '../../../data/fleet-iot.ts';
import { fleetArchNodes, fleetArchEdges } from '../../../data/fleet-system-architecture.ts';
import { aiAlertingNodes, aiAlertingEdges } from '../../../data/ai-alerting.ts';

export type Direction = 'RIGHT' | 'DOWN';

export type DiagramSpec = {
  nodes: Node<any>[];
  edges: Edge[];
  /** Main flow direction on wide screens. Narrow screens are always a single
   *  top-down column. Prefer DOWN: the article column is ~760px wide, and a
   *  left-to-right pipeline of 5+ stages shrinks below readable size. */
  direction: Direction;
};

export const DIAGRAMS: Record<string, DiagramSpec> = {
  'landsraad-topology':      { nodes: topologyNodes, edges: topologyEdges, direction: 'DOWN' },
  'landsraad-laliga':        { nodes: laLigaNodes, edges: laLigaEdges, direction: 'DOWN' },
  'landsraad-gitops':        { nodes: gitopsNodes, edges: gitopsEdges, direction: 'DOWN' },
  'landsraad-omnius':        { nodes: omniusNodes, edges: omniusEdges, direction: 'DOWN' },
  'landsraad-observability': { nodes: landsraadObservabilityNodes, edges: landsraadObservabilityEdges, direction: 'DOWN' },
  'prod-rag-observability':  { nodes: prodRagObservabilityNodes, edges: prodRagObservabilityEdges, direction: 'DOWN' },
  'prod-rag-gitops':         { nodes: prodRagGitopsNodes, edges: prodRagGitopsEdges, direction: 'DOWN' },
  'fleet-iot-pipeline':      { nodes: fleetNodes, edges: fleetEdges, direction: 'DOWN' },
  'fleet-system-architecture': { nodes: fleetArchNodes, edges: fleetArchEdges, direction: 'DOWN' },
  'ai-alerting':             { nodes: aiAlertingNodes, edges: aiAlertingEdges, direction: 'DOWN' },
};
