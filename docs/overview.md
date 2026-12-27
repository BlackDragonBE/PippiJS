# Repo layout

| Path | Content |
|---|---|
| `site/` | The served game: `index.html`, `style.css`, `assets/`, and the built `bundle.js` (not in git). |
| `src/index.js` | Entry point. Reads the URL parameters and starts Phaser. |
| `src/toolbar.js` | Sound, volume and full screen buttons. |
| `src/engine/` | The Director runtime and the Phaser view. |
| `src/lingo/` | Generated: one JavaScript module per cast, from the original Lingo. |
| `pipeline/` | Python: extraction from the ISO and the Lingo translator. |
| `tests/` | Vitest tests that run the game without a browser. |
| `tools/serve.ps1` | Static file server for Windows. `play.cmd` uses it. |
| `work/` | Intermediate files of the pipeline (not in git). |

## Casts

Each folder in `site/assets/` and each module in `src/lingo/` is one cast of the original.

| Cast | Content |
|---|---|
| `start`, `logo`, `menu` | Start, logo, language and settings screens. |
| `shared` | Members and scripts that all movies use. |
| `rhall`, `rkitc`, `rbed`, `ratti`, `rgard` | Rooms: hall, kitchen, bedroom, attic, garden. |
| `gcake`, `gcloth`, `gmem`, `gmusic`, `gpuz` | Mini-games: pancakes, dressing up, memory, music, puzzle. |
| `svil1`, `svil2`, `scake`, `stram` | Story books. |

`site/assets/pimusic/` holds music. `site/assets/pippisnd/p<language>/` holds speech, one folder per language.
