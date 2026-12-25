// Automated credential lifecycle monitoring (in production).
// Two bands, laid out by ELK at build time:
//   Top: scheduler → identity → delta → threshold ruler → Teams bot →
//        Teams DM to the user / Teams DM escalation to the alerts channel.
//   Bottom: self-observability — last_run files → Zabbix items → trigger →
//           alerts channel. Connected to the top via a structural edge from
//           the delta service (which writes the files) so ELK keeps the two
//           bands on the same canvas instead of splitting them.

import type { Node, Edge } from '@xyflow/react';
import type { LandsraadNodeData } from './landsraad';
import { edgeOf } from './landsraad.ts';

export const aiAlertingNodes: Node<LandsraadNodeData>[] = [
  // ─── Top band · scheduled delivery ───────────────────────────────────────
  { id: 'timer',    type: 'service', position: { x: 0, y: 0 },
    data: { label: 'systemd timer',  role: 'L-V 09:00 Madrid', variant: 'edge', rank: 0 } },
  { id: 'idp',      type: 'service', position: { x: 0, y: 0 },
    data: { label: 'Entra ID',       role: 'identity source', rank: 1 } },
  { id: 'delta',    type: 'service', position: { x: 0, y: 0 },
    data: { label: 'compute delta',  role: 'per-user countdown', logo: 'python', rank: 2 } },
  { id: 'ruler',    type: 'ruler',   position: { x: 0, y: 0 },
    data: { label: 'thresholds', rank: 3 } },
  { id: 'bot',      type: 'service', position: { x: 0, y: 0 },
    data: { label: 'Teams bot',      role: 'botbuilder-python · Azure Bot', logo: 'python', rank: 4 } },
  { id: 'teams-dm', type: 'service', position: { x: 0, y: 0 },
    data: { label: 'Teams DM · user', role: 'personalised nudge', rank: 5 } },
  { id: 'teams-esc', type: 'service', position: { x: 0, y: 0 },
    data: { label: 'Teams DM · escalation', role: 'T+3 · alerts channel', rank: 5 } },

  // ─── Bottom band · self-observability ────────────────────────────────────
  { id: 'last-ok',  type: 'service', position: { x: 0, y: 0 },
    data: { label: 'last_run_success',   role: 'bool · daily',  logo: 'gnubash', rank: 6 } },
  { id: 'last-ts',  type: 'service', position: { x: 0, y: 0 },
    data: { label: 'last_run_timestamp', role: 'unix seconds',  logo: 'gnubash', rank: 6 } },
  { id: 'zabbix',   type: 'service', position: { x: 0, y: 0 },
    data: { label: 'Zabbix items',       role: 'staleness >26h · failure', rank: 7 } },
  { id: 'oncall',   type: 'service', position: { x: 0, y: 0 },
    data: { label: 'alerts channel',     role: 'Zabbix trigger', rank: 8 } },
];

export const aiAlertingEdges: Edge[] = [
  // Top band
  { id: 'a-t-i',  source: 'timer',  target: 'idp',       ...edgeOf('traffic') } as Edge,
  { id: 'a-i-d',  source: 'idp',    target: 'delta',     ...edgeOf('traffic') } as Edge,
  { id: 'a-d-r',  source: 'delta',  target: 'ruler',     ...edgeOf('traffic') } as Edge,
  { id: 'a-r-b',  source: 'ruler',  target: 'bot',       label: 'T-30 .. T+3', ...edgeOf('traffic') } as Edge,
  { id: 'a-b-u',  source: 'bot',    target: 'teams-dm',  label: 'T-30 .. T-0', ...edgeOf('traffic') } as Edge,
  { id: 'a-b-e',  source: 'bot',    target: 'teams-esc', label: 'T+3', ...edgeOf('bypass') } as Edge,

  // Bridge: the delta service writes the last_run files Zabbix reads,
  // so ELK keeps the two bands on one connected canvas.
  { id: 'a-d-ok', source: 'delta',   target: 'last-ok',  ...edgeOf('structural') } as Edge,
  { id: 'a-d-ts', source: 'delta',   target: 'last-ts',  ...edgeOf('structural') } as Edge,

  // Bottom band
  { id: 'a-ok-z', source: 'last-ok', target: 'zabbix',   ...edgeOf('structural') } as Edge,
  { id: 'a-ts-z', source: 'last-ts', target: 'zabbix',   ...edgeOf('structural') } as Edge,
  { id: 'a-z-oc', source: 'zabbix',  target: 'oncall',   ...edgeOf('structural') } as Edge,
];
