# Multi-Player Through the Network (Internet)

## Goal

Two players on **different devices and networks** complete a full game using the
same rules as [requirements.md](requirements.md). Gameplay and validation stay
**client-side**; connection uses **WebRTC peer-to-peer** per platform
requirements—no custom game server.

## Dependencies

- [plan00.md](plan00.md) rules engine (required)
- [plan01.md](plan01.md) UI patterns (optional reuse for lobby/mode screens)

## Roles

| Role | Responsibilities |
| ---- | ---------------- |
| Host | Creates a room, generates connection offer, moves first (or as agreedin `hello` handshake) |
| Guest | Joins via invite/signaling payload, answers connection, plays second side unless swapped in handshake |

## Signaling (no bespoke game server)

WebRTC still needs a path to exchange SDP and ICE candidates. Acceptable
approaches for this project:

1. **Manual:** Host copies offer text; guest pastes and returns answer text
   (suitable for demos and local testing).
2. **Ephemeral relay:** A minimal public or third-party signaling room (browser
   posts messages only until connected); no game state on the server.
3. **Same LAN:** mDNS or local discovery if implementation adds it
   later—optional, not required for acceptance.

Document the chosen option during implementation. After the data channel is
open, all game messages flow P2P.

## Connection and game protocol

Use a JSON message envelope:

```json
{
  "v": 1,
  "type": "move",
  "payload": { }
}
```

### Message types

| type | Purpose |
| ---- | ------- |
| `hello` | Exchange protocol version, assigned marks (`x` / `o`), and optional display names |
| `move` | `cellIndex` (0–8), `seq` monotonic sequence from sender |
| `sync` | Full move list + whose turn; recover after suspicion of desync |
| `rematch` | Proposal to reset; both must agree or host resets |
| `forfeit` | Peer resigns; other side wins |

### Authority model

- **Host-authoritative:** Host applies incoming moves only if legal per local
  engine; guest sends intents; host broadcasts accepted state or rejects
  silently and sends `sync`.
- Alternative: **symmetric** validation—both peers apply the same move if
  legal; on mismatch, request `sync` from host.

Pick one model in implementation and test disconnect edge cases.

## User interface

- **Create room** (host) and **Join room** (guest)
- Visible connection state: `connecting`, `connected`, `failed`, `disconnected`
- Grid and turns mirror local play; disable input when not your turn or while
  disconnected
- Clear message when peer disconnects; offer rematch or return to lobby
- Do not expose sensitive browser APIs beyond what WebRTC requires

## Security and privacy

- Casual play only; treat the peer as untrusted for **moves**—always validate
  with the local rules engine.
- Do not send credentials or personal data in game messages.
- Warn users that display names in `hello` are unverified.

## Implementation steps

1. Reuse plan00 board logic for apply/validate on both peers.
2. Implement WebRTC data channel wrapper (offer/answer/ICE, reconnect policy
   documented).
3. Implement message handlers for the table above with version field `v`.
4. Build lobby UI for chosen signaling method.
5. Test host/guest across two browser profiles or machines.

## Acceptance criteria

- Two browsers over the internet (not only localhost) complete at least one full
  game to win or draw.
- Illegal remote moves do not change local state.
- Turn order matches handshake; wrong-turn input is rejected locally.
- Disconnect shows a clear state; user can leave lobby or attempt rematch
  without stale UI.
- No dependency on a custom application server for move relay after connect.

## Testing

- Unit tests for message serialization and validation helpers.
- Integration test with two automated peers where feasible (e.g. headless or
  scripted channel).
- Manual cross-network test checklist in test plan.

## Out of scope

- Global matchmaking, skill rating, or accounts
- Spectator mode or more than two players
- Server-stored replays
- Computer opponent over the network (human vs human only in this phase)

## Done when

Acceptance criteria are met, manual cross-browser checklist is signed off, and
signaling approach is documented in the implementation repo (README or dev
docs—not a requirement to duplicate here).
