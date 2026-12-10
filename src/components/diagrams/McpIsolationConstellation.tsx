import DiagramShell from './DiagramShell';
import { mcpNodes, mcpEdges, BARRIER_COLUMNS } from '../../data/mcp-workflow';
import './diagram.css';

// Vertical dashed barriers sit on top of the diagram shell as overlays.
// The absence of edges that cross them IS the message of this diagram.
export default function McpIsolationConstellation() {
  return (
    <div className="rf-mcp-wrap" style={{ position: 'relative', width: '100%', height: '100%' }}>
      <DiagramShell nodes={mcpNodes} edges={mcpEdges} />
      {BARRIER_COLUMNS.map((col, i) => (
        <div
          key={i}
          className="rf-barrier"
          style={{ left: `${(100 / 2) * col}%` }}
        >
          <span className="rf-barrier-label">No cross-client traffic</span>
        </div>
      ))}
    </div>
  );
}
