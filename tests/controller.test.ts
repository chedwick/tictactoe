import { describe, expect, it } from 'vitest';
import { newGame, play } from '../src/game/controller';

const playAll = (moves: number[]) => moves.reduce(play, newGame());

describe('game controller', () => {
  it('starts empty with X to move', () => {
    expect(newGame()).toMatchObject({ current: 'X', phase: 'playing', win: null });
    expect(newGame().board.every((cell) => cell === null)).toBe(true);
  });

  it('alternates turns', () => {
    expect(playAll([0]).current).toBe('O');
    expect(playAll([0, 1]).current).toBe('X');
  });

  it('ignores an occupied cell', () => {
    const state = playAll([0]);
    expect(play(state, 0)).toBe(state);
  });

  it('ends on a win and ignores later moves', () => {
    const state = playAll([0, 3, 1, 4, 2]);
    expect(state).toMatchObject({ phase: 'won', win: { winner: 'X', line: [0, 1, 2] } });
    expect(play(state, 8)).toBe(state);
  });

  it('reports a tie and ignores later moves', () => {
    const state = playAll([0, 1, 2, 4, 3, 5, 7, 6, 8]);
    expect(state).toMatchObject({ phase: 'draw', win: null });
    expect(play(state, 0)).toBe(state);
  });

  it('treats a winning ninth move as a win, not a tie', () => {
    const state = playAll([0, 1, 2, 4, 3, 5, 7, 8, 6]);
    expect(state).toMatchObject({ phase: 'won', win: { winner: 'X', line: [0, 3, 6] } });
  });
});
