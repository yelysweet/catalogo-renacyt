import { useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import type { Pagina } from '../pages/Paginas'

interface Props {
  pages: Pagina[]
  /** hojas ya volteadas (0 = libro cerrado mostrando la portada) */
  leaf: number
  onLeaf: (n: number) => void
  pw: number
  ph: number
}

const EASE = [0.645, 0.045, 0.355, 1] as const

/**
 * Libro con hojas que giran en 3D alrededor del lomo.
 * Arrastra una página (mouse o dedo), haz clic en un lado o usa las flechas.
 */
export default function Book({ pages, leaf, onLeaf, pw, ph }: Props) {
  const total = pages.length / 2
  const [drag, setDrag] = useState<{ i: number; angle: number } | null>(null)
  const start = useRef<{ x: number; side: 'l' | 'r' } | null>(null)
  const prevLeaf = useRef(leaf)
  const moving = useRef(leaf)
  if (moving.current !== leaf) {
    prevLeaf.current = moving.current
    moving.current = leaf
  }

  const offset = leaf === 0 ? -pw / 2 : leaf === total ? pw / 2 : 0

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a,button,[role=button]')) return
    const r = e.currentTarget.getBoundingClientRect()
    const side = e.clientX - r.left > r.width / 2 ? 'r' : 'l'
    start.current = { x: e.clientX, side }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const s = start.current
    if (!s) return
    const dx = e.clientX - s.x
    if (Math.abs(dx) < 6) return
    if (s.side === 'r' && leaf < total) setDrag({ i: leaf, angle: Math.max(-180, Math.min(0, (dx / pw) * 180)) })
    if (s.side === 'l' && leaf > 0) setDrag({ i: leaf - 1, angle: -180 + Math.max(0, Math.min(180, (dx / pw) * 180)) })
  }
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const s = start.current
    start.current = null
    if (!s) return
    const dx = e.clientX - s.x
    setDrag(null)
    if (Math.abs(dx) < 6) {
      // clic simple: derecha avanza, izquierda retrocede
      if (s.side === 'r' && leaf < total) onLeaf(leaf + 1)
      if (s.side === 'l' && leaf > 0) onLeaf(leaf - 1)
      return
    }
    if (s.side === 'r' && dx < -pw * 0.2 && leaf < total) onLeaf(leaf + 1)
    if (s.side === 'l' && dx > pw * 0.2 && leaf > 0) onLeaf(leaf - 1)
  }

  const visibleLeft = leaf * 2 - 1
  const visibleRight = leaf * 2

  return (
    <div className="book-stage" style={{ width: pw * 2, height: ph }}>
      <motion.div
        className="book"
        style={{ width: pw * 2, height: ph }}
        animate={{ x: offset }}
        transition={{ duration: 0.9, ease: EASE }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => { start.current = null; setDrag(null) }}
      >
        <div className="book-shadow" style={{ left: leaf === 0 ? pw : 0, right: leaf === total ? pw : 0 }} />
        {Array.from({ length: total }, (_, i) => {
          const turned = i < leaf
          const isDrag = drag?.i === i
          const angle = isDrag ? drag.angle : turned ? -180 : 0
          const changing = (i >= Math.min(prevLeaf.current, leaf) && i < Math.max(prevLeaf.current, leaf)) || isDrag
          const z = changing ? 200 + (turned ? i : total - i) : turned ? i : total - i
          const origin = leaf > prevLeaf.current ? prevLeaf.current : prevLeaf.current - 1
          const dist = Math.abs(i - origin)
          return (
            <Leaf
              key={i}
              pw={pw}
              ph={ph}
              z={z}
              angle={angle}
              instant={isDrag}
              delay={changing && !isDrag ? Math.min(dist * 0.05, 0.4) : 0}
              front={pages[i * 2].render(i * 2 === visibleRight)}
              back={pages[i * 2 + 1]?.render(i * 2 + 1 === visibleLeft)}
            />
          )
        })}
      </motion.div>
    </div>
  )
}

function Leaf({ pw, ph, z, angle, instant, delay, front, back }: {
  pw: number; ph: number; z: number; angle: number; instant: boolean; delay: number; front: ReactNode; back: ReactNode
}) {
  // sombra que se oscurece a mitad de giro, como una hoja real
  const mid = 1 - Math.abs(Math.abs(angle) - 90) / 90
  return (
    <motion.div
      className="leaf"
      style={{ left: pw, width: pw, height: ph, zIndex: z }}
      animate={{ rotateY: angle }}
      transition={instant ? { duration: 0 } : { duration: 1, ease: EASE, delay }}
    >
      <div className="face front">
        {front}
        <div className="spine spine-l" />
        <motion.div className="fold" animate={{ opacity: instant ? mid * 0.5 : 0 }} />
      </div>
      <div className="face back">
        {back}
        <div className="spine spine-r" />
        <motion.div className="fold" animate={{ opacity: instant ? mid * 0.5 : 0 }} />
      </div>
    </motion.div>
  )
}
