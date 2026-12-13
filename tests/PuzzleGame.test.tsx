import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import PuzzleGame, { type PuzzleData } from '../src/components/PuzzleGame';

const base: PuzzleData = {
  id: 't-1', title: 'Test', difficulty: 'medium', question: 'What is 2 + 2?',
  sequence: ['2', '+', '2', '?'], options: ['3', '4', '5', '22'], answer: '4',
  hints: ['Count on your fingers.', 'It is even.'], explanation: 'Two plus two equals four.',
};
const props = { nextHref: '/next/', nextLabel: 'Next one', categoryHref: '/cat/' };

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe('PuzzleGame', () => {
  it('does not reveal the answer, hints or explanation before interaction', () => {
    render(<PuzzleGame puzzle={base} {...props} />);
    expect(screen.queryByText(/Explanation/)).toBeNull();
    expect(screen.queryByText(/Two plus two/)).toBeNull();
    expect(screen.queryByText(/Count on your fingers/)).toBeNull();
    expect(screen.queryByText('Correct answer')).toBeNull();
  });
  it('requires a selection before submit, and selecting does not submit', () => {
    render(<PuzzleGame puzzle={base} {...props} />);
    const submit = screen.getByRole('button', { name: 'Submit answer' });
    expect((submit as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByLabelText('4'));
    expect((submit as HTMLButtonElement).disabled).toBe(false);
    expect(screen.queryByText(/Two plus two/)).toBeNull();
  });
  it('shows hints one at a time on request', () => {
    render(<PuzzleGame puzzle={base} {...props} />);
    fireEvent.click(screen.getByRole('button', { name: /Show hint/ }));
    expect(screen.getByText(/Count on your fingers/)).toBeTruthy();
    expect(screen.queryByText(/It is even/)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Show hint/ }));
    expect(screen.getByText(/It is even/)).toBeTruthy();
    expect((screen.getByRole('button', { name: 'No more hints' }) as HTMLButtonElement).disabled).toBe(true);
  });
  it('correct answer: feedback, explanation, points and persisted score', () => {
    render(<PuzzleGame puzzle={base} {...props} />);
    fireEvent.click(screen.getByLabelText('4'));
    fireEvent.click(screen.getByRole('button', { name: 'Submit answer' }));
    expect(screen.getByText(/Correct! \+20 points/)).toBeTruthy();
    expect(screen.getByText(/Two plus two equals four/)).toBeTruthy();
    expect(screen.getByTestId('total-score').textContent).toContain('20');
    expect(JSON.parse(localStorage.getItem('brainboost:progress:v1')!).score).toBe(20);
    expect(screen.getByRole('link', { name: /Next puzzle: Next one/ }).getAttribute('href')).toBe('/next/');
  });
  it('hints reduce points', () => {
    render(<PuzzleGame puzzle={base} {...props} />);
    fireEvent.click(screen.getByRole('button', { name: /Show hint/ }));
    fireEvent.click(screen.getByLabelText('4'));
    fireEvent.click(screen.getByRole('button', { name: 'Submit answer' }));
    expect(screen.getByText(/Correct! \+17 points/)).toBeTruthy();
  });
  it('wrong answer: marks it wrong, highlights the correct option, no points', () => {
    render(<PuzzleGame puzzle={base} {...props} />);
    fireEvent.click(screen.getByLabelText('5'));
    fireEvent.click(screen.getByRole('button', { name: 'Submit answer' }));
    expect(screen.getByText(/Not quite/)).toBeTruthy();
    expect(screen.getByText('Correct answer')).toBeTruthy();
    expect(screen.getByText('Your answer')).toBeTruthy();
    expect(screen.getByTestId('total-score').textContent).toContain('0');
  });
  it('play again resets, and does not double-award points', () => {
    render(<PuzzleGame puzzle={base} {...props} />);
    fireEvent.click(screen.getByLabelText('4'));
    fireEvent.click(screen.getByRole('button', { name: 'Submit answer' }));
    fireEvent.click(screen.getByRole('button', { name: 'Play again' }));
    expect(screen.queryByText(/Two plus two/)).toBeNull();
    expect((screen.getByRole('button', { name: 'Submit answer' }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByLabelText('4'));
    fireEvent.click(screen.getByRole('button', { name: 'Submit answer' }));
    expect(screen.getByText(/No new points/)).toBeTruthy();
    expect(screen.getByTestId('total-score').textContent).toContain('20');
  });
  it('memory puzzle hides items after the timer and only then asks the question', () => {
    vi.useFakeTimers();
    const mem = { ...base, sequence: undefined, memorize: { items: ['Apple', 'River'], seconds: 3 } };
    render(<PuzzleGame puzzle={mem} {...props} />);
    expect(screen.queryByText('What is 2 + 2?')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Start memorizing' }));
    expect(screen.getByText('Apple')).toBeTruthy();
    act(() => { vi.advanceTimersByTime(3100); });
    expect(screen.queryByText('Apple')).toBeNull();
    expect(screen.getByText('What is 2 + 2?')).toBeTruthy();
    vi.useRealTimers();
  });
  it('renders spot-the-difference grids with accessible labels', () => {
    const g = { ...base, sequence: undefined, grid: [['●', '■'], ['▲', '●']], gridB: [['●', '■'], ['▲', '■']] };
    render(<PuzzleGame puzzle={g} {...props} />);
    expect(screen.getByRole('img', { name: /Picture A/ })).toBeTruthy();
    expect(screen.getByRole('img', { name: /Picture B/ })).toBeTruthy();
  });
});
