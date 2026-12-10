import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { LandsraadNodeData } from '../../../data/landsraad';

// A vertical pressure-meter style tile. The headline sits next to a
// compact 5-tick bar; purpose is to make a single KPI (e.g. "2M+ samples /
// min") visible at a glance without a legend or an extra pill.
function GaugeNodeImpl({ data }: NodeProps<any>) {
  const d = data as LandsraadNodeData;
  return (
    <div className="rf-node rf-gauge">
      <Handle type="target" position={Position.Left} />
      <div className="rf-gauge-bar" aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>
      <div className="rf-body">
        <div className="rf-label">{d.label}</div>
        {d.role && <div className="rf-role">{d.role}</div>}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default memo(GaugeNodeImpl);
