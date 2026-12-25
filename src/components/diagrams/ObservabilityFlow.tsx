import DiagramShell from './DiagramShell';
import {
  landsraadObservabilityNodes, landsraadObservabilityEdges,
  prodRagObservabilityNodes, prodRagObservabilityEdges,
  type ObservabilityVariant,
} from '../../data/observability';
import { translateNodes, translateEdges, type Lang } from './translate';
import './diagram.css';

type Props = { variant?: ObservabilityVariant; lang?: Lang };

export default function ObservabilityFlow({ variant = 'landsraad', lang = 'en' }: Props) {
  const isRag = variant === 'production-rag';
  const nodes = isRag ? prodRagObservabilityNodes : landsraadObservabilityNodes;
  const edges = isRag ? prodRagObservabilityEdges : landsraadObservabilityEdges;
  return (
    <DiagramShell
      diagramId={isRag ? 'prod-rag-observability' : 'landsraad-observability'}
      nodes={translateNodes(nodes, lang)}
      edges={translateEdges(edges, lang)}
    />
  );
}
