# Architecture

```mermaid
flowchart LR
  ISO[pippi.iso] --> EX[pipeline/extract.py]
  EX --> A[site/assets]
  EX --> L[work/lingo]
  L --> T[pipeline/lingo2js.py]
  T --> J[src/lingo]
  A --> D[engine/director.js]
  J --> D
  D --> V[engine/view.js]
  V --> D
```

## Runtime (`src/engine/`)

| File | Role |
|---|---|
| `director.js` | Casts, score playback, sprites, events, navigation. No DOM and no Phaser. |
| `builtins.js` | The Lingo functions that the game calls. |
| `values.js` | Lingo value rules: symbols, 1-based lists, property lists, comparison without case. |
| `view.js` | Phaser scene. Draws the sprite channels with their inks and sends input to the Director. |
| `audio.js` | The two Director sound channels on WebAudio, with a master volume. |

The Director talks to the outside only through its `host` object (see the top of `director.js`). The tests use a second host in `tests/headless.js`.

## Scripts

Each handler is a generator. `updateStage` and the loops that wait for the mouse or a sound yield one rendered frame. `Director.step()` resumes the task. Keys and mouse events that arrive while a script is busy are queued.

## Director behaviour that the game depends on

- `marker(n)` counts all score markers, also the unnamed ones.
- `play done` from a frame script returns to the frame after the call.
- `puppetSprite(n, FALSE)` keeps the sprite values until the next frame.
- Each trails channel draws into its own layer, just below that channel.
- `the key` holds Director characters for the arrow keys (`KEYS` in `view.js`).
- A sprite scales its bitmap only when it has the stretch flag.
