# Build, run, debug, deploy

## Commands

| Command | Effect |
|---|---|
| `npm ci` | Install the dependencies. |
| `npm start` | Vite dev server on port 8081. It loads `src/` instead of `bundle.js`. |
| `npm run bundle` | Build `site/bundle.js`. |
| `npm test` | Run the headless tests. They need `site/assets/`. |
| `play.cmd` | Windows: serve `site/` on port 37480 and open the browser. Build the bundle first. |

## URL parameters

| Parameter | Effect |
|---|---|
| `movie=GCAKE` | Open this movie. The default is `START`. |
| `frame=anim` | Start at this frame number or label. |

A story book that you open with `movie=` shows a black box instead of its text, because the menu did not set the language. To see the text, start at the menu and run in the console: `stage.director.pending = { movie: 'SVIL1', frame: 1 }; stage.director.navigate()`.

The browser console has `window.stage`. `stage.director` holds the runtime state.

## Stored settings

`localStorage` keys: `pippi.prefs` (the settings of the game) and `pippi.sound` (volume and mute of the web page).

## Tests

`tests/headless.js` runs the Director core with a fake audio host. A test drives the game with `mouseDown`, `keyDown` and `update`. Visual behaviour and real input are not covered: check those in a browser.

## Deploy

`.github/workflows/pages.yml` runs on each push to `main`: install, test, bundle, and publish `site/` to GitHub Pages. A pull request runs the tests and the build only.
