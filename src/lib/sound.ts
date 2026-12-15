/** Sonido de hoja de papel sintetizado con Web Audio (no necesita archivos). */
let ctx: AudioContext | null = null

export function playFlip() {
  try {
    ctx ??= new AudioContext()
    const dur = 0.32
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length
      // ruido con envolvente: ataque rápido y caída suave, como papel rozando
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.2) * Math.min(1, t * 18)
    }
    const src = ctx.createBufferSource()
    src.buffer = buffer
    const band = ctx.createBiquadFilter()
    band.type = 'bandpass'
    band.frequency.setValueAtTime(2600, ctx.currentTime)
    band.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + dur)
    band.Q.value = 0.8
    const gain = ctx.createGain()
    gain.gain.value = 0.35
    src.connect(band).connect(gain).connect(ctx.destination)
    src.start()
  } catch {
    // sin audio disponible: no pasa nada
  }
}
