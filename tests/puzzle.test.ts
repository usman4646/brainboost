import { beforeEach, describe, expect, it } from 'vitest';
import { isCorrect, loadProgress, pointsFor, recordResult, shuffle } from '../src/lib/puzzle';

beforeEach(() => localStorage.clear());

describe('scoring', () => {
  it('awards difficulty points and subtracts hint cost', () => {
    expect(pointsFor('easy', 0)).toBe(10);
    expect(pointsFor('hard', 0)).toBe(30);
    expect(pointsFor('medium', 2)).toBe(14);
    expect(pointsFor('easy', 3)).toBeGreaterThanOrEqual(1);
  });
  it('checks answers ignoring case and spaces', () => {
    expect(isCorrect(' Owl ', 'OWL')).toBe(true);
    expect(isCorrect('LOW', 'OWL')).toBe(false);
  });
  it('only scores a puzzle once and persists progress', () => {
    expect(recordResult('a', true, 10).awarded).toBe(10);
    expect(recordResult('a', true, 10).awarded).toBe(0);
    expect(recordResult('b', false, 20).awarded).toBe(0);
    expect(loadProgress()).toMatchObject({ score: 10, solved: ['a'], played: 3 });
  });
  it('survives corrupt storage', () => {
    localStorage.setItem('brainboost:progress:v1', '{nope');
    expect(loadProgress().score).toBe(0);
  });
  it('shuffle keeps every item', () => {
    expect(shuffle([1, 2, 3, 4, 5]).sort()).toEqual([1, 2, 3, 4, 5]);
  });
});
