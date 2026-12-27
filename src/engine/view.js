// Phaser scene that draws the Director channels and passes the input on.
import Phaser from 'phaser'
import { Director, STAGE } from './director.js'
import { Audio } from './audio.js'

const BASE = 'assets/'
const STORAGE_KEY = 'pippi.prefs'
const INK_COPY = 0
const INK_MATTE = 8
const INK_TRANSPARENT = 36

const loadImage = (url) => new Promise((resolve, reject) => {
  const image = new Image()
  image.onload = () => resolve(image)
  image.onerror = () => reject(new Error(`cannot load ${url}`))
  image.src = url
})

const json = async (url) => {
  const r = await fetch(url)
  if (!r.ok) throw new Error(`${r.status} ${url}`)
  return r.json()
}

/** The characters that `the key` holds in Director for keys without a printable one. */
const KEYS = { ArrowLeft: '\x1c', ArrowRight: '\x1d', ArrowUp: '\x1e', ArrowDown: '\x1f', Enter: '\r', Backspace: '\b', Tab: '\t', Escape: '\x1b' }

/** A colour of the Macintosh 8-bit system palette as [r, g, b]. */
function color (index) {
  if (index < 215) return [index / 36, index / 6 % 6, index % 6].map((v) => 255 - 51 * Math.floor(v))
  if (index === 255) return [0, 0, 0]
  const level = [238, 221, 187, 170, 136, 119, 85, 68, 34, 17][(index - 215) % 10]
  const ramp = Math.floor((index - 215) / 10)
  return [0, 1, 2].map((c) => (ramp === 3 || ramp === c ? level : 0))
}

/** Make a colour of a sprite see-through: everywhere (ink 36, the back colour) or only the outside (matte, white). */
function key (context, w, h, ink, rgb) {
  const image = context.getImageData(0, 0, w, h)
  const d = image.data
  const white = (i) => d[i * 4] === rgb[0] && d[i * 4 + 1] === rgb[1] && d[i * 4 + 2] === rgb[2] && d[i * 4 + 3] === 255
  if (ink === INK_TRANSPARENT) {
    for (let i = 0; i < w * h; i++) if (white(i)) d[i * 4 + 3] = 0
  } else {
    const stack = []
    const push = (i) => {
      if (!white(i)) return
      d[i * 4 + 3] = 0
      stack.push(i)
    }
    for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x) }
    for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1) }
    while (stack.length) {
      const i = stack.pop()
      const x = i % w
      if (x > 0) push(i - 1)
      if (x < w - 1) push(i + 1)
      if (i >= w) push(i - w)
      if (i < w * (h - 1)) push(i + w)
    }
  }
  context.putImageData(image, 0, 0)
}

export class Stage extends Phaser.Scene {
  constructor (code, hooks) {
    super('stage')
    this.code = code
    this.hooks = hooks
    this.casts = new Map()
    this.atlases = new Map()
    this.images = []
  }

  create () {
    const audio = new Audio(BASE)
    audio.setVolume(this.hooks.volume())
    this.audio = audio
    this.files = new Set()
    this.trails = []
    const host = {
      audio,
      files: this.files,
      loadCast: (name) => this.loadCast(name),
      storage: {
        get: () => localStorage.getItem(STORAGE_KEY),
        set: (v) => localStorage.setItem(STORAGE_KEY, v),
      },
      hit: (ch, x, y) => this.hit(ch, x, y),
      stamp: (ch) => this.stamp(ch),
      alert: (text) => window.alert(text),
      quit: () => this.hooks.quit(),
      error: (error) => this.hooks.error(error),
    }
    this.director = new Director(host, this.code)

    const point = (p) => [p.worldX, p.worldY]
    this.input.on('pointerdown', (p) => this.director.mouseDown(...point(p)))
    this.input.on('pointermove', (p) => this.director.mouseMove(...point(p)))
    this.input.on('pointerup', (p) => this.director.mouseUp(...point(p)))
    this.input.on('pointerupoutside', (p) => this.director.mouseUp(...point(p)))
    this.input.keyboard.on('keydown', (e) => {
      // Keys on a focused control of the toolbar belong to that control.
      if (e.target.closest?.('#settings')) return
      const key = e.key.length === 1 ? e.key : KEYS[e.key]
      if (!key) return
      e.preventDefault()
      this.director.keyDown(key)
    })

    json(`${BASE}files.json`).then((list) => {
      for (const f of list) this.files.add(f)
      return this.director.loadMovie(this.hooks.movie, this.hooks.frame)
    }).catch(this.hooks.error)
  }

  loadCast (name) {
    let cast = this.casts.get(name)
    if (!cast) {
      cast = json(`${BASE}${name}/data.json`).then(async (data) => {
        const pages = []
        for (let i = 0; i < data.atlases; i++) pages.push(loadImage(`${BASE}${name}/atlas${i}.webp`))
        this.atlases.set(name, await Promise.all(pages))
        for (const num in data.members) Object.assign(data.members[num], { cast: name, num: Number(num) })
        return data
      })
      this.casts.set(name, cast)
    }
    return cast
  }

  /** The Phaser texture of a bitmap member drawn with the ink and colours of a sprite. */
  bitmap (m, ch) {
    const variant = ch.ink === INK_MATTE || ch.ink === INK_TRANSPARENT ? ch.ink : INK_COPY
    const mono = m.depth === 1
    const name = `${m.cast}/${m.num}/${variant}/${mono ? `${ch.fore}-${ch.back}` : variant === INK_TRANSPARENT ? ch.back : 0}`
    if (!this.textures.exists(name)) {
      const texture = this.textures.createCanvas(name, m.w, m.h)
      const context = texture.getContext('2d', { willReadFrequently: true })
      context.drawImage(this.atlases.get(m.cast)[m.a], m.u, m.v, m.w, m.h, 0, 0, m.w, m.h)
      if (mono) {
        // A 1-bit bitmap takes the colours of its sprite.
        const image = context.getImageData(0, 0, m.w, m.h)
        const fore = color(ch.fore)
        const back = color(ch.back)
        for (let i = 0; i < image.data.length; i += 4) image.data.set(image.data[i] ? back : fore, i)
        context.putImageData(image, 0, 0)
      }
      if (variant !== INK_COPY) key(context, m.w, m.h, variant, color(variant === INK_TRANSPARENT ? ch.back : 0))
      texture.refresh()
    }
    return name
  }

  /** The texture of a filled rectangle shape; unfilled shapes are invisible click areas. */
  shape (m, ch) {
    if (!m.fill || (ch.ink === INK_TRANSPARENT && ch.fore === ch.back)) return null
    if (m.pattern) return this.dither(ch)
    const name = `colour/${ch.fore}`
    if (!this.textures.exists(name)) {
      const texture = this.textures.createCanvas(name, 1, 1)
      const context = texture.getContext('2d')
      context.fillStyle = `rgb(${color(ch.fore)})`
      context.fillRect(0, 0, 1, 1)
      texture.refresh()
    }
    return name
  }

  /** The 50% checkerboard that greys out the scanning settings: the only patterned shape of the game. */
  dither (ch) {
    const name = `dither/${ch.w}x${ch.h}/${ch.back}`
    if (!this.textures.exists(name)) {
      const texture = this.textures.createCanvas(name, ch.w, ch.h)
      const context = texture.getContext('2d')
      context.fillStyle = `rgb(${color(ch.back)})`
      for (let y = 0; y < ch.h; y++) {
        for (let x = y & 1; x < ch.w; x += 2) context.fillRect(x, y, 1, 1)
      }
      texture.refresh()
    }
    return name
  }

  /** Text fields, check boxes and radio buttons. */
  widget (m, ch) {
    const name = `${m.cast}/${m.num}/${ch.w}x${ch.h}/${m.hilite || 0}/${m.text || ''}`
    if (!this.textures.exists(name)) {
      const texture = this.textures.createCanvas(name, ch.w, ch.h)
      const context = texture.getContext('2d')
      context.font = '12px Geneva, Arial, sans-serif'
      context.textBaseline = 'middle'
      let x = 1
      const middle = Math.min(ch.h / 2, 9)
      if (m.t === 'button' && m.btn > 1) {
        context.fillStyle = '#fff'
        context.strokeStyle = '#000'
        context.beginPath()
        if (m.btn === 3) context.arc(7, middle, 5.5, 0, Math.PI * 2)
        else context.rect(1.5, middle - 5.5, 11, 11)
        context.fill()
        context.stroke()
        if (m.hilite) {
          context.beginPath()
          if (m.btn === 3) {
            context.fillStyle = '#000'
            context.arc(7, middle, 3, 0, Math.PI * 2)
            context.fill()
          } else {
            context.moveTo(1.5, middle - 5.5)
            context.lineTo(12.5, middle + 5.5)
            context.moveTo(12.5, middle - 5.5)
            context.lineTo(1.5, middle + 5.5)
            context.stroke()
          }
        }
        x = 16
      } else if (ch.ink !== INK_TRANSPARENT) {
        context.fillStyle = '#fff'
        context.fillRect(0, 0, ch.w, ch.h)
      }
      context.fillStyle = '#000'
      for (const [i, line] of (m.text || '').split('\n').entries()) context.fillText(line, x, middle + i * 15)
      texture.refresh()
    }
    return name
  }

  texture (ch) {
    const m = ch.member ? this.director.memberData(ch.lib, ch.member) : null
    if (!m || !ch.w || !ch.h) return null
    if (m.t === 'bitmap') return m.a === undefined ? null : this.bitmap(m, ch)
    if (m.t === 'button' || m.t === 'field') return this.widget(m, ch)
    if (m.t === 'shape') return this.shape(m, ch)
    return null
  }

  hit (ch, x, y) {
    const m = this.director.memberData(ch.lib, ch.member)
    const px = Math.floor(x * m.w / ch.w)
    const py = Math.floor(y * m.h / ch.h)
    return this.textures.getPixelAlpha(px, py, this.bitmap(m, ch)) > 0
  }

  /** Trails ink: leave the image of a sprite behind before it moves or changes. */
  stamp (ch) {
    const image = this.images[ch.n]
    if (!image?.visible) return
    // One layer for each channel, just under its sprite, so that lower channels do not cover the trail.
    const layer = this.trails[ch.n] || (this.trails[ch.n] = this.add.renderTexture(0, 0, STAGE.width, STAGE.height).setOrigin(0).setDepth(ch.n - 0.5))
    layer.draw(image).render()
  }

  update (time, delta) {
    const director = this.director
    director.update(Math.min(delta, 100))
    if (director.loading || !director.data) return
    if (this.movie !== director.movieName) {
      this.movie = director.movieName
      for (const layer of this.trails) layer?.clear().render()
    }
    const count = Math.max(director.channels.length, this.images.length)
    for (let n = 1; n < count; n++) {
      const ch = director.channels[n]
      const name = ch && this.texture(ch)
      let image = this.images[n]
      if (!name) {
        image?.setVisible(false)
        continue
      }
      if (!image) image = this.images[n] = this.add.image(0, 0, name).setOrigin(0).setDepth(n)
      const rect = director.rect(ch)
      if (image.texture.key !== name) image.setTexture(name)
      image.setPosition(rect[0], rect[1]).setDisplaySize(ch.w, ch.h).setVisible(true)
    }
    const { x, y } = director.mouse
    const cursor = !director.task && director.clickable(x, y) ? 'pointer' : 'default'
    if (cursor !== this.cursor) {
      this.cursor = cursor
      this.game.canvas.style.cursor = cursor
    }
  }
}
