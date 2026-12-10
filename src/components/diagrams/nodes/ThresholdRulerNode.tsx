import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';

// A single compound node that renders the 5 countdown thresholds as a
// physical ruler. Coloured prevention → neutral → escalation so the
// intervention curve reads without a legend.
const TICKS = [
  { id: 't-30', label: 'T-30', meaning: 'nudge · prevention', tone: 'primary' as const },
  { id: 't-15', label: 'T-15', meaning: 'reminder',           tone: 'primary' as const },
  { id: 't-7',  label: 'T-7',  meaning: 'attention',          tone: 'neutral' as const },
  { id: 't-0',  label: 'T-0',  meaning: 'expiry day',         tone: 'neutral' as const },
  { id: 't-3',  label: 'T+3',  meaning: 'escalation',         tone: 'accent'  as const },
];

function ThresholdRulerNodeImpl({ data: _data }: NodeProps<any>) {
  return (
    <div className="rf-node rf-ruler" role="group" aria-label="Countdown thresholds">
      <Handle type="target" position={Position.Left} />
      <div className="rf-ruler-head">countdown · daily Europe/Madrid</div>
      <ol className="rf-ruler-ticks">
        {TICKS.map(t => (
          <li key={t.id} className={`rf-tick rf-tick-${t.tone}`}>
            <span className="rf-tick-mark" aria-hidden="true" />
            <span className="rf-tick-label">{t.label}</span>
            <span className="rf-tick-meaning">{t.meaning}</span>
          </li>
        ))}
      </ol>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default memo(ThresholdRulerNodeImpl);
