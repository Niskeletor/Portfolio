import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { LandsraadNodeData } from '../../../data/landsraad';

// The CI boot-test gate. Amber border + scanline overlay + a small green
// "linked" LED in the top-right. One per diagram — this is the memorable
// node for the Fleet IoT story.
function CrtGateNodeImpl({ data }: NodeProps<any>) {
  const d = data as LandsraadNodeData;
  return (
    <div className="rf-node rf-crt-gate">
      <Handle type="target" position={Position.Left} />
      <span className="rf-crt-led" aria-hidden="true" />
      <svg className="rf-crt-wave" viewBox="0 0 32 16" aria-hidden="true">
        <polyline points="0,8 4,8 6,2 10,14 14,8 18,8 20,4 24,12 28,8 32,8"
                  fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <div className="rf-body">
        <div className="rf-label">{d.label}</div>
        {d.role && <div className="rf-role">{d.role}</div>}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default memo(CrtGateNodeImpl);
