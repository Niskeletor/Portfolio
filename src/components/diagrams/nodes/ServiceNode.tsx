import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { LOGOS } from '../logos';
import type { LandsraadNodeData } from '../../../data/landsraad';

function ServiceNodeImpl({ data }: NodeProps<any>) {
  const d = data as LandsraadNodeData;
  const logoPath = d.logo ? LOGOS[d.logo] : undefined;
  const isDormant = d.status === 'dormant';
  const isDegraded = d.status === 'degraded';
  const isEdge = d.variant === 'edge';

  return (
    <div className={`rf-node ${isEdge ? 'rf-edge-node' : ''} ${isDormant ? 'is-dormant' : ''} ${isDegraded ? 'is-degraded' : ''}`}
         title={d.role ? `${d.label} — ${d.role}` : d.label}>
      <Handle type="target" position={Position.Left} />
      {logoPath && (
        <svg className="rf-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={logoPath} />
        </svg>
      )}
      <div className="rf-body">
        <div className="rf-label">
          {d.label}
          {!isEdge && <span className="rf-status" aria-hidden="true" />}
        </div>
        {d.role && <div className="rf-role">{d.role}</div>}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default memo(ServiceNodeImpl);
