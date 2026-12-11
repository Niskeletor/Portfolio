import DiagramShell from './DiagramShell';
import { fleetNodes, fleetEdges } from '../../data/fleet-iot';
import './diagram.css';

export default function FleetIoTPipeline() {
  return <DiagramShell diagramId="fleet-iot-pipeline" nodes={fleetNodes} edges={fleetEdges} />;
}
