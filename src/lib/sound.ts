/**
 * Sonido de hoja de papel, sintetizado con Web Audio (no necesita archivos).
 * Es un roce suave: ruido filtrado en graves y medios, con entrada y salida lentas,
 * más un golpe muy leve, como una hoja que se asienta sobre la otra.
 */
let ctx: AudioContext | null = null
let ruido: AudioBuffer | null = null

function buffersDeRuido(c: AudioContext) {
  if (ruido) return ruido
  const largo = Math.floor(c.sampleRate * 0.6)
  ruido = c.createBuffer(1, largo, c.sampleRate)
  const d = ruido.getChannelData(0)
  // ruido "rosado" aproximado: más cálido y menos chillón que el ruido blanco
  let b0 = 0, b1 = 0, b2 = 0
  for (let i = 0; i < largo; i++) {
    const w = Math.random() * 2 - 1
    b0 = 0.99765 * b0 + w * 0.099046
    b1 = 0.963 * b1 + w * 0.2965164
    b2 = 0.57 * b2 + w * 1.0526913
    d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.18
  }
  return ruido
}

export function playFlip() {
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    const t = ctx.currentTime
    const dur = 0.42 + Math.random() * 0.08 // cada vuelta suena un poco distinta

    // 1) roce del papel
    const src = ctx.createBufferSource()
    src.buffer = buffersDeRuido(ctx)
    src.playbackRate.value = 0.9 + Math.random() * 0.2
    const pasaBajos = ctx.createBiquadFilter()
    pasaBajos.type = 'lowpass'
    pasaBajos.frequency.setValueAtTime(2200, t)
    pasaBajos.frequency.exponentialRampToValueAtTime(700, t + dur)
    pasaBajos.Q.value = 0.4
    const pasaAltos = ctx.createBiquadFilter()
    pasaAltos.type = 'highpass'
    pasaAltos.frequency.value = 180
    const vol = ctx.createGain()
    vol.gain.setValueAtTime(0.0001, t)
    vol.gain.exponentialRampToValueAtTime(0.07, t + 0.06) // entrada suave
    vol.gain.exponentialRampToValueAtTime(0.0001, t + dur) // salida lenta
    src.connect(pasaAltos).connect(pasaBajos).connect(vol).connect(ctx.destination)
    src.start(t)
    src.stop(t + dur + 0.05)

    // 2) la hoja se asienta: un golpe grave casi imperceptible
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(110, t + dur * 0.7)
    osc.frequency.exponentialRampToValueAtTime(60, t + dur * 0.7 + 0.12)
    const golpe = ctx.createGain()
    golpe.gain.setValueAtTime(0.0001, t + dur * 0.7)
    golpe.gain.exponentialRampToValueAtTime(0.035, t + dur * 0.7 + 0.015)
    golpe.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.7 + 0.14)
    osc.connect(golpe).connect(ctx.destination)
    osc.start(t + dur * 0.7)
    osc.stop(t + dur * 0.7 + 0.16)
  } catch {
    // sin audio disponible: no pasa nada
  }
}
