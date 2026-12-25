import DiagramShell from './DiagramShell';
import { prodRagGitopsNodes, prodRagGitopsEdges } from '../../data/observability';
import './diagram.css';

export default function ProdRagGitops() {
  return (
    <DiagramShell
      diagramId="prod-rag-gitops"
      nodes={prodRagGitopsNodes}
      edges={prodRagGitopsEdges}
    />
  );
}
