import DiagramShell from './DiagramShell';
import { gitopsNodes, gitopsEdges } from '../../data/landsraad';
import './diagram.css';

export default function GitOpsPipeline() {
  return <DiagramShell diagramId="landsraad-gitops" nodes={gitopsNodes} edges={gitopsEdges} />;
}
