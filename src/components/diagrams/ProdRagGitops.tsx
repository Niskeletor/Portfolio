import DiagramShell from './DiagramShell';
import { prodRagGitopsNodes, prodRagGitopsEdges } from '../../data/observability';
import { translateNodes, translateEdges, type Lang } from './translate';
import './diagram.css';

export default function ProdRagGitops({ lang = 'en' }: { lang?: Lang }) {
  return (
    <DiagramShell
      diagramId="prod-rag-gitops"
      nodes={translateNodes(prodRagGitopsNodes, lang)}
      edges={translateEdges(prodRagGitopsEdges, lang)}
    />
  );
}
