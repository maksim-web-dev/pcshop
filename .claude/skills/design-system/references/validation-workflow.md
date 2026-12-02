# Design System Skill — Validation Workflow

All validation scripts are in `structure/design/tokens/validation/`.
Run from that directory or use the full path prefix.

---

## When Token Resolution Is Required

Run the token resolver when:
- Adding or renaming a token
- Verifying a token value is correct across all themes
- Checking for missing required semantic tokens
- Preparing a component implementation brief (confirms token exists)
- After editing any `*.md` token file

---

## When Contrast Validation Is Required

Run the contrast validator when:
- Adding or changing a color token that is referenced in `pairs.json`
- Preparing an accessibility-impacting implementation brief
- After updating `pairs.json`
- As part of any design compliance check

---

## How to Execute Validation Scripts

**Token resolver (runs by default, includes pair validation):**
```
cd structure/design/tokens/validation
python3 token_resolver.py
```
Optional flags:
- `--report` — print full resolved token dump per theme
- `--counts` — print token count summary

**Contrast validator:**
```
cd structure/design/tokens/validation
python3 validate_contrast.py
```
Optional flags:
- `--input path/to/pairs.json` — alternative input file
- `--output path/to/results.txt` — save report to file (default: `results.txt`)

**Automated tests:**
```
cd structure/design/tokens/validation
python3 test_validation.py -v
```

Do not use `python3 validate_contrast.py pairs.json` — the positional argument form is not supported.

---

## How to Interpret Exit Codes

| Exit code | Meaning |
|-----------|---------|
| 0 | No fatal errors — safe to proceed |
| 1 | Fatal error(s) detected — must resolve before proceeding |

---

## Mandatory vs. Advisory Checks

**Mandatory (exit 1 on failure):**
- Token resolver: `CIRCULAR_REFERENCE`, `UNDEFINED`, `MISSING_REQUIRED`, `INVALID_HEX`, `FILE_MISSING`, `STALE_FG`, `STALE_BG`, `MISSING_TOKEN`
- Contrast validator: mandatory pairs with `mandatory: true` and no `skip_reason` that fail their threshold

**Advisory (warnings, do not block):**
- Token resolver: `DUPLICATE` declarations (reported as warnings)
- Contrast validator: non-mandatory pairs (`mandatory: false`, no `skip_reason`) — documented design restrictions

**Browser-dependent (IMPL_VERIFY — 7 pairs):**
These pairs require browser rendering to verify. They are explicitly excluded from automated validation. See pairs.json for the full list of IMPL_VERIFY pairs. Do not mark TD-03 resolved until Phase 3+ Playwright verification is complete.

---

## Historical Reference Checks

Pairs without `fg_token`/`bg_token` fields are non-mandatory historical references. They are not validated by the token resolver's pair validation. Mandatory pairs must all have token refs — verify with `validate_pairs_by_token_name()`.

---

## How to Report Failures

If the token resolver exits 1:
1. Report the exact error messages from `[FATAL ERRORS]` section
2. Identify which token file and line needs correction
3. Do not proceed with implementation until resolved

If the contrast validator exits 1:
1. Report `FAIL` pairs with their ratio and threshold
2. Identify which tokens would need to be adjusted
3. Do not claim WCAG compliance for the failing pair

If IMPL_VERIFY pairs are present:
1. Document them as browser-dependent (not a blocker for current phase)
2. Record them in TD-03 (open)
3. Schedule verification for Phase 3+ Playwright work

---

## Validation Directory Reference

```
structure/design/tokens/validation/
├── token_resolver.py        Token resolution, duplicate/circular/missing detection, pair validation
├── validate_contrast.py     WCAG luminance formula, contrast ratio, threshold evaluation
├── test_validation.py       19 automated tests (unittest, temporary fixtures)
├── pairs.json               87 contrast pairs (65 mandatory, 15 advisory, 7 IMPL_VERIFY)
└── results.txt              Last contrast validation report (overwritten on each run)
```