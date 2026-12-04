export type Mark = 'X' | 'O';
export type Cell = Mark | null;
/** Nine cells in row-major order (index 0 is top-left). */
export type Board = readonly Cell[];

export interface Win {
  winner: Mark;
  line: readonly [number, number, number];
}

export const WINNING_LINES: readonly Win['line'][] = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6], // diagonals
];

export function createBoard(): Board {
  return Array<Cell>(9).fill(null);
}

export function otherMark(mark: Mark): Mark {
  return mark === 'X' ? 'O' : 'X';
}

export function getWinner(board: Board): Win | null {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    const mark = board[a];
    if (mark && mark === board[b] && mark === board[c]) {
      return { winner: mark, line };
    }
  }
  return null;
}

export function isDraw(board: Board): boolean {
  return board.every((cell) => cell !== null) && getWinner(board) === null;
}

export function getLegalMoves(board: Board): number[] {
  return board.flatMap((cell, index) => (cell === null ? [index] : []));
}

/**
 * Places `mark` at `index`. Returns the new board and the side to move next,
 * or null if the move is illegal (bad index, occupied cell, or game over).
 * The input board is never modified.
 */
export function applyMove(
  board: Board,
  index: number,
  mark: Mark,
): { board: Board; next: Mark } | null {
  // board[index] is undefined for out-of-range or non-integer indices.
  if (board[index] !== null || getWinner(board)) return null;
  const nextBoard = board.slice();
  nextBoard[index] = mark;
  return { board: nextBoard, next: otherMark(mark) };
}
