# AGENTS.md

Index for agents that work in this repo. Read the doc for your task.

PippiJS is a browser port of the Director 7 CD-ROM *Pippi Langkous* (1996), built on Phaser 4. It is published at https://blackdragonbe.github.io/PippiJS/.

## Docs index

| Doc | Read it when |
|---|---|
| [docs/overview.md](docs/overview.md) | You need the repo layout. |
| [docs/build-and-run.md](docs/build-and-run.md) | You build, test, debug or deploy. |
| [docs/architecture.md](docs/architecture.md) | You change the runtime, the view or the translator. |
| [docs/data-and-assets.md](docs/data-and-assets.md) | You touch `site/assets/` or `pipeline/`. |
| [docs/differences.md](docs/differences.md) | You change behaviour that differs from the original, or you look for known limits. |

## Rules

- Do not edit `src/lingo/`. `pipeline/lingo2js.py` writes it. Fix the translator or the runtime.
- Do not edit `site/bundle.js`. `npm run bundle` writes it.
- Do not edit `site/assets/`. `pipeline/extract.py` writes it.
- A game bug is usually a gap in the Director runtime. Compare with the Lingo script before you change behaviour.
- Keep port 37480 in `play.cmd`. The browser stores settings per address and port.
- Windows is the main host. Use `.cmd` and PowerShell for user-facing tools.
- The game files are not ours. See "Rights" in [README.md](README.md).
