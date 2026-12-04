# Tic Tac Toe AI Exploration

A small, deliberate playground for **learning how to work with AI**: scoping
work, writing requirements, phased plans, and implementing step by step with an
agent—not a production product or a novel game.

Tic-tac-toe is the vehicle on purpose. The rules are familiar, the feature arc
is clear (local two-player → computer opponent → network play), and the codebase
can stay focused so most of the learning is about **process** rather than
domain complexity.

## What this repo is for

- Practicing **requirements** that stay concrete without over-specifying the
  stack
- Breaking delivery into **plans** (`plan00`, `plan01`, `plan02`) with
  dependencies and a single active phase
- Using AI for drafting docs, implementation, and review while you stay in
  control of decisions (framework choice, architecture, when to ship a phase)
- Exploring **game AI** in a controlled setting (heuristics and optimal play on
  a 3×3 board) as one slice of “AI,” alongside **workflow AI** in the editor

## What gets built (eventually)

Phased plans describe a **client-only web app**: hot-seat play, a computer
opponent at three difficulties, then internet multiplayer via WebRTC—without a
custom game server. Implementation follows the planning docs; application code
lands as each phase becomes active.

## Running it

Requires Node.js. Built with TypeScript (no UI framework), Vite and Vitest.

```sh
npm install
npm run dev     # local dev server
npm test        # unit tests
npm run build   # type-check and build to dist/
```

## Planning docs

Start here: [docs/planning/index.md](docs/planning/index.md)

| Document | Role |
| -------- | ---- |
| [requirements.md](docs/planning/requirements.md) | Platform, rules, UX, constraints |
| [plan00.md](docs/planning/plan00.md) | Two players, same machine (**active**) |
| [plan01.md](docs/planning/plan01.md) | Human vs computer |
| [plan02.md](docs/planning/plan02.md) | Two players over the network |

## Status

Planning scaffolding is in place; **plan00** (local two-player) is the current
implementation focus. See the status table in
[docs/planning/index.md](docs/planning/index.md) for the source of truth.

## Agents Used

- Composer 2.5 (Fast): All planning.

## License

See [LICENSE](LICENSE).
