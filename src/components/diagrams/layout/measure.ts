// Deterministic node sizing shared by the build-time layout script
// (scripts/layout-diagrams.ts) and the client renderer (DiagramShell).
// Both sides MUST agree on width/height, otherwise ELK reserves space that
// the rendered node does not fill (or overflows). Keep it pure: no DOM.
//
// Glyph widths measured in Chromium on the self-hosted fonts:
//   IBM Plex Sans 500 @13px: label chars vary a lot with caps/lower/punct;
//     7.8 px/char is a safe upper bound (observed 7.9–10.1 depending on text).
//   IBM Plex Mono 400 @10.5px with letter-spacing 0.01em: 7.1 px/char.
// Chrome around the body: border 2 + padL 10 + logo 16 + gap 8 + padR 10 = 46.
// Label also carries a status dot (6 width + 6 margin = 12 px). A 4 px
// cushion on both label and role buys exactly one glyph of headroom.
// The visual audit fails on any clipped label/role.

export type MeasurableNode = {
  type?: string;
  data: { label: string; role?: string; variant?: string };
};

export type Size = { width: number; height: number };

const ceilTo = (n: number, step: number) => Math.ceil(n / step) * step;

export function measureNode(node: MeasurableNode): Size {
  const { label, role, variant } = node.data;

  // The threshold ruler is a compound node: a mono header (~14 px) plus
  // a 5-column grid of ticks. Each tick has a 2 px top border, 6 px pad,
  // an 8 px mark, a 12 px label and a two-line 9.5 px/1.2 meaning — ~68
  // px tall. Shell padding is 10 px + 10 px plus an 8 px header gap.
  // Measured content height at 375 and 1440 px is 147 px; a 16 px
  // cushion gives one glyph of headroom. Minimum width matches the
  // CSS min-width (420 px) so ELK never squeezes the grid.
  if (node.type === 'ruler') {
    return { width: 420, height: 163 };
  }

  if (variant === 'edge') {
    // pill: padL 12 + logo 16 + gap 8 + label + padR 14. Same glyph rate
    // as the card label — safe upper bound for IBM Plex Sans @12px.
    const w = 12 + 16 + 8 + label.length * 7.8 + 14;
    return { width: Math.max(120, ceilTo(w, 10)), height: 34 };
  }

  // The CRT gate replaces the 16 px logo with a 28 px scanline svg and
  // puts the "linked" LED in absolute top-right (no flow cost). No status
  // dot either. Chrome = border 2 + padL 10 + wave 28 + gap 8 + padR 10.
  if (node.type === 'crt-gate') {
    const labelW = label.length * 7.8 + 4;
    const roleW = role ? role.length * 7.2 + 4 : 0;
    const w = 58 + Math.max(labelW, roleW);
    return { width: Math.max(170, ceilTo(w, 10)), height: role ? 52 : 38 };
  }

  const labelW = label.length * 7.8 + 12 + 4;
  const roleW = role ? role.length * 7.2 + 4 : 0;
  const bodyW = Math.max(labelW, roleW);
  const w = 46 + bodyW;
  return { width: Math.max(170, ceilTo(w, 10)), height: role ? 52 : 38 };
}

// Nodes not yet migrated (gauge, ruler) keep their legacy hand-positioned
// layout. Add their cases here when they move to ELK.

// Edge labels are rendered in a mono pill (10px, padding 6px).
export function measureEdgeLabel(text: string): Size {
  return { width: ceilTo(text.length * 6 + 14, 2), height: 18 };
}
