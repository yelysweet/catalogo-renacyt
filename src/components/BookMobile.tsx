import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import type { Pagina } from '../pages/Paginas'

interface Props {
  pages: Pagina[]
  page: number
  dir: number
  onPage: (n: number) => void
  pw: number
  ph: number
}

/** En celular se muestra una página a la vez; se pasa deslizando con el dedo. */
export default function BookMobile({ pages, page, dir, onPage, pw, ph }: Props) {
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 && page < pages.length - 1) onPage(page + 1)
    if (info.offset.x > 60 && page > 0) onPage(page - 1)
  }
  return (
    <div className="mobile-stage" style={{ width: pw, height: ph }}>
      <AnimatePresence initial={false} custom={dir} mode="popLayout">
        <motion.div
          key={page}
          className="mobile-page"
          custom={dir}
          variants={{
            enter: (d: number) => ({ rotateY: d > 0 ? 70 : -70, x: d > 0 ? 40 : -40, opacity: 0 }),
            center: { rotateY: 0, x: 0, opacity: 1 },
            exit: (d: number) => ({ rotateY: d > 0 ? -70 : 70, x: d > 0 ? -40 : 40, opacity: 0 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.55, ease: [0.645, 0.045, 0.355, 1] }}
          style={{ transformOrigin: dir > 0 ? 'left center' : 'right center' }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.35}
          onDragEnd={onDragEnd}
        >
          {pages[page].render(true)}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
