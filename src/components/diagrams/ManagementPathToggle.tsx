import { useState } from 'react';
import {
  COMMON_RESULT,
  HONESTY_LINE,
  ORCHESTRATOR,
  PATH_DATA,
  PLACEHOLDER,
  type PathState,
} from '../../data/fleet-management-paths';
import './diagram.css';

type State = PathState | null;

export default function ManagementPathToggle() {
  const [state, setState] = useState<State>(null);

  return (
    <div className="mpt-wrap">
      <div className="mpt-control" role="tablist" aria-label="Device enrolment state">
        {(['wg', 'carrier'] as PathState[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={state === key}
            className={`mpt-tab is-${key}${state === key ? ' is-active' : ''}`}
            onClick={() => setState(key)}
          >
            {PATH_DATA[key].tabLabel}
          </button>
        ))}
      </div>

      {!state && <p className="mpt-placeholder">{PLACEHOLDER}</p>}

      {/* Both panels render so their copy ends up in the static HTML
          (SEO + grep). CSS hides the inactive one. */}
      {(['wg', 'carrier'] as PathState[]).map((key) => {
        const d = PATH_DATA[key];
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
                  <div className="mpt-node-label">{ORCHESTRATOR.label}</div>
                  {ORCHESTRATOR.role && <div className="mpt-node-role">{ORCHESTRATOR.role}</div>}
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
        <div className="mpt-common-label">Common result</div>
        <ul className="mpt-chips">
          {COMMON_RESULT.map((chip) => (
            <li key={chip} className="mpt-chip">{chip}</li>
          ))}
        </ul>
      </div>

      <p className="mpt-honesty">{HONESTY_LINE}</p>
    </div>
  );
}
