import type { Edge, Node } from '@xyflow/react';

// Legend generated from what the diagram actually contains: an entry only
// appears if at least one edge/node uses it. Both languages are rendered and
// CSS picks one from <html lang>, so the server HTML and the hydrated tree
// are identical (no hydration mismatch, no extra prop in the MDX).

type Entry = { key: string; en: string; es: string; swatch: 'line' | 'dot' | 'badge' };

const EDGE_ENTRIES: Record<string, Entry> = {
  'rf-traffic':    { key: 'traffic',    en: 'request traffic', es: 'tráfico de peticiones', swatch: 'line' },
  'rf-bypass':     { key: 'bypass',     en: 'bypass path',     es: 'ruta alternativa',      swatch: 'line' },
  'rf-structural': { key: 'structural', en: 'data / depends on', es: 'datos / depende de',  swatch: 'line' },
};
const NODE_ENTRIES: Record<string, Entry> = {
  degraded: { key: 'degraded', en: 'degraded',  es: 'degradado', swatch: 'dot' },
  dormant:  { key: 'dormant',  en: 'dormant',   es: 'en reposo', swatch: 'dot' },
  spof:     { key: 'spof',     en: 'single point of failure', es: 'punto único de fallo', swatch: 'badge' },
};

export default function Legend({ nodes, edges }: { nodes: Node[]; edges: Edge[] }) {
  const entries: Entry[] = [];
  for (const [cls, entry] of Object.entries(EDGE_ENTRIES)) {
    // Multi-class classNames (e.g. "rf-traffic pc-wg") must still match.
    if (edges.some((e) => e.className?.split(' ').includes(cls))) entries.push(entry);
  }
  const data = nodes.map((n) => (n.data ?? {}) as { status?: string; spof?: boolean });
  if (data.some((d) => d.status === 'degraded')) entries.push(NODE_ENTRIES.degraded);
  if (data.some((d) => d.status === 'dormant')) entries.push(NODE_ENTRIES.dormant);
  if (data.some((d) => d.spof)) entries.push(NODE_ENTRIES.spof);
  if (entries.length === 0) return null;

  return (
    <ul className="rf-legend" aria-label="Legend">
      {entries.map((e) => (
        <li key={e.key} className={`rf-legend-item is-${e.key}`}>
          <span className={`rf-legend-swatch is-${e.swatch}`} aria-hidden="true" />
          <span className="rf-i18n-en">{e.en}</span>
          <span className="rf-i18n-es">{e.es}</span>
        </li>
      ))}
    </ul>
  );
}
