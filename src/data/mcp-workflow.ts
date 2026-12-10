// MCP + Claude Code per-workspace isolation.
// Three parallel vertical workspaces, no horizontal edges between them —
// absence of cross-workspace edges IS the message. Vertical amber dashed
// barriers are drawn outside the React Flow graph as overlays.

import type { Node, Edge } from '@xyflow/react';
import type { LandsraadNodeData } from './landsraad';

const traffic    = { className: 'rf-traffic',    animated: true  };
const structural = { className: 'rf-structural', animated: false };

type Workspace = {
  id: string;
  title: string;
  rackPlate: string;
  mcps: string[];
  governance: string[];
  target: { id: string; label: string; role: string };
};

const WS: Workspace[] = [
  {
    id: 'ws-allenta',
    title: 'allenta',
    rackPlate: 'workspace · allenta\nCLAUDE.md · memory/allenta',
    mcps: ['Atlassian (Allenta)', 'Git · ansible-allenta', 'Context7', 'Zabbix'],
    governance: ['pre-commit TruffleHog', 'secret-shaped deny-write'],
    target: { id: 'tgt-al', label: 'ansible-allenta', role: 'private repo' },
  },
  {
    id: 'ws-clearchannel',
    title: 'clearchannel',
    rackPlate: 'workspace · clearchannel\nCLAUDE.md · memory/clearchannel',
    mcps: ['Zabbix API', 'Puppeteer', 'Atlassian (Allenta CC)'],
    governance: ['wg.conf PSK filter', 'stdin-heredoc rule'],
    target: { id: 'tgt-cc', label: 'amvia GitLab', role: 'client scope' },
  },
  {
    id: 'ws-landsraad',
    title: 'landsraad',
    rackPlate: 'workspace · landsraad\nCLAUDE.md · memory/homelab',
    mcps: ['Context7', 'Perplexity', 'Git · homelab IaC'],
    governance: ['read-time secret strip', 'deny-write on wg.conf'],
    target: { id: 'tgt-lr', label: 'homelab GitHub', role: 'private IaC' },
  },
];

const COL = 330; // x offset per workspace column
const nodes: Node<LandsraadNodeData>[] = [];
const edges: Edge[] = [];

WS.forEach((ws, i) => {
  const x = i * COL;
  nodes.push({
    id: ws.id, type: 'hypervisor',
    position: { x, y: 0 },
    style: { width: 300, height: 480 },
    data: { label: ws.title, rackPlate: ws.rackPlate },
  });
  nodes.push({
    id: `${ws.id}-sess`, parentId: ws.id, extent: 'parent', type: 'service',
    position: { x: 14, y: 58 },
    data: { label: 'Claude Code session', role: `scope: ${ws.title}` },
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
  // Target outside the subflow — the repo each workspace writes to.
  nodes.push({
    id: ws.target.id, type: 'service',
    position: { x: x + 60, y: 520 },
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

// Positions for the two dashed amber barriers between the three columns.
// Rendered as plain divs over the shell by McpIsolationConstellation.tsx.
export const BARRIER_COLUMNS = [1, 2]; // between (ws0,ws1) and (ws1,ws2)
