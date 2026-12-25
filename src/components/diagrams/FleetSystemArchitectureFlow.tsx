import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import DiagramShell from './DiagramShell';
import { fleetArchNodes, fleetArchEdges } from '../../data/fleet-system-architecture';
import { translateNodes, translateEdges, type Lang } from './translate';
import './diagram.css';

type Highlight = 'wg' | 'carrier' | null;

// Detect the pc-* class on a node or edge group as the pointer moves over it.
function pathClassFrom(target: EventTarget | null): Highlight {
  if (!(target instanceof Element)) return null;
  const wrapper = target.closest('.react-flow__node, .react-flow__edge');
  if (!wrapper) return null;
  if (wrapper.classList.contains('pc-wg')) return 'wg';
  if (wrapper.classList.contains('pc-carrier')) return 'carrier';
  return null;
}

// React Flow sets data-id on every node wrapper.
function nodeElFrom(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof Element)) return null;
  return target.closest<HTMLElement>('.react-flow__node');
}

type Side = 'left' | 'right';
type Popover = { nodeId: string; side: Side } | null;

export default function FleetSystemArchitectureFlow({ lang = 'en' }: { lang?: Lang }) {
  const [highlight, setHighlight] = useState<Highlight>(null);
  const [popover, setPopover] = useState<Popover>(null);
  const localizedNodes = useMemo(() => translateNodes(fleetArchNodes, lang), [lang]);
  const localizedEdges = useMemo(() => translateEdges(fleetArchEdges, lang), [lang]);
  const closeLabel = lang === 'es' ? 'Cerrar' : 'Close';
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const closerRef = useRef<HTMLButtonElement | null>(null);

  const onMouseOver = useCallback((e: React.MouseEvent) => {
    const pc = pathClassFrom(e.target);
    if (pc) setHighlight(pc);
  }, []);
  const onMouseOut = useCallback((e: React.MouseEvent) => {
    // Only drop highlight when the pointer leaves anything pc-* bearing.
    const toPc = pathClassFrom(e.relatedTarget);
    if (!toPc) setHighlight(null);
  }, []);

  const onClick = useCallback((e: React.MouseEvent) => {
    const nodeEl = nodeElFrom(e.target);
    const id = nodeEl?.getAttribute('data-id');
    if (!nodeEl || !id) return;
    // Drop the popover on the OPPOSITE side of the clicked node, so it never
    // covers the node you asked about. Measure both in viewport coords.
    const wrap = wrapRef.current;
    let side: Side = 'right';
    if (wrap) {
      const w = wrap.getBoundingClientRect();
      const n = nodeEl.getBoundingClientRect();
      side = n.left + n.width / 2 > w.left + w.width / 2 ? 'left' : 'right';
    }
    setPopover({ nodeId: id, side });
  }, []);

  const activeNode = useMemo(
    () => (popover ? localizedNodes.find((n) => n.id === popover.nodeId) : null),
    [popover, localizedNodes],
  );

  // Esc closes; focus moves into the dialog on open and returns to body on close.
  useEffect(() => {
    if (!popover) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setPopover(null);
    };
    document.addEventListener('keydown', onKey);
    closerRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [popover]);

  const wrapperClass = `fsa-wrap${highlight ? ` is-highlight-${highlight}` : ''}`;

  return (
    <div ref={wrapRef} className={wrapperClass} onMouseOver={onMouseOver} onMouseOut={onMouseOut} onClick={onClick}>
      <DiagramShell diagramId="fleet-system-architecture" nodes={localizedNodes} edges={localizedEdges} />

      {activeNode && popover && (
        <div
          className={`fsa-popover is-${popover.side}`}
          role="dialog"
          aria-modal="true"
          aria-label={activeNode.data?.label}
          onClick={(ev) => ev.stopPropagation()}
        >
          <div className="fsa-popover-head">
            <strong>{activeNode.data?.label}</strong>
            <button
              ref={closerRef}
              type="button"
              className="fsa-popover-close"
              onClick={() => setPopover(null)}
              aria-label={closeLabel}
            >×</button>
          </div>
          {activeNode.data?.role && <div className="fsa-popover-role">{activeNode.data.role}</div>}
          {activeNode.data?.description && (
            <ul className="fsa-popover-bullets">
              {activeNode.data.description.map((line, i) => (<li key={i}>{line}</li>))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
