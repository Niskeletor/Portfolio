// Automated credential lifecycle monitoring (in production).
// Two bands:
//   Top: scheduler → identity source → compute delta → threshold ruler → HAL-9000 (Azure Bot) → Teams DM
//   Bottom: self-observability — scheduler last-run → Zabbix items → triggers → alerts channel

import type { Node, Edge } from '@xyflow/react';
import type { LandsraadNodeData } from './landsraad';

const traffic    = { className: 'rf-traffic',    animated: true  };
const structural = { className: 'rf-structural', animated: false };

export const aiAlertingNodes: Node<LandsraadNodeData>[] = [
  // Top band
  { id: 'timer',   type: 'service', position: { x: 20,  y: 30  }, data: { label: 'systemd timer', role: 'L-V 09:00 Madrid', variant: 'edge' } },
  { id: 'idp',     type: 'service', position: { x: 240, y: 30  }, data: { label: 'Entra ID',      role: 'identity source' } },
  { id: 'delta',   type: 'service', position: { x: 450, y: 30  }, data: { label: 'compute delta', role: 'per-user countdown', logo: 'python' } },
  { id: 'ruler',   type: 'ruler',   position: { x: 20,  y: 140 }, data: { label: 'thresholds' } },
  { id: 'hal',     type: 'service', position: { x: 280, y: 220 }, data: { label: 'HAL-9000',             role: 'botbuilder-python · Azure Bot', logo: 'python' } },
  { id: 'teams-dm', type: 'service', position: { x: 540, y: 220 }, data: { label: 'Teams DM · user',       role: 'personalised nudge' } },
  { id: 'teams-esc',type: 'service', position: { x: 800, y: 220 }, data: { label: 'Teams DM · escalation', role: 'T+3 · alerts channel' } },

  // Bottom band — self-observability
  { id: 'last-ok',  type: 'service', position: { x: 20,  y: 360 }, data: { label: 'last_run_success',   role: 'bool · daily',   logo: 'gnubash' } },
  { id: 'last-ts',  type: 'service', position: { x: 20,  y: 440 }, data: { label: 'last_run_timestamp', role: 'unix seconds',   logo: 'gnubash' } },
  { id: 'zabbix',   type: 'service', position: { x: 300, y: 400 }, data: { label: 'Zabbix items',       role: 'staleness >26h · failure' } },
  { id: 'oncall',   type: 'service', position: { x: 580, y: 400 }, data: { label: 'alerts channel',     role: 'Zabbix trigger' } },
];

export const aiAlertingEdges: Edge[] = [
  { id: 'a-t-i',  source: 'timer',    target: 'idp',      ...traffic } as Edge,
  { id: 'a-i-d',  source: 'idp',      target: 'delta',    ...traffic } as Edge,
  { id: 'a-d-r',  source: 'delta',    target: 'ruler',    ...traffic } as Edge,
  { id: 'a-r-h',  source: 'ruler',    target: 'hal',      label: 'T-30 .. T+3', ...traffic } as Edge,
  { id: 'a-h-u',  source: 'hal',      target: 'teams-dm', label: 'T-30 .. T-0', ...traffic } as Edge,
  { id: 'a-h-e',  source: 'hal',      target: 'teams-esc', label: 'T+3', className: 'rf-bypass', animated: true } as Edge,
  { id: 'a-ok-z', source: 'last-ok',  target: 'zabbix',   ...structural } as Edge,
  { id: 'a-ts-z', source: 'last-ts',  target: 'zabbix',   ...structural } as Edge,
  { id: 'a-z-oc', source: 'zabbix',   target: 'oncall',   label: 'trigger', ...structural } as Edge,
];
