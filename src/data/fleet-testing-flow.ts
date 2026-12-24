// Fleet testing flow (D3). Four stages the design was taken through
// before the first real batch, with a back-arrow when something failed.
// Bilingual: EN and ES exports are registered as two diagram IDs so the
// MDX picks the right one via a `lang` prop on the wrapper.
//
// ELK lays this out from the data — no coordinates in this file.

import type { Node, Edge } from '@xyflow/react';
import { edgeOf, type LandsraadNodeData } from './landsraad.ts';

type Pair = { en: string; es: string };

const STAGES: { id: string; label: Pair; rank: number }[] = [
  { id: 'vms',     label: { en: 'Virtual machines',       es: 'Máquinas virtuales' },         rank: 0 },
  { id: 'lab',     label: { en: 'Lab',                    es: 'Laboratorio' },                 rank: 1 },
  { id: 'few',     label: { en: 'A few real machines',    es: 'Unos pocos equipos reales' },   rank: 2 },
  { id: 'batches', label: { en: 'Scheduled batches',      es: 'Tandas programadas' },          rank: 3 },
];

const RETRY_LABEL: Pair = {
  en: 'if something fails, fix it and test again',
  es: 'si algo falla, se corrige y se vuelve a probar',
};

function buildNodes(lang: 'en' | 'es'): Node<LandsraadNodeData>[] {
  return STAGES.map((s) => ({
    id: s.id,
    type: 'service',
    position: { x: 0, y: 0 },
    data: { label: s.label[lang], rank: s.rank },
  }));
}

function buildEdges(lang: 'en' | 'es'): Edge[] {
  return [
    { id: 't-vms-lab',    source: 'vms',     target: 'lab',     ...edgeOf('traffic') } as Edge,
    { id: 't-lab-few',    source: 'lab',     target: 'few',     ...edgeOf('traffic') } as Edge,
    { id: 't-few-batch',  source: 'few',     target: 'batches', ...edgeOf('traffic') } as Edge,
    { id: 'b-few-vms',    source: 'few',     target: 'vms',     label: RETRY_LABEL[lang], ...edgeOf('bypass') } as Edge,
  ];
}

export const fleetTestingNodesEn = buildNodes('en');
export const fleetTestingNodesEs = buildNodes('es');
export const fleetTestingEdgesEn = buildEdges('en');
export const fleetTestingEdgesEs = buildEdges('es');
