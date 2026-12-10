import DiagramShell from './DiagramShell';
import { aiAlertingNodes, aiAlertingEdges } from '../../data/ai-alerting';
import './diagram.css';

export default function CredentialCountdown() {
  return <DiagramShell nodes={aiAlertingNodes} edges={aiAlertingEdges} />;
}
