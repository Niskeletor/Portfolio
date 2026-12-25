import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { Lang } from '../translate';

// A single compound node that renders the 5 countdown thresholds as a
// physical ruler. Coloured prevention → neutral → escalation so the
// intervention curve reads without a legend. The threshold codes (T-30,
// T-15, T-7, T-0, T+3) are identifiers — they stay verbatim across
// languages. The descriptor underneath each tick is prose, so it
// translates.
type Tone = 'primary' | 'neutral' | 'accent';
type Tick = { id: string; label: string; meaning: string; tone: Tone };

const TICKS_EN: Tick[] = [
  { id: 't-30', label: 'T-30', meaning: 'nudge · prevention', tone: 'primary' },
  { id: 't-15', label: 'T-15', meaning: 'reminder',           tone: 'primary' },
  { id: 't-7',  label: 'T-7',  meaning: 'attention',          tone: 'neutral' },
  { id: 't-0',  label: 'T-0',  meaning: 'expiry day',         tone: 'neutral' },
  { id: 't-3',  label: 'T+3',  meaning: 'escalation',         tone: 'accent'  },
];

const TICKS_ES: Tick[] = [
  { id: 't-30', label: 'T-30', meaning: 'aviso · prevención', tone: 'primary' },
  { id: 't-15', label: 'T-15', meaning: 'recordatorio',       tone: 'primary' },
  { id: 't-7',  label: 'T-7',  meaning: 'atención',           tone: 'neutral' },
  { id: 't-0',  label: 'T-0',  meaning: 'día de expiración',  tone: 'neutral' },
  { id: 't-3',  label: 'T+3',  meaning: 'escalado',           tone: 'accent'  },
];

const HEAD: Record<Lang, string> = {
  en: 'countdown · daily Europe/Madrid',
  es: 'countdown · diario Europe/Madrid',
};

const ARIA: Record<Lang, string> = {
  en: 'Countdown thresholds',
  es: 'Umbrales del countdown',
};

function ThresholdRulerNodeImpl({ data }: NodeProps<any>) {
  const lang: Lang = data?.lang === 'es' ? 'es' : 'en';
  const ticks = lang === 'es' ? TICKS_ES : TICKS_EN;
  return (
    <div className="rf-node rf-ruler" role="group" aria-label={ARIA[lang]}>
      <Handle type="target" position={Position.Left} />
      <div className="rf-ruler-head">{HEAD[lang]}</div>
      <ol className="rf-ruler-ticks">
        {ticks.map(t => (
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
