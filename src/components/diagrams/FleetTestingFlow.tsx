import DiagramShell from './DiagramShell';
import {
  fleetTestingEdgesEn,
  fleetTestingEdgesEs,
  fleetTestingNodesEn,
  fleetTestingNodesEs,
} from '../../data/fleet-testing-flow';
import './diagram.css';

type Props = { lang?: 'en' | 'es' };

export default function FleetTestingFlow({ lang = 'en' }: Props) {
  const isEs = lang === 'es';
  return (
    <DiagramShell
      diagramId={isEs ? 'fleet-testing-flow-es' : 'fleet-testing-flow-en'}
      nodes={isEs ? fleetTestingNodesEs : fleetTestingNodesEn}
      edges={isEs ? fleetTestingEdgesEs : fleetTestingEdgesEn}
    />
  );
}
