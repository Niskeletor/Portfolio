import DiagramShell from './DiagramShell';
import { laLigaNodes, laLigaEdges } from '../../data/landsraad';
import { translateNodes, translateEdges, type Lang } from './translate';
import './diagram.css';

export default function LaLigaWorkaround({ lang = 'en' }: { lang?: Lang }) {
  return (
    <DiagramShell
      diagramId="landsraad-laliga"
      nodes={translateNodes(laLigaNodes, lang)}
      edges={translateEdges(laLigaEdges, lang)}
    />
  );
}
