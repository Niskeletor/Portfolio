import DiagramShell from './DiagramShell';
import { laLigaNodes, laLigaEdges } from '../../data/landsraad';
import './diagram.css';

export default function LaLigaWorkaround() {
  return <DiagramShell nodes={laLigaNodes} edges={laLigaEdges} />;
}
