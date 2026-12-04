import { applyMove, createBoard, getWinner, isDraw, type Board, type Mark, type Win } from './rules';

export type Phase = 'playing' | 'won' | 'draw';

export interface GameState {
  board: Board;
  /** Side to move while playing; unchanged by the move that ends the game. */
  current: Mark;
  phase: Phase;
  win: Win | null;
}

export function newGame(): GameState {
  return { board: createBoard(), current: 'X', phase: 'playing', win: null };
}

/** Returns the next state, or the same state object if the move is rejected. */
export function play(state: GameState, index: number): GameState {
  if (state.phase !== 'playing') return state;
  const result = applyMove(state.board, index, state.current);
  if (!result) return state;

  const win = getWinner(result.board);
  const phase: Phase = win ? 'won' : isDraw(result.board) ? 'draw' : 'playing';
  return {
    board: result.board,
    current: phase === 'playing' ? result.next : state.current,
    phase,
    win,
  };
}
