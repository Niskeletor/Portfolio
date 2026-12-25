#!/usr/bin/env node
// Visual + accessibility audit for pages that contain React Flow diagrams.
//
//   npm run build && npx astro preview --port 4321 &
//   node scripts/diagram-audit.mjs [--base http://localhost:4321] [--out /tmp/diagram-audit] [/path/ ...]
//
// For every page × {light, dark} × {375, 1440} it:
//   - screenshots each .diagram-shell (for a human — or Claude — to look at)
//   - fails if the page scrolls horizontally
//   - fails if a node label/role is cut off (text wider than its box)
//   - fails if an ELK diagram's visible variant has no height or no nodes
//   - fails on console errors / page errors
//   - runs axe-core (WCAG 2.0/2.1/2.2 A+AA) when it is installed
// Exit code 1 if anything fails, so it can gate a PR.
//
// Needs `playwright` (with Chromium) and optionally `axe-core`. They are not
// project dependencies on purpose (CI/Cloudflare builds stay lean):
//   npm i --no-save playwright axe-core && npx playwright install chromium

import { readdirSync, readFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 ? args.splice(i, 2)[1] : def;
};
const BASE = opt('--base', 'http://localhost:4321');
const OUT = opt('--out', '/tmp/diagram-audit');
const ALLOW_OVERLAP = args.includes('--allow-overlap') && args.splice(args.indexOf('--allow-overlap'), 1);

let chromium;
try { ({ chromium } = require('playwright')); }
catch {
  console.error('playwright not found. Run: npm i --no-save playwright axe-core && npx playwright install chromium');
  process.exit(2);
}
let axeSource = null;
try { axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8'); }
catch { console.warn('axe-core not installed: skipping WCAG scan (npm i --no-save axe-core)'); }

// Pages: explicit args, else every built page that contains a diagram.
function discover(dir = 'dist', acc = []) {
  if (!existsSync(dir)) return acc;
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) discover(p, acc);
    else if (f === 'index.html' && readFileSync(p, 'utf8').includes('diagram-shell')) {
      acc.push('/' + p.slice('dist/'.length, -'index.html'.length));
    }
  }
  return acc;
}
const pages = args.length ? args : discover().sort();
if (!pages.length) { console.error('No pages with diagrams found (build first, or pass paths).'); process.exit(2); }
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
let failures = 0;
for (const path of pages) {
  for (const scheme of ['light', 'dark']) {
    for (const width of [375, 1440]) {
      const tag = `${path.replace(/\//g, '_') || '_root'}-${scheme}-${width}`;
      const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: scheme });
      const errors = [];
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
      page.on('pageerror', (e) => errors.push(e.message.slice(0, 200)));
      await page.goto(BASE + path, { waitUntil: 'networkidle' });

      // Open every <details> so diagrams inside collapsibles render and can
      // be screenshot / measured. React Flow refits on size change, so this
      // also lets the overlap / cut-off checks below see the final layout.
      await page.$$eval('details', (ds) => ds.forEach((d) => { d.open = true; }));
      await page.waitForTimeout(600);
      const shells = await page.$$('.diagram-shell');
      for (let i = 0; i < shells.length; i++) {
        await shells[i].scrollIntoViewIfNeeded();
        await page.waitForTimeout(500); // client:visible hydration + fitView
        await shells[i].screenshot({ path: join(OUT, `${tag}-${i}.png`) });
      }

      const r = await page.evaluate((allowOverlap) => {
        const problems = [];
        if (document.documentElement.scrollWidth > innerWidth + 1) {
          problems.push(`horizontal scroll: page is ${document.documentElement.scrollWidth}px wide`);
        }
        for (const el of document.querySelectorAll('.diagram-shell .rf-label, .diagram-shell .rf-role')) {
          const box = el.getBoundingClientRect();
          if (box.width > 0 && el.scrollWidth > el.clientWidth + 1) problems.push(`text cut off: "${el.textContent}"`);
        }
        // Node content overflow — any React Flow node (outer wrapper or
        // the inner .rf-node custom element) whose scrollHeight exceeds
        // its clientHeight by more than 1 px (subpixel tolerance) is
        // rendering content taller than its measured box, so part of it
        // is clipped. Catches cases where layout/measure.ts under-reserves
        // vertical space for a custom node type. React Flow's wrapper
        // defaults to overflow: visible, so the clip typically shows on
        // the inner node element — we check both.
        for (const shell of document.querySelectorAll('.diagram-shell')) {
          for (const n of shell.querySelectorAll('.react-flow__node')) {
            const r = n.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            const candidates = [n, ...n.querySelectorAll('.rf-node')];
            for (const el of candidates) {
              if (el.scrollHeight > el.clientHeight + 1) {
                const id = n.getAttribute('data-id') || '';
                const tag = (el.className || '').toString().split(/\s+/).find((c) => c.startsWith('rf-')) || el.tagName.toLowerCase();
                problems.push(`node clipped: "${id}" (${tag}) scrollHeight=${el.scrollHeight} > clientHeight=${el.clientHeight}`);
                break;
              }
            }
          }
        }
        for (const auto of document.querySelectorAll('.rf-auto')) {
          const visible = [...auto.querySelectorAll('.rf-variant')].find((v) => getComputedStyle(v).display !== 'none');
          if (!visible || visible.getBoundingClientRect().height < 50) problems.push('ELK diagram has no visible variant');
          else if (!visible.querySelector('.react-flow__node')) problems.push('ELK diagram rendered no nodes');
          else if (!visible.querySelector('.react-flow__edge')) problems.push('ELK diagram rendered no edges (hydration?)');
        }
        // Node-overlap check — any two nodes whose bounding rects intersect
        // by >0px in both axes inside the same visible diagram-shell. Touching
        // / adjacent edges (shared boundary, no interior pixels) are allowed.
        // Container nodes (.react-flow__node-hypervisor) are expected to
        // contain their children, so pairs where one node is the parent of the
        // other — or both share the same hypervisor ancestor — are ignored.
        if (!allowOverlap) {
          for (const shell of document.querySelectorAll('.diagram-shell')) {
            const variants = shell.querySelectorAll('.rf-auto .rf-variant');
            const scopes = variants.length
              ? [...variants].filter((v) => getComputedStyle(v).display !== 'none')
              : [shell];
            for (const scope of scopes) {
              const nodes = [...scope.querySelectorAll('.react-flow__node')];
              const info = nodes.map((n) => ({
                id: n.getAttribute('data-id') || '',
                el: n,
                r: n.getBoundingClientRect(),
              })).filter((x) => x.r.width > 0 && x.r.height > 0);
              // Containment (one rect fully holds the other) means
              // parent/child; React Flow may render children as siblings in
              // the DOM, so DOM-containment is unreliable — use geometry.
              const contains = (big, small) =>
                big.r.left   <= small.r.left   + 0.5 &&
                big.r.top    <= small.r.top    + 0.5 &&
                big.r.right  >= small.r.right  - 0.5 &&
                big.r.bottom >= small.r.bottom - 0.5;
              for (let i = 0; i < info.length; i++) {
                for (let j = i + 1; j < info.length; j++) {
                  const a = info[i], b = info[j];
                  if (contains(a, b) || contains(b, a)) continue;
                  const dx = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
                  const dy = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
                  if (dx > 0.5 && dy > 0.5) {
                    problems.push(`node overlap: "${a.id}" × "${b.id}" by ${Math.round(dx)}×${Math.round(dy)}px`);
                  }
                }
              }
            }
          }
        }
        return problems;
      }, ALLOW_OVERLAP);

      let axe = [];
      if (axeSource) {
        await page.addStyleTag({ content: '*{animation:none!important;transition:none!important}' });
        await page.addScriptTag({ content: axeSource });
        axe = await page.evaluate(async () => {
          const res = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] });
          return res.violations.map((v) => `axe ${v.id} ×${v.nodes.length}: ${v.nodes[0]?.target.join(' ')} — ${(v.nodes[0]?.any[0]?.message ?? '').slice(0, 140)}`);
        });
      }

      const all = [...r, ...axe, ...errors.map((e) => `console: ${e}`)];
      failures += all.length;
      console.log(`${all.length ? '✗' : '✓'} ${path} ${scheme} ${width}px — ${shells.length} diagram(s)`);
      for (const p of all) console.log(`    ${p}`);
      await page.close();
    }
  }
}
await browser.close();
console.log(`\nScreenshots: ${OUT}  (look at them — the checks above cannot judge layout quality)`);
console.log(failures ? `${failures} problem(s)` : 'All checks passed');
process.exit(failures ? 1 : 0);
