import { SNAPSHOTS, type DiskSegment, type Lang, type PartitionSnapshot } from '../../data/fleet-partition-lifecycle';
import './diagram.css';

type Props = { lang?: Lang };

export default function PartitionLifecycleStepper({ lang = 'en' }: Props) {
  const pickTitle = (s: PartitionSnapshot) => (lang === 'es' ? s.titleEs : s.titleEn);
  const pickSeg = (s: DiskSegment) => (lang === 'es' ? s.labelEs : s.labelEn);

  return (
    <div className="plf-wrap">
      <div className="plf-stack">
        {SNAPSHOTS.map((snap) => (
          <div key={snap.id} className="plf-row">
            <div className="plf-row-title">{pickTitle(snap)}</div>
            <div className="plf-bar" aria-hidden="true">
              {snap.segments.map((seg, j) => (
                <div
                  key={j}
                  className={`plf-seg plf-seg--${seg.kind}`}
                  style={{ flexBasis: `${seg.widthPct}%` }}
                >
                  <span className="plf-seg-label">{pickSeg(seg)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
