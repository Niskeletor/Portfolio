// Observability pipeline data for two deployments.
// Shared shape: a left fan-in of sources, a central vmagent/VictoriaMetrics
// spine, and right-hand sinks. The production-rag variant adds a gauge
// node adjacent to VictoriaMetrics to make the 2M+ samples/min headline
// visible.

import type { Node, Edge } from '@xyflow/react';
import type { LandsraadNodeData } from './landsraad';

const traffic    = { className: 'rf-traffic',    animated: true  };
const structural = { className: 'rf-structural', animated: false };

// ---- Landsraad: 25 hosts · 21 blackbox · 13 alert · two ntfy sinks ----
export const landsraadObservabilityNodes: Node<LandsraadNodeData>[] = [
  { id: 'hosts',    type: 'service', position: { x: 20,  y: 40  }, data: { label: '25 hosts',                role: 'node + windows exporter', logo: 'linux' } },
  { id: 'blackbox', type: 'service', position: { x: 20,  y: 140 }, data: { label: 'blackbox · 21 probes',    role: 'labelled by path',        logo: 'prometheus' } },
  { id: 'nfs',      type: 'service', position: { x: 20,  y: 240 }, data: { label: 'sonda-nfs',               role: 'textfile exporter',       logo: 'files' } },
  { id: 'vmagent',  type: 'service', position: { x: 280, y: 140 }, data: { label: 'vmagent',                 role: 'scrape · remote write',   logo: 'victoriametrics' } },
  { id: 'vm',       type: 'service', position: { x: 520, y: 140 }, data: { label: 'VictoriaMetrics',         role: 'PromQL · single-node',    logo: 'victoriametrics' } },
  { id: 'grafana',  type: 'service', position: { x: 780, y: 40  }, data: { label: 'Grafana',                 role: 'dashboards',              logo: 'grafana' } },
  { id: 'vmalert',  type: 'service', position: { x: 780, y: 160 }, data: { label: 'vmalert',                 role: '13 rules',                logo: 'victoriametrics' } },
  { id: 'am',       type: 'service', position: { x: 780, y: 260 }, data: { label: 'Alertmanager',            role: 'inhibitions',             logo: 'prometheus' } },
  { id: 'ntfy1',    type: 'service', position: { x: 1030, y: 220 }, data: { label: 'ntfy · urgent',          role: 'repeats every 4h',        logo: 'ntfy' } },
  { id: 'ntfy2',    type: 'service', position: { x: 1030, y: 310 }, data: { label: 'ntfy · summary',         role: 'once a day',              logo: 'ntfy' } },
];

export const landsraadObservabilityEdges: Edge[] = [
  { id: 'o-h-va',   source: 'hosts',    target: 'vmagent', ...traffic } as Edge,
  { id: 'o-bb-va',  source: 'blackbox', target: 'vmagent', ...traffic } as Edge,
  { id: 'o-nfs-va', source: 'nfs',      target: 'vmagent', ...traffic } as Edge,
  { id: 'o-va-vm',  source: 'vmagent',  target: 'vm',      ...traffic } as Edge,
  { id: 'o-vm-gf',  source: 'vm',       target: 'grafana', ...structural } as Edge,
  { id: 'o-vm-vma', source: 'vm',       target: 'vmalert', ...traffic } as Edge,
  { id: 'o-vma-am', source: 'vmalert',  target: 'am',      ...traffic } as Edge,
  { id: 'o-am-n1',  source: 'am',       target: 'ntfy1',   label: 'urgent', ...traffic } as Edge,
  { id: 'o-am-n2',  source: 'am',       target: 'ntfy2',   label: 'digest', ...traffic } as Edge,
];

// ---- Production RAG platform: Kubernetes workloads · 2M+ samples/min · Teams ----
// The gauge node carries the "2M+ samples/min" headline next to VictoriaMetrics.
export const prodRagObservabilityNodes: Node<LandsraadNodeData>[] = [
  { id: 'apps',    type: 'service', position: { x: 20,  y: 140 }, data: { label: 'Application workloads', role: 'Rancher · AKS',          logo: 'kubernetes' } },
  { id: 'vmagent', type: 'service', position: { x: 280, y: 140 }, data: { label: 'vmagent',               role: 'scrape · remote write',  logo: 'victoriametrics' } },
  { id: 'vm',      type: 'service', position: { x: 520, y: 140 }, data: { label: 'VictoriaMetrics',       role: 'PromQL · storage',       logo: 'victoriametrics' } },
  { id: 'gauge',   type: 'gauge',   position: { x: 520, y: 220 }, data: { label: '2M+ samples / min',      role: 'steady-state ingest' } },
  { id: 'grafana', type: 'service', position: { x: 780, y: 40  }, data: { label: 'Grafana',               role: 'dashboards',             logo: 'grafana' } },
  { id: 'vmalert', type: 'service', position: { x: 780, y: 160 }, data: { label: 'vmalert',               role: 'alert rules',            logo: 'victoriametrics' } },
  { id: 'am',      type: 'service', position: { x: 780, y: 260 }, data: { label: 'Alertmanager',          role: 'via Apprise',            logo: 'prometheus' } },
  { id: 'teams',   type: 'service', position: { x: 1030, y: 260 }, data: { label: 'Microsoft Teams',       role: 'oncall channels' } },
];

export const prodRagObservabilityEdges: Edge[] = [
  { id: 'oz-app-va', source: 'apps',    target: 'vmagent', ...traffic } as Edge,
  { id: 'oz-va-vm',  source: 'vmagent', target: 'vm',      ...traffic } as Edge,
  { id: 'oz-vm-gf',  source: 'vm',      target: 'grafana', ...structural } as Edge,
  { id: 'oz-vm-vma', source: 'vm',      target: 'vmalert', ...traffic } as Edge,
  { id: 'oz-vma-am', source: 'vmalert', target: 'am',      ...traffic } as Edge,
  { id: 'oz-am-tm',  source: 'am',      target: 'teams',   label: 'Apprise', ...traffic } as Edge,
];

export type ObservabilityVariant = 'landsraad' | 'production-rag';
