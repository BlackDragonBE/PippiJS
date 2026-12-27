import { expect, test, vi } from 'vitest'
import { click, createGame, run } from './headless.js'

const PREFS = JSON.stringify({ 'PIPPI_DATA/DATA': '[#pctrl: 1, #ctrlsnd: 1, #userName: "test", #planguage: "hol", #showtext: 1, #pspeed: 2, #pmode: 0]' })

/** A Dutch game that has booted to the title screen. */
async function boot () {
  const game = createGame({ prefs: PREFS })
  await game.loadMovie('START')
  await run(game, 30, () => game.movieName === 'MENU')
  await run(game, 2)
  return game
}

async function open (game, movie, frame = 1, seconds = 5) {
  game.pending = { movie, frame }
  game.navigate()
  await run(game, seconds)
}

test('every movie runs without script errors', async () => {
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  const game = await boot()
  for (const movie of ['RGARD', 'RHALL', 'RKITC', 'RBED', 'RATTI', 'GPUZ', 'GMEM', 'GMUSIC', 'GCAKE', 'GCLOTH', 'SCAKE', 'STRAM', 'SVIL1', 'SVIL2']) {
    await open(game, movie)
    expect(game.movieName).toBe(movie)
  }
  expect(game.errors).toEqual([])
}, 60000)

test('frames that pass before the first movie has loaded do nothing', () => {
  const game = createGame()
  game.update(1000)
  expect(game.errors).toEqual([])
})

test('a story page shows its Dutch text', async () => {
  const game = await boot()
  await open(game, 'SVIL1', 1, 10)
  const text = game.channels[42]
  // The text is the member after the language marker "hol": Lingo adds the scene "01" as a number.
  expect(text.member).toBe(game.memberNumber('hol') + 1)
  expect(game.rect(text)).not.toBeNull()
})

test('a story page reads its narration only once', async () => {
  const game = await boot()
  const narration = []
  const { play } = game.host.audio
  game.host.audio.play = (channel, key, loop) => {
    if (channel === 1) narration.push(key)
    play(channel, key, loop)
  }
  await open(game, 'SVIL1', 1, 20)
  expect(narration).toEqual(['pippisnd/phol/pl/pl01'])
})

test('a sprite without the stretch flag keeps the size of its bitmap', async () => {
  const game = await boot()
  await open(game, 'GCAKE')
  // The score stores a height of 107 for the 7 pixel high plate.
  expect(game.channels[17].h).toBe(7)
})

test('the buttons of the settings screen have a place on the stage', async () => {
  const game = await boot()
  await open(game, 'MENU', 'SEHOL', 2)
  const buttons = game.channels.filter((ch) => ch?.member && game.memberData(ch.lib, ch.member)?.t === 'button')
  expect(buttons.length).toBeGreaterThan(0)
  for (const ch of buttons) expect(game.rect(ch)).not.toBeNull()
})

test('the pancake game throws pancakes, takes keys and comes back after a miss', async () => {
  const game = await boot()
  await open(game, 'GCAKE', 1, 1)
  // The monkey's scripts start on enterFrame; nobody catches the first pancake.
  expect(await run(game, 30, () => game.G.t_cake.mystate === 1)).toBe(true)
  const direction = game.G.n_dir
  game.keyDown('\x1c') // left arrow: every key turns the monkey round
  // Stop at the turn: the monkey turns back by himself at a wall.
  expect(await run(game, 0.5, () => game.G.n_dir !== direction)).toBe(true)
  expect(await run(game, 60, () => game.frame >= 139 && game.frame <= 178)).toBe(true) // the horse passes
  expect(await run(game, 30, () => game.frame < 77)).toBe(true) // and `play done` returns to the game
  expect(game.errors).toEqual([])
}, 60000)

test('Pippi keeps a dress after its animation', async () => {
  const game = await boot()
  await open(game, 'GCLOTH')
  await click(game, 9) // the dress drawer
  await run(game, 3)
  await click(game, 8) // the third dress, which is animated
  await run(game, 15)
  expect(game.memberData(game.channels[16].lib, game.channels[16].member).name).toBe('dress3')
})
