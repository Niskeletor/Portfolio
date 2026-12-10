// MCP + Claude Code per-scope isolation.
// Two parallel vertical workspaces, no horizontal edges between them —
// absence of cross-workspace edges IS the message. A vertical amber
// dashed barrier is drawn outside the React Flow graph as an overlay.
// Deployments add one workspace per engagement from the same template.

import type { Node, Edge } from '@xyflow/react';
import type { LandsraadNodeData } from './landsraad';

const traffic    = { className: 'rf-traffic',    animated: true  };
const structural = { className: 'rf-structural', animated: false };

type Workspace = {
  id: string;
  title: string;
  rackPlate: string;
  sessionRole: string;
  mcps: string[];
  governance: string[];
  target: { id: string; label: string; role: string };
};

const WS: Workspace[] = [
  {
    id: 'ws-client',
    title: 'client-work',
    rackPlate: 'workspace · client-work\nCLAUDE.md · memory/client',
    sessionRole: 'scope: client',
    mcps: [
      'Atlassian (client tenant)',
      'Git · client repo',
      'Context7',
      'Zabbix / Grafana',
    ],
    governance: [
      'pre-commit · TruffleHog',
      'secret filters (PSK · privkey)',
    ],
    target: { id: 'tgt-client', label: 'client repo (GitLab)', role: 'private remote' },
  },
  {
    id: 'ws-personal',
    title: 'personal',
    rackPlate: 'workspace · personal\nCLAUDE.md · memory/homelab',
    sessionRole: 'scope: personal',
    mcps: [
      'Git · nistall.dev',
      'Context7',
      'Perplexity',
      'Puppeteer',
    ],
    governance: [
      'pre-commit · TruffleHog',
    ],
    target: { id: 'tgt-personal', label: 'homelab GitHub', role: 'personal remote' },
  },
];

const COL = 380; // x offset per workspace column
const nodes: Node<LandsraadNodeData>[] = [];
const edges: Edge[] = [];

WS.forEach((ws, i) => {
  const x = i * COL;
  nodes.push({
    id: ws.id, type: 'hypervisor',
    position: { x, y: 0 },
    style: { width: 340, height: 480 },
    data: { label: ws.title, rackPlate: ws.rackPlate },
  });
  nodes.push({
    id: `${ws.id}-sess`, parentId: ws.id, extent: 'parent', type: 'service',
    position: { x: 14, y: 58 },
    data: { label: 'Claude Code session', role: ws.sessionRole },
  });
  ws.mcps.forEach((mcp, j) => {
    nodes.push({
      id: `${ws.id}-mcp-${j}`, parentId: ws.id, extent: 'parent', type: 'service',
      position: { x: 14, y: 128 + j * 60 },
      data: { label: mcp, role: 'MCP server' },
    });
  });
  ws.governance.forEach((g, j) => {
    nodes.push({
      id: `${ws.id}-gov-${j}`, parentId: ws.id, extent: 'parent', type: 'service',
      position: { x: 14, y: 128 + ws.mcps.length * 60 + j * 50 },
      data: { label: g, role: 'governance hook' },
    });
  });
  // Write target — outside the subflow, below each column.
  nodes.push({
    id: ws.target.id, type: 'service',
    position: { x: x + 80, y: 520 },
    data: { label: ws.target.label, role: ws.target.role, variant: 'edge' },
  });
  edges.push({
    id: `e-${ws.id}-sess-mcp0`,
    source: `${ws.id}-sess`, target: `${ws.id}-mcp-0`, ...traffic,
  } as Edge);
  edges.push({
    id: `e-${ws.id}-sess-tgt`,
    source: `${ws.id}-sess`, target: ws.target.id, ...structural,
  } as Edge);
});

export const mcpNodes = nodes;
export const mcpEdges = edges;

// Barrier positions: one dashed amber overlay between the two columns.
// With two workspaces the single barrier sits at the halfway mark.
export const BARRIER_COLUMNS = [1];
