import DiagramShell from './DiagramShell';
import { topologyNodes, topologyEdges } from '../../data/landsraad';
import { translateNodes, translateEdges, type Lang } from './translate';
import './diagram.css';

export default function LandsraadTopology({ lang = 'en' }: { lang?: Lang }) {
  return (
    <DiagramShell
      diagramId="landsraad-topology"
      nodes={translateNodes(topologyNodes, lang)}
      edges={translateEdges(topologyEdges, lang)}
    />
  );
}
