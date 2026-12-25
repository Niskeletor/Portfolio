// Shared English → Spanish translation table for diagram node labels,
// roles and edge labels. Technical identifiers (Zabbix, Argo CD, Entra ID,
// GitLab, cloud-init, botbuilder-python, WireGuard, QEMU/OVMF, Proxmox,
// K3s, AKS, Rancher, etc.) stay verbatim — they are product / library
// names, not descriptive copy.
//
// The ELK layouts in src/data/diagram-layouts.json were computed against
// the English strings (measure.ts counts glyphs in the English label);
// Spanish entries aim for similar or shorter length so node boxes do not
// clip. The audit (`node scripts/diagram-audit.mjs`) catches any overflow.

import type { Node, Edge } from '@xyflow/react';
import type { LandsraadNodeData } from '../../data/landsraad';

export type Lang = 'en' | 'es';

export const ES: Record<string, string> = {
  // ─── Common nouns and short labels ─────────────────────────────────────
  'identity source': 'fuente de identidad',
  'compute delta': 'calcular delta',
  'per-user countdown': 'countdown/usuario',
  'thresholds': 'umbrales',
  'Teams bot': 'Bot de Teams',
  'personalised nudge': 'aviso personalizado',
  'T+3 · alerts channel': 'T+3 · canal de alertas',
  'Teams DM · user': 'DM de Teams · usuario',
  'Teams DM · escalation': 'DM de Teams · escalado',
  'alerts channel': 'canal de alertas',
  'Zabbix trigger': 'disparador de Zabbix',
  'staleness >26h · failure': 'obsolescencia >26h · fallo',
  'bool · daily': 'bool · diario',
  'unix seconds': 'segundos unix',
  // ─── Observability / GitOps ────────────────────────────────────────────
  '25 hosts': '25 equipos',
  'node + windows exporter': 'node + windows',
  'labelled by path': 'etiquetado por ruta',
  'blackbox · 21 probes': 'blackbox · 21 sondas',
  'textfile exporter': 'textfile exporter',
  'scrape · remote write': 'scrape · remote write',
  'PromQL · single-node': 'PromQL · single-node',
  'PromQL · storage': 'PromQL · storage',
  'dashboards': 'cuadros de mando',
  '13 rules': '13 reglas',
  'alert rules': 'reglas de alerta',
  'inhibitions': 'inhibiciones',
  'via Apprise': 'vía Apprise',
  'repeats every 4h': 'repite cada 4 h',
  'once a day': 'una vez al día',
  'urgent': 'urgente',
  'digest': 'resumen',
  // ─── Prod RAG clusters ─────────────────────────────────────────────────
  '6 clusters (K3s + AKS)': '6 clústeres (K3s + AKS)',
  'Rancher · AKS': 'Rancher · AKS',
  'Git · manifests': 'Git · manifiestos',
  'Helm · Kustomize': 'Helm · Kustomize',
  'single sync gate': 'sync gate único',
  '3 × K3s': '3 × K3s',
  '3 × AKS': '3 × AKS',
  'on-prem · Rancher': 'on-prem · Rancher',
  'Azure · managed': 'Azure · managed',
  // ─── Fleet system architecture ─────────────────────────────────────────
  'build · UEFI boot validation': 'build · UEFI boot',
  'Artifact store': 'Almacén',
  'Ubuntu 24.04 ISO · signed': 'ISO Ubuntu 24.04 · firmada',
  'Orchestration VM': 'VM orquestadora',
  'Ansible · dual-path aware': 'Ansible · dos rutas',
  'Ansible · intranet · dual-path aware': 'Ansible · intranet · dos rutas',
  'enrolled · preferred path': 'enrolado · ruta preferente',
  'static IP · legacy path': 'IP fija · ruta legacy',
  'VPN tunnel · preferred path': 'túnel VPN · preferente',
  'NAT to endpoint': 'NAT al terminal',
  '600+ · Ubuntu · fleet runtime': '600+ · Ubuntu · flota',
  '600+ endpoints': '600+ terminales',
  'Ubuntu · fleet runtime': 'Ubuntu · flota',
  'Mobile private network': 'Red privada móvil',
  'Mobile NAT gateway': 'Gateway NAT móvil',
  'Mobile endpoints': 'Terminales móviles',
  'WireGuard endpoints': 'Terminales WireGuard',
  'Post-migration operational state': 'Estado operativo tras la migración',
  'stage-1 · build': 'etapa-1 · build',
  'stage-1 · CI\nGitLab CI': 'etapa-1 · CI\nGitLab CI',
  'stage-2 · distribute': 'etapa-2 · distribución',
  'stage-2 · distribute\nfirm deployment bucket': 'etapa-2 · distribución\nbucket de despliegue',
  'stage-3 · endpoint': 'etapa-3 · terminal',
  'stage-3 · field\n600+ devices': 'etapa-3 · campo\n600+ equipos',
  // ─── Landsraad topology / observability / gitops / omnius ─────────────
  'Visitors · Internet': 'Visitantes · Internet',
  'ISP #2 · Secondary residential': 'ISP #2 · Residencial secundario',
  'SPOF · DELIBERATE': 'SPOF · DELIBERADO',
  'Visitor (Spain)': 'Visitante (España)',
  'TLS probe · cert check': 'sonda TLS · check de cert',
  'Secondary ISP · reverse proxy on edge-host': 'ISP secundario · proxy inverso en edge-host',
  'Service': 'Servicio',
  'User (LAN / Tailscale)': 'Usuario (LAN / Tailscale)',
  'Own apps': 'Mis apps',
  'Sync': 'Sincronizado',
  'Pod rollout': 'Rollout de pods',
  'ntfy · summary': 'ntfy · resumen',
  'Zabbix · WireGuard · backend': 'Zabbix · WireGuard · backend',
  'WireGuard · Fleet runtime · Zabbix': 'WireGuard · flota · Zabbix',
  // ─── Fleet ISO pipeline ────────────────────────────────────────────────
  'Base Ubuntu ISO': 'ISO Ubuntu base',
  'ISO rebuild': 'reempaquetado',
  'ESP-safe flags': 'flags ESP-safe',
  'cloud-init seed': 'seed cloud-init',
  'autoinstall · user-data': 'autoinstall · user-data',
  'validate · UEFI gate': 'validar · UEFI',
  'Deployment bucket': 'Bucket de despliegue',
  'tagged release': 'release etiquetada',
  'reboot into autoinstall': 'reboot · autoinstall',
  'First-boot oneshot': 'Primer arranque',
  'bootstrap script': 'script bootstrap',
  'first-boot': 'primer arranque',
  'register': 'registro',
  // ─── MCP workflow ──────────────────────────────────────────────────────
  'Claude Code session': 'sesión de Claude Code',
  'scope: client': 'ámbito: cliente',
  'scope: personal': 'ámbito: personal',
  'MCP server': 'servidor MCP',
  'governance hook': 'hook de gobierno',
  'secret filters (PSK · privkey)': 'filtros de secretos (PSK · privkey)',
  'pre-commit · TruffleHog': 'pre-commit · TruffleHog',
  'client repo (GitLab)': 'repo de cliente (GitLab)',
  'homelab GitHub': 'GitHub del homelab',
  'private remote': 'remoto privado',
  'personal remote': 'remoto personal',
  'No cross-client traffic': 'Sin tráfico entre clientes',
  // ─── Landsraad topology ────────────────────────────────────────────────
  'ZFS · NFS · CSI': 'ZFS · NFS · CSI',
  'restic target': 'destino restic',
  'cold-storage': 'almacenamiento frío',
  'resolver · LXC': 'resolver · LXC',
  'workloads · apps': 'cargas · apps',
  'workloads · media': 'cargas · media',
  'workloads · monitoring': 'cargas · monitorización',
  'control-plane + etcd': 'control-plane + etcd',
  'Traefik · CrowdSec': 'Traefik · CrowdSec',
  'Traefik + Netbird · offline': 'Traefik + Netbird · offline',
  'cert-manager · CA': 'cert-manager · CA',
  'cloudflared in K3s': 'cloudflared en K3s',
  'VFIO passthrough': 'passthrough VFIO',
  'self-hosted repos': 'repos auto-alojados',
  'primary · via ISP #1': 'principal · ISP #1',
  'plan-B entrypoint': 'entrada plan B',
  'Secondary site · temporarily offline': 'Secundario · offline',
  'fires IspReachabilityDegraded': 'dispara IspReachability',
  'image generation · on-demand': 'generación · on-demand',
  'chat UI · on-demand': 'UI chat · on-demand',
  'mistral-small 3.1 · on-demand': 'mistral-small 3.1 · on-demand',
  'LXC · Nextcloud + Immich': 'LXC · Nextcloud + Immich',
  'Nextcloud · Immich · reverse proxy': 'Nextcloud · Immich · proxy inverso',
  'Nextcloud / Odisea / mailcow': 'Nextcloud / Odisea / mailcow',
  'health checks': 'health checks',
  'local API': 'API local',
  'provisions nodes': 'provisiona nodos',
  'compare · rollout': 'comparar · rollout',
  'Ansible · OpenTofu': 'Ansible · OpenTofu',
  '11 Apps · 10 Synced': '11 apps · 10 sync',
  'manual · 2 apps auto': 'manual · 2 apps auto',
  'ArgoCD applies': 'ArgoCD aplica',
  'ArgoCD · detects drift': 'ArgoCD · detecta drift',
  'Gitea · push': 'Gitea · push',
  'family-sync': 'family-sync',
  'edge-host': 'edge-host',
  'control-host VM': 'VM control-host',
  'Excluded from destructive operation': 'Excluido de la operación destructiva',
  'GRUB reconfig': 'reconfig de GRUB',
  'ISO staging': 'staging de ISO',
  // ─── Edge labels ────────────────────────────────────────────────────────
  'trigger': 'disparador',
  'urgent ': 'urgente ',
  'Apprise': 'Apprise',
  'cloudflared': 'cloudflared',
};

function tr(s: string | undefined): string | undefined {
  if (s === undefined) return s;
  return ES[s] ?? s;
}

export function translateNodes<T extends Node<LandsraadNodeData>>(nodes: T[], lang: Lang): T[] {
  // lang is forwarded to every node's data so custom node renderers that
  // own their own copy (e.g. ThresholdRulerNode) can switch their text.
  if (lang === 'en') {
    return nodes.map((n) => ({ ...n, data: { ...n.data, lang } }));
  }
  return nodes.map((n) => ({
    ...n,
    data: {
      ...n.data,
      lang,
      label: tr(n.data.label) as string,
      role: tr(n.data.role as string | undefined),
      rackPlate: tr(n.data.rackPlate as string | undefined),
    },
  }));
}

export function translateEdges<T extends Edge>(edges: T[], lang: Lang): T[] {
  if (lang === 'en') return edges;
  return edges.map((e) => (e.label ? { ...e, label: tr(e.label as string) } : e));
}
