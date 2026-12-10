import DiagramShell from './DiagramShell';
import {
  landsraadObservabilityNodes, landsraadObservabilityEdges,
  ozonaObservabilityNodes, ozonaObservabilityEdges,
  type ObservabilityVariant,
} from '../../data/observability';
import './diagram.css';

type Props = { variant?: ObservabilityVariant };

export default function ObservabilityFlow({ variant = 'landsraad' }: Props) {
  const nodes = variant === 'ozona' ? ozonaObservabilityNodes : landsraadObservabilityNodes;
  const edges = variant === 'ozona' ? ozonaObservabilityEdges : landsraadObservabilityEdges;
  return <DiagramShell nodes={nodes} edges={edges} />;
}
