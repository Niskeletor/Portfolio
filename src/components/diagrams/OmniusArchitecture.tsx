import DiagramShell from './DiagramShell';
import { omniusNodes, omniusEdges } from '../../data/landsraad';
import { translateNodes, translateEdges, type Lang } from './translate';
import './diagram.css';

export default function OmniusArchitecture({ lang = 'en' }: { lang?: Lang }) {
  return (
    <DiagramShell
      diagramId="landsraad-omnius"
      nodes={translateNodes(omniusNodes, lang)}
      edges={translateEdges(omniusEdges, lang)}
    />
  );
}
