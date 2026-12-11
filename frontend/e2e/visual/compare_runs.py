#!/usr/bin/env python3
"""Compare two screenshot run directories pixel-by-pixel.

Usage:
    python3 compare_runs.py <run1_dir> <run2_dir> [--expected N]

Options:
    --expected N    Assert exactly N PNG files in run1 (and N in run2 after
                    missing/extra checks). Exits with code 2 on mismatch.
                    Default: no count assertion (any non-zero count accepted).

Reports per screenshot:
  - Dimensions
  - Number of differing pixels
  - Percentage of differing pixels
  - IDENTICAL or DIFFERS status

Exit codes:
  0 — all images identical, no missing/extra files
  1 — ≥1 image differs, missing, extra, or count mismatch
  2 — usage error (wrong arguments, non-existent directory, empty matrix)

Reference environment:
  Python:   3.12.3
  Pillow:   10.2.0
  Node.js:  v24.15.0 (repro.mjs driver)
"""
import sys
import os
import argparse
from PIL import Image


def compare_dirs(dir1: str, dir2: str, expected: int | None = None) -> bool:
    """Returns True if all images are identical, counts match, no missing/extra."""
    files1 = sorted(f for f in os.listdir(dir1) if f.endswith('.png'))
    files2 = sorted(f for f in os.listdir(dir2) if f.endswith('.png'))

    if len(files1) == 0:
        print(f"ERROR: no PNG files found in {dir1}", file=sys.stderr)
        return False
    if len(files2) == 0:
        print(f"ERROR: no PNG files found in {dir2}", file=sys.stderr)
        return False

    if expected is not None:
        if len(files1) != expected:
            print(
                f"ERROR: expected {expected} PNG files in run1, found {len(files1)}",
                file=sys.stderr,
            )
            return False
        if len(files2) != expected:
            print(
                f"ERROR: expected {expected} PNG files in run2, found {len(files2)}",
                file=sys.stderr,
            )
            return False

    missing = set(files1) - set(files2)
    extra = set(files2) - set(files1)
    if missing:
        print(f"ERROR: missing in run2: {', '.join(sorted(missing))}", file=sys.stderr)
    if extra:
        print(f"ERROR: extra in run2 (not in run1): {', '.join(sorted(extra))}", file=sys.stderr)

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
    parser = argparse.ArgumentParser(
        description='Compare two screenshot run directories pixel-by-pixel.'
    )
    parser.add_argument('run1', help='First run directory')
    parser.add_argument('run2', help='Second run directory')
    parser.add_argument(
        '--expected',
        type=int,
        metavar='N',
        help='Assert exactly N PNG files in each directory',
    )
    args = parser.parse_args()

    for d in (args.run1, args.run2):
        if not os.path.isdir(d):
            print(f"ERROR: not a directory: {d}", file=sys.stderr)
            sys.exit(2)

    ok = compare_dirs(args.run1, args.run2, expected=args.expected)
    sys.exit(0 if ok else 1)