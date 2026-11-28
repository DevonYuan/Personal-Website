"""Export the baked RX7 line-art paths for the React site.

`build.py` bakes the traced paths into `about-me.html`. This script pulls those
paths back out into a small JSON file that `src/components/Rx7LineArt.tsx`
imports, so the mockup and the real site always share the same trace.

Usage:  python3 export_paths.py
"""

import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parents[1] / "src" / "data" / "rx7LineArt.json"

html = (HERE / "about-me.html").read_text()

base = re.search(r'<g class="ln base">(.*?)</g>', html, re.S)
if base is None:
    raise SystemExit("Could not find the base line-art group in about-me.html")

paths = re.findall(r'<path d="([^"]+)"', base.group(1))
if not paths:
    raise SystemExit("No paths found in the base line-art group")

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(paths, separators=(",", ":")))

print(f"Wrote {len(paths)} paths ({OUT.stat().st_size // 1024} KB) -> {OUT}")
