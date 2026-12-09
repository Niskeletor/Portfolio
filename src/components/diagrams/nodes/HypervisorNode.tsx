import { memo } from 'react';
import type { NodeProps } from '@xyflow/react';
import type { LandsraadNodeData } from '../../../data/landsraad';

function HypervisorNodeImpl({ data }: NodeProps<any>) {
  const d = data as LandsraadNodeData;
  const isDormant = d.status === 'dormant';
  return (
    <div className={`rf-hypervisor ${isDormant ? 'is-dormant' : ''}`}>
      <div className="rf-rack-plate">{d.rackPlate ?? d.label}</div>
      {d.spof && <div className="rf-spof" aria-label="single point of failure">SPOF · deliberate</div>}
    </div>
  );
}

export default memo(HypervisorNodeImpl);
