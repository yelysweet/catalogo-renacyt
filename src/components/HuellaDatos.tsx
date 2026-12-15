import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { gauss, seeded } from '../lib/random'

interface Props {
  seed: string
  color: string
  visible: boolean
}

/**
 * "Huella de datos": un diagrama de dispersión generativo y único para cada
 * investigador, calculado a partir de su código RENACYT. Incluye sus
 * conglomerados, la red de vecinos más cercanos y la recta de regresión.
 */
export default function HuellaDatos({ seed, color, visible }: Props) {
  const { pts, links, reg } = useMemo(() => {
    const rnd = seeded(seed)
    const k = 2 + Math.floor(rnd() * 3)
    const slope = (rnd() - 0.5) * 1.4
    // conglomerados repartidos por todo el lienzo, alineados con una tendencia
    const centers = Array.from({ length: k }, (_, j) => {
      const x = 40 + ((j + 0.5) / k) * 220 + (rnd() - 0.5) * 40
      return { x, y: 150 - slope * (x - 150) + (rnd() - 0.5) * 120, s: 22 + rnd() * 26 }
    })
    const pts = Array.from({ length: 110 }, (_, i) => {
      const c = centers[i % k]
      return {
        x: Math.max(14, Math.min(286, c.x + gauss(rnd) * c.s)),
        y: Math.max(14, Math.min(286, c.y + gauss(rnd) * c.s)),
        r: 1.6 + rnd() * 3.4,
        o: 0.35 + rnd() * 0.65,
      }
    })
    const links = pts.map((p, i) => {
      let best = -1
      let bd = Infinity
      pts.forEach((q, j) => {
        const d = (p.x - q.x) ** 2 + (p.y - q.y) ** 2
        if (j !== i && d < bd) {
          bd = d
          best = j
        }
      })
      return [p, pts[best]] as const
    })
    const n = pts.length
    const mx = pts.reduce((s, p) => s + p.x, 0) / n
    const my = pts.reduce((s, p) => s + p.y, 0) / n
    const b = pts.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0) / pts.reduce((s, p) => s + (p.x - mx) ** 2, 0)
    const reg = { x1: 10, y1: my + b * (10 - mx), x2: 290, y2: my + b * (290 - mx) }
    return { pts, links, reg }
  }, [seed])

  return (
    <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" className="huella" aria-hidden="true">
      <rect width="300" height="300" fill={color} opacity="0.08" />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i} stroke={color} strokeOpacity="0.12" strokeWidth="0.6">
          <line x1={i * 30} x2={i * 30} y1="0" y2="300" />
          <line y1={i * 30} y2={i * 30} x1="0" x2="300" />
        </g>
      ))}
      {links.map(([a, b], i) => (
        <motion.line
          key={`l${i}`}
          x1={a.x} y1={a.y} x2={b.x} y2={b.y}
          stroke={color} strokeWidth="0.8"
          initial={{ opacity: 0 }}
          animate={{ opacity: visible ? 0.35 : 0 }}
          transition={{ delay: visible ? 0.5 + i * 0.006 : 0, duration: 0.5 }}
        />
      ))}
      {pts.map((p, i) => (
        <motion.circle
          key={`p${i}`}
          cx={p.x} cy={p.y} r={p.r} fill={color}
          initial={{ opacity: 0, scale: 0 }}
          animate={visible ? { opacity: p.o, scale: 1 } : { opacity: 0, scale: 0 }}
          transition={{ delay: visible ? 0.15 + i * 0.007 : 0, type: 'spring', stiffness: 260, damping: 18 }}
          style={{ transformOrigin: `${p.x}px ${p.y}px` }}
        />
      ))}
      <motion.line
        x1={reg.x1} y1={reg.y1} x2={reg.x2} y2={reg.y2}
        stroke={color} strokeWidth="2.4" strokeDasharray="6 5" strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: visible ? 1 : 0 }}
        transition={{ delay: visible ? 0.9 : 0, duration: 1.1, ease: 'easeInOut' }}
      />
    </svg>
  )
}
