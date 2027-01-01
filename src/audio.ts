import { takeAccessAudio } from './accessAudio'
import { story, type Scene } from './story'

type Effect = 'seal' | 'paper' | 'wrap' | 'silk' | 'wind' | 'fire' | 'step' | 'door'
const shapes: Record<Effect, [number, number, number]> = {
  seal: [.2, 1650, .38], paper: [1.2, 1500, .13], wrap: [1, 2800, .11],
  silk: [.85, 650, .16], wind: [5, 380, .17], fire: [4, 740, .22],
  step: [.56, 1050, .24], door: [1.5, 320, .29],
}

class Sound {
  private ctx?: AudioContext
  private music?: HTMLAudioElement
  private musicGain?: GainNode
  private song?: HTMLAudioElement
  private songGain?: GainNode
  private songFinished = false
  private songVolume = 1
  private effectsGain?: GainNode
  private windGain?: GainNode
  private roomGain?: GainNode
  private timer?: number
  private buffers = new Map<Effect, AudioBuffer>()
  private musicVolume = story.music.volume
  private effectsVolume = story.effects.volume
  private silent = false
  private scene: Scene = 'ACCESS'
  private outside = true
  private fireLevel = .82
  private admitted = false

  start() {
    if (!window.AudioContext) return Promise.resolve(false)
    if (!this.ctx) {
      const primed = takeAccessAudio()
      this.ctx = primed?.context ?? new AudioContext()
      this.musicGain = primed?.gain ?? this.bus(this.ctx.destination)
      this.effectsGain = this.bus(this.ctx.destination)
      this.windGain = this.bus(this.effectsGain)
      this.roomGain = this.bus(this.effectsGain)
    }
    const resumed = this.ctx.resume().then(() => true, () => false)
    this.update()
    return resumed
  }

  private bus(output: AudioNode) {
    const gain = this.ctx!.createGain()
    gain.gain.value = 0
    gain.connect(output)
    return gain
  }

  admit() {
    const resumed = this.start()
    this.admitted = true
    if (this.ctx && !this.music && story.music.src) {
      this.music = new Audio(story.music.src)
      this.music.loop = true
      this.ctx.createMediaElementSource(this.music).connect(this.musicGain!)
    }
    const playing = this.music?.play().then(() => true, () => false) ?? Promise.resolve(true)
    return Promise.all([resumed, playing]).then(([contextReady, musicReady]) => contextReady && musicReady)
  }

  getSong() {
    if (!this.song) {
      this.song = new Audio(story.song.src)
      this.song.preload = 'metadata'
      this.song.addEventListener('ended', () => {
        this.songFinished = true
        this.update()
      })
    }
    if (this.ctx && !this.songGain) {
      this.songGain = this.bus(this.ctx.destination)
      this.ctx.createMediaElementSource(this.song).connect(this.songGain)
    }
    return this.song
  }

  primeSong() {
    if (!story.song.src) return
    void this.start()
    const song = this.getSong()
    // Request authorization from the same click that opens the gift.
    // The gain is silent here. Restart the song from the beginning at reveal.
    void song.play().then(() => {
      if (this.scene !== 'REVEAL') {
        song.pause()
        song.currentTime = 0
      }
    }, () => {})
  }

  playSong(restart = false) {
    void this.start()
    const song = this.getSong()
    if (restart || song.ended) song.currentTime = 0
    this.songFinished = false
    this.update()
    return song.play().then(() => true, () => false)
  }

  setSongVolume(volume: number) {
    this.songVolume = volume
    this.update()
  }

  levels(music: number, effects: number, mute: boolean) {
    this.musicVolume = music
    this.effectsVolume = effects
    this.silent = mute
    this.update()
  }

  private fade(bus: GainNode | undefined, target: number, speed: number) {
    if (bus && this.ctx) {
      bus.gain.setTargetAtTime(target, this.ctx.currentTime, speed)
    }
  }

  private update() {
    if (!this.ctx) return
    const active = !this.silent && !document.hidden
    const songScene = Boolean(story.song.src) && this.scene === 'REVEAL' && !this.songFinished
    this.fade(this.musicGain, active && this.admitted && !this.outside && !songScene
      ? this.musicVolume * .66 : 0, .46)
    this.fade(this.songGain, active && songScene ? this.musicVolume * this.songVolume : 0, .55)
    this.fade(this.effectsGain, active ? this.effectsVolume : 0, .15)
    this.fade(this.windGain, this.outside ? 1 : 0, .72)
    this.fade(this.roomGain, this.outside ? 0 : this.fireLevel, .62)
    if (active && this.effectsVolume > 0) {
      if (this.timer === undefined) {
        this.rustle(this.outside ? 'wind' : 'fire')
        this.timer = window.setInterval(() => this.rustle(this.outside ? 'wind' : 'fire'), 2200)
      }
    } else {
      clearInterval(this.timer)
      this.timer = undefined
    }
  }

  cue(scene: Scene) {
    this.scene = scene
    this.focusFire(['GIFT', 'OPEN_GIFT', 'REVEAL'].includes(scene) ? .56 : .82)
    const wasOutside = this.outside
    this.outside = scene === 'ACCESS' || scene === 'INTRO'
    if (scene === 'REVEAL') {
      if (this.song) void this.playSong(true)
    } else if (scene === 'ACCESS') {
      this.songVolume = 1
      this.song?.pause()
      if (this.song) this.song.currentTime = 0
      this.songFinished = false
      this.admitted = false
      this.music?.pause()
      if (this.music) this.music.currentTime = 0
    }
    this.update()
    if (wasOutside !== this.outside) this.rustle(this.outside ? 'wind' : 'fire')
  }

  focusFire(level: number) {
    if (!this.outside) this.fade(this.roomGain, level, .55)
  }

  rustle(kind: Effect) {
    const ctx = this.ctx
    if (!ctx || !this.effectsGain || this.silent || !this.effectsVolume || document.hidden) return
    const [duration, frequency, level] = shapes[kind]
    let buffer = this.buffers.get(kind)
    if (!buffer) {
      buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate)
      const data = buffer.getChannelData(0)
      let crackle = 0
      for (let i = 0; i < data.length; i++) {
        const progress = i / data.length
        if (kind === 'fire') crackle = Math.random() < .00014 ? 1 : crackle * .992
        const contour = kind === 'seal' ? (1 - progress) ** 8 : Math.sin(Math.PI * progress)
        const texture = kind === 'wrap' || kind === 'paper' ? .3 + .7 * Math.sin(23 * progress) ** 2 : 1
        data[i] = (Math.random() * 2 - 1) * level * contour * texture * (1 + crackle * 7)
      }
      this.buffers.set(kind, buffer)
    }
    const source = ctx.createBufferSource()
    const filter = ctx.createBiquadFilter()
    source.buffer = buffer
    filter.type = 'bandpass'
    filter.Q.value = kind === 'door' ? 16 : .8
    filter.frequency.value = frequency
    filter.frequency.exponentialRampToValueAtTime(frequency * .48, ctx.currentTime + duration)
    source.connect(filter).connect(kind === 'wind' ? this.windGain! : kind === 'fire' ? this.roomGain! : this.effectsGain)
    source.start()
  }

  dispose() {
    clearInterval(this.timer)
    this.music?.pause()
    this.music = undefined
    this.song?.pause()
    this.song = undefined
    this.songGain = undefined
    void this.ctx?.close()
    this.ctx = undefined
    this.timer = undefined
    this.buffers.clear()
  }
}

export const sound = new Sound()
