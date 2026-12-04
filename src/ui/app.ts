import { newGame, play, type GameState } from '../game/controller';

const ARROW_STEPS: Record<string, [row: number, column: number]> = {
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
  ArrowLeft: [0, -1],
  ArrowRight: [0, 1],
};

function statusText({ phase, current, win }: GameState): string {
  if (phase === 'won') return `${win!.winner} wins!`;
  if (phase === 'draw') return "It's a tie.";
  return `${current} to move`;
}

export function mountApp(root: HTMLElement): void {
  root.innerHTML = `
    <h1>Tic Tac Toe</h1>
    <p class="status" role="status"></p>
    <div class="board" role="group" aria-label="Game board"></div>
    <button type="button" class="new-game">New game</button>
  `;
  const status = root.querySelector<HTMLElement>('.status')!;
  const boardElement = root.querySelector<HTMLElement>('.board')!;
  let state = newGame();

  const cells = state.board.map((_, index) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'cell';
    cell.addEventListener('click', () => {
      state = play(state, index);
      render();
    });
    boardElement.append(cell);
    return cell;
  });

  boardElement.addEventListener('keydown', (event) => {
    const step = ARROW_STEPS[event.key];
    const index = cells.indexOf(event.target as HTMLButtonElement);
    if (!step || index < 0) return;
    event.preventDefault();
    const row = Math.min(2, Math.max(0, Math.floor(index / 3) + step[0]));
    const column = Math.min(2, Math.max(0, (index % 3) + step[1]));
    cells[row * 3 + column].focus();
  });

  root.querySelector('.new-game')!.addEventListener('click', () => {
    state = newGame();
    render();
  });

  function render(): void {
    status.textContent = statusText(state);
    cells.forEach((cell, index) => {
      const mark = state.board[index];
      const winning = state.win?.line.includes(index) ?? false;
      cell.textContent = mark ?? '';
      cell.dataset.mark = mark ?? '';
      cell.classList.toggle('winning', winning);
      // aria-disabled rather than disabled, so keyboard focus is not lost.
      cell.setAttribute('aria-disabled', String(mark !== null || state.phase !== 'playing'));
      cell.setAttribute(
        'aria-label',
        `Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}: ${mark ?? 'empty'}${winning ? ', winning line' : ''}`,
      );
    });
  }

  render();
}
