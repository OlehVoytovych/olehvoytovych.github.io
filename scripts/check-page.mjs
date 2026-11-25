// Post-build checks on dist/index.html (brief section 10):
// 1. every figure is in the fact registry, and each fact appears exactly once;
// 2. forbidden words; 3. privacy patterns. Exit 1 on any failure.
import fs from 'node:fs';
import { parse } from 'node-html-parser';
import { FACTS, NOT_FIGURES } from '../src/data/facts.mjs';

const html = fs.readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const root = parse(html);
root.querySelectorAll('script, style, noscript').forEach((n) => n.remove());
const fullText = norm(root.querySelector('body').textContent);
root.querySelectorAll('[data-nofacts]').forEach((n) => n.remove());
const factText = norm(root.querySelector('body').textContent);

function norm(s) { return s.replace(/&nbsp;| /g, ' ').replace(/\s+/g, ' ').trim(); }
const errors = [];

// 1. facts
let rest = factText;
for (const f of FACTS) {
  const n = factText.split(f.text).length - 1;
  if (n !== 1) errors.push(`fact "${f.text}" appears ${n}× (must be once)`);
  rest = rest.split(f.text).join(' ');
}
for (const t of NOT_FIGURES) rest = rest.split(t).join(' ');
for (const m of rest.matchAll(/\S*\d\S*/g)) {
  errors.push(`figure not in fact registry: "${m[0]}" … ${rest.slice(Math.max(0, m.index - 50), m.index + 30)}`);
}

// 2. forbidden words (anywhere, including replays)
const forbidden = [
  /\bfounder\b/i, /\bowner\b/i, /\bown company\b/i, /\bCodex\b/, /\bMake\b(?!\s+(?:it|sure|the|a)\b)/, /\bZapier\b/,
  /coming soon/i, /\bplanned\b/i,
  /\bcutting[- ]edge\b/i, /\bworld[- ]class\b/i, /\brevolutionary\b/i, /\bseamless(ly)?\b/i, /\bstate[- ]of[- ]the[- ]art\b/i,
  /\binnovative\b/i, /\bgame[- ]chang/i, /\bpassionate\b/i, /\bsupercharg/i,
];
for (const re of forbidden) {
  const m = fullText.match(re);
  if (m) errors.push(`forbidden word ${re}: … ${fullText.slice(Math.max(0, m.index - 40), m.index + 40)}`);
}

// "next" as a status label ("Next", "next step") only outside the replays, which quote real answers
{ const m = factText.match(/\bnext\b(?!\.js)/i);
  if (m) errors.push(`forbidden word "next": … ${factText.slice(Math.max(0, m.index - 40), m.index + 40)}`); }

// 3. privacy patterns (allow the made-up sample IBAN and the public contact email)
const privacy = [
  [/\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){3,7}\b/g, (s) => s.startsWith('XX00')],      // IBAN
  [/[\w.+-]+@[\w-]+\.[\w.]+/g, (s) => s === 'oleh.voytovych@gmail.com'],           // email
];
// visible text only (SVG paths are full of digit runs)
const textPatterns = [
  [/\+\d[\d ()-]{8,}\d|\b0\d{2}[ -]?\d{3}[ -]?\d{2}[ -]?\d{2}\b/g, () => false],   // phone
  [/\b\d{1,3}(?:\.\d{1,3}){3}\b/g, () => false],                                     // IP
  [/amazonaws\.com|\bec2-|\b\d{12}\b/g, () => false],                                 // AWS
];
for (const [re, ok] of privacy) {
  for (const m of html.matchAll(re)) if (!ok(m[0])) errors.push(`privacy pattern: "${m[0]}"`);
}
for (const [re, ok] of textPatterns) {
  for (const m of fullText.matchAll(re)) if (!ok(m[0])) errors.push(`privacy pattern: "${m[0]}"`);
}

if (errors.length) {
  console.error(`\n✗ page checks failed (${errors.length}):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log(`✓ page checks passed: ${FACTS.length} facts once each, no unknown figures, no forbidden words, no private data`);
