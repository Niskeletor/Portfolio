#!/usr/bin/env node
// Measures landing page length against a viewport-height budget.
// Usage:
//   npm run build && npx astro preview --port 4321 &
//   node scripts/length-budget.mjs [--base http://localhost:4321]
//
// Budgets (viewport multiples, document height ÷ viewport height):
//   1440 × 900 : ≤ 8
//    390 × 844 : ≤ 11
// Checks both locales (/, /es/) in light and dark themes. Exits 1 if any
// ratio exceeds its budget, 0 otherwise.

import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 ? args.splice(i, 2)[1] : def;
};
const BASE = opt('--base', 'http://localhost:4321');

let chromium;
try { ({ chromium } = require('playwright')); }
catch {
  console.error('playwright not found. Run: npm i --no-save playwright && npx playwright install chromium');
  process.exit(2);
}

const paths = ['/', '/es/'];
const viewports = [
  { label: 'desktop', width: 1440, height: 900,  budget: 8 },
  { label: 'mobile',  width: 390,  height: 844,  budget: 11 },
];
const schemes = ['light', 'dark'];

const browser = await chromium.launch();
let fails = 0;
console.log('Landing page length budget\n');
console.log('path        viewport       theme   docH    ratio   budget   status');
console.log('---------   ------------   -----   -----   -----   ------   ------');
for (const path of paths) {
  for (const vp of viewports) {
    for (const scheme of schemes) {
      const page = await browser.newPage({
        viewport: { width: vp.width, height: vp.height },
        colorScheme: scheme,
      });
      await page.goto(BASE + path, { waitUntil: 'networkidle' });
      const docH = await page.evaluate(() => document.documentElement.scrollHeight);
      const ratio = docH / vp.height;
      const ok = ratio <= vp.budget;
      if (!ok) fails++;
      console.log(
        `${path.padEnd(9)}   ${vp.label} (${vp.width})`.padEnd(32) +
        `  ${scheme.padEnd(5)}   ${String(docH).padStart(5)}   ${ratio.toFixed(2).padStart(5)}   ${String(vp.budget).padStart(6)}   ${ok ? 'OK' : 'OVER'}`
      );
      await page.close();
    }
  }
}
await browser.close();
console.log('');
console.log(fails ? `${fails} budget violation(s)` : 'All within budget.');
process.exit(fails ? 1 : 0);
