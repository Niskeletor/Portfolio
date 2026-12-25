import DiagramShell from './DiagramShell';
import { fleetNodes, fleetEdges } from '../../data/fleet-iot';
import { translateNodes, translateEdges, type Lang } from './translate';
import './diagram.css';

export default function FleetIoTPipeline({ lang = 'en' }: { lang?: Lang }) {
  return (
    <DiagramShell
      diagramId="fleet-iot-pipeline"
      nodes={translateNodes(fleetNodes, lang)}
      edges={translateEdges(fleetEdges, lang)}
    />
  );
}
