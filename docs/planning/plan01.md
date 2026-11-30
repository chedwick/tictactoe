# Computer Player (Same Computer)

## Goal

Add a **human vs computer** mode alongside the existing two-player mode from
[plan00.md](plan00.md). The human uses one mark (e.g. X); the computer uses the
other (e.g. O). Three difficulty levels must feel meaningfully different.

## Dependencies

- [plan00.md](plan00.md) (rules engine and UI)
- [requirements.md](requirements.md)

## Modes

| Mode | Behavior |
| ---- | -------- |
| Human vs Human | Unchanged from plan00; hot-seat on one device |
| Human vs Computer | Human moves on their turn; computer moves immediatelyafter a valid human move when it is the computer's turn |

## Difficulty levels

### Easy

- Choose uniformly at random among legal moves.

### Medium

Heuristic order on each computer turn:

1. If a move wins immediately, play it.
2. Else if the human can win on the next turn, block that cell.
3. Else prefer center, then corners, then edges (first available in that order).
4. Else random legal move.

### Hard

- Optimal play for this grid size (e.g. minimax with terminal evaluation, or
  equivalent full search).
- On an empty board as second player, the computer should not lose (best outcome
  is win or tie depending on human play).

## User interface

- Mode selector before starting: Human vs Human / Human vs Computer
- When vs computer: difficulty selector (Easy / Medium / Hard) before or at game
  start; changing difficulty mid-game may reset the board (document chosen
  behavior in implementation)
- Optional short delay before showing the computer's move for polish; not
  required for acceptance

## Computer player API

Abstract behind an interface so tests can swap strategies:

- Input: current board, computer's mark, human's mark
- Output: index of chosen legal move

Implementations: `EasyStrategy`, `MediumStrategy`, `HardStrategy`.

## Implementation steps

1. Add mode and difficulty to app state without breaking plan00 flows.
2. After each human move in vs computer mode, invoke the selected strategy and
   apply the returned move if the game is still `playing`.
3. Ensure computer does not move on human's turn or after game over.
4. Keep all win/draw checks in the shared rules engine from plan00.

## Acceptance criteria

- Human vs Human matches plan00 behavior.
- In vs computer mode, the computer only moves when it is its turn and only
  legal moves are played.
- **Easy** is regularly beatable by a careful human.
- **Medium** blocks obvious wins and takes obvious wins more often than Easy.
- **Hard** never loses when playing second from an empty board; against perfect
  human play as first player, outcome is tie.
- Difficulty and mode can be changed without corrupting board state (via reset
  or defined rules).

## Testing

- Unit tests per strategy on fixed positions (must block, must win, random
  coverage for Easy).
- Regression suite for plan00 rules engine unchanged.
- Optional simulation: many random Easy games complete without errors.

## Out of scope

- Network play ([plan02.md](plan02.md))
- Learning AI or opening books beyond minimax/heuristics
- Adjustable human mark (always X for human unless product decides otherwise in
  implementation)

## Done when

All acceptance criteria pass, strategy unit tests pass, and manual play confirms
all three difficulties in vs computer mode.
