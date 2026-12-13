// Fleet-wide system architecture: dual-connectivity management topology.
//
// Four conceptual bands flowing top-down:
//   01  artifact engineering  — GitLab CI builds a signed Ubuntu 24.04 ISO
//   02  private management     — orchestration VM runs Ansible intra-net
//   03  dual connectivity      — WireGuard and carrier NAT in parallel
//   04  distributed fleet      — Ubuntu endpoints running the fleet runtime
//   post post-migration state  — one consolidated chip row
//
// Names respect the user's rule: real OSS/tool names are shown (Zabbix,
// Ansible, WireGuard, GitLab CI, Ubuntu), but the employer, client and the
// client's product line are never named here, in labels, roles, titles or
// descriptions.
//
// pathClass travels as an actual className (`pc-wg` / `pc-carrier`) so the
// component wrapper can dim the other group on hover without touching the
// node renderers.

import type { Node, Edge } from '@xyflow/react';
import type { LandsraadNodeData } from './landsraad';
import { edgeOf } from './landsraad.ts';

export type FleetArchNodeData = LandsraadNodeData & {
  /** Short popover bullets. Short, no vendor names, no numeric secrets. */
  description?: string[];
};

const wg       = { className: 'pc-wg' };
const carrier  = { className: 'pc-carrier' };

export const fleetArchNodes: Node<FleetArchNodeData>[] = [
  // ─── Band 01 · artifact engineering ──────────────────────────────────────
  { id: 'cicd-pipeline', type: 'service', position: { x: 0, y: 0 },
    data: {
      label: 'GitLab CI/CD', role: 'build · UEFI boot validation', logo: 'gitlab', rank: 0,
      description: [
        'Builds and customizes the autoinstall ISO.',
        'xorriso rebuild preserves the UEFI ESP layout.',
        'QEMU/OVMF stage validates the artifact before shipping.',
      ],
    } },
  { id: 'artifact-store', type: 'service', position: { x: 0, y: 0 },
    data: {
      label: 'Artifact store', role: 'Ubuntu 24.04 ISO · signed', logo: 'ubuntu', rank: 1,
      description: [
        'Tagged release of the custom live-server ISO.',
        'Content-addressed; a boot host pulls by tag.',
        'One image per campaign, deterministic.',
      ],
    } },

  // ─── Band 02 · private management infrastructure ─────────────────────────
  { id: 'orchestration-vm', type: 'service', position: { x: 0, y: 0 },
    data: {
      label: 'Orchestration VM', role: 'Ansible · dual-path aware', logo: 'ansible', rank: 2,
      description: [
        'Ansible over SSH to every fleet endpoint.',
        'Management path is declared per host in the inventory.',
        'rsync --partial --inplace --append-verify for ISO staging.',
      ],
    } },

  // ─── Band 03 · dual management connectivity ──────────────────────────────
  { id: 'wg-path', type: 'service', position: { x: 0, y: 0 }, ...wg,
    data: {
      label: 'WireGuard', role: 'enrolled · preferred path', logo: 'wireguard', rank: 3,
      description: [
        'Point-to-point tunnel per device.',
        'Device identity persists across reinstalls.',
        'Preferred path when both are available.',
      ],
    } },
  { id: 'carrier-network', type: 'service', position: { x: 0, y: 0 }, ...carrier,
    data: {
      label: 'Carrier private network', role: 'static IP · legacy path', rank: 3,
      description: [
        'Carrier-managed private APN into the fleet.',
        'Static IP per subscription.',
        'Retained during migration; new devices skip it.',
      ],
    } },
  { id: 'carrier-nat', type: 'service', position: { x: 0, y: 0 }, ...carrier,
    data: {
      label: 'Carrier NAT gateway', role: 'NAT to endpoint', rank: 4,
      description: [
        'NAT hop between orchestration VM and the device.',
        'SNAT/DNAT per subscription, opaque to the host.',
        'Only used by the legacy path.',
      ],
    } },

  // ─── Band 04 · distributed fleet ─────────────────────────────────────────
  { id: 'wg-endpoints', type: 'service', position: { x: 0, y: 0 }, ...wg,
    data: {
      label: 'WireGuard endpoints', role: 'Ubuntu · fleet runtime', logo: 'ubuntu', rank: 5,
      description: [
        'New fleet population enrolled over WireGuard.',
        'Ubuntu 24.04 live-server base.',
        'Fleet runtime + Zabbix agent + Headscale client.',
      ],
    } },
  { id: 'carrier-endpoints', type: 'service', position: { x: 0, y: 0 }, ...carrier,
    data: {
      label: 'Carrier endpoints', role: '700+ · Ubuntu · fleet runtime', logo: 'ubuntu', rank: 5,
      description: [
        'Existing population reachable via the carrier NAT.',
        'Same Ubuntu 24.04 + fleet runtime as above.',
        'Being enrolled into WireGuard as windows allow.',
      ],
    } },

  // ─── Post-migration operational state ────────────────────────────────────
  // One consolidated node: a chip row would cost one ELK layer per chip and
  // would push the whole canvas taller for no gain.
  { id: 'post-state', type: 'service', position: { x: 0, y: 0 },
    data: {
      label: 'Post-migration operational state',
      role: 'WireGuard · Fleet runtime · Zabbix',
      rank: 6, variant: 'edge',
      description: [
        'The three pieces the fleet is standardized on.',
        'Zabbix carries the pre/during/post rollout dashboards.',
        'Fleet runtime is the same Ubuntu-based stack on every device.',
      ],
    } },
];

// Helper to tag a wg/carrier edge: edgeOf sets className to 'rf-traffic' etc,
// so we extend it instead of overriding to keep the base styling.
const tag = (base: Partial<Edge>, extra: 'pc-wg' | 'pc-carrier'): Partial<Edge> => ({
  ...base,
  className: `${base.className ?? ''} ${extra}`.trim(),
});

export const fleetArchEdges: Edge[] = [
  // Band 01 internal + handoff to Band 02 — structural, no traffic claim.
  { id: 'fa-ci-art',   source: 'cicd-pipeline',    target: 'artifact-store',   ...edgeOf('structural') } as Edge,
  { id: 'fa-art-orc',  source: 'artifact-store',   target: 'orchestration-vm', ...edgeOf('structural') } as Edge,

  // Band 03 split: WG is the live preferred route (traffic),
  // carrier is the legacy bypass (bypass).
  { id: 'fa-orc-wg',   source: 'orchestration-vm', target: 'wg-path',          ...tag(edgeOf('traffic'), 'pc-wg') } as Edge,
  { id: 'fa-orc-cn',   source: 'orchestration-vm', target: 'carrier-network',  ...tag(edgeOf('bypass'),  'pc-carrier') } as Edge,
  { id: 'fa-cn-nat',   source: 'carrier-network',  target: 'carrier-nat',      ...tag(edgeOf('bypass'),  'pc-carrier') } as Edge,

  // Band 04 reach — each path meets its endpoints.
  { id: 'fa-wg-ep',    source: 'wg-path',          target: 'wg-endpoints',     ...tag(edgeOf('traffic'), 'pc-wg') } as Edge,
  { id: 'fa-nat-ep',   source: 'carrier-nat',      target: 'carrier-endpoints',...tag(edgeOf('bypass'),  'pc-carrier') } as Edge,

  // Converge both populations into the post-migration state chip.
  { id: 'fa-wgep-post', source: 'wg-endpoints',     target: 'post-state',      ...edgeOf('structural') } as Edge,
  { id: 'fa-cnep-post', source: 'carrier-endpoints', target: 'post-state',     ...edgeOf('structural') } as Edge,
];
