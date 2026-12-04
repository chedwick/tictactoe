import { describe, expect, it } from 'vitest';
import {
  applyMove, createBoard, getLegalMoves, getWinner, isDraw, type Board, type Mark,
} from '../src/game/rules';

/** Builds a board from nine characters: X, O, or . for empty. */
const board = (cells: string): Board =>
  [...cells].map((c) => (c === '.' ? null : (c as Mark)));

describe('getWinner', () => {
  it.each([
    ['top row', 'XXX......', [0, 1, 2]],
    ['middle row', '...XXX...', [3, 4, 5]],
    ['bottom row', '......XXX', [6, 7, 8]],
    ['left column', 'X..X..X..', [0, 3, 6]],
    ['middle column', '.X..X..X.', [1, 4, 7]],
    ['right column', '..X..X..X', [2, 5, 8]],
    ['main diagonal', 'X...X...X', [0, 4, 8]],
    ['anti-diagonal', '..X.X.X..', [2, 4, 6]],
  ])('detects the %s', (_, cells, line) => {
    expect(getWinner(board(cells))).toEqual({ winner: 'X', line });
  });

  it('reports O as winner', () => {
    expect(getWinner(board('OOO......'))?.winner).toBe('O');
  });

  it('returns null without a line', () => {
    expect(getWinner(createBoard())).toBeNull();
    expect(getWinner(board('XXO......'))).toBeNull();
  });
});

describe('isDraw', () => {
  it('is true for a full board with no winner', () => {
    expect(isDraw(board('XOXXOOOXX'))).toBe(true);
  });

  it('is false while cells remain', () => {
    expect(isDraw(board('XOXXOOOX.'))).toBe(false);
  });

  it('is false for a full board with a winner', () => {
    expect(isDraw(board('XXXOOXOXO'))).toBe(false);
  });
});

describe('getLegalMoves', () => {
  it('lists empty indices', () => {
    expect(getLegalMoves(createBoard())).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    expect(getLegalMoves(board('X.O.X.O.X'))).toEqual([1, 3, 5, 7]);
    expect(getLegalMoves(board('XOXXOOOXX'))).toEqual([]);
  });
});

describe('applyMove', () => {
  it('returns a new board and the next side without mutating the input', () => {
    const start = createBoard();
    const result = applyMove(start, 4, 'X');
    expect(result).toEqual({ board: board('....X....'), next: 'O' });
    expect(start).toEqual(createBoard());
  });

  it.each([-1, 9, 1.5, NaN])('rejects index %s', (index) => {
    expect(applyMove(createBoard(), index, 'X')).toBeNull();
  });

  it('rejects an occupied cell', () => {
    expect(applyMove(board('X........'), 0, 'O')).toBeNull();
  });

  it('rejects a move after a win', () => {
    expect(applyMove(board('XXXOO....'), 8, 'O')).toBeNull();
  });
});
