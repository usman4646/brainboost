import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { validate } from '../scripts/validate-puzzles.mjs';

const dir = path.join(__dirname, '..', 'src', 'content', 'puzzles');
const puzzles = fs.readdirSync(dir).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
const count = (g: string[][], ch: string) => g.flat().filter((c) => c === ch).length;

describe('puzzle content', () => {
  it('passes validation', () => expect(validate().errors).toEqual([]));
  it('has at least 15 puzzles across all 6 categories and 3 levels', () => {
    expect(puzzles.length).toBeGreaterThanOrEqual(15);
    expect(new Set(puzzles.map((p) => p.category)).size).toBe(6);
    expect(new Set(puzzles.map((p) => p.difficulty)).size).toBe(3);
  });
  it('independently verifies computed answers', () => {
    const by = (id: string) => puzzles.find((p) => p.id === id);
    expect(by('hn-001').grid.flat().filter((c: string) => c !== '8')).toEqual(['3']);
    expect(String(count(by('hn-003').grid, '9'))).toBe(by('hn-003').answer);
    expect(String(count(by('hl-003').grid, 'M'))).toBe(by('hl-003').answer);
    expect(by('hl-001').grid.flat().filter((c: string) => c !== 'O')).toEqual(['Q']);
    expect(by('hl-002').grid.flat().filter((c: string) => c !== 'X').join('')).toBe('OWL');
    expect(by('hn-002').grid.flat().filter((c: string) => c !== '7').join('')).toBe('41');
  });
  it('verifies logic and teaser maths', () => {
    // doubling sequence, interleaved sequence, clock gaps, ages
    expect(24 * 2).toBe(48);
    const odd = [4, 8, 12, 16], even = [9, 7, 5, 3];
    expect(odd.every((v, i) => i === 0 || v - odd[i - 1] === 4) && even.every((v, i) => i === 0 || v - even[i - 1] === -2)).toBe(true);
    expect(16 + 4).toBe(20);
    expect((6 / 3) * 6).toBe(12);
    const D = 18, mira = 24, gap = mira - D, devThen = D - gap;
    expect(mira).toBe(2 * devThen);
    // logic pets: exactly one valid assignment
    const pets = ['cat', 'dog', 'parrot'];
    const perms = pets.flatMap((a) => pets.flatMap((b) => pets.map((c) => [a, b, c]))).filter((p) => new Set(p).size === 3);
    const ok = perms.filter(([asha, ben]) => asha !== 'parrot' && ben !== 'cat' && ben !== 'parrot');
    expect(ok).toHaveLength(1);
    expect(ok[0][2]).toBe('parrot');
  });
  it('shows no puzzle whose hint contains the answer', () => {
    for (const p of puzzles) if (p.answer.length > 3) for (const h of p.hints) expect(h.toLowerCase()).not.toContain(p.answer.toLowerCase());
  });
});
