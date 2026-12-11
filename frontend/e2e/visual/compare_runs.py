#!/usr/bin/env python3
"""Compare two screenshot run directories pixel-by-pixel.

Usage:
    python3 compare_runs.py <run1_dir> <run2_dir>

Reports per screenshot:
  - Dimensions
  - Number of differing pixels
  - Percentage of differing pixels
  - IDENTICAL or DIFFERS status

Exits with code 1 if any image differs (zero tolerance).
"""
import sys
import os
from PIL import Image


def compare_dirs(dir1: str, dir2: str) -> bool:
    """Returns True if all images are identical."""
    files1 = sorted(f for f in os.listdir(dir1) if f.endswith('.png'))
    files2 = sorted(f for f in os.listdir(dir2) if f.endswith('.png'))

    missing = set(files1) - set(files2)
    extra = set(files2) - set(files1)
    if missing:
        print(f"ERROR: missing in run2: {', '.join(sorted(missing))}")
    if extra:
        print(f"WARNING: extra in run2 (not in run1): {', '.join(sorted(extra))}")

    all_identical = True
    total = 0
    identical_count = 0

    for fname in files1:
        total += 1
        path1 = os.path.join(dir1, fname)
        path2 = os.path.join(dir2, fname)
        if fname not in files2:
            print(f"MISSING  {fname}")
            all_identical = False
            continue

        img1 = Image.open(path1).convert('RGB')
        img2 = Image.open(path2).convert('RGB')

        if img1.size != img2.size:
            print(f"DIM_DIFF {fname}  {img1.width}x{img1.height} vs {img2.width}x{img2.height}")
            all_identical = False
            continue

        pixels1 = list(img1.getdata())
        pixels2 = list(img2.getdata())
        diff = sum(1 for p1, p2 in zip(pixels1, pixels2) if p1 != p2)
        total_px = img1.width * img1.height
        pct = 100.0 * diff / total_px if total_px > 0 else 0.0

        if diff == 0:
            print(f"IDENTICAL {fname}  {img1.width}x{img1.height}  diff=0")
            identical_count += 1
        else:
            print(f"DIFFERS  {fname}  {img1.width}x{img1.height}  diff={diff} ({pct:.4f}%)")
            all_identical = False

    print()
    print(f"Summary: {identical_count}/{total} identical, {total - identical_count} differ")
    return all_identical and not missing and not extra


if __name__ == '__main__':
    if len(sys.argv) != 3:
        print(f"Usage: {sys.argv[0]} <run1_dir> <run2_dir>", file=sys.stderr)
        sys.exit(2)

    run1, run2 = sys.argv[1], sys.argv[2]
    for d in (run1, run2):
        if not os.path.isdir(d):
            print(f"ERROR: not a directory: {d}", file=sys.stderr)
            sys.exit(2)

    ok = compare_dirs(run1, run2)
    sys.exit(0 if ok else 1)