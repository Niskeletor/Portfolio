import {
  BRANDED_ARIA,
  BRANDED_CAPTION,
  LOGO_PLACEHOLDER,
  NARRATION,
  PROGRESS_LABEL,
  PROGRESS_PERCENT,
  STANDARD_ARIA,
  STANDARD_CAPTION,
  STANDARD_LINES,
} from '../../data/fleet-install-display';
import './diagram.css';

export default function InstallDisplayComparison() {
  return (
    <div className="idc-wrap">
      <div className="idc-panels">
        <figure className="idc-col">
          <div className="idc-head">Standard</div>
          <div className="idc-screen idc-screen--standard" role="img" aria-label={STANDARD_ARIA}>
            <pre className="idc-term" aria-hidden="true">
              {STANDARD_LINES.map((line, i) => {
                const m = line.match(/^(\[ OK \])(\s*)(.*)$/);
                if (!m) {
                  return <div key={i} className="idc-term-line">{line}</div>;
                }
                return (
                  <div key={i} className="idc-term-line">
                    <span className="idc-ok">{m[1]}</span>{m[2]}{m[3]}
                  </div>
                );
              })}
            </pre>
          </div>
          <figcaption className="idc-caption">{STANDARD_CAPTION}</figcaption>
        </figure>

        <figure className="idc-col">
          <div className="idc-head">Branded</div>
          <div className="idc-screen idc-screen--branded" role="img" aria-label={BRANDED_ARIA}>
            <div className="idc-brand">
              <div className="idc-logo" aria-hidden="true">
                <span className="idc-logo-text">{LOGO_PLACEHOLDER}</span>
              </div>
              <div
                className="idc-progress"
                role="progressbar"
                aria-valuenow={PROGRESS_PERCENT}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={PROGRESS_LABEL}
              >
                <div className="idc-progress-fill" style={{ width: `${PROGRESS_PERCENT}%` }} />
              </div>
              <div className="idc-progress-label">{PROGRESS_LABEL}</div>
            </div>
          </div>
          <figcaption className="idc-caption">{BRANDED_CAPTION}</figcaption>
        </figure>
      </div>

      <div className="idc-narration">
        <p>{NARRATION[0]}</p>
        <p>{NARRATION[1]}</p>
        <p className="idc-narration-note">{NARRATION[2]}</p>
      </div>
    </div>
  );
}
