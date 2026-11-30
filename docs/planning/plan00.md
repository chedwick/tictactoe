# Two Player Version (Same Computer)

## Goal

Deliver a playable hot-seat game in the browser: two people alternate on one
device, following [requirements.md](requirements.md).

## Dependencies

- [requirements.md](requirements.md)

## Architecture

Keep **game logic** independent of **presentation** so later phases (computer
opponent, network play) can reuse the same rules engine.

### Core modules

| Module / concern | Responsibility |
| ---------------- | -------------- |
| Board state | Nine cells; each cell is empty or holds one side's mark |
| `applyMove` | Given a legal empty index, return new board and next side; reject illegal input |
| `getWinner` | Return winning side and winning line if any; otherwise null |
| `isDraw` | True when grid is full and there is no winner |
| `getLegalMoves` | List indices of empty cells |
| Game controller | Track current side, phase (`playing` / `won` / `draw`), apply moves from UI |

### User interface

- 3×3 grid of cells; click or tap places the current side's mark
- Distinct display for the two marks (e.g. X and O)
- Status line: whose turn, or game over message with winner or tie
- **New game** control: reset board and return to opening turn

## Implementation steps

1. Implement the rules engine with types or data structures agreed during
   implementation.
2. Wire the UI to the controller; no business rules in event handlers beyond
   delegating to the engine.
3. Highlight or announce the winning line when the contest ends.
4. Smoke-test in a modern browser on desktop and a touch-capable viewport.

## Acceptance criteria

- All eight winning lines are detected (three rows, three columns, two
  diagonals).
- Clicks on occupied cells are ignored.
- Clicks after win or draw are ignored.
- A full grid with no winner is reported as a tie.
- **New game** clears the grid and restores the opening turn.

## Testing

- Unit tests for the rules engine: wins on each line type, draw detection,
  illegal move rejection, legal move enumeration.
- Optional UI tests after framework choice; not required for phase sign-off if
  logic tests cover behavior.

## Out of scope

- Computer opponent ([plan01.md](plan01.md))
- Network multiplayer ([plan02.md](plan02.md))
- Persistence (local storage, accounts)

## Done when

All acceptance criteria pass, logic unit tests pass, and manual play confirms a
full two-player session on one machine.
