// Lingo value semantics. Symbols are lower-case strings, lists are arrays (1-based in Lingo),
// property lists are PropList, VOID is undefined. String comparison ignores case, as in Director.

export class PropList {
  constructor (pairs = []) {
    this.keys = pairs.map((p) => p[0])
    this.values = pairs.map((p) => p[1])
  }

  get (key) {
    const i = this.keys.indexOf(key)
    return i < 0 ? undefined : this.values[i]
  }
}

const isVoid = (v) => v === undefined || v === null

export function truth (v) {
  return !isVoid(v) && v !== 0 && v !== ''
}

export function str (v) {
  if (isVoid(v)) return ''
  if (typeof v === 'number') return Number.isInteger(v) ? String(v) : v.toFixed(4)
  if (Array.isArray(v)) return `[${v.map(literal).join(', ')}]`
  if (v instanceof PropList) {
    if (!v.keys.length) return '[:]'
    return `[${v.keys.map((k, i) => `#${k}: ${literal(v.values[i])}`).join(', ')}]`
  }
  return String(v)
}

const literal = (v) => (typeof v === 'string' ? `"${v}"` : isVoid(v) ? '<Void>' : str(v))

export function eq (a, b) {
  if (isVoid(a)) return isVoid(b) || b === 0 || b === '' ? 1 : 0
  if (isVoid(b)) return a === 0 || a === '' ? 1 : 0
  if (typeof a === 'string' || typeof b === 'string') {
    if (typeof a === 'object' || typeof b === 'object') return 0
    return str(a).toLowerCase() === str(b).toLowerCase() ? 1 : 0
  }
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((v, i) => eq(v, b[i])) ? 1 : 0
  return a === b ? 1 : 0
}

export const lt = (a, b) => (a < b ? 1 : 0)
export const gt = (a, b) => (a > b ? 1 : 0)
export const le = (a, b) => (a <= b ? 1 : 0)
export const ge = (a, b) => (a >= b ? 1 : 0)
// Lingo adds numbers, also when one is a string such as the "01" of a scene label; VOID counts as 0.
export const add = (a, b) => Number(a ?? 0) + Number(b ?? 0)
export const contains = (a, b) => (str(a).toLowerCase().includes(str(b).toLowerCase()) ? 1 : 0)
export const cat = (a, b) => str(a) + str(b)
export const cat2 = (a, b) => str(a) + ' ' + str(b)

// Director divides two integers without a remainder.
export function div (a, b) {
  const q = a / b
  return Number.isInteger(a) && Number.isInteger(b) ? Math.trunc(q) : q
}

export function chunk (kind, first, last, source) {
  const text = str(source)
  if (kind === 'char') return text.slice(first - 1, Math.max(first - 1, last))
  const sep = kind === 'line' ? '\n' : kind === 'word' ? ' ' : ','
  return text.split(sep).slice(first - 1, last).join(sep)
}

export function putChunk (kind, first, last, source, value) {
  const text = str(source)
  if (kind !== 'char') throw new Error(`put into ${kind}`)
  return text.slice(0, first - 1) + str(value) + text.slice(Math.max(first - 1, last))
}

export function deleteChunk (kind, first, last, source) {
  return putChunk(kind, first, last, source, '')
}

export function lineCount (source) {
  return str(source).split('\n').length
}

export function proplist (pairs) {
  return new PropList(pairs)
}

export const list = (v) => (v instanceof PropList ? v.values : v || [])

/** The value of a Lingo literal: number, "string", #symbol, list or property list. */
export function value (source) {
  if (typeof source !== 'string') return source
  const tokens = source.match(/"[^"]*"|#\w+|-?\d+(?:\.\d+)?|[[\]:,]|[^\s[\]:,"]+/g) || []
  let i = 0
  const read = () => {
    const t = tokens[i++]
    if (t === undefined) return undefined
    if (t === '[') {
      if (tokens[i] === ':') {
        i += 2
        return new PropList()
      }
      const items = []
      const pairs = []
      while (i < tokens.length && tokens[i] !== ']') {
        const item = read()
        if (tokens[i] === ':') {
          i++
          pairs.push([item, read()])
        } else {
          items.push(item)
        }
        if (tokens[i] === ',') i++
      }
      i++
      return pairs.length ? new PropList(pairs) : items
    }
    if (t[0] === '"') return t.slice(1, -1)
    if (t[0] === '#') return t.slice(1).toLowerCase()
    const n = Number(t)
    return Number.isNaN(n) ? undefined : n
  }
  return read()
}
