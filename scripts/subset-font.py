#!/usr/bin/env python3
"""Subset jf-openhuninn to glyphs actually used in src/, then emit woff2.

Rerun after adding Chinese content: pnpm subset-font
(missing glyphs fall back to another font and look clearly different)

Pipeline: fontTools subset → TTF → woff2_compress (the system fontTools has no
brotli, so homebrew woff2_compress does the last step)
"""
import glob
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC_FONT = ROOT / "src/assets/fonts/jf-openhuninn-2.1.ttf"
OUT_TTF = ROOT / "src/assets/fonts/jf-openhuninn-2.1.subset.ttf"
OUT_WOFF2 = ROOT / "src/assets/fonts/jf-openhuninn-2.1.subset.woff2"

# Only source and data the site renders, not node_modules or .next
SCAN_PATTERNS = ["src/**/*.tsx", "src/**/*.ts", "src/**/*.css", "src/**/*.json", "src/**/*.md"]

# Always kept: Latin, punctuation, Bopomofo, CJK punctuation and full-width forms,
# since future content is likely to use them and they cost little
UNICODE_RANGES = "U+0020-00FF,U+2000-206F,U+3000-303F,U+3100-312F,U+FF00-FFEF"


def collect_chars() -> str:
    chars: set[str] = set()
    for pattern in SCAN_PATTERNS:
        for file in glob.glob(str(ROOT / pattern), recursive=True):
            chars |= set(pathlib.Path(file).read_text(encoding="utf-8", errors="ignore"))
    return "".join(c for c in sorted(chars) if ord(c) >= 0x20)


def main() -> None:
    text = collect_chars()
    subprocess.run(
        [
            sys.executable, "-m", "fontTools.subset", str(SRC_FONT),
            f"--text={text}",
            f"--unicodes={UNICODE_RANGES}",
            f"--output-file={OUT_TTF}",
            "--layout-features=*",
            "--name-IDs=*",
        ],
        check=True,
    )
    subprocess.run(["woff2_compress", str(OUT_TTF)], check=True)
    OUT_TTF.unlink()
    size_kb = OUT_WOFF2.stat().st_size / 1024
    print(f"done: {OUT_WOFF2.name} ({size_kb:.0f} KB)")


if __name__ == "__main__":
    main()
