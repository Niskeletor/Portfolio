import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import {
  COPY,
  type Branch,
  type Lang,
  type LifecycleStep,
} from '../../data/fleet-reinstall-lifecycle';
import './diagram.css';

type Side = 'left' | 'right';
type Popover = { id: string; side: Side } | null;

function stepElFrom(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof Element)) return null;
  return target.closest<HTMLElement>('[data-step-id]');
}

function branchFrom(target: EventTarget | null): Branch | null {
  if (!(target instanceof Element)) return null;
  const el = target.closest<HTMLElement>('[data-gate-edge]');
  const v = el?.dataset.gateEdge;
  return v === 'pass' || v === 'fail' ? v : null;
}

export default function ReinstallLifecycleFlow({ lang = 'en' }: { lang?: Lang }) {
  const t = useMemo(() => COPY[lang], [lang]);
  const [hover, setHover] = useState<Branch | null>(null);
  const [popover, setPopover] = useState<Popover>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const closerRef = useRef<HTMLButtonElement | null>(null);

  const onMouseOver = useCallback((e: MouseEvent) => {
    const b = branchFrom(e.target);
    if (b) setHover(b);
  }, []);
  const onMouseOut = useCallback((e: MouseEvent) => {
    if (!branchFrom(e.relatedTarget)) setHover(null);
  }, []);

  const openPopover = useCallback((id: string, nodeEl: HTMLElement) => {
    const wrap = wrapRef.current;
    let side: Side = 'right';
    if (wrap) {
      const w = wrap.getBoundingClientRect();
      const n = nodeEl.getBoundingClientRect();
      side = n.left + n.width / 2 > w.left + w.width / 2 ? 'left' : 'right';
    }
    setPopover({ id, side });
  }, []);

  const onClick = useCallback((e: MouseEvent) => {
    const nodeEl = stepElFrom(e.target);
    const id = nodeEl?.dataset.stepId;
    if (!nodeEl || !id) return;
    openPopover(id, nodeEl);
  }, [openPopover]);

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const nodeEl = stepElFrom(e.target);
    const id = nodeEl?.dataset.stepId;
    if (!nodeEl || !id) return;
    e.preventDefault();
    openPopover(id, nodeEl);
  }, [openPopover]);

  useEffect(() => {
    if (!popover) return;
    const onKey = (ev: globalThis.KeyboardEvent) => {
      if (ev.key === 'Escape') setPopover(null);
    };
    document.addEventListener('keydown', onKey);
    closerRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [popover]);

  const activeStep = popover ? t.allSteps.find((s) => s.id === popover.id) : null;
  const wrapperClass = `rlf-wrap${hover ? ` is-hover-${hover}` : ''}`;

  function nodeButton(step: LifecycleStep, extraClass = ''): JSX.Element {
    return (
      <div
        role="button"
        tabIndex={0}
        className={`rlf-node ${extraClass}`}
        data-step-id={step.id}
        aria-label={`${step.label} · ${step.sub}`}
      >
        <div className="rlf-node-idx" aria-hidden="true">{step.index}</div>
        <div className="rlf-node-body">
          <div className="rlf-node-label">{step.label}</div>
          <div className="rlf-node-sub">{step.sub}</div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className={wrapperClass}
      onMouseOver={onMouseOver}
      onMouseOut={onMouseOut}
      onClick={onClick}
      onKeyDown={onKeyDown}
    >
      <div className="rlf-tree">
        {/* Row 1: gate on the left, fail branch on the right. */}
        <div className="rlf-gate-row">
          <div className="rlf-gate-col" data-gate-edge="pass">
            {nodeButton(t.gate, 'is-gate')}
          </div>
          <div className="rlf-fail-col" data-gate-edge="fail">
            <div className="rlf-edge-label is-fail" aria-hidden="true">{t.failEdgeLabel}</div>
            {nodeButton(t.excluded, 'is-excluded')}
          </div>
        </div>

        {/* Pass branch — slate neutral edges between steps 2 → 7. */}
        <div className="rlf-pass" data-gate-edge="pass">
          <div className="rlf-edge-label is-pass" aria-hidden="true">{t.passEdgeLabel}</div>
          {t.passSteps.map((step, i) => (
            <div key={step.id} className="rlf-step">
              {i > 0 && <div className="rlf-arrow is-slate" aria-hidden="true" />}
              {nodeButton(step)}
            </div>
          ))}

          <div className="rlf-arrow is-slate" aria-hidden="true" />
          <div className="rlf-op-state" aria-label={t.operationalStateLabel}>
            <div className="rlf-op-label">{t.operationalStateLabel}</div>
            <ul className="mpt-chips">
              {t.operationalState.map((chip) => (
                <li key={chip} className="mpt-chip">{chip}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <aside className="rlf-honesty">{t.honestyLines[0]}</aside>
      <aside className="rlf-honesty">{t.honestyLines[1]}</aside>

      {activeStep && popover && (
        <div
          className={`fsa-popover is-${popover.side}`}
          role="dialog"
          aria-modal="true"
          aria-label={activeStep.label}
          onClick={(ev) => ev.stopPropagation()}
        >
          <div className="fsa-popover-head">
            <strong>{activeStep.label}</strong>
            <button
              ref={closerRef}
              type="button"
              className="fsa-popover-close"
              onClick={() => setPopover(null)}
              aria-label={t.closeLabel}
            >×</button>
          </div>
          <div className="fsa-popover-role">{activeStep.sub}</div>
          <ul className="fsa-popover-bullets">
            {activeStep.description.map((line, i) => (<li key={i}>{line}</li>))}
          </ul>
        </div>
      )}
    </div>
  );
}
