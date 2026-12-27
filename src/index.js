// Entry point. Dev parameters: ?movie=RKITC&frame=anim&lang=hol
import Phaser from 'phaser'
import { Stage } from './engine/view.js'
import { STAGE } from './engine/director.js'
import code from './lingo/index.js'
import { createToolbar } from './toolbar.js'

const params = new URLSearchParams(location.search)
const wanted = params.get('frame') || 1
// A number is a frame, any other text a label.
const frame = Number(wanted) || wanted

const overlay = document.getElementById('overlay')
const volume = createToolbar(document.getElementById('settings'), document.getElementById('stage'), (v) => stage.audio?.setVolume(v))
const show = (text) => {
  overlay.textContent = text
  overlay.hidden = false
}

const stage = new Stage(code, {
  volume,
  movie: params.get('movie') || 'START',
  frame: Number(frame) || frame,
  quit: () => show('Tot ziens! Klik om opnieuw te beginnen.'),
  error: (error) => {
    console.error(error)
    show(`Fout: ${error.message}. Klik om opnieuw te beginnen.`)
  },
})

let game = null
overlay.addEventListener('click', () => {
  if (game) {
    location.reload()
    return
  }
  overlay.hidden = true
  game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    width: STAGE.width,
    height: STAGE.height,
    backgroundColor: '#000000',
    scene: stage,
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    audio: { noAudio: true },
  })
  window.stage = stage
})
