import {
  BRANCH_LABEL,
  CUT_AT_INDEX,
  CUT_LINE,
  EXCLUDED,
  GATE,
  PASS_STEPS,
  type Lang,
  type LifecycleStep,
} from '../../data/fleet-reinstall-lifecycle';
import './diagram.css';

type Props = { lang?: Lang };

export default function ReinstallLifecycleFlow({ lang = 'en' }: Props) {
  const label = (s: LifecycleStep) => (lang === 'es' ? s.labelEs : s.labelEn);
  const cutLine = lang === 'es' ? CUT_LINE.es : CUT_LINE.en;
  const branchLabel = lang === 'es' ? BRANCH_LABEL.es : BRANCH_LABEL.en;

  function nodeButton(step: LifecycleStep, extraClass = ''): JSX.Element {
    return (
      <div className={`rlf-node ${extraClass}`} aria-label={label(step)}>
        <div className="rlf-node-idx" aria-hidden="true">{step.index}</div>
        <div className="rlf-node-body">
          <div className="rlf-node-label">{label(step)}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="rlf-wrap">
      <div className="rlf-tree">
        {/* Row 1: gate on the left, branch on the right. */}
        <div className="rlf-gate-row">
          <div className="rlf-gate-col">
            {nodeButton(GATE, 'is-gate')}
          </div>
          <div className="rlf-fail-col">
            <div className="rlf-edge-label is-fail" aria-hidden="true">{branchLabel}</div>
            {nodeButton(EXCLUDED, 'is-excluded')}
          </div>
        </div>

        {/* Pass branch — a cut line sits above the first irreversible step. */}
        <div className="rlf-pass">
          {PASS_STEPS.map((step, i) => (
            <div key={step.id} className="rlf-step">
              {i === CUT_AT_INDEX && (
                <div className="rlf-cut" role="separator" aria-label={cutLine}>
                  <span className="rlf-cut-line" aria-hidden="true" />
                  <span className="rlf-cut-text">{cutLine}</span>
                  <span className="rlf-cut-line" aria-hidden="true" />
                </div>
              )}
              {i > 0 && i !== CUT_AT_INDEX && <div className="rlf-arrow is-slate" aria-hidden="true" />}
              {nodeButton(step)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
