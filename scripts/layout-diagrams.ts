// Build-time layout for React Flow diagrams (DESIGN.md §9).
//
//   node --experimental-strip-types scripts/layout-diagrams.ts          # write
//   node --experimental-strip-types scripts/layout-diagrams.ts --check  # CI: fail on drift
//
// Reads the semantic graphs in src/components/diagrams/layout/registry.ts,
// runs ELK (layered + orthogonal routing) twice per diagram — a `wide`
// variant for desktop and a `narrow` single-column variant for phones — and
// writes positions, sizes and edge routes to src/data/diagram-layouts.json.
// The browser never downloads ELK: it only reads that JSON.
//
// Author hints in the data (no coordinates):
//   data.rank on a root node or container → order of its layer at root level
//   data.rank on a container child        → order of its row inside the container
//   type 'hypervisor' nodes are containers; children set parentId.
// Ranks only express ORDER (0 < 1 < 6 is fine). ELK ignores partitions of
// nested nodes when it routes across the hierarchy (INCLUDE_CHILDREN), so the
// script turns ranks into invisible constraint edges (`__rank:*`) that force
// the layering; they are laid out but never exported. If a graph uses rank
// anywhere, every node in a ranked container must have one — the script
// fails otherwise instead of drawing something misleading.

import ELK from 'elkjs/lib/elk.bundled.js';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DIAGRAMS, type Direction } from '../src/components/diagrams/layout/registry.ts';
import { measureNode, measureEdgeLabel } from '../src/components/diagrams/layout/measure.ts';

const OUT = fileURLToPath(new URL('../src/data/diagram-layouts.json', import.meta.url));
const CHECK = process.argv.includes('--check');

const elk = new ELK();

type Pt = [number, number];
type LaidNode = { x: number; y: number; width: number; height: number };
type LaidEdge = { points: Pt[]; label?: { x: number; y: number; width: number; height: number } };
type Variant = { width: number; height: number; nodes: Record<string, LaidNode>; edges: Record<string, LaidEdge> };

// top: two-line rack plate + optional SPOF badge (see diagram.css .rf-spof)
const GROUP_PADDING = '[top=64,left=14,bottom=14,right=14]';
const r = (n: number) => Math.round(n);

function baseOptions(direction: Direction): Record<string, string> {
  return {
    'elk.algorithm': 'layered',
    'elk.direction': direction,
    'elk.hierarchyHandling': 'INCLUDE_CHILDREN',
    'elk.edgeRouting': 'ORTHOGONAL',
    'elk.json.edgeCoords': 'ROOT',
    'elk.json.shapeCoords': 'PARENT',
    'elk.randomSeed': '1',
    'elk.padding': '[top=16,left=16,bottom=16,right=16]',
    'elk.spacing.nodeNode': '22',
    'elk.spacing.edgeNode': '18',
    'elk.spacing.edgeEdge': '12',
    'elk.spacing.edgeLabel': '6',
    'elk.layered.spacing.nodeNodeBetweenLayers': '56',
    'elk.layered.spacing.edgeNodeBetweenLayers': '20',
    'elk.layered.spacing.edgeEdgeBetweenLayers': '12',
    'elk.layered.considerModelOrder.strategy': 'NODES_AND_EDGES',
    // Narrowest result for the ~760px article column (vs NETWORK_SIMPLEX / BRANDES_KOEPF).
    'elk.layered.nodePlacement.strategy': 'LINEAR_SEGMENTS',
    'elk.layered.crossingMinimization.forceNodeModelOrder': 'false',
    'elk.edgeLabels.placement': 'CENTER',
    'elk.layered.edgeLabels.sideSelection': 'SMART_DOWN',
  };
}

function toElk(id: string, spec: (typeof DIAGRAMS)[string], variant: 'wide' | 'narrow') {
  const direction: Direction = variant === 'narrow' ? 'DOWN' : spec.direction;
  const kids = new Map<string | undefined, any[]>();
  for (const n of spec.nodes) {
    const list = kids.get(n.parentId) ?? [];
    list.push(n);
    kids.set(n.parentId, list);
  }
  const roots = kids.get(undefined) ?? [];
  const isGroup = (n: any) => n.type === 'hypervisor';
  const narrow = variant === 'narrow';
  const ranked = narrow || spec.nodes.some((n) => n.data?.rank !== undefined);

  // Rank used for layering. Wide: the author's data.rank. Narrow (phones):
  // a single column — every node gets its own layer, ordered by
  // (data.rank, position in the data), so any diagram reads top to bottom.
  const order = (members: any[]) => {
    const idx = new Map(members.map((m, i) => [m.id, i]));
    const sorted = [...members].sort((a, b) =>
      (a.data?.rank ?? 0) - (b.data?.rank ?? 0) || idx.get(a.id)! - idx.get(b.id)!);
    return new Map(sorted.map((m, i) => [m.id, i]));
  };
  const rankFn = (members: any[]) => {
    if (!narrow) return (n: any) => n.data?.rank as number | undefined;
    const o = order(members);
    return (n: any) => o.get(n.id);
  };

  // Group members into ordered rows by rank.
  const rowsOf = (members: any[], where: string) => {
    const rankOf = rankFn(members);
    const byRank = new Map<number, any[]>();
    for (const m of members) {
      const r = rankOf(m);
      if (r === undefined) throw new Error(`${id}: ${m.id} in ranked ${where} has no rank`);
      byRank.set(r, [...(byRank.get(r) ?? []), m]);
    }
    return [...byRank.keys()].sort((x, y) => x - y).map((r) => byRank.get(r)!);
  };

  const hidden: { id: string; sources: string[]; targets: string[] }[] = [];
  const chain = (from: string, to: string) =>
    hidden.push({ id: `__rank:${from}>${to}`, sources: [from], targets: [to] });

  // Entry/exit leaves of a root-level node (a container enters at its first
  // row and exits at its last).
  const groupRows = new Map<string, any[][]>();
  const entries = (n: any): string[] => isGroup(n) ? (groupRows.get(n.id)?.[0] ?? kids.get(n.id) ?? []).map((k) => k.id) : [n.id];
  const exitOf = (n: any): string => {
    if (!isGroup(n)) return n.id;
    const rows = groupRows.get(n.id);
    return rows ? rows[rows.length - 1][0].id : (kids.get(n.id) ?? [n])[0].id;
  };

  if (ranked) {
    for (const g of roots.filter(isGroup)) {
      const members = kids.get(g.id) ?? [];
      if (members.length > 1 || members.some((m) => m.data?.rank !== undefined)) {
        const rows = rowsOf(members, `container ${g.id}`);
        groupRows.set(g.id, rows);
        for (let i = 1; i < rows.length; i++) for (const m of rows[i]) chain(rows[i - 1][0].id, m.id);
      }
    }
    const layers = rowsOf(roots, 'root');
    for (let i = 1; i < layers.length; i++) {
      const anchor = exitOf(layers[i - 1][0]);
      for (const n of layers[i]) for (const t of entries(n)) chain(anchor, t);
    }
  }

  const leaf = (n: any) => ({ id: n.id, ...measureNode(n) });
  return {
    id: 'root',
    layoutOptions: baseOptions(direction),
    children: roots.map((n) => isGroup(n)
      ? { id: n.id, layoutOptions: { 'elk.padding': GROUP_PADDING }, children: (kids.get(n.id) ?? []).map(leaf) }
      : leaf(n)),
    edges: [
      ...spec.edges.map((e) => ({
        id: e.id,
        sources: [e.source],
        targets: [e.target],
        labels: typeof e.label === 'string' ? [{ text: e.label, ...measureEdgeLabel(e.label) }] : [],
      })),
      ...hidden,
    ],
  };
}

function collect(graph: any): Variant {
  const nodes: Record<string, LaidNode> = {};
  const walk = (n: any) => {
    for (const c of n.children ?? []) {
      nodes[c.id] = { x: r(c.x), y: r(c.y), width: r(c.width), height: r(c.height) };
      walk(c);
    }
  };
  walk(graph);

  const edges: Record<string, LaidEdge> = {};
  const gather = (n: any) => {
    for (const e of n.edges ?? []) {
      if (String(e.id).startsWith('__rank:')) continue;
      const s = e.sections?.[0];
      if (!s) continue;
      const points: Pt[] = [[r(s.startPoint.x), r(s.startPoint.y)],
        ...(s.bendPoints ?? []).map((p: any) => [r(p.x), r(p.y)] as Pt),
        [r(s.endPoint.x), r(s.endPoint.y)]];
      const l = e.labels?.[0];
      edges[e.id] = { points, ...(l ? { label: { x: r(l.x), y: r(l.y), width: r(l.width), height: r(l.height) } } : {}) };
    }
    for (const c of n.children ?? []) gather(c);
  };
  gather(graph);
  return { width: r(graph.width), height: r(graph.height), nodes, edges };
}

const result: Record<string, { wide: Variant; narrow: Variant }> = {};
for (const id of Object.keys(DIAGRAMS).sort()) {
  const spec = DIAGRAMS[id];
  const wide = collect(await elk.layout(toElk(id, spec, 'wide')));
  const narrow = collect(await elk.layout(toElk(id, spec, 'narrow')));
  for (const e of spec.edges) {
    if (!wide.edges[e.id]) throw new Error(`${id}: edge ${e.id} was not routed`);
  }
  result[id] = { wide, narrow };
}

const json = JSON.stringify(result, null, 1) + '\n';
if (CHECK) {
  const current = readFileSync(OUT, 'utf8');
  if (current !== json) {
    console.error('diagram-layouts.json is stale: run `npm run build:diagrams` and commit the result.');
    process.exit(1);
  }
  console.log('diagram layouts up to date');
} else {
  writeFileSync(OUT, json);
  for (const [id, v] of Object.entries(result)) {
    console.log(`${id.padEnd(26)} wide ${v.wide.width}x${v.wide.height}  narrow ${v.narrow.width}x${v.narrow.height}`);
  }
}
