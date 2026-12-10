// Fleet IoT upgrade pipeline (Allenta — 700+ endpoints, Ubuntu 20.04 → 24.04).
// Three stages: CI build · distribute bucket · endpoint first-boot.
// The QEMU/OVMF CI gate node is the memorable element — it uses the
// crt-gate type and renders with scanlines + amber border + a tiny LED.

import type { Node, Edge } from '@xyflow/react';
import type { LandsraadNodeData } from './landsraad';

const traffic    = { className: 'rf-traffic',    animated: true  };
const structural = { className: 'rf-structural', animated: false };

export const fleetNodes: Node<LandsraadNodeData>[] = [
  // Stage 1 — CI build
  { id: 'stage-build', type: 'hypervisor', position: { x: 0, y: 0 },
    style: { width: 280, height: 440 },
    data: { label: 'stage-1 · build', rackPlate: 'stage-1 · CI\nGitHub Actions' } },
  { id: 'iso-base',  parentId: 'stage-build', extent: 'parent', type: 'service', position: { x: 16, y: 58  }, data: { label: 'Base Ubuntu ISO',    role: '24.04 live-server',     logo: 'ubuntu' } },
  { id: 'xorriso',   parentId: 'stage-build', extent: 'parent', type: 'service', position: { x: 16, y: 148 }, data: { label: 'xorriso rebuild',    role: 'ESP-safe flags',        logo: 'gnu' } },
  { id: 'seed',      parentId: 'stage-build', extent: 'parent', type: 'service', position: { x: 16, y: 238 }, data: { label: 'cloud-init seed',    role: 'autoinstall · user-data' } },
  { id: 'qemu-gate', parentId: 'stage-build', extent: 'parent', type: 'crt-gate', position: { x: 16, y: 328 }, data: { label: 'QEMU/OVMF boot test', role: 'CI gate · UEFI verified' } },

  // Stage 2 — distribute
  { id: 'stage-dist', type: 'hypervisor', position: { x: 340, y: 0 },
    style: { width: 220, height: 440 },
    data: { label: 'stage-2 · distribute', rackPlate: 'stage-2 · distribute\nAllenta bucket' } },
  { id: 'bucket',    parentId: 'stage-dist', extent: 'parent', type: 'service', position: { x: 14, y: 180 }, data: { label: 'Deployment bucket',  role: 'tagged v4.2.x',         logo: 'githubactions' } },

  // Stage 3 — endpoint
  { id: 'stage-end', type: 'hypervisor', position: { x: 620, y: 0 },
    style: { width: 320, height: 440 },
    data: { label: 'stage-3 · endpoint', rackPlate: 'stage-3 · field\n700+ devices' } },
  { id: 'reboot',    parentId: 'stage-end', extent: 'parent', type: 'service', position: { x: 16, y: 58  }, data: { label: '700+ endpoints',   role: 'reboot into autoinstall', logo: 'linux' } },
  { id: 'first-boot',parentId: 'stage-end', extent: 'parent', type: 'service', position: { x: 16, y: 178 }, data: { label: 'first-boot',        role: 'provision_player.sh',    logo: 'gnubash' } },
  { id: 'register',  parentId: 'stage-end', extent: 'parent', type: 'service', position: { x: 16, y: 298 }, data: { label: 'register',          role: 'Zabbix · Headscale · backend' } },
];

export const fleetEdges: Edge[] = [
  { id: 'f-iso-xo',  source: 'iso-base',   target: 'xorriso',    ...traffic } as Edge,
  { id: 'f-xo-se',   source: 'xorriso',    target: 'seed',       ...traffic } as Edge,
  { id: 'f-se-qe',   source: 'seed',       target: 'qemu-gate',  label: 'validate', ...traffic } as Edge,
  { id: 'f-qe-bu',   source: 'qemu-gate',  target: 'bucket',     label: 'pass → ship', ...traffic } as Edge,
  { id: 'f-bu-rb',   source: 'bucket',     target: 'reboot',     label: 'OTA fetch', className: 'rf-bypass', animated: true } as Edge,
  { id: 'f-rb-fb',   source: 'reboot',     target: 'first-boot', ...traffic } as Edge,
  { id: 'f-fb-rg',   source: 'first-boot', target: 'register',   ...structural } as Edge,
];
