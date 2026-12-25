import { useMemo, useState } from 'react';
import { COPY, type Lang, type PathState } from '../../data/fleet-management-paths';
import './diagram.css';

type State = PathState | null;

export default function ManagementPathToggle({ lang = 'en' }: { lang?: Lang }) {
  const t = useMemo(() => COPY[lang], [lang]);
  const [state, setState] = useState<State>(null);

  return (
    <div className="mpt-wrap">
      <div className="mpt-control" role="tablist" aria-label={t.tablistLabel}>
        {(['wg', 'carrier'] as PathState[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={state === key}
            className={`mpt-tab is-${key}${state === key ? ' is-active' : ''}`}
            onClick={() => setState(key)}
          >
            {t.paths[key].tabLabel}
          </button>
        ))}
      </div>

      {!state && <p className="mpt-placeholder">{t.placeholder}</p>}

      {/* Both panels render so their copy ends up in the static HTML
          (SEO + grep). CSS hides the inactive one. */}
      {(['wg', 'carrier'] as PathState[]).map((key) => {
        const d = t.paths[key];
        const visible = state === key;
        return (
          <div
            key={key}
            className={`mpt-panel is-${key}${visible ? ' is-visible' : ''}`}
            role="tabpanel"
            hidden={!visible}
            aria-hidden={!visible}
          >
            <ol className="mpt-chain" aria-label={d.caption}>
              <li className="mpt-step is-start">
                <div className="mpt-node">
                  <div className="mpt-node-label">{t.orchestrator.label}</div>
                  {t.orchestrator.role && <div className="mpt-node-role">{t.orchestrator.role}</div>}
                </div>
              </li>
              {d.chain.map((step, i) => (
                <li key={i} className="mpt-step">
                  <div className="mpt-arrow" aria-hidden="true" />
                  <div className="mpt-node">
                    <div className="mpt-node-label">{step.label}</div>
                    {step.role && <div className="mpt-node-role">{step.role}</div>}
                  </div>
                </li>
              ))}
            </ol>

            <div className={`mpt-caption is-${key}`} role="status">{d.caption}</div>
            <p className="mpt-narration">{d.narration}</p>
          </div>
        );
      })}

      <div className="mpt-common">
        <div className="mpt-common-label">{t.commonResultLabel}</div>
        <ul className="mpt-chips">
          {t.commonResult.map((chip) => (
            <li key={chip} className="mpt-chip">{chip}</li>
          ))}
        </ul>
      </div>

      <p className="mpt-honesty">{t.honestyLine}</p>
    </div>
  );
}
