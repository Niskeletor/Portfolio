import DiagramShell from './DiagramShell';
import { aiAlertingNodes, aiAlertingEdges } from '../../data/ai-alerting';
import { translateNodes, translateEdges, type Lang } from './translate';
import './diagram.css';

export default function CredentialCountdown({ lang = 'en' }: { lang?: Lang }) {
  return (
    <DiagramShell
      diagramId="ai-alerting"
      nodes={translateNodes(aiAlertingNodes, lang)}
      edges={translateEdges(aiAlertingEdges, lang)}
    />
  );
}
