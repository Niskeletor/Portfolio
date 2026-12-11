// Deterministic node sizing shared by the build-time layout script
// (scripts/layout-diagrams.ts) and the client renderer (DiagramShell).
// Both sides MUST agree on width/height, otherwise ELK reserves space that
// the rendered node does not fill (or overflows). Keep it pure: no DOM.
//
// Widths are estimates from average glyph advance of the self-hosted fonts:
//   IBM Plex Sans 500 @13px ≈ 7.4px/char · @12px ≈ 6.9px/char
//   IBM Plex Mono 400 @10.5px = 0.6em = 6.3px/char (monospace, exact)
// The visual audit (scripts/ui-audit) fails if any label overflows its box.

export type MeasurableNode = {
  type?: string;
  data: { label: string; role?: string; variant?: string };
};

export type Size = { width: number; height: number };

const ceilTo = (n: number, step: number) => Math.ceil(n / step) * step;

export function measureNode(node: MeasurableNode): Size {
  const { label, role, variant } = node.data;

  if (variant === 'edge') {
    // pill: padding 12 + logo 16 + gap 8 + label + padding 12
    const w = 12 + 16 + 8 + label.length * 6.9 + 14;
    return { width: Math.max(120, ceilTo(w, 10)), height: 34 };
  }

  // card: border 2 + padding 20 + logo 16 + gap 8 + text + status dot 12
  const labelW = label.length * 7.4 + 14;
  const roleW = role ? role.length * 6.3 : 0;
  const w = 2 + 20 + 16 + 8 + Math.max(labelW, roleW) + 6;
  return { width: Math.max(170, ceilTo(w, 10)), height: role ? 52 : 38 };
}

// Edge labels are rendered in a mono pill (10px, padding 6px).
export function measureEdgeLabel(text: string): Size {
  return { width: ceilTo(text.length * 6 + 14, 2), height: 18 };
}
