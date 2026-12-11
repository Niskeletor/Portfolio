import { memo } from 'react';
import { BaseEdge, EdgeLabelRenderer, getSmoothStepPath, type EdgeProps } from '@xyflow/react';

// Renders the orthogonal route computed by ELK at build time
// (data.points, root coordinates). Corners are rounded; an arrowhead is drawn
// along the last segment so it inherits the edge colour from CSS.
// Without a precomputed route it falls back to React Flow's smooth step.

type Pt = [number, number];
type ElkEdgeData = {
  points?: Pt[];
  labelBox?: { x: number; y: number; width: number; height: number };
};

const RADIUS = 6;

function roundedPath(pts: Pt[]): string {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1];
    const [x, y] = pts[i];
    const [nx, ny] = pts[i + 1];
    const inLen = Math.hypot(x - px, y - py);
    const outLen = Math.hypot(nx - x, ny - y);
    const r = Math.min(RADIUS, inLen / 2, outLen / 2);
    if (r < 0.5) { d += ` L${x},${y}`; continue; }
    const ax = x - ((x - px) / inLen) * r;
    const ay = y - ((y - py) / inLen) * r;
    const bx = x + ((nx - x) / outLen) * r;
    const by = y + ((ny - y) / outLen) * r;
    d += ` L${ax},${ay} Q${x},${y} ${bx},${by}`;
  }
  const [lx, ly] = pts[pts.length - 1];
  return `${d} L${lx},${ly}`;
}

function arrowHead(pts: Pt[]): string {
  const [x1, y1] = pts[pts.length - 2];
  const [x2, y2] = pts[pts.length - 1];
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
  const size = 6;
  const bx = x2 - ux * size, by = y2 - uy * size;
  return `M${x2},${y2} L${bx - uy * size * 0.6},${by + ux * size * 0.6} L${bx + uy * size * 0.6},${by - ux * size * 0.6} Z`;
}

function ElkEdgeImpl(props: EdgeProps) {
  const { id, data, label, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition } = props;
  const d = (data ?? {}) as ElkEdgeData;

  let path: string;
  let arrow: string | null = null;
  let lx: number;
  let ly: number;

  if (d.points && d.points.length >= 2) {
    path = roundedPath(d.points);
    arrow = arrowHead(d.points);
    if (d.labelBox) {
      lx = d.labelBox.x + d.labelBox.width / 2;
      ly = d.labelBox.y + d.labelBox.height / 2;
    } else {
      const mid = Math.floor(d.points.length / 2);
      lx = (d.points[mid - 1][0] + d.points[mid][0]) / 2;
      ly = (d.points[mid - 1][1] + d.points[mid][1]) / 2;
    }
  } else {
    [path, lx, ly] = getSmoothStepPath({ sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition });
  }

  return (
    <>
      <BaseEdge id={id} path={path} />
      {arrow && <path className="rf-arrow" d={arrow} />}
      {label && (
        <EdgeLabelRenderer>
          <div
            className="rf-edge-label nodrag nopan"
            style={{ transform: `translate(-50%, -50%) translate(${lx}px, ${ly}px)` }}
          >
            {label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

export default memo(ElkEdgeImpl);
