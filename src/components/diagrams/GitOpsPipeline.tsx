import DiagramShell from './DiagramShell';
import { gitopsNodes, gitopsEdges } from '../../data/landsraad';
import { translateNodes, translateEdges, type Lang } from './translate';
import './diagram.css';

export default function GitOpsPipeline({ lang = 'en' }: { lang?: Lang }) {
  return (
    <DiagramShell
      diagramId="landsraad-gitops"
      nodes={translateNodes(gitopsNodes, lang)}
      edges={translateEdges(gitopsEdges, lang)}
    />
  );
}
