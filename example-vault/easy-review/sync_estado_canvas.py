#!/usr/bin/env python3
"""Refresh Easy-Review.canvas text-node icons from obs/*.md EstadoRevision."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CANVAS = ROOT / "Easy-Review.canvas"
OBS = ROOT.parent / "obs"

ICON = {
    "pendiente": "⏳",
    "acepto": "✅",
    "rechazo": "❌",
    "matizo": "🩹",
    "pospongo": "⏸️",
}

def read_estado(md: Path) -> str:
    text = md.read_text(encoding="utf-8")
    m = re.search(r"^EstadoRevision:\s*[\"']?([^\s\"'#]+)", text, re.M)
    if not m:
        return "pendiente"
    val = m.group(1).strip()
    # allow legacy #estado/acepto
    val = val.split("/")[-1]
    return val if val in ICON else "pendiente"

def patch_text(text: str, icon: str, estado: str) -> str:
    text = re.sub(r"^[⏳✅❌🩹⏸️]\s*", icon + " ", text, count=1, flags=re.M)
    text = re.sub(
        r"\*\*Estado\*\*\s*[⏳✅❌🩹⏸️]?\s*`[^`]+`",
        f"**Estado** {icon} `{estado}`",
        text,
        count=1,
    )
    return text

def main() -> None:
    data = json.loads(CANVAS.read_text(encoding="utf-8"))
    estados = {p.stem: read_estado(p) for p in OBS.glob("*.md")}
    n = 0
    for node in data.get("nodes", []):
        if node.get("type") != "text":
            continue
        oid = node["id"]
        if oid not in estados:
            continue
        est = estados[oid]
        icon = ICON[est]
        node["text"] = patch_text(node.get("text", ""), icon, est)
        n += 1
    CANVAS.write_text(json.dumps(data, ensure_ascii=False, indent="\t") + "\n", encoding="utf-8")
    print(f"updated {n} nodes from {len(estados)} fichas")

if __name__ == "__main__":
    main()
