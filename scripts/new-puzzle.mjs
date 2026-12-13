// Usage: npm run new-puzzle -- "My Puzzle Title" logic easy
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const [title, category = 'logic', difficulty = 'easy'] = process.argv.slice(2);
if (!title) { console.error('Usage: npm run new-puzzle -- "Puzzle Title" <category> <easy|medium|hard>'); process.exit(1); }
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const dir = path.join(root, 'src', 'content', 'puzzles');
const file = path.join(dir, `${slug}.json`);
if (fs.existsSync(file)) { console.error(`${slug}.json already exists`); process.exit(1); }
const prefix = { 'hidden-number': 'hn', 'hidden-letter': 'hl', logic: 'lg', memory: 'mem', 'spot-the-difference': 'sd', 'brain-teasers': 'bt' }[category];
if (!prefix) { console.error('Unknown category. Use: hidden-number, hidden-letter, logic, memory, spot-the-difference, brain-teasers'); process.exit(1); }
const used = fs.readdirSync(dir).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).id)
  .filter((id) => id.startsWith(prefix + '-')).map((id) => Number(id.split('-')[1]));
const id = `${prefix}-${String(Math.max(0, ...used) + 1).padStart(3, '0')}`;
const t = JSON.parse(fs.readFileSync(path.join(root, 'templates', 'puzzle-template.json'), 'utf8'));
Object.assign(t, { id, title, slug, category, difficulty, publishedDate: new Date().toISOString().slice(0, 10) });
fs.writeFileSync(file, JSON.stringify(t, null, 2) + '\n');
console.log(`Created src/content/puzzles/${slug}.json (id ${id}). Fill it in, then run: npm run validate`);
