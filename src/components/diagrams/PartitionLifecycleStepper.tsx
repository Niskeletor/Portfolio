import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { COPY, type Lang } from '../../data/fleet-partition-lifecycle';
import './diagram.css';

export default function PartitionLifecycleStepper({ lang = 'en' }: { lang?: Lang }) {
  const t = useMemo(() => COPY[lang], [lang]);
  const STEPS = t.steps;
  const HONESTY_LINES = t.honestyLines;
  const [idx, setIdx] = useState(0);
  const [isEntered, setIsEntered] = useState(true);
  const firstRunRef = useRef(true);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const prev = useCallback(() => setIdx((i) => (i > 0 ? i - 1 : i)), []);
  const next = useCallback(() => setIdx((i) => (i < STEPS.length - 1 ? i + 1 : i)), []);

  // Crossfade on step change — skipped on first mount (so hydration doesn't
  // flicker) and under prefers-reduced-motion.
  useEffect(() => {
    if (firstRunRef.current) {
      firstRunRef.current = false;
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setIsEntered(false);
    const r = requestAnimationFrame(() => setIsEntered(true));
    return () => cancelAnimationFrame(r);
  }, [idx]);

  const onTablistKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIdx = Math.min(idx + 1, STEPS.length - 1);
      setIdx(nextIdx);
      tabRefs.current[nextIdx]?.focus();
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIdx = Math.max(idx - 1, 0);
      setIdx(prevIdx);
      tabRefs.current[prevIdx]?.focus();
      return;
    }
    if (e.key === 'Home') {
      e.preventDefault();
      setIdx(0);
      tabRefs.current[0]?.focus();
      return;
    }
    if (e.key === 'End') {
      e.preventDefault();
      const last = STEPS.length - 1;
      setIdx(last);
      tabRefs.current[last]?.focus();
    }
  }, [idx]);

  return (
    <div className="plf-wrap">
      <div className="plf-head">
        <div
          className="plf-tablist"
          role="tablist"
          aria-label={t.tablistLabel}
          onKeyDown={onTablistKey}
        >
          {STEPS.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              type="button"
              role="tab"
              id={`plf-tab-${s.id}`}
              aria-selected={i === idx}
              aria-controls={`plf-panel-${s.id}`}
              tabIndex={i === idx ? 0 : -1}
              className={`plf-tab${i === idx ? ' is-active' : ''}`}
              onClick={() => setIdx(i)}
            >
              {s.index}
            </button>
          ))}
        </div>
        <div className="plf-counter" aria-live="polite">
          {t.stepCounter(idx + 1, STEPS.length)}
        </div>
      </div>

      {/* All panels render so every title / narration ends up in the static
          HTML (SEO + grep). CSS hides the inactive ones; the active one
          crossfades in via .is-entered. */}
      <div className="plf-stage">
        {STEPS.map((step, i) => {
          const visible = i === idx;
          return (
            <div
              key={step.id}
              id={`plf-panel-${step.id}`}
              role="tabpanel"
              aria-labelledby={`plf-tab-${step.id}`}
              hidden={!visible}
              aria-hidden={!visible}
              className={`plf-panel${visible ? ' is-visible' : ''}${visible && isEntered ? ' is-entered' : ''}`}
            >
              <h3 className="plf-title">{step.title}</h3>

              <div className="plf-bar" aria-hidden="true">
                {step.segments.map((seg, j) => (
                  <div
                    key={j}
                    className={`plf-seg plf-seg--${seg.kind}`}
                    style={{ flexBasis: `${seg.widthPct}%` }}
                  >
                    <span className="plf-seg-label">{seg.label}</span>
                  </div>
                ))}
              </div>

              <ul className="plf-bar-legend" aria-label={t.partitionLayoutLabel}>
                {step.segments.map((seg, j) => (
                  <li key={j}>
                    <span className={`plf-swatch plf-seg--${seg.kind}`} aria-hidden="true" />
                    {seg.label}
                  </li>
                ))}
              </ul>

              <p className="plf-narration">{step.narration}</p>
            </div>
          );
        })}
      </div>

      <div className="plf-controls">
        <button
          type="button"
          className="plf-btn"
          onClick={prev}
          disabled={idx === 0}
          aria-label={t.previousAriaLabel}
        >
          {t.previousLabel}
        </button>
        <button
          type="button"
          className="plf-btn"
          onClick={next}
          disabled={idx === STEPS.length - 1}
          aria-label={t.nextAriaLabel}
        >
          {t.nextLabel}
        </button>
      </div>

      <aside className="rlf-honesty">{HONESTY_LINES[0]}</aside>
      <aside className="rlf-honesty">{HONESTY_LINES[1]}</aside>
    </div>
  );
}
