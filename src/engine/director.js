// The part of Director 7 that the game uses: casts, score playback, sprites, events and the Lingo
// builtins. It has no DOM or Phaser code; view.js draws `channels` and feeds the input.
//
// host: {
//   loadCast(name) -> Promise<data.json of the cast>
//   audio: { play(channel, key, loop), stop(channel), busy(channel) }
//   files: Set of the external sound files ('pimusic/pbott', 'pippisnd/phol/pt/pt01', ...)
//   storage: { get() -> string|null, set(string) }
//   hit?(sprite, x, y) -> boolean   pixel test of a matte sprite
//   alert?(text), quit?(), stamp?(sprite)
// }
import * as V from './values.js'
import { createBuiltins } from './builtins.js'

const LIB_SIZE = 65536
export const STAGE = { width: 512, height: 384 }

export class LingoObject {
  constructor (methods) {
    this.methods = methods
  }
}

const ABORT = Symbol('abort')

export class Director {
  constructor (host, code) {
    this.host = host
    this.code = code // { cast name: translated Lingo module }
    this.G = {}
    this.channels = []
    this.the_ = {}
    this.mouse = { x: 0, y: 0, down: false }
    this.key = ''
    this.clickOn = 0
    this.time = 0 // milliseconds since start
    this.timerStart = 0
    this.actorList = []
    this.task = null
    this.events = []
    this.pending = null
    this.returns = []
    this.movieName = ''
    this.frame = 0
    this.loading = true // until the first movie is there
    this.halted = false
    this.acc = 0
    this.fps = 8
    this.pressed = null
    this.scoreSound = {}
    this.soundOwner = {}
    this.timeout = { length: 0, start: 0, script: '' }
    this.builtins = createBuiltins(this)
    Object.assign(this, V) // eq, truth, cat, chunk, ... are called on R by the translated scripts
  }

  // ----- movies -----
  async loadMovie (name, frame = 1) {
    this.loading = true
    const id = name.toLowerCase()
    const [movie, shared] = await Promise.all([this.host.loadCast(id), this.host.loadCast('shared')])
    this.movieName = name.toUpperCase()
    this.data = movie
    this.casts = [null, { id, data: movie, code: this.code[id] }, { id: 'shared', data: shared, code: this.code.shared }]
    this.overrides = new Map()
    this.names = null
    this.channels = []
    this.actorList = []
    this.returns = []
    this.scoreSound = {}
    this.fps = movie.fps
    this.the_.keydownscript = ''
    this.timeout.script = ''
    this.frame = 0
    this.loading = false
    this.enter(this.resolveFrame(frame))
  }

  resolveFrame (target) {
    if (typeof target === 'number') return target
    const labels = this.data.labels
    const name = V.str(target).toLowerCase()
    const found = Object.keys(labels).find((l) => l.toLowerCase() === name)
    if (found === undefined) throw new Error(`${this.movieName}: no label "${target}"`)
    return labels[found]
  }

  get frameLabel () {
    const found = Object.entries(this.data.labels).find(([, f]) => f === this.frame)
    return found ? found[0] : 0
  }

  marker (n) {
    const marks = this.data.markers
    let i = marks.findLastIndex((f) => f <= this.frame)
    i = Math.max(0, i) + n
    return marks[Math.min(Math.max(i, 0), marks.length - 1)] ?? 1
  }

  // ----- score -----
  rowAt (rows, frame) {
    if (rows) for (const row of rows) if (frame >= row[0] && frame <= row[1]) return row
    return null
  }

  channel (n) {
    return this.channels[n] || (this.channels[n] = { n, lib: 1, member: 0, ink: 0, x: 0, y: 0, w: 0, h: 0, flags: 0, fore: 255, back: 0, puppet: false, over: {}, row: null, span: null })
  }

  load (ch) {
    const row = ch.row
    if (row) {
      const [, , lib, member, ink, x, y, w, h, flags, fore, back] = row
      Object.assign(ch, { lib, member, ink, x, y, w, h, flags, fore, back })
      // The score keeps stale sizes: only a sprite with the stretch flag scales its bitmap.
      const m = flags & 2 ? null : this.memberData(lib, member)
      if (m?.t === 'bitmap') Object.assign(ch, { w: m.w, h: m.h })
    } else {
      Object.assign(ch, { lib: 1, member: 0, ink: 0, x: 0, y: 0, w: 0, h: 0, flags: 0, fore: 255, back: 0 })
    }
    for (const [prop, v] of Object.entries(ch.over)) this.apply(ch, prop, v)
  }

  enter (frame) {
    if (frame > this.data.frames || frame < 1) frame = 1
    this.frame = frame
    const { sprites, spans, sounds, tempo } = this.data
    const numbers = new Set([...Object.keys(sprites), ...this.channels.filter(Boolean).map((c) => c.n)].map(Number))
    for (const n of numbers) {
      const ch = this.channel(n)
      const row = this.rowAt(sprites[n], frame)
      const span = this.rowAt(spans[n], frame)
      if (ch.puppet) {
        ch.span = span
        continue
      }
      if (span !== ch.span) ch.over = {}
      else if (row === ch.row) continue
      ch.span = span
      ch.row = row
      if (ch.member && ch.flags & 1) this.host.stamp?.(ch) // trails ink
      this.load(ch)
    }
    for (const [at, fps] of tempo) if (at === frame) this.fps = fps
    for (const c of [1, 2]) {
      const row = this.rowAt(sounds[c], frame)
      const key = row ? `${row[2]}:${row[3]}` : ''
      if (key === (this.scoreSound[c] || '')) continue
      this.scoreSound[c] = key
      if (this.soundOwner[c] === 'puppet') continue
      if (row) this.playMember(c, { lib: row[2], num: row[3] }, 'score')
      else if (this.soundOwner[c] === 'score') this.stopSound(c)
    }
    for (const script of this.behaviors(this.rowAt(spans[0], frame))) {
      if (script.enterframe) this.events.unshift(() => script.enterframe(this, this.G))
    }
  }

  // ----- members -----
  memberData (lib, num) {
    return this.overrides.get(`${lib}:${num}`) || this.casts[lib]?.data.members[num]
  }

  /** A writable copy of a member, for the properties that scripts change. */
  edit (ref) {
    const key = `${ref.lib}:${ref.num}`
    let m = this.overrides.get(key)
    if (!m) {
      m = { cast: this.casts[ref.lib].id, num: ref.num, ...this.casts[ref.lib].data.members[ref.num] }
      this.overrides.set(key, m)
    }
    return m
  }

  member (id, castLib) {
    if (id && typeof id === 'object') return id
    let lib = 1
    if (castLib !== undefined) lib = typeof castLib === 'number' ? castLib : castLib.toLowerCase() === 'shared' ? 2 : 1
    if (typeof id === 'number') {
      if (id >= LIB_SIZE) return { lib: Math.floor(id / LIB_SIZE) + 1, num: id % LIB_SIZE }
      return { lib, num: id }
    }
    const wanted = V.str(id).toLowerCase()
    const libs = castLib !== undefined ? [lib] : [1, 2]
    for (const l of libs) {
      for (const num in this.casts[l].data.members) {
        if ((this.memberData(l, num).name || '').toLowerCase() === wanted) return { lib: l, num: Number(num) }
      }
    }
    for (const [key, m] of this.overrides) {
      if ((m.name || '').toLowerCase() === wanted) {
        const [l, num] = key.split(':').map(Number)
        return { lib: l, num }
      }
    }
    return { lib, num: -1 }
  }

  encode (ref) {
    return ref.num < 0 ? -1 : (ref.lib - 1) * LIB_SIZE + ref.num
  }

  memberNumber (id) {
    return this.encode(this.member(id))
  }

  // ----- sprites -----
  apply (ch, prop, v) {
    if (prop === 'loch') ch.x = Math.round(v)
    else if (prop === 'locv') ch.y = Math.round(v)
    else if (prop === 'membernum' || prop === 'member') {
      const ref = prop === 'member' ? v : { lib: ch.lib || 1, num: v % LIB_SIZE }
      if (prop === 'membernum' && v >= LIB_SIZE) ref.lib = Math.floor(v / LIB_SIZE) + 1
      ch.lib = ref.lib
      ch.member = ref.num
      const m = this.memberData(ref.lib, ref.num)
      if (m && !(ch.flags & 2)) {
        ch.w = m.w || 0
        ch.h = m.h || 0
      }
    } else throw new Error(`set sprite ${prop}`)
  }

  setSprite (n, prop, v) {
    const ch = this.channel(n)
    if (ch.member && ch.flags & 1) this.host.stamp?.(ch)
    this.apply(ch, prop, v)
    ch.over[prop] = v
  }

  spriteProp (n, prop) {
    const ch = this.channel(n)
    switch (prop) {
      case 'loch': return ch.x
      case 'locv': return ch.y
      case 'membernum': return ch.member
      case 'member': return { lib: ch.lib, num: ch.member }
      case 'type': return ch.member ? 16 : 0
      default: throw new Error(`the ${prop} of sprite`)
    }
  }

  puppetSprite (n, on) {
    const ch = this.channel(n)
    if (V.truth(on)) {
      ch.puppet = true
      return
    }
    // The sprite keeps its values until the next frame update loads it from the score again.
    ch.puppet = false
    ch.over = {}
    ch.row = undefined
  }

  /** [left, top, right, bottom] of a sprite, or null for an empty channel. */
  rect (ch) {
    const m = ch && ch.member ? this.memberData(ch.lib, ch.member) : null
    // Fields and buttons have no registration point: the sprite position is their top left corner.
    const widget = m && (m.t === 'field' || m.t === 'button')
    if (!m || (!m.w && !widget)) return null
    const left = widget ? ch.x : ch.x - Math.round(m.rx * ch.w / m.w)
    const top = widget ? ch.y : ch.y - Math.round(m.ry * ch.h / m.h)
    return [left, top, left + ch.w, top + ch.h]
  }

  within (a, b) {
    const p = this.rect(this.channels[a])
    const q = this.rect(this.channels[b])
    return p && q && p[0] >= q[0] && p[1] >= q[1] && p[2] <= q[2] && p[3] <= q[3] ? 1 : 0
  }

  intersects (a, b) {
    const p = this.rect(this.channels[a])
    const q = this.rect(this.channels[b])
    return p && q && p[0] < q[2] && q[0] < p[2] && p[1] < q[3] && q[1] < p[3] ? 1 : 0
  }

  rollOver (n) {
    const r = this.rect(this.channels[n])
    const { x, y } = this.mouse
    return r && x >= r[0] && x < r[2] && y >= r[1] && y < r[3] ? 1 : 0
  }

  // ----- properties -----
  get (target, prop) {
    if (target instanceof LingoObject) return target[prop]
    if (target && target.lib !== undefined) {
      const m = this.memberData(target.lib, target.num)
      if (prop === 'type') return m ? m.t : 'empty'
      if (!m) return undefined
      if (prop === 'rect') return [0, 0, m.w || 0, m.h || 0]
      if (prop === 'hilite') return m.hilite || 0
      if (prop === 'name') return m.name || ''
      if (prop === 'height') return m.h || 0
    }
    throw new Error(`the ${prop} of ${V.str(target)}`)
  }

  set (target, prop, v) {
    if (target instanceof LingoObject) {
      target[prop] = v
      return
    }
    const m = this.edit(target)
    if (prop === 'regpoint') [m.rx, m.ry] = v
    else if (prop === 'hilite') m.hilite = V.truth(v) ? 1 : 0
    else if (prop === 'name') m.name = v
    else throw new Error(`set the ${prop} of member`)
  }

  setField (name, v) {
    this.edit(this.member(name)).text = V.str(v)
  }

  field (name) {
    const ref = this.member(name)
    return this.memberData(ref.lib, ref.num)?.text ?? ''
  }

  get ticks () {
    return Math.floor(this.time * 60 / 1000)
  }

  the (name) {
    switch (name) {
      case 'frame': return this.frame
      case 'framelabel': return this.frameLabel
      case 'ticks': return this.ticks
      case 'timer': return this.ticks - this.timerStart
      case 'stilldown': return this.mouse.down ? 1 : 0
      case 'mouseh': return this.mouse.x
      case 'mousev': return this.mouse.y
      case 'clickon': return this.clickOn
      case 'key': return this.key
      case 'movie': return this.movieName
      case 'moviepath': return ''
      case 'pathname': return ''
      case 'machinetype': return 256
      case 'colordepth': return 16
      case 'actorlist': return this.actorList
      case 'optiondown':
      case 'shiftdown':
      case 'controldown': return 0
      default: throw new Error(`the ${name}`)
    }
  }

  setThe (name, v) {
    switch (name) {
      case 'keydownscript': this.the_.keydownscript = v; break
      case 'actorlist': this.actorList = v; break
      case 'timeoutlength': this.timeout.length = v; break
      case 'timeoutlapsed': this.timeout.start = this.ticks - v; break
      case 'timeoutscript': this.timeout.script = v; break
      case 'timeoutmouse':
      case 'timeoutkeydown':
      case 'colordepth': break
      default: throw new Error(`set the ${name}`)
    }
  }

  // ----- sound -----
  playMember (channel, ref, owner) {
    const m = this.memberData(ref.lib, ref.num)
    if (!m?.snd) return
    this.soundOwner[channel] = owner
    this.host.audio.play(channel, `${m.cast || this.casts[ref.lib].id}/${m.num || ref.num}`, !!m.loop)
  }

  stopSound (channel) {
    this.soundOwner[channel] = ''
    this.host.audio.stop(channel)
  }

  puppetSound (what) {
    if (what === 0 || what === undefined || what === '') {
      if (this.soundOwner[1] === 'puppet') this.stopSound(1)
      return
    }
    this.playMember(1, this.member(what), 'puppet')
  }

  get sound () {
    return {
      playfile: (channel, path) => {
        const key = V.str(path).replaceAll('\\', '/').replace(/\/+/g, '/').replace(/\.aiff?$/i, '').toLowerCase()
        if (!this.host.files.has(key)) {
          console.warn('missing sound file', path)
          return
        }
        this.soundOwner[channel] = 'file'
        this.host.audio.play(channel, key, false)
      },
      stop: (channel) => this.stopSound(channel),
      fadeout: (channel, ticks) => this.host.audio.fadeOut(channel, ticks / 60),
    }
  }

  // ----- calls -----
  * call (name, args) {
    const [first] = args
    if (first instanceof LingoObject && first.methods[name]) {
      return yield * first.methods[name](this, this.G, first, ...args.slice(1))
    }
    const handler = this.casts[1].code.movie[name] || this.casts[2].code.movie[name]
    if (handler && !(name === 'getpos' && Array.isArray(first))) return yield * handler(this, this.G, ...args)
    const builtin = this.builtins[name]
    // The garden sends its keys to an object that does not exist; the original ignores them.
    if (!builtin && first === undefined && this.casts[2].code.parents.mfact[name]) return undefined
    if (!builtin) throw new Error(`${this.movieName}: no handler "${name}"`)
    const result = builtin(...args)
    return result && typeof result.next === 'function' ? yield * result : result
  }

  /** `do "name arg, arg"`: arguments are numbers, symbols, strings or globals. */
  * run (command) {
    const m = V.str(command).trim().match(/^(\w+)\s*(.*)$/)
    if (!m) return
    const args = m[2] ? m[2].split(',').map((a) => a.trim()).map((a) => (/^[A-Za-z_]/.test(a) ? this.G[a.toLowerCase()] : V.value(a))) : []
    return yield * this.call(m[1].toLowerCase(), args)
  }

  playFrame (target) {
    // `play done` goes back to the calling frame, or to the next one when a frame script called `play`.
    this.returns.push({ movie: this.movieName, frame: this.frame + (this.inFrameScript ? 1 : 0) })
    this.pending = { frame: target }
  }

  playDone () {
    const back = this.returns.pop()
    if (back) this.pending = { frame: back.frame, movie: back.movie === this.movieName ? undefined : back.movie }
  }

  abort () {
    throw ABORT
  }

  // ----- execution -----
  /** Run `gen` until it finishes or waits for the next rendered frame. */
  step () {
    const task = this.task
    try {
      if (!task.gen.next().done) return
    } catch (error) {
      if (error !== ABORT) {
        console.error(`${this.movieName} frame ${this.frame}:`, error)
        this.host.error?.(error)
      }
    }
    this.task = null
    task.after?.()
    this.navigate()
  }

  start (gen, after) {
    this.task = { gen, after }
    this.step()
  }

  navigate () {
    const p = this.pending
    if (!p || this.loading) return
    this.pending = null
    this.acc = 0
    if (p.movie && p.movie.toUpperCase() !== this.movieName) {
      this.events.length = 0
      this.pressed = null
      this.stopSound(1)
      this.stopSound(2)
      this.loadMovie(p.movie, p.frame).catch((error) => this.host.error?.(error))
    } else {
      this.enter(this.resolveFrame(p.frame))
    }
  }

  behaviors (spanRow) {
    return spanRow ? spanRow[2].map(([lib, member]) => this.casts[lib]?.code.scripts[member]).filter(Boolean) : []
  }

  /** The handler `event` of the sprite in `ch`: its behavior, else the script of its cast member. */
  handlerOf (ch, event) {
    for (const script of this.behaviors(ch.span)) if (script[event]) return script[event]
    const m = this.memberData(ch.lib, ch.member)
    if (m && m.t !== 'script') return this.casts[ch.lib]?.code.scripts[ch.member]?.[event]
    return undefined
  }

  * exitFrame () {
    for (const actor of [...this.actorList]) yield * this.call('stepframe', [actor])
    this.inFrameScript = true
    for (const script of this.behaviors(this.rowAt(this.data.spans[0], this.frame))) {
      if (script.exitframe) yield * script.exitframe(this, this.G)
    }
    this.inFrameScript = false
  }

  /** Advance by `ms` of real time. Called once per rendered frame. */
  update (ms) {
    this.time += ms
    if (this.loading || this.halted) return
    if (this.task) {
      this.step()
      return
    }
    if (this.events.length) {
      this.start(this.events.shift()())
      return
    }
    const t = this.timeout
    if (t.script && t.length && this.ticks - t.start >= t.length) {
      t.start = this.ticks
      this.start(this.run(t.script))
      return
    }
    this.acc += ms
    const period = 1000 / this.fps
    if (this.acc < period) return
    this.acc = Math.min(this.acc - period, period)
    const frame = this.frame
    this.start(this.exitFrame(), () => {
      if (!this.pending && !this.halted && this.frame === frame) this.enter(frame + 1)
    })
  }

  // ----- input -----
  clickable (x, y) {
    for (let n = this.channels.length - 1; n > 0; n--) {
      const ch = this.channels[n]
      const r = this.rect(ch)
      if (!r || x < r[0] || x >= r[2] || y < r[1] || y >= r[3]) continue
      const m = this.memberData(ch.lib, ch.member)
      if (!this.handlerOf(ch, 'mousedown') && !this.handlerOf(ch, 'mouseup') && m.t !== 'button') continue
      if (ch.ink === 8 && m.t === 'bitmap' && this.host.hit && !this.host.hit(ch, x - r[0], y - r[1])) continue
      return ch
    }
    return null
  }

  mouseMove (x, y) {
    this.mouse.x = Math.round(x)
    this.mouse.y = Math.round(y)
  }

  mouseDown (x, y) {
    this.mouseMove(x, y)
    this.mouse.down = true
    if (this.loading || this.halted || this.task) return
    const ch = this.clickable(this.mouse.x, this.mouse.y)
    this.pressed = ch
    this.clickOn = ch ? ch.n : 0
    const down = ch && this.handlerOf(ch, 'mousedown')
    if (down) this.events.push(() => down(this, this.G))
  }

  mouseUp (x, y) {
    this.mouseMove(x, y)
    this.mouse.down = false
    const ch = this.pressed
    this.pressed = null
    if (!ch || !this.rollOver(ch.n)) return
    const m = this.memberData(ch.lib, ch.member)
    const up = this.handlerOf(ch, 'mouseup')
    if (m?.t === 'button') {
      const edit = this.edit({ lib: ch.lib, num: ch.member })
      if (edit.btn === 3) edit.hilite = 1
      else edit.hilite = edit.hilite ? 0 : 1
    }
    if (up) this.events.push(() => up(this, this.G))
  }

  keyDown (key) {
    if (!this.the_.keydownscript || this.loading || this.halted) return
    // A key pressed while a script is still busy waits its turn, and goes to the script of that moment.
    this.events.push(function * () {
      this.key = key
      const script = this.the_.keydownscript
      if (script) yield * this.run(script)
    }.bind(this))
  }
}
