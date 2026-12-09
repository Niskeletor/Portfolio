// Typed data for the 5 Landsraad React Flow diagrams.
// All factual values trace back to landsraad-ground-truth-2026-12-09.md.
//
// Keep ALL data here — components render it. If Ansible ever auto-generates
// this file, the diagrams keep working without touching the components.

import type { Node, Edge } from '@xyflow/react';

export type NodeKind =
  | 'hypervisor'
  | 'service'       // generic K3s / VM / LXC / Docker card
  | 'edge'          // pill-shaped
  | 'decision';     // diamond-ish, for LaLiga switch

export type LandsraadNodeData = {
  label: string;
  rackPlate?: string;    // two-line monospace label for hypervisor subflows
  role?: string;         // e.g. "control-plane + etcd"
  logo?: string;         // simple-icons slug
  status?: 'active' | 'dormant';
  spof?: boolean;
  variant?: 'edge' | 'default';
};

export type EdgeKind = 'traffic' | 'bypass' | 'structural';

const edgeOf = (kind: EdgeKind, extra: Partial<Edge> = {}): Partial<Edge> => ({
  className: kind === 'traffic' ? 'rf-traffic' : kind === 'bypass' ? 'rf-bypass' : 'rf-structural',
  animated: kind !== 'structural',
  ...extra,
});

// ---------- §3 Topology ----------
export const topologyNodes: Node<LandsraadNodeData>[] = [
  // Top row — public entry
  { id: 'isp1',       type: 'service', position: { x: 20,  y: 20 }, data: { label: 'ISP #1 · primary',                      variant: 'edge' } },
  { id: 'cloudflare', type: 'service', position: { x: 220, y: 20 }, data: { label: 'Cloudflare Tunnel',  logo: 'cloudflare',  variant: 'edge' } },
  { id: 'isp2',       type: 'service', position: { x: 440, y: 20 }, data: { label: 'ISP #2 · DIGI',                          variant: 'edge' } },
  { id: 'junction',   type: 'service', position: { x: 640, y: 20 }, data: { label: 'junction · Pi 4',    logo: 'raspberrypi', variant: 'edge' } },

  // Orion — the dominant subflow
  { id: 'orion', type: 'hypervisor', position: { x: 20, y: 150 },
    style: { width: 560, height: 330 },
    data: { label: 'pve-01 · Orion', rackPlate: 'pve-01 · Orion\n62 GB · 5 K3s + NAS', spof: true } },
  { id: 'k3s-cp1',    parentId: 'orion', extent: 'parent', type: 'service', position: { x: 16,  y: 58  }, data: { label: 'k3s-master-1',       role: 'control-plane + etcd', logo: 'kubernetes' } },
  { id: 'k3s-cp2',    parentId: 'orion', extent: 'parent', type: 'service', position: { x: 16,  y: 118 }, data: { label: 'k3s-master-2',       role: 'control-plane + etcd', logo: 'kubernetes' } },
  { id: 'k3s-w-apps', parentId: 'orion', extent: 'parent', type: 'service', position: { x: 282, y: 58  }, data: { label: 'worker-apps-1',      role: 'workloads · apps',     logo: 'kubernetes' } },
  { id: 'k3s-w-med',  parentId: 'orion', extent: 'parent', type: 'service', position: { x: 282, y: 118 }, data: { label: 'worker-media-1',     role: 'workloads · media',    logo: 'kubernetes' } },
  { id: 'k3s-w-mon',  parentId: 'orion', extent: 'parent', type: 'service', position: { x: 282, y: 178 }, data: { label: 'worker-monitoring-1', role: 'workloads · monitoring', logo: 'kubernetes' } },
  { id: 'nas',        parentId: 'orion', extent: 'parent', type: 'service', position: { x: 16,  y: 232 }, data: { label: 'TrueNAS',            role: 'ZFS · NFS · CSI',      logo: 'truenas' } },
  { id: 'blocky1',    parentId: 'orion', extent: 'parent', type: 'service', position: { x: 282, y: 238 }, data: { label: 'blocky-1',           role: 'resolver · LXC',       logo: 'pihole' } },

  // Andromeda
  { id: 'andromeda', type: 'hypervisor', position: { x: 600, y: 150 },
    style: { width: 300, height: 330 },
    data: { label: 'pve-02 · Andromeda', rackPlate: 'pve-02 · Andromeda\n15.5 GB · 1 K3s + edge' } },
  { id: 'k3s-cp3',   parentId: 'andromeda', extent: 'parent', type: 'service', position: { x: 14, y: 58  }, data: { label: 'k3-master-3', role: 'control-plane + etcd', logo: 'kubernetes' } },
  { id: 'foldspace', parentId: 'andromeda', extent: 'parent', type: 'service', position: { x: 14, y: 128 }, data: { label: 'foldspace',   role: 'Traefik · CrowdSec',   logo: 'traefikproxy' } },
  { id: 'omv',       parentId: 'andromeda', extent: 'parent', type: 'service', position: { x: 14, y: 198 }, data: { label: 'OpenMediaVault', role: 'restic target',     logo: 'openmediavault' } },
  { id: 'blocky2',   parentId: 'andromeda', extent: 'parent', type: 'service', position: { x: 14, y: 258 }, data: { label: 'blocky-2',    role: 'resolver · LXC',       logo: 'pihole' } },

  // Triangulum
  { id: 'triangulum', type: 'hypervisor', position: { x: 920, y: 150 },
    style: { width: 240, height: 230 },
    data: { label: 'pve-03 · Triangulum', rackPlate: 'pve-03 · Triangulum\n12 GB · Docker media' } },
  { id: 'dune',    parentId: 'triangulum', extent: 'parent', type: 'service', position: { x: 14, y: 58  }, data: { label: 'DUNE',     role: 'NISFLIX · NPM',   logo: 'docker' } },
  { id: 'blocky3', parentId: 'triangulum', extent: 'parent', type: 'service', position: { x: 14, y: 128 }, data: { label: 'blocky-3', role: 'resolver · LXC',  logo: 'pihole' } },

  // Dorado
  { id: 'dorado', type: 'hypervisor', position: { x: 600, y: 510 },
    style: { width: 240, height: 140 },
    data: { label: 'pve-04 · Dorado', rackPlate: 'pve-04 · Dorado\nN100 · QuickSync' } },
  { id: 'jellyfin', parentId: 'dorado', extent: 'parent', type: 'service', position: { x: 14, y: 58 }, data: { label: 'jellyfin', role: 'LXC · QuickSync', logo: 'jellyfin' } },

  // Perseus (dormant)
  { id: 'perseus', type: 'hypervisor', position: { x: 870, y: 510 },
    style: { width: 290, height: 140 },
    data: { label: 'pve-gpu · Perseus', rackPlate: 'pve-gpu · Perseus\n251 GB · RTX 5060 Ti', status: 'dormant' } },
  { id: 'omnius', parentId: 'perseus', extent: 'parent', type: 'service', position: { x: 14, y: 58 }, data: { label: 'Omnius VM', role: 'Ollama · WebUI · ComfyUI', logo: 'ollama', status: 'dormant' } },
];

export const topologyEdges: Edge[] = [
  { id: 't-isp1-cf',   source: 'isp1',       target: 'cloudflare', ...edgeOf('traffic') } as Edge,
  { id: 't-cf-apps',   source: 'cloudflare', target: 'k3s-w-apps', ...edgeOf('traffic') } as Edge,
  { id: 't-cf-dune',   source: 'cloudflare', target: 'dune',       ...edgeOf('traffic') } as Edge,
  { id: 'b-isp2-fold', source: 'isp2',       target: 'foldspace',  label: 'DIGI plan B', ...edgeOf('bypass') } as Edge,
  { id: 'b-jct-orion', source: 'junction',   target: 'k3s-w-apps', label: 'Netbird',     ...edgeOf('bypass') } as Edge,
  { id: 's-apps-nas',  source: 'k3s-w-apps', target: 'nas',        ...edgeOf('structural') } as Edge,
  { id: 's-med-nas',   source: 'k3s-w-med',  target: 'nas',        ...edgeOf('structural') } as Edge,
  { id: 's-omv-nas',   source: 'nas',        target: 'omv',        label: 'restic', ...edgeOf('structural') } as Edge,
];

// ---------- §5.3 LaLiga workaround ----------
export const laLigaNodes: Node<LandsraadNodeData>[] = [
  { id: 'visitor', type: 'service', position: { x: 20,  y: 140 }, data: { label: 'Visitor (Spain)', logo: 'googlechrome', variant: 'edge' } },
  { id: 'switch',  type: 'service', position: { x: 220, y: 140 }, data: { label: 'TLS probe · cert check', role: 'LaLigaBloqueando alert', logo: 'prometheus' } },
  { id: 'cf-path', type: 'service', position: { x: 470, y: 40  }, data: { label: 'Cloudflare Tunnel',  role: 'cloudflared in K3s',    logo: 'cloudflare' } },
  { id: 'jct-path',type: 'service', position: { x: 470, y: 150 }, data: { label: 'junction · Pi 4',    role: 'Traefik + Netbird',     logo: 'raspberrypi' } },
  { id: 'digi-path',type: 'service', position: { x: 470, y: 260 }, data: { label: 'DIGI · NPM on DUNE', role: 'woke.nistall.es',       logo: 'nginxproxymanager' } },
  { id: 'service', type: 'service', position: { x: 780, y: 140 }, data: { label: 'Service',            role: 'NISFLIX / Odisea / mailcow', logo: 'docker' } },
];

export const laLigaEdges: Edge[] = [
  { id: 'll-v-s',   source: 'visitor',  target: 'switch', ...edgeOf('traffic') } as Edge,
  { id: 'll-s-cf',  source: 'switch',   target: 'cf-path',   label: 'path 0 · default', ...edgeOf('traffic') } as Edge,
  { id: 'll-s-jct', source: 'switch',   target: 'jct-path',  label: 'path 1 · bypass',  ...edgeOf('bypass')  } as Edge,
  { id: 'll-s-dg',  source: 'switch',   target: 'digi-path', label: 'path 2 · bypass',  ...edgeOf('bypass')  } as Edge,
  { id: 'll-cf-sv', source: 'cf-path',  target: 'service', ...edgeOf('traffic') } as Edge,
  { id: 'll-jct-sv',source: 'jct-path', target: 'service', ...edgeOf('bypass')  } as Edge,
  { id: 'll-dg-sv', source: 'digi-path',target: 'service', ...edgeOf('bypass')  } as Edge,
];

// ---------- §5.4 GitOps ----------
export const gitopsNodes: Node<LandsraadNodeData>[] = [
  { id: 'gitea',    type: 'service', position: { x: 20,  y: 130 }, data: { label: 'Gitea · push',           role: 'self-hosted repos',       logo: 'gitea' } },
  { id: 'argocd',   type: 'service', position: { x: 260, y: 130 }, data: { label: 'ArgoCD · detects drift', role: '11 Apps · 10 Synced',     logo: 'argo' } },
  { id: 'sync',     type: 'service', position: { x: 500, y: 130 }, data: { label: 'Sync',                   role: 'manual · 2 apps auto',    logo: 'argo' } },
  { id: 'apply',    type: 'service', position: { x: 740, y: 130 }, data: { label: 'ArgoCD applies',         role: 'compare · rollout',       logo: 'kubernetes' } },
  { id: 'pods',     type: 'service', position: { x: 980, y: 130 }, data: { label: 'Pod rollout',            role: 'health checks',           logo: 'kubernetes' } },
  { id: 'sealed',   type: 'service', position: { x: 500, y: 20  }, data: { label: 'SealedSecrets',          role: 'cert-manager · CA',       logo: 'letsencrypt' } },
  { id: 'ansible',  type: 'service', position: { x: 500, y: 240 }, data: { label: 'Ansible · OpenTofu',     role: 'provisions nodes',        logo: 'ansible' } },
];

export const gitopsEdges: Edge[] = [
  { id: 'g-git-argo', source: 'gitea',   target: 'argocd', ...edgeOf('traffic') } as Edge,
  { id: 'g-argo-syn', source: 'argocd',  target: 'sync',   ...edgeOf('traffic') } as Edge,
  { id: 'g-syn-app',  source: 'sync',    target: 'apply',  ...edgeOf('traffic') } as Edge,
  { id: 'g-app-pod',  source: 'apply',   target: 'pods',   ...edgeOf('traffic') } as Edge,
  { id: 'g-sec-syn',  source: 'sealed',  target: 'apply',  ...edgeOf('structural') } as Edge,
  { id: 'g-ans-pod',  source: 'ansible', target: 'apply',  ...edgeOf('structural') } as Edge,
];

// ---------- §5.5 Observability ----------
export const observabilityNodes: Node<LandsraadNodeData>[] = [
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

export const observabilityEdges: Edge[] = [
  { id: 'o-h-va',   source: 'hosts',    target: 'vmagent', ...edgeOf('traffic') } as Edge,
  { id: 'o-bb-va',  source: 'blackbox', target: 'vmagent', ...edgeOf('traffic') } as Edge,
  { id: 'o-nfs-va', source: 'nfs',      target: 'vmagent', ...edgeOf('traffic') } as Edge,
  { id: 'o-va-vm',  source: 'vmagent',  target: 'vm',      ...edgeOf('traffic') } as Edge,
  { id: 'o-vm-gf',  source: 'vm',       target: 'grafana', ...edgeOf('structural') } as Edge,
  { id: 'o-vm-vma', source: 'vm',       target: 'vmalert', ...edgeOf('traffic') } as Edge,
  { id: 'o-vma-am', source: 'vmalert',  target: 'am',      ...edgeOf('traffic') } as Edge,
  { id: 'o-am-n1',  source: 'am',       target: 'ntfy1',   label: 'urgent', ...edgeOf('traffic') } as Edge,
  { id: 'o-am-n2',  source: 'am',       target: 'ntfy2',   label: 'digest', ...edgeOf('traffic') } as Edge,
];

// ---------- §5.2 Omnius (entirely dormant) ----------
export const omniusNodes: Node<LandsraadNodeData>[] = [
  { id: 'user',  type: 'service', position: { x: 20,  y: 130 }, data: { label: 'User (LAN / Tailscale)', logo: 'tailscale', variant: 'edge' } },
  { id: 'apps',  type: 'service', position: { x: 20,  y: 240 }, data: { label: 'Own apps',               role: 'API :11434', logo: 'docker', variant: 'edge' } },

  { id: 'perseus-sub', type: 'hypervisor', position: { x: 260, y: 40 },
    style: { width: 440, height: 340 },
    data: { label: 'Perseus · dormant', rackPlate: 'pve-gpu · Perseus\n251 GB · RTX 5060 Ti', status: 'dormant' } },

  { id: 'ollama', parentId: 'perseus-sub', extent: 'parent', type: 'service', position: { x: 20,  y: 70  }, data: { label: 'Ollama',     role: ':11434 · mistral-small 3.1', logo: 'ollama', status: 'dormant' } },
  { id: 'webui',  parentId: 'perseus-sub', extent: 'parent', type: 'service', position: { x: 240, y: 70  }, data: { label: 'Open WebUI', role: ':8080',                      logo: 'ollama', status: 'dormant' } },
  { id: 'comfy',  parentId: 'perseus-sub', extent: 'parent', type: 'service', position: { x: 240, y: 170 }, data: { label: 'ComfyUI',    role: ':8188',                      logo: 'nvidia', status: 'dormant' } },
  { id: 'gpu',    parentId: 'perseus-sub', extent: 'parent', type: 'service', position: { x: 20,  y: 220 }, data: { label: 'RTX 5060 Ti 16 GB', role: 'VFIO passthrough',    logo: 'nvidia', status: 'dormant' } },
];

export const omniusEdges: Edge[] = [
  { id: 'om-u-web',   source: 'user',  target: 'webui',  ...edgeOf('traffic') } as Edge,
  { id: 'om-u-cmf',   source: 'user',  target: 'comfy',  ...edgeOf('traffic') } as Edge,
  { id: 'om-app-oll', source: 'apps',  target: 'ollama', ...edgeOf('traffic') } as Edge,
  { id: 'om-web-oll', source: 'webui', target: 'ollama', ...edgeOf('structural') } as Edge,
  { id: 'om-gpu-oll', source: 'gpu',   target: 'ollama', label: 'VFIO', ...edgeOf('structural') } as Edge,
];
