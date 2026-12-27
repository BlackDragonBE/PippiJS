// Runs the Director core on the extracted data without a browser. Sounds "play" for a fixed time.
import { readFileSync } from 'node:fs'
import { Director } from '../src/engine/director.js'
import code from '../src/lingo/index.js'

const ASSETS = new URL('../site/assets/', import.meta.url)
const read = (path) => JSON.parse(readFileSync(new URL(path, ASSETS), 'utf8'))
const casts = new Map()
const files = new Set(read('files.json'))

export function createGame ({ prefs = null, soundMs = 300 } = {}) {
  const errors = []
  let stored = prefs
  const channels = {}
  let game = null
  game = new Director({
    files,
    loadCast: async (name) => {
      if (!casts.has(name)) {
        const data = read(`${name}/data.json`)
        for (const num in data.members) Object.assign(data.members[num], { cast: name, num: Number(num) })
        casts.set(name, data)
      }
      return casts.get(name)
    },
    audio: {
      play: (c, _key, loop) => { channels[c] = loop ? Infinity : game.time + soundMs },
      stop: (c) => { delete channels[c] },
      fadeOut: () => {},
      busy: (c) => game.time < (channels[c] || 0),
    },
    storage: { get: () => stored, set: (v) => { stored = v } },
    error: (error) => errors.push(`${game.movieName}@${game.frame}: ${error.message}`),
  }, code)
  game.errors = errors
  return game
}

/** Render `seconds` of the game at 60 frames a second; `until` stops early. */
export async function run (game, seconds, until) {
  for (let i = 0; i < seconds * 60; i++) {
    game.update(1000 / 60)
    if (game.loading) await new Promise((resolve) => setImmediate(resolve))
    if (until?.()) return true
  }
  return false
}

/** Press and release the mouse on the middle of a sprite. */
export async function click (game, n) {
  const [l, t, r, b] = game.rect(game.channels[n])
  game.mouseDown((l + r) / 2, (t + b) / 2)
  await run(game, 0.2)
  game.mouseUp((l + r) / 2, (t + b) / 2)
  await run(game, 0.5)
}
