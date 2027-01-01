let primed: { context: AudioContext; gain: GainNode } | undefined

export function primeAccessAudio() {
  if (!window.AudioContext) return
  if (!primed) {
    const context = new AudioContext()
    const gain = context.createGain()
    gain.gain.value = 0
    primed = { context, gain }
  }
  void primed.context.resume().catch(() => {})
}

export function takeAccessAudio() {
  const result = primed
  primed = undefined
  return result
}

export function resetAccessAudio() {
  if (!primed) return
  void primed.context.close().catch(() => {})
  primed = undefined
}
