import DiagramShell from './DiagramShell';
import { omniusNodes, omniusEdges } from '../../data/landsraad';
import './diagram.css';

export default function OmniusArchitecture() {
  return <DiagramShell diagramId="landsraad-omnius" nodes={omniusNodes} edges={omniusEdges} />;
}
