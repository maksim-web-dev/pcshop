/**
 * Reproducibility driver for visual regression screenshots.
 *
 * Captures the 36-screenshot matrix twice into separate run directories,
 * then compares them pixel-by-pixel using compare_runs.py.
 *
 * Usage:
 *   node e2e/visual/repro.mjs
 *   npm run test:visual:reproducibility
 *
 * Output directories:
 *   e2e/visual/__repro__/run1/   — first capture
 *   e2e/visual/__repro__/run2/   — second capture
 *
 * Exit codes:
 *   0 — all 36 screenshots identical between runs
 *   1 — one or more screenshots differ
 */
import { execSync } from 'child_process';
import { cpSync, mkdirSync, readdirSync, rmSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..');
const CANDIDATES = join(ROOT, 'e2e', 'visual', '__candidates__');
const REPRO = join(ROOT, 'e2e', 'visual', '__repro__');
const RUN1 = join(REPRO, 'run1');
const RUN2 = join(REPRO, 'run2');
const COMPARE_SCRIPT = join(ROOT, 'e2e', 'visual', 'compare_runs.py');

function runCapture(label) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`Capturing ${label}...`);
  console.log('='.repeat(60));
  execSync(
    'npx playwright test --config playwright.visual.capture.config.ts --update-snapshots',
    { stdio: 'inherit', cwd: ROOT },
  );
}

function copyPngs(srcDir, destDir) {
  mkdirSync(destDir, { recursive: true });
  const pngs = readdirSync(srcDir).filter((f) => f.endsWith('.png'));
  for (const f of pngs) {
    cpSync(join(srcDir, f), join(destDir, f));
  }
  console.log(`Copied ${pngs.length} screenshots → ${destDir}`);
}

// Clean previous repro runs
rmSync(REPRO, { recursive: true, force: true });
mkdirSync(REPRO, { recursive: true });

// Run 1
runCapture('run1');
copyPngs(CANDIDATES, RUN1);

// Run 2
runCapture('run2');
copyPngs(CANDIDATES, RUN2);

// Compare
console.log(`\n${'='.repeat(60)}`);
console.log('Comparing run1 vs run2 (zero-tolerance)...');
console.log('='.repeat(60));
try {
  execSync(`python3 "${COMPARE_SCRIPT}" "${RUN1}" "${RUN2}" --expected 36`, {
    stdio: 'inherit',
    cwd: ROOT,
  });
} catch {
  console.error('\nReproducibility check FAILED — screenshots differ between runs.');
  process.exit(1);
}

console.log('\nReproducibility check PASSED — all screenshots identical.');