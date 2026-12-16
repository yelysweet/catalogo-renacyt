import { useRef, type MouseEvent, type TouchEvent } from 'react'
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'framer-motion'
import type { Pagina } from '../pages/Paginas'

interface Props {
  pages: Pagina[]
  page: number
  dir: number
  onPage: (n: number) => void
  pw: number
  ph: number
}

const EASE = [0.645, 0.045, 0.355, 1] as const
const INTERACTIVO = 'a,button,input,select,[role=button]'

/**
 * En el celular se muestra una página a la vez.
 * Se pasa deslizando el dedo a la izquierda o derecha, o tocando el borde de la página.
 * El deslizamiento vertical queda libre para desplazarse dentro de una página larga.
 */
export default function BookMobile({ pages, page, dir, onPage, pw, ph }: Props) {
  const dragX = useMotionValue(0)
  const giro = useTransform(dragX, [-pw, 0, pw], [18, 0, -18])
  const sombra = useTransform(dragX, [-pw, 0, pw], [0.35, 0, 0.35])
  const toque = useRef<{ x: number; y: number; t: number; horizontal: boolean | null } | null>(null)
  const huboDeslizamiento = useRef(false)

  const ultima = pages.length - 1
  const ir = (n: number) => {
    if (n < 0 || n > ultima || n === page) {
      animate(dragX, 0, { type: 'spring', stiffness: 400, damping: 32 })
      return
    }
    dragX.set(0)
    onPage(n)
  }

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0]
    toque.current = { x: t.clientX, y: t.clientY, t: performance.now(), horizontal: null }
    huboDeslizamiento.current = false
  }
  const onTouchMove = (e: TouchEvent) => {
    const s = toque.current
    if (!s) return
    const t = e.touches[0]
    const dx = t.clientX - s.x
    const dy = t.clientY - s.y
    // se decide la dirección en los primeros píxeles: horizontal = pasar página, vertical = desplazarse
    if (s.horizontal === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) s.horizontal = Math.abs(dx) > Math.abs(dy) * 1.2
    if (s.horizontal) {
      huboDeslizamiento.current = true
      const borde = (dx > 0 && page === 0) || (dx < 0 && page === ultima)
      dragX.set(borde ? dx * 0.25 : dx) // en la primera y la última página se resiste
    }
  }
  const onTouchEnd = (e: TouchEvent) => {
    const s = toque.current
    toque.current = null
    if (!s || !s.horizontal) return
    const dx = e.changedTouches[0].clientX - s.x
    const rapidez = Math.abs(dx) / Math.max(1, performance.now() - s.t) // px por ms
    if (dx < -pw * 0.18 || (dx < -30 && rapidez > 0.45)) ir(page + 1)
    else if (dx > pw * 0.18 || (dx > 30 && rapidez > 0.45)) ir(page - 1)
    else animate(dragX, 0, { type: 'spring', stiffness: 400, damping: 32 })
  }

  // Tocar el borde derecho o izquierdo de la página también la pasa
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    if (huboDeslizamiento.current) return
    if ((e.target as HTMLElement).closest(INTERACTIVO)) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    if (x > 0.8) ir(page + 1)
    else if (x < 0.2) ir(page - 1)
  }

  return (
    <div
      className="mobile-stage"
      style={{ width: pw, height: ph }}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={() => { toque.current = null; animate(dragX, 0) }}
      onClick={onClick}
    >
      <AnimatePresence initial={false} custom={dir} mode="popLayout">
        <motion.div
          key={page}
          className="mobile-page"
          custom={dir}
          variants={{
            enter: (d: number) => ({ rotateY: d > 0 ? 60 : -60, x: d > 0 ? 50 : -50, opacity: 0 }),
            center: { rotateY: 0, x: 0, opacity: 1 },
            exit: (d: number) => ({ rotateY: d > 0 ? -60 : 60, x: d > 0 ? -50 : 50, opacity: 0 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: EASE }}
          style={{ transformOrigin: dir > 0 ? 'left center' : 'right center' }}
        >
          <motion.div className="mobile-drag" style={{ x: dragX, rotateY: giro }}>
            {pages[page].render(true)}
            <motion.div className="mobile-fold" style={{ opacity: sombra }} />
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
