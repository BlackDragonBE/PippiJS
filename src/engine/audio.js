// The two Director sound channels on WebAudio. A channel is busy from `play` until the sound ends,
// also while the file is still loading.
export class Audio {
  constructor (base) {
    this.base = base
    this.context = new AudioContext()
    this.master = this.context.createGain()
    this.master.connect(this.context.destination)
    this.buffers = new Map()
    this.channels = {}
  }

  unlock () {
    return this.context.resume()
  }

  /** The volume of the player (0-1), on top of the fades of the game. */
  setVolume (volume) {
    this.master.gain.value = volume
  }

  buffer (key) {
    let b = this.buffers.get(key)
    if (!b) {
      b = fetch(`${this.base}${key}.ogg`)
        .then((r) => {
          if (!r.ok) throw new Error(`${r.status} ${key}`)
          return r.arrayBuffer()
        })
        .then((data) => this.context.decodeAudioData(data))
      this.buffers.set(key, b)
    }
    return b
  }

  play (channel, key, loop) {
    this.stop(channel)
    const state = { source: null, gain: this.context.createGain() }
    state.gain.connect(this.master)
    this.channels[channel] = state
    this.buffer(key).then((buffer) => {
      if (this.channels[channel] !== state) return
      const source = this.context.createBufferSource()
      source.buffer = buffer
      source.loop = loop
      source.connect(state.gain)
      source.onended = () => { if (this.channels[channel] === state) delete this.channels[channel] }
      source.start()
      state.source = source
    }).catch((error) => {
      console.error(error)
      if (this.channels[channel] === state) delete this.channels[channel]
    })
  }

  stop (channel) {
    const state = this.channels[channel]
    delete this.channels[channel]
    state?.source?.stop()
  }

  fadeOut (channel, seconds) {
    const gain = this.channels[channel]?.gain.gain
    if (!gain) return
    gain.setValueAtTime(gain.value, this.context.currentTime)
    gain.linearRampToValueAtTime(0, this.context.currentTime + seconds)
  }

  busy (channel) {
    return !!this.channels[channel]
  }
}
