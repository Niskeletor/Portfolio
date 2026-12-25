// Typed data for the 5 Landsraad React Flow diagrams.
// All factual values trace back to landsraad-ground-truth-2026-12-09.md.
//
// Keep ALL data here — components render it. If Ansible ever auto-generates
// this file, the diagrams keep working without touching the components.
//
// R10 — diagrams registered in components/diagrams/layout/registry.ts are
// laid out by ELK at build time (scripts/layout-diagrams.ts). Their `position`
// is ignored: express intent with `data.rank` instead of moving pixels.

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
  status?: 'active' | 'dormant' | 'degraded';
  spof?: boolean;
  variant?: 'edge' | 'default';
  /** Layout hint: layer index inside its container (ELK partition). No coordinates. */
  rank?: number;
  /** Set by translateNodes so custom renderers that own copy can pick the right language. */
  lang?: 'en' | 'es';
};

export type EdgeKind = 'traffic' | 'bypass' | 'structural';

export const edgeOf = (kind: EdgeKind, extra: Partial<Edge> = {}): Partial<Edge> => ({
  className: kind === 'traffic' ? 'rf-traffic' : kind === 'bypass' ? 'rf-bypass' : 'rf-structural',
  animated: kind !== 'structural',
  ...extra,
});

// ---------- §3 Topology ----------
// Ranks (DOWN = rows, order only): 0 visitors · 1 entry paths · 2 Orion and
// Triangulum (public traffic lands there) · 3 the rest.
// Andromeda cannot share a row with Orion: ELK lays out an edge between two
// containers (TrueNAS → OpenMediaVault, restic) as an order between the whole
// containers. Inside a hypervisor, rank orders its rows.
export const topologyNodes: Node<LandsraadNodeData>[] = [
  { id: 'visitors',   type: 'service', position: { x: 0, y: 0 }, data: { label: 'Visitors · Internet', logo: 'googlechrome', variant: 'edge', rank: 0 } },
  { id: 'cloudflare', type: 'service', position: { x: 0, y: 0 }, data: { label: 'Cloudflare Tunnel', role: 'primary · via ISP #1', logo: 'cloudflare', rank: 1 } },
  { id: 'isp2',       type: 'service', position: { x: 0, y: 0 }, data: { label: 'ISP #2 · Secondary residential', role: 'plan-B entrypoint', rank: 1 } },
  { id: 'junction',   type: 'service', position: { x: 0, y: 0 }, data: { label: 'junction · Pi 4',   role: 'Secondary site · temporarily offline', logo: 'raspberrypi', status: 'degraded', rank: 1 } },

  // Orion — the dominant container: 5 of 6 K3s nodes + the NAS (SPOF)
  { id: 'orion', type: 'hypervisor', position: { x: 0, y: 0 },
    data: { label: 'pve-01 · Orion', rackPlate: 'pve-01 · Orion\n62 GB · 5 K3s + NAS', spof: true, rank: 2 } },
  { id: 'k3s-cp1',    parentId: 'orion', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'k3s-master-1',        role: 'control-plane + etcd',   logo: 'kubernetes', rank: 0 } },
  { id: 'k3s-cp2',    parentId: 'orion', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'k3s-master-2',        role: 'control-plane + etcd',   logo: 'kubernetes', rank: 0 } },
  { id: 'k3s-w-apps', parentId: 'orion', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'worker-apps-1',       role: 'workloads · apps',       logo: 'kubernetes', rank: 1 } },
  { id: 'k3s-w-med',  parentId: 'orion', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'worker-media-1',      role: 'workloads · media',      logo: 'kubernetes', rank: 1 } },
  { id: 'nas',        parentId: 'orion', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'TrueNAS',             role: 'ZFS · NFS · CSI',        logo: 'truenas', rank: 2 } },
  { id: 'k3s-w-mon',  parentId: 'orion', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'worker-monitoring-1', role: 'workloads · monitoring', logo: 'kubernetes', rank: 2 } },
  { id: 'blocky1',    parentId: 'orion', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'blocky-1',            role: 'resolver · LXC',         logo: 'pihole', rank: 3 } },

  // Andromeda
  { id: 'andromeda', type: 'hypervisor', position: { x: 0, y: 0 },
    data: { label: 'pve-02 · Andromeda', rackPlate: 'pve-02 · Andromeda\n15.5 GB · 1 K3s + edge', rank: 3 } },
  { id: 'k3s-cp3',   parentId: 'andromeda', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'k3s-master-3',   role: 'control-plane + etcd', logo: 'kubernetes', rank: 0 } },
  { id: 'cold-storage', parentId: 'andromeda', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'cold-storage',   role: 'Traefik · CrowdSec',   logo: 'traefikproxy', rank: 1 } },
  { id: 'omv',       parentId: 'andromeda', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'OpenMediaVault', role: 'restic target',        logo: 'openmediavault', rank: 2 } },
  { id: 'blocky2',   parentId: 'andromeda', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'blocky-2',       role: 'resolver · LXC',       logo: 'pihole', rank: 3 } },

  // Triangulum
  { id: 'triangulum', type: 'hypervisor', position: { x: 0, y: 0 },
    data: { label: 'pve-03 · Triangulum', rackPlate: 'pve-03 · Triangulum\n12 GB · Docker media', rank: 2 } },
  { id: 'edge-host', parentId: 'triangulum', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'edge-host', role: 'Nextcloud · Immich · reverse proxy', logo: 'docker', rank: 0 } },
  { id: 'blocky3', parentId: 'triangulum', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'blocky-3', role: 'resolver · LXC',           logo: 'pihole', rank: 1 } },

  // Dorado
  { id: 'dorado', type: 'hypervisor', position: { x: 0, y: 0 },
    data: { label: 'pve-04 · Dorado', rackPlate: 'pve-04 · Dorado\nN100 · QuickSync', rank: 3 } },
  { id: 'nextcloud', parentId: 'dorado', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'family-sync', role: 'LXC · Nextcloud + Immich', rank: 0 } },

  // Perseus — hypervisor runs continuously; the GPU VM on it comes up on demand.
  { id: 'perseus', type: 'hypervisor', position: { x: 0, y: 0 },
    data: { label: 'pve-gpu · Perseus', rackPlate: 'pve-gpu · Perseus\n251 GB · RTX 5060 Ti', rank: 3 } },
  { id: 'control-host', parentId: 'perseus', extent: 'parent', type: 'service', position: { x: 0, y: 0 }, data: { label: 'control-host VM', role: 'Ollama · WebUI · ComfyUI · on-demand', logo: 'ollama', status: 'dormant', rank: 0 } },
];

// R10 fixes, aligned with the article prose:
//  - the secondary ISP publishes through a reverse proxy on edge-host.
//  - junction is currently offline → degraded, not healthy.
//  - ISP #1 is the uplink of the tunnel, not a separate public entry.
export const topologyEdges: Edge[] = [
  { id: 't-vis-cf',    source: 'visitors',   target: 'cloudflare', ...edgeOf('traffic') } as Edge,
  { id: 'b-vis-isp2',  source: 'visitors',   target: 'isp2',       ...edgeOf('bypass') } as Edge,
  { id: 'b-vis-jct',   source: 'visitors',   target: 'junction',   ...edgeOf('bypass') } as Edge,
  { id: 't-cf-apps',   source: 'cloudflare', target: 'k3s-w-apps', label: 'cloudflared', ...edgeOf('traffic') } as Edge,
  { id: 't-cf-edge',   source: 'cloudflare', target: 'edge-host',  ...edgeOf('traffic') } as Edge,
  { id: 'b-isp2-edge', source: 'isp2',       target: 'edge-host',  label: 'proxy',   ...edgeOf('bypass') } as Edge,
  { id: 'b-jct-apps',  source: 'junction',   target: 'k3s-w-apps', label: 'Netbird', ...edgeOf('bypass') } as Edge,
  { id: 's-apps-nas',  source: 'k3s-w-apps', target: 'nas',        ...edgeOf('structural') } as Edge,
  { id: 's-med-nas',   source: 'k3s-w-med',  target: 'nas',        ...edgeOf('structural') } as Edge,
  { id: 's-nas-omv',   source: 'nas',        target: 'omv',        ...edgeOf('structural') } as Edge,
];

// ---------- §5.3 LaLiga workaround ----------
// R10 — the TLS probe observes the Cloudflare path and raises the alert; it
// is not a router in the request path, so it hangs off the edge it watches.
export const laLigaNodes: Node<LandsraadNodeData>[] = [
  { id: 'visitor',   type: 'service', position: { x: 0, y: 0 }, data: { label: 'Visitor (Spain)', logo: 'googlechrome', variant: 'edge', rank: 0 } },
  { id: 'switch',    type: 'service', position: { x: 0, y: 0 }, data: { label: 'TLS probe · cert check', role: 'fires IspReachabilityDegraded', logo: 'prometheus', rank: 0 } },
  { id: 'cf-path',   type: 'service', position: { x: 0, y: 0 }, data: { label: 'Cloudflare Tunnel',  role: 'cloudflared in K3s', logo: 'cloudflare', rank: 1 } },
  { id: 'jct-path',  type: 'service', position: { x: 0, y: 0 }, data: { label: 'junction · Pi 4',    role: 'Traefik + Netbird · offline', logo: 'raspberrypi', status: 'degraded', rank: 1 } },
  { id: 'secondary-isp-path', type: 'service', position: { x: 0, y: 0 }, data: { label: 'Secondary ISP · reverse proxy on edge-host', role: 'plan-B entrypoint', logo: 'nginxproxymanager', rank: 1 } },
  { id: 'service',   type: 'service', position: { x: 0, y: 0 }, data: { label: 'Service', role: 'Nextcloud / Odisea / mailcow', logo: 'docker', rank: 2 } },
];

export const laLigaEdges: Edge[] = [
  { id: 'll-v-cf',   source: 'visitor',   target: 'cf-path',   label: 'path 0 · default', ...edgeOf('traffic') } as Edge,
  { id: 'll-v-jct',  source: 'visitor',   target: 'jct-path',  label: 'path 1 · bypass',  ...edgeOf('bypass')  } as Edge,
  { id: 'll-v-sip',  source: 'visitor',   target: 'secondary-isp-path', label: 'path 2 · bypass',  ...edgeOf('bypass')  } as Edge,
  { id: 'll-s-cf',   source: 'switch',    target: 'cf-path',   label: 'probes cert', ...edgeOf('structural') } as Edge,
  { id: 'll-cf-sv',  source: 'cf-path',   target: 'service', ...edgeOf('traffic') } as Edge,
  { id: 'll-jct-sv', source: 'jct-path',  target: 'service', ...edgeOf('bypass')  } as Edge,
  { id: 'll-sip-sv', source: 'secondary-isp-path', target: 'service', ...edgeOf('bypass')  } as Edge,
];

// ---------- §5.4 GitOps ----------
export const gitopsNodes: Node<LandsraadNodeData>[] = [
  { id: 'gitea',    type: 'service', position: { x: 20,  y: 130 }, data: { label: 'Gitea · push',           role: 'self-hosted repos',       logo: 'gitea', rank: 0 } },
  { id: 'argocd',   type: 'service', position: { x: 260, y: 130 }, data: { label: 'ArgoCD · detects drift', role: '11 Apps · 10 Synced',     logo: 'argo', rank: 1 } },
  { id: 'sync',     type: 'service', position: { x: 500, y: 130 }, data: { label: 'Sync',                   role: 'manual · 2 apps auto',    logo: 'argo', rank: 2 } },
  { id: 'apply',    type: 'service', position: { x: 740, y: 130 }, data: { label: 'ArgoCD applies',         role: 'compare · rollout',       logo: 'kubernetes', rank: 3 } },
  { id: 'pods',     type: 'service', position: { x: 980, y: 130 }, data: { label: 'Pod rollout',            role: 'health checks',           logo: 'kubernetes', rank: 4 } },
  { id: 'sealed',   type: 'service', position: { x: 500, y: 20  }, data: { label: 'SealedSecrets',          role: 'cert-manager · CA',       logo: 'letsencrypt', rank: 2 } },
  { id: 'ansible',  type: 'service', position: { x: 500, y: 240 }, data: { label: 'Ansible · OpenTofu',     role: 'provisions nodes',        logo: 'ansible', rank: 2 } },
];

export const gitopsEdges: Edge[] = [
  { id: 'g-git-argo', source: 'gitea',   target: 'argocd', ...edgeOf('traffic') } as Edge,
  { id: 'g-argo-syn', source: 'argocd',  target: 'sync',   ...edgeOf('traffic') } as Edge,
  { id: 'g-syn-app',  source: 'sync',    target: 'apply',  ...edgeOf('traffic') } as Edge,
  { id: 'g-app-pod',  source: 'apply',   target: 'pods',   ...edgeOf('traffic') } as Edge,
  { id: 'g-sec-syn',  source: 'sealed',  target: 'apply',  ...edgeOf('structural') } as Edge,
  { id: 'g-ans-pod',  source: 'ansible', target: 'apply',  ...edgeOf('structural') } as Edge,
];

// ---------- §5.5 Observability lives in src/data/observability.ts ----------

// ---------- §5.2 Omnius — hypervisor on; GPU VM on-demand ----------
export const omniusNodes: Node<LandsraadNodeData>[] = [
  { id: 'user',  type: 'service', position: { x: 20,  y: 130 }, data: { label: 'User (LAN / Tailscale)', logo: 'tailscale', variant: 'edge' } },
  { id: 'apps',  type: 'service', position: { x: 20,  y: 240 }, data: { label: 'Own apps',               role: 'local API', logo: 'docker', variant: 'edge' } },

  { id: 'perseus-sub', type: 'hypervisor', position: { x: 260, y: 40 },
    style: { width: 440, height: 340 },
    data: { label: 'Perseus', rackPlate: 'pve-gpu · Perseus\n251 GB · RTX 5060 Ti' } },

  { id: 'ollama', parentId: 'perseus-sub', extent: 'parent', type: 'service', position: { x: 20,  y: 70  }, data: { label: 'Ollama',     role: 'mistral-small 3.1 · on-demand', logo: 'ollama', status: 'dormant' } },
  { id: 'webui',  parentId: 'perseus-sub', extent: 'parent', type: 'service', position: { x: 240, y: 70  }, data: { label: 'Open WebUI', role: 'chat UI · on-demand',           logo: 'ollama', status: 'dormant' } },
  { id: 'comfy',  parentId: 'perseus-sub', extent: 'parent', type: 'service', position: { x: 240, y: 170 }, data: { label: 'ComfyUI',    role: 'image generation · on-demand',  logo: 'nvidia', status: 'dormant' } },
  { id: 'gpu',    parentId: 'perseus-sub', extent: 'parent', type: 'service', position: { x: 20,  y: 220 }, data: { label: 'RTX 5060 Ti 16 GB', role: 'VFIO passthrough',        logo: 'nvidia', status: 'dormant' } },
];

export const omniusEdges: Edge[] = [
  { id: 'om-u-web',   source: 'user',  target: 'webui',  ...edgeOf('traffic') } as Edge,
  { id: 'om-u-cmf',   source: 'user',  target: 'comfy',  ...edgeOf('traffic') } as Edge,
  { id: 'om-app-oll', source: 'apps',  target: 'ollama', ...edgeOf('traffic') } as Edge,
  { id: 'om-web-oll', source: 'webui', target: 'ollama', ...edgeOf('structural') } as Edge,
  { id: 'om-gpu-oll', source: 'gpu',   target: 'ollama', label: 'VFIO', ...edgeOf('structural') } as Edge,
];
