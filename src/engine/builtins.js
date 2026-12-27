// The Lingo functions and commands the game calls. A builtin that waits is a generator.
import * as V from './values.js'
import { LingoObject } from './director.js'

export function createBuiltins (R) {
  const ini = () => JSON.parse(R.host.storage.get() || '{}')
  const builtins = {
    go: (frame, movie) => { R.pending = { frame, movie } },
    marker: (n) => R.marker(n),
    label: (x) => (typeof x === 'number' ? R.marker(x) : R.resolveFrame(x)),
    updatestage: function * () { yield },
    puppetsprite: (n, on) => R.puppetSprite(n, on),
    puppetsound: (what) => R.puppetSound(what),
    soundbusy: (channel) => (R.host.audio.busy(channel) ? 1 : 0),
    rollover: (n) => R.rollOver(n),
    member: (id, lib) => R.member(id, lib),
    field: (name) => R.field(name),
    sprite: (n) => n,
    // duplicate(member source, member destination | number)
    duplicate: (source, target) => {
      const ref = R.member(target)
      const m = R.memberData(source.lib, source.num)
      R.overrides.set(`${ref.lib}:${ref.num}`, { cast: R.casts[source.lib].id, num: source.num, ...m })
    },
    preloadmember: () => {},
    unloadmember: () => {},
    cursor: () => {},
    nothing: () => {},
    starttimer: () => { R.timerStart = R.ticks },
    abort: () => R.abort(),
    halt: () => {
      R.halted = true
      R.host.quit?.()
    },
    alert: (text) => R.host.alert?.(text),
    do: (command) => R.run(command),
    script: (name) => {
      const methods = R.casts[1].code.parents[name.toLowerCase()] || R.casts[2].code.parents[name.toLowerCase()]
      if (!methods) throw new Error(`no parent script ${name}`)
      return methods
    },
    new: function * (methods, ...args) {
      const me = new LingoObject(methods)
      return yield * methods.new(R, R.G, me, ...args)
    },
    point: (h, v) => [h, v],

    random: (n) => 1 + Math.floor(Math.random() * n),
    integer: (v) => Math.round(Number(v)) || 0,
    string: (v) => V.str(v),
    value: (v) => V.value(v),
    abs: Math.abs,
    sqrt: Math.sqrt,
    power: Math.pow,
    length: (s) => V.str(s).length,
    offset: (part, whole) => (V.str(part) ? V.str(whole).toLowerCase().indexOf(V.str(part).toLowerCase()) + 1 : 0),
    chartonum: (s) => (V.str(s) ? V.str(s).charCodeAt(0) : 0),
    objectp: (v) => (v instanceof LingoObject ? 1 : 0),
    listp: (v) => (Array.isArray(v) || v instanceof V.PropList ? 1 : 0),
    integerp: (v) => (Number.isInteger(v) ? 1 : 0),
    voidp: (v) => (v === undefined ? 1 : 0),

    add: (list, v) => { list.push(v) },
    addprop: (p, key, v) => {
      p.keys.push(key)
      p.values.push(v)
    },
    getaprop: (p, key) => p.get(key),
    getat: (list, i) => V.list(list)[i - 1],
    setat: (list, i, v) => {
      while (list.length < i - 1) list.push(0)
      list[i - 1] = v
    },
    deleteat: (list, i) => { if (i >= 1 && i <= list.length) list.splice(i - 1, 1) },
    count: (list) => V.list(list).length,
    getpos: (list, v) => V.list(list).findIndex((x) => V.eq(x, v)) + 1,
    getone: (list, v) => V.list(list).findIndex((x) => V.eq(x, v)) + 1,

    // Buddy API: the preferences file is one object in the browser storage.
    bareadini: (section, key, missing) => ini()[`${section}/${key}`] ?? missing,
    bawriteini: (section, key, v) => {
      R.host.storage.set(JSON.stringify({ ...ini(), [`${section}/${key}`]: v }))
      return 1
    },
    basysfolder: () => '',
    bafilesize: () => 16, // START checks that the data file PL1 of the CD is present
    bafiletype: () => '',
    basetfileinfo: () => 0,
  }
  builtins.birth = builtins.new
  return builtins
}
