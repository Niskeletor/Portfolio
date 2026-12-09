import DiagramShell from './DiagramShell';
import { topologyNodes, topologyEdges } from '../../data/landsraad';
import './diagram.css';

export default function LandsraadTopology() {
  return <DiagramShell nodes={topologyNodes} edges={topologyEdges} />;
}
