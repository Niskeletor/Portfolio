import DiagramShell from './DiagramShell';
import {
  landsraadObservabilityNodes, landsraadObservabilityEdges,
  prodRagObservabilityNodes, prodRagObservabilityEdges,
  type ObservabilityVariant,
} from '../../data/observability';
import './diagram.css';

type Props = { variant?: ObservabilityVariant };

export default function ObservabilityFlow({ variant = 'landsraad' }: Props) {
  const isRag = variant === 'production-rag';
  const nodes = isRag ? prodRagObservabilityNodes : landsraadObservabilityNodes;
  const edges = isRag ? prodRagObservabilityEdges : landsraadObservabilityEdges;
  return <DiagramShell diagramId={isRag ? 'prod-rag-observability' : 'landsraad-observability'} nodes={nodes} edges={edges} />;
}
