# PippiJS

*Pippi Langkous*, the 1996 CD-ROM by Ahead Multimedia, running in your browser.

**[Play it here](https://blackdragonbe.github.io/PippiJS/)**

The original was made in Macromedia Director 7. PippiJS keeps its score and its scripts: the Lingo code is translated to JavaScript, and a small Director runtime plays it on top of [Phaser](https://phaser.io/) 4.

| The language screen | The start of the game |
|---|---|
| ![Twelve flags to pick a language](docs/images/languages.jpg) | ![Pippi lifting her horse](docs/images/title.jpg) |
| **A story page** | **The pancake game** |
| ![A page of a story with its text](docs/images/story.jpg) | ![Pippi baking pancakes while the monkey waits](docs/images/pancakes.jpg) |

## What's in it

- The house, the story books and five mini-games: pancakes, dressing up, memory, music and a jigsaw puzzle.
- All twelve languages of the disc.
- Sound on/off, volume and full screen under the game.

Play with the mouse or a touch screen. The pancake game also uses the keyboard: press any key to turn the monkey around, and `0` to stop.

## Run it on your own computer

You need [Node.js](https://nodejs.org/) 22 or newer.

```sh
git clone https://github.com/BlackDragonBE/PippiJS.git
cd PippiJS
npm ci
npm run bundle
```

On Windows, double-click `play.cmd`. On other systems, serve the `site/` folder with any static web server. For development, `npm start` runs Vite with the sources, and `npm test` runs the game headless.

Extracting the assets again from the CD is described in [docs/data-and-assets.md](docs/data-and-assets.md). The other documents are listed in [AGENTS.md](AGENTS.md).

## Rights

This is an unofficial, non-commercial fan project to keep an old game playable. It is not affiliated with or endorsed by any rights holder.

Pippi Longstocking was created by Astrid Lindgren, with illustrations by Ingrid Vang Nyman. The game, its artwork, sounds and texts belong to their owners (Ahead Multimedia, Nordic Licensing and the heirs of the creators). That includes everything in `site/assets/` and the scripts in `src/lingo/`, which are translations of the original code. If you are a rights holder and want something removed, please open an issue.

The [MIT license](LICENSE) covers only the code written for this port: the runtime, the web page, the extraction tools and the tests.
