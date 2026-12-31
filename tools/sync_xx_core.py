#!/usr/bin/env python3
"""Sync canonical shared/xx_core.js and shared/xx_core.css to all 6 sibling museums
and verify sw.js / app.js dual-cache constant consistency.

Usage:
  python3 tools/sync_xx_core.py <suite_dir>          # sync to sibling repos
  python3 tools/sync_xx_core.py <suite_dir> --check  # verify zero drift across all 6 repos
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SHARED = ROOT / "shared"
FILES = ("xx_core.js", "xx_core.css")
MUSEUMS = (
    "xiangxiang-3to6",
    "xiangxiang-encyclopedia",
    "xiangxiang-atlas",
    "xiangxiang-art-music",
    "xiangxiang-culture-time",
    "xiangxiang-city-life",
)

SHELL_RE = re.compile(r'const\s+SHELL_CACHE\s*=\s*"([^"]+)"')
MEDIA_RE = re.compile(r'const\s+MEDIA_CACHE\s*=\s*"([^"]+)"')


def check_cache_alignment(repo_dir: Path) -> list[str]:
    issues: list[str] = []
    sw = repo_dir / "playground" / "sw.js"
    app = repo_dir / "playground" / "app.js"
    if not sw.is_file() or not app.is_file():
        return [f"{repo_dir.name}: missing playground/sw.js or playground/app.js"]
    sw_txt = sw.read_text(encoding="utf-8")
    app_txt = app.read_text(encoding="utf-8")
    sw_shell = SHELL_RE.search(sw_txt)
    sw_media = MEDIA_RE.search(sw_txt)
    app_shell = SHELL_RE.search(app_txt)
    app_media = MEDIA_RE.search(app_txt)
    if not (sw_shell and sw_media):
        issues.append(f"{repo_dir.name}: sw.js must define SHELL_CACHE and MEDIA_CACHE")
    if not (app_shell and app_media):
        issues.append(
            f"{repo_dir.name}: app.js must define SHELL_CACHE and MEDIA_CACHE"
        )
    if sw_shell and app_shell and sw_shell.group(1) != app_shell.group(1):
        issues.append(
            f"{repo_dir.name}: SHELL_CACHE mismatch sw={sw_shell.group(1)} app={app_shell.group(1)}"
        )
    if sw_media and app_media and sw_media.group(1) != app_media.group(1):
        issues.append(
            f"{repo_dir.name}: MEDIA_CACHE mismatch sw={sw_media.group(1)} app={app_media.group(1)}"
        )
    if "/playground/audio/" not in sw_txt:
        issues.append(f"{repo_dir.name}: sw.js missing /playground/audio/ media route")
    return issues


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "suite_dir", type=Path, help="Parent directory containing sibling repos"
    )
    parser.add_argument(
        "--check", action="store_true", help="Exit 1 if any drift is found"
    )
    args = parser.parse_args(argv)

    suite = args.suite_dir.resolve()
    issues: list[str] = []
    synced = 0

    for name in MUSEUMS:
        repo_dir = suite / name
        if not repo_dir.is_dir():
            issues.append(f"{name}: sibling repo not found under {suite}")
            continue
        for fname in FILES:
            src = SHARED / fname
            dst = repo_dir / "playground" / fname
            src_bytes = src.read_bytes()
            if args.check:
                if not dst.is_file() or dst.read_bytes() != src_bytes:
                    issues.append(
                        f"{name}/playground/{fname}: drifted from xiangxiang/shared/"
                    )
            else:
                if not dst.is_file() or dst.read_bytes() != src_bytes:
                    dst.write_bytes(src_bytes)
                    synced += 1
        if args.check:
            issues.extend(check_cache_alignment(repo_dir))

    if issues:
        for msg in issues:
            print(f"ERROR: {msg}", file=sys.stderr)
        return 1
    if args.check:
        print(f"OK: all {len(MUSEUMS)} museums synced with xx_core and cache-aligned")
    else:
        print(f"OK: synced {synced} file(s) across {len(MUSEUMS)} museums")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
