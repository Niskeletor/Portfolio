#!/usr/bin/env python3
"""Render the 1200×630 OpenGraph card to public/og-image.png.

Design: Atlantic Infrastructure palette on slate, Plex Sans + Mono,
sea-green accent bar under the name and sea-green domain in the corner.
Uses cv/.fonts/ (fetched by scripts/build-cv.sh on demand).
"""
from __future__ import annotations

import os
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTDIR = ROOT / "cv" / ".fonts"
OUT = ROOT / "public" / "og-image.png"

SANS_SEMIBOLD = FONTDIR / "IBMPlexSans-SemiBold.ttf"
SANS_REGULAR = FONTDIR / "IBMPlexSans-Regular.ttf"
MONO_REGULAR = FONTDIR / "IBMPlexMono-Regular.ttf"

BG = (17, 22, 26)             # #11161A slate
FG = (226, 232, 230)          # #E2E8E6 foreground
MUTED = (167, 183, 185)       # #A7B7B9 muted
PRIMARY = (92, 182, 167)      # #5CB6A7 sea-green

W, H = 1200, 630
LEFT = 96
TOP = 180


def require_fonts() -> None:
    missing = [p for p in (SANS_SEMIBOLD, SANS_REGULAR, MONO_REGULAR) if not p.exists()]
    if missing:
        print(
            "Missing fonts under cv/.fonts/:\n  "
            + "\n  ".join(str(m) for m in missing)
            + "\nRun `bash scripts/build-cv.sh` first to fetch them.",
            file=sys.stderr,
        )
        sys.exit(1)


def main() -> None:
    require_fonts()
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)

    f_name = ImageFont.truetype(str(SANS_SEMIBOLD), 84)
    f_role = ImageFont.truetype(str(SANS_REGULAR), 40)
    f_tag = ImageFont.truetype(str(SANS_REGULAR), 28)
    f_dom = ImageFont.truetype(str(MONO_REGULAR), 24)

    # Line 1 — name
    d.text((LEFT, TOP), "Pablo Nistal", font=f_name, fill=FG)

    # Accent bar directly under the name
    bar_y = TOP + 84 + 20
    d.rectangle([LEFT, bar_y, LEFT + 160, bar_y + 6], fill=PRIMARY)

    # Line 2 — role
    role_y = bar_y + 6 + 32
    d.text((LEFT, role_y), "DevOps & SRE Engineer", font=f_role, fill=MUTED)

    # Line 3 — tagline
    tag_y = role_y + 40 + 14
    d.text(
        (LEFT, tag_y),
        "Kubernetes · Observability · MCP / AI-agent infrastructure",
        font=f_tag,
        fill=MUTED,
    )

    # Bottom-right — domain
    domain = "nistall.dev"
    bbox = d.textbbox((0, 0), domain, font=f_dom)
    dw, dh = bbox[2] - bbox[0], bbox[3] - bbox[1]
    d.text((W - 48 - dw - bbox[0], H - 48 - dh - bbox[1]), domain, font=f_dom, fill=PRIMARY)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, format="PNG", optimize=True)
    print(f"✓ {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KiB)")


if __name__ == "__main__":
    main()
