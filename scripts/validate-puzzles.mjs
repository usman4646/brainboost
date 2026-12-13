// Checks every puzzle file BEFORE the site builds. Run with: npm run validate
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'content', 'puzzles');
const CATEGORIES = ['hidden-number', 'hidden-letter', 'logic', 'memory', 'spot-the-difference', 'brain-teasers'];
const LEVELS = ['easy', 'medium', 'hard'];

export function validate() {
  const errors = [];
  const ids = new Set(), slugs = new Set();
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
  for (const f of files) {
    let p;
    try { p = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); }
    catch (e) { errors.push(`${f}: not valid JSON (${e.message})`); continue; }
    const err = (m) => errors.push(`${f}: ${m}`);
    for (const k of ['id', 'title', 'slug', 'category', 'difficulty', 'publishedDate', 'seoTitle', 'seoDescription', 'intro', 'question', 'options', 'answer', 'hints', 'explanation'])
      if (p[k] === undefined || p[k] === '') err(`missing "${k}"`);
    if (ids.has(p.id)) err(`duplicate id "${p.id}"`); ids.add(p.id);
    if (slugs.has(p.slug)) err(`duplicate slug "${p.slug}"`); slugs.add(p.slug);
    if (p.slug && f !== `${p.slug}.json`) err(`file name should be "${p.slug}.json"`);
    if (!CATEGORIES.includes(p.category)) err(`unknown category "${p.category}"`);
    if (!LEVELS.includes(p.difficulty)) err(`difficulty must be easy, medium or hard`);
    if (!Array.isArray(p.options) || p.options.length < 2) { err('needs at least 2 options'); continue; }
    if (new Set(p.options.map((o) => String(o).trim().toLowerCase())).size !== p.options.length) err('options must be unique');
    if (p.options.filter((o) => o === p.answer).length !== 1) err('answer must match exactly one option');
    if (p.seoTitle && p.seoTitle.length > 70) err(`seoTitle is ${p.seoTitle.length} chars (max 70)`);
    if (p.seoDescription && (p.seoDescription.length < 50 || p.seoDescription.length > 160)) err(`seoDescription is ${p.seoDescription.length} chars (50-160)`);
    if (!Array.isArray(p.hints) || p.hints.length < 1) err('needs at least 1 hint');
    // Hints and the question must never contain the answer as a standalone option text for long answers.
    if (p.answer && p.answer.length > 3 && p.hints?.some((h) => h.toLowerCase().includes(p.answer.toLowerCase()))) err('a hint contains the answer');
    for (const g of ['grid', 'gridB']) if (p[g]) {
      const w = p[g][0]?.length;
      if (!w || p[g].some((r) => r.length !== w)) err(`${g} rows must all have the same length`);
    }
    if (p.gridB && p.grid && (p.grid.length !== p.gridB.length || p.grid[0].length !== p.gridB[0].length)) err('grid and gridB must be the same size');
    if (p.category === 'spot-the-difference' && p.grid && p.gridB) {
      let diff = 0; p.grid.forEach((r, i) => r.forEach((v, j) => { if (v !== p.gridB[i][j]) diff++; }));
      if (String(diff) !== p.answer) err(`the grids differ in ${diff} cells but the answer is "${p.answer}"`);
    }
    if (p.category === 'memory' && !p.memorize) err('memory puzzles need a "memorize" block');
    if (Number.isNaN(Date.parse(p.publishedDate))) err('publishedDate must look like 2026-12-31');
  }
  return { errors, count: files.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { errors, count } = validate();
  if (errors.length) { console.error(`\n✖ ${errors.length} puzzle problem(s):\n` + errors.map((e) => '  - ' + e).join('\n') + '\n'); process.exit(1); }
  console.log(`✔ ${count} puzzles validated`);
}
