#!/usr/bin/env node
// Captures 8 "after" and 8 "before" screenshots of the landing page for
// visual review of the portfolio overhaul.
//
// After = current working tree (built + preview served).
// Before = git worktree at BASELINE_REF (default bda7afa), built + served.
//
// Writes PNGs to .pr-captures/{after,before}/ and an index .pr-captures/README.md.
//
//   npm run build && npx astro preview --port 4321 &
//   node scripts/visual-diff.mjs
//   kill %1
//
// Env:
//   BASELINE_REF     commit to compare against (default: bda7afa)
//   BASELINE_WT      path for baseline worktree (default: /tmp scratchpad)
//   BASE_URL         after-preview URL (default: http://localhost:4321)
//   BASELINE_PORT    port for baseline preview (default: 4322)

import { mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execSync, spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

const BASELINE_REF = process.env.BASELINE_REF || 'bda7afa';
const BASELINE_WT = process.env.BASELINE_WT ||
  '/tmp/claude-1001/-home-pnistal-workstation-claude/565f51f8-16c9-4d97-bcaf-38fc0a4b3c46/scratchpad/portfolio-baseline';
const BASE_URL = process.env.BASE_URL || 'http://localhost:4321';
const BASELINE_PORT = Number(process.env.BASELINE_PORT || 4322);
const OUT = '.pr-captures';

let chromium;
try { ({ chromium } = require('playwright')); }
catch { console.error('playwright not found. Run: npm i --no-save playwright && npx playwright install chromium'); process.exit(2); }

const MATRIX = [
  { path: '/',    locale: 'en', viewport: { label: 'desktop', width: 1440, height: 900 } },
  { path: '/es/', locale: 'es', viewport: { label: 'desktop', width: 1440, height: 900 } },
  { path: '/',    locale: 'en', viewport: { label: 'mobile',  width: 390,  height: 844 } },
  { path: '/es/', locale: 'es', viewport: { label: 'mobile',  width: 390,  height: 844 } },
];
const SCHEMES = ['light', 'dark'];

function tag({ locale, viewport, scheme }) {
  return `${locale}-${viewport.label}-${scheme}`;
}

async function captureAll(baseUrl, outDir) {
  mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  for (const entry of MATRIX) {
    for (const scheme of SCHEMES) {
      const page = await browser.newPage({
        viewport: entry.viewport,
        colorScheme: scheme,
      });
      try {
        await page.goto(baseUrl + entry.path, { waitUntil: 'networkidle', timeout: 15000 });
      } catch (e) {
        console.error(`  (navigation failed for ${entry.path} ${scheme}: ${e.message.slice(0, 120)})`);
      }
      await page.waitForTimeout(600);
      const file = join(outDir, `${tag({ locale: entry.locale, viewport: entry.viewport, scheme })}.png`);
      await page.screenshot({ path: file, fullPage: true });
      console.log(`  ${file}`);
      await page.close();
    }
  }
  await browser.close();
}

function waitForUrl(url, timeoutMs = 20000) {
  const end = Date.now() + timeoutMs;
  return new Promise((resolve, reject) => {
    const check = async () => {
      try {
        const r = await fetch(url);
        if (r.ok || r.status === 404) return resolve();
      } catch {}
      if (Date.now() > end) return reject(new Error(`Timeout waiting for ${url}`));
      setTimeout(check, 400);
    };
    check();
  });
}

// 1) After: use the already-running preview on BASE_URL.
console.log(`\n== Capturing AFTER from ${BASE_URL} ==`);
await captureAll(BASE_URL, join(OUT, 'after'));

// 2) Before: git worktree at BASELINE_REF, npm ci + build + preview on BASELINE_PORT.
console.log(`\n== Setting up baseline worktree at ${BASELINE_WT} (${BASELINE_REF}) ==`);
if (existsSync(BASELINE_WT)) {
  try { execSync(`git worktree remove --force "${BASELINE_WT}"`, { stdio: 'pipe' }); } catch {}
  try { rmSync(BASELINE_WT, { recursive: true, force: true }); } catch {}
}
execSync(`git worktree add --detach "${BASELINE_WT}" ${BASELINE_REF}`, { stdio: 'inherit' });

let previewProc = null;
try {
  console.log(`\n== npm ci + build at ${BASELINE_REF} ==`);
  execSync('npm ci --no-audit --no-fund', { cwd: BASELINE_WT, stdio: 'inherit' });
  execSync('npm run build', { cwd: BASELINE_WT, stdio: 'inherit' });

  console.log(`\n== Starting baseline preview on :${BASELINE_PORT} ==`);
  previewProc = spawn('npx', ['astro', 'preview', '--port', String(BASELINE_PORT)], {
    cwd: BASELINE_WT, stdio: 'pipe',
  });
  previewProc.stdout.on('data', (b) => process.stdout.write(`[baseline] ${b}`));
  previewProc.stderr.on('data', (b) => process.stderr.write(`[baseline] ${b}`));
  await waitForUrl(`http://localhost:${BASELINE_PORT}/`, 20000);

  console.log(`\n== Capturing BEFORE from http://localhost:${BASELINE_PORT} ==`);
  await captureAll(`http://localhost:${BASELINE_PORT}`, join(OUT, 'before'));
} finally {
  if (previewProc) { try { previewProc.kill('SIGTERM'); } catch {} }
  try { execSync(`git worktree remove --force "${BASELINE_WT}"`, { stdio: 'inherit' }); } catch (e) {
    console.error(`Could not remove worktree: ${e.message}`);
  }
  try { rmSync(BASELINE_WT, { recursive: true, force: true }); } catch {}
}

// 3) Write README.md with side-by-side before/after per combination.
const lines = [
  '# Visual diff — PR #35 overhaul',
  '',
  `Before: \`${BASELINE_REF}\` (pre-overhaul baseline).`,
  'After: current branch (= `main` after PR #35 merge + follow-up grep cleanup).',
  '',
  '| Viewport | Locale | Theme | Before | After |',
  '|----------|--------|-------|--------|-------|',
];
for (const entry of MATRIX) {
  for (const scheme of SCHEMES) {
    const t = tag({ locale: entry.locale, viewport: entry.viewport, scheme });
    lines.push(`| ${entry.viewport.label} (${entry.viewport.width}×${entry.viewport.height}) | ${entry.locale} | ${scheme} | ![before](./before/${t}.png) | ![after](./after/${t}.png) |`);
  }
}
writeFileSync(join(OUT, 'README.md'), lines.join('\n') + '\n');
console.log(`\nWrote ${OUT}/README.md (16 screenshots).`);
