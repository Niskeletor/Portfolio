import DiagramShell from './DiagramShell';
import { observabilityNodes, observabilityEdges } from '../../data/landsraad';
import './diagram.css';

export default function ObservabilityFlow() {
  return <DiagramShell nodes={observabilityNodes} edges={observabilityEdges} />;
}
