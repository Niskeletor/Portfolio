#!/usr/bin/env bash
# Build cv/CV.typ → public/cv.pdf using the bundled IBM Plex TTFs.
# Fetches Plex into cv/.fonts/ on first run (not committed).
set -euo pipefail

cd "$(dirname "$0")/.."

FONTDIR="cv/.fonts"
PLEX_SANS_URL="https://github.com/IBM/plex/releases/download/%40ibm%2Fplex-sans%401.3.6/ibm-plex-sans.zip"
PLEX_MONO_URL="https://github.com/IBM/plex/releases/download/%40ibm%2Fplex-mono%402.5.0/ibm-plex-mono.zip"

SANS_NEEDED=(IBMPlexSans-Regular.ttf IBMPlexSans-Medium.ttf IBMPlexSans-SemiBold.ttf IBMPlexSans-Bold.ttf IBMPlexSans-Italic.ttf IBMPlexSans-BoldItalic.ttf)
MONO_NEEDED=(IBMPlexMono-Regular.ttf IBMPlexMono-Medium.ttf IBMPlexMono-SemiBold.ttf)

mkdir -p "$FONTDIR"

missing=0
for f in "${SANS_NEEDED[@]}" "${MONO_NEEDED[@]}"; do
  [[ -f "$FONTDIR/$f" ]] || missing=1
done

if (( missing )); then
  echo "→ Fetching IBM Plex TTFs (one-time)…"
  tmp="$(mktemp -d)"
  trap 'rm -rf "$tmp"' EXIT
  curl -sfLo "$tmp/sans.zip" "$PLEX_SANS_URL"
  curl -sfLo "$tmp/mono.zip" "$PLEX_MONO_URL"
  unzip -oq "$tmp/sans.zip" -d "$tmp/sans"
  unzip -oq "$tmp/mono.zip" -d "$tmp/mono"
  for f in "${SANS_NEEDED[@]}"; do
    cp "$tmp/sans/ibm-plex-sans/fonts/complete/ttf/$f" "$FONTDIR/"
  done
  for f in "${MONO_NEEDED[@]}"; do
    cp "$tmp/mono/ibm-plex-mono/fonts/complete/ttf/$f" "$FONTDIR/"
  done
fi

if ! command -v typst >/dev/null 2>&1; then
  echo "typst not found in PATH; skipping CV rebuild (keeping committed PDF)."
  exit 0
fi

echo "→ Compiling cv/CV.typ → public/cv.pdf"
typst compile --font-path "$FONTDIR" cv/CV.typ public/cv.pdf
echo "✓ public/cv.pdf ($(du -h public/cv.pdf | cut -f1))"
