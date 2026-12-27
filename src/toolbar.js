// The toolbar under the game: sound on/off, volume and full screen.
const STORAGE_KEY = 'pippi.sound'

const speaker = (rest) => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/><path d="${rest}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
const ICON_SOUND = speaker('M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12')
const ICON_MUTED = speaker('M16 9.5l5 5M21 9.5l-5 5')

/**
 * Wire the controls of `bar`. `onVolume` gets the volume (0-1, 0 when muted), now and after every change.
 * @return {() => number} the volume as it is now
 */
export function createToolbar (bar, fullscreenTarget, onVolume) {
  const settings = { volume: 1, muted: false, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') }
  const mute = bar.querySelector('.icon-btn')
  const range = bar.querySelector('input[type=range]')
  const full = bar.querySelector('.fullscreen-btn')
  const volume = () => (settings.muted ? 0 : settings.volume)

  const redraw = () => {
    bar.classList.toggle('muted', settings.muted)
    mute.innerHTML = settings.muted ? ICON_MUTED : ICON_SOUND
    mute.title = settings.muted ? 'Geluid aan' : 'Geluid uit'
    mute.setAttribute('aria-label', mute.title)
    range.value = Math.round(settings.volume * 100)
  }
  const change = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    redraw()
    onVolume(volume())
  }

  mute.addEventListener('click', () => {
    settings.muted = !settings.muted
    change()
  })
  range.addEventListener('input', () => {
    settings.volume = Number(range.value) / 100
    change()
  })
  full.addEventListener('click', () => fullscreenTarget.requestFullscreen())
  // iPhone has no full screen for pages
  full.hidden = !document.fullscreenEnabled
  // Give the keyboard back to the game after a click; Tab still reaches the controls.
  bar.addEventListener('pointerup', () => setTimeout(() => document.activeElement?.blur()))

  redraw()
  return volume
}
