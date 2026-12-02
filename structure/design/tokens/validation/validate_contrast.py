#!/usr/bin/env python3
"""
PCShop Design Token Contrast Validator
WCAG 2.x relative luminance formula, contrast ratio calculation.
Validates foreground/background pairs from pairs.json against WCAG AA thresholds.

Usage:
    python3 validate_contrast.py [--input pairs.json] [--output results.txt]

Returns exit code 1 if any mandatory solid-color pair fails its threshold.
"""

import json
import math
import sys
import argparse
from pathlib import Path


def srgb_to_linear(c: float) -> float:
    """Convert sRGB component [0,1] to linear light value."""
    if c <= 0.04045:
        return c / 12.92
    return ((c + 0.055) / 1.055) ** 2.4


def hex_to_luminance(hex_color: str) -> float:
    """
    Calculate WCAG relative luminance from a hex color string.
    Accepts '#RRGGBB' or 'RRGGBB'.
    """
    h = hex_color.lstrip('#')
    if len(h) != 6:
        raise ValueError(f"Expected 6-digit hex, got: {hex_color!r}")
    r = int(h[0:2], 16) / 255.0
    g = int(h[2:4], 16) / 255.0
    b = int(h[4:6], 16) / 255.0
    r_lin = srgb_to_linear(r)
    g_lin = srgb_to_linear(g)
    b_lin = srgb_to_linear(b)
    return 0.2126 * r_lin + 0.7152 * g_lin + 0.0722 * b_lin


def contrast_ratio(hex_fg: str, hex_bg: str) -> float:
    """
    Calculate WCAG contrast ratio between two solid hex colors.
    Returns the ratio (always >= 1).
    """
    l1 = hex_to_luminance(hex_fg)
    l2 = hex_to_luminance(hex_bg)
    lighter = max(l1, l2)
    darker  = min(l1, l2)
    return (lighter + 0.05) / (darker + 0.05)


def evaluate_pair(pair: dict) -> dict:
    """
    Evaluate a single foreground/background pair.
    Returns a result dict with ratio, threshold, pass/fail, and status.
    """
    fg = pair['fg']
    bg = pair['bg']
    threshold = pair.get('threshold', 4.5)
    text_size = pair.get('text_size', 'normal')
    mandatory = pair.get('mandatory', True)
    note = pair.get('note', '')
    skip_reason = pair.get('skip_reason', None)

    result = {
        'id':        pair.get('id', ''),
        'theme':     pair.get('theme', ''),
        'fg':        fg,
        'bg':        bg,
        'label':     pair.get('label', ''),
        'text_size': text_size,
        'threshold': threshold,
        'mandatory': mandatory,
        'note':      note,
    }

    if skip_reason:
        result['status'] = 'IMPL_VERIFY'
        result['ratio']  = None
        result['pass']   = None
        result['skip_reason'] = skip_reason
        return result

    ratio = contrast_ratio(fg, bg)
    result['ratio'] = ratio
    result['pass']  = ratio >= threshold
    if result['pass']:
        result['status'] = 'PASS'
    elif not mandatory:
        result['status'] = 'ADVISORY_FAIL'
    else:
        result['status'] = 'FAIL'

    return result


def run_validation(pairs: list) -> tuple:
    """Run all pairs; return (results, has_mandatory_failure)."""
    results = []
    has_mandatory_failure = False
    for pair in pairs:
        r = evaluate_pair(pair)
        results.append(r)
        if r.get('status') == 'FAIL':
            has_mandatory_failure = True
    return results, has_mandatory_failure


def format_ratio(r) -> str:
    if r is None:
        return 'N/A'
    return f"{r:.2f}:1"


def print_report(results: list, output_file=None) -> None:
    lines = []
    lines.append("=" * 72)
    lines.append("PCShop Design Token Contrast Validation Report")
    lines.append("=" * 72)
    lines.append("")

    # Group by theme
    themes = {}
    for r in results:
        t = r.get('theme', 'general')
        themes.setdefault(t, []).append(r)

    total_pass = sum(1 for r in results if r.get('status') == 'PASS')
    total_fail = sum(1 for r in results if r.get('status') == 'FAIL')
    total_advisory = sum(1 for r in results if r.get('status') == 'ADVISORY_FAIL')
    total_impl = sum(1 for r in results if r.get('status') == 'IMPL_VERIFY')

    for theme_name, theme_results in themes.items():
        lines.append(f"Theme: {theme_name}")
        lines.append("-" * 72)
        lines.append(f"{'ID':<30} {'FG':<9} {'BG':<9} {'Ratio':<10} {'Threshold':<11} {'Status'}")
        lines.append("-" * 72)
        for r in theme_results:
            ratio_str = format_ratio(r.get('ratio'))
            thresh_str = f"{r['threshold']:.1f}:1"
            status = r.get('status', '?')
            label = r.get('label', r.get('id', ''))
            lines.append(f"{label:<30} {r['fg']:<9} {r['bg']:<9} {ratio_str:<10} {thresh_str:<11} {status}")
            if r.get('note'):
                lines.append(f"  NOTE: {r['note']}")
            if r.get('skip_reason'):
                lines.append(f"  IMPL_VERIFY: {r['skip_reason']}")
        lines.append("")

    lines.append("=" * 72)
    lines.append("Summary")
    lines.append("=" * 72)
    lines.append(f"  PASS:         {total_pass}")
    lines.append(f"  FAIL:         {total_fail}")
    lines.append(f"  ADVISORY_FAIL:{total_advisory}  (non-mandatory — document restriction)")
    lines.append(f"  IMPL_VERIFY:  {total_impl}  (requires browser rendering to verify)")
    lines.append("")

    if total_fail > 0:
        lines.append("MANDATORY FAILURES — must be corrected before implementation:")
        for r in results:
            if r.get('status') == 'FAIL':
                lines.append(f"  [{r.get('id','?')}] {r['fg']} on {r['bg']}: "
                             f"{format_ratio(r.get('ratio'))} (threshold {r['threshold']:.1f}:1)")
        lines.append("")

    output = "\n".join(lines)
    print(output)
    if output_file:
        Path(output_file).write_text(output, encoding='utf-8')
        print(f"\nReport saved to: {output_file}")


def main():
    parser = argparse.ArgumentParser(description='PCShop Contrast Validator')
    parser.add_argument('--input',  default='pairs.json',   help='Input pairs JSON file')
    parser.add_argument('--output', default='results.txt',  help='Output report text file')
    args = parser.parse_args()

    input_path = Path(args.input)
    if not input_path.is_absolute():
        input_path = Path(__file__).parent / input_path

    with open(input_path, encoding='utf-8') as f:
        data = json.load(f)

    pairs = data.get('pairs', data) if isinstance(data, dict) else data

    results, has_failure = run_validation(pairs)

    output_path = args.output
    if not Path(output_path).is_absolute():
        output_path = str(Path(__file__).parent / output_path)

    print_report(results, output_path)

    if has_failure:
        print("EXIT 1: Mandatory solid-color failures detected.")
        sys.exit(1)
    else:
        print("EXIT 0: No mandatory solid-color failures.")
        sys.exit(0)


if __name__ == '__main__':
    main()