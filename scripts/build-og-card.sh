#!/usr/bin/env bash
# Render public/og-card.png from scripts/og-card.html via headless Chrome.
# R8 — Atlantic dark, Fraunces H1, bearing-lines motif.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
google-chrome --headless --no-sandbox --disable-gpu --hide-scrollbars \
  --window-size=1200,630 \
  --screenshot="$ROOT/public/og-card.png" \
  "file://$ROOT/scripts/og-card.html" >/dev/null 2>&1
echo "✓ public/og-card.png"
