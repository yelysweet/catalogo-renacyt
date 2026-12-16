import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { investigadores } from './data/investigadores'
import { construirPaginas } from './pages/Paginas'
import Book from './components/Book'
import BookMobile from './components/BookMobile'
import Logo from './components/Logo'
import { playFlip } from './lib/sound'
import { useViewport } from './lib/useViewport'

const RATIO = 0.72 // ancho / alto de cada página

export default function App() {
  const { w, h } = useViewport()
  // Celular (o pantalla baja, como un celular en horizontal): una página a la vez
  const mobile = w < 820 || h < 520
  const [page, setPage] = useState(() => paginaDesdeHash())
  const [dir, setDir] = useState(1)
  const [sound, setSound] = useState(true)
  const [hint, setHint] = useState(true)
  const soundRef = useRef(sound)
  soundRef.current = sound

  const go = useCallback((p: number) => {
    setPage((cur) => {
      const n = Math.max(0, Math.min(pages.length - 1, p))
      if (n !== cur) {
        setDir(n > cur ? 1 : -1)
        if (soundRef.current) playFlip()
      }
      return n
    })
    setHint(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // En el celular la ficha tiene más alto disponible: se aprovecha según el tamaño de la pantalla
  // (en el celular se descuenta la cabecera con la foto y el nombre)
  const espacioFicha = !mobile ? 6.3 : h >= 800 ? 7.5 : h >= 700 ? 5.8 : 4.8
  const pages = useMemo(() => construirPaginas(investigadores, (p) => go(p), espacioFicha), [go, espacioFicha])
  const leaf = Math.ceil(page / 2)
  const setLeaf = (f: number) => go(f === 0 ? 0 : f * 2 - 1)
  const next = () => (mobile ? go(page + 1) : setLeaf(leaf + 1))
  const prev = () => (mobile ? go(page - 1) : setLeaf(leaf - 1))

  // Flechas del teclado
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input,textarea,select')) return
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'Home') go(0)
      if (e.key === 'End') go(pages.length - 1)
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  })

  // Enlace directo a cada investigador: .../#hancco
  useEffect(() => {
    const id = mobile ? pages[page]?.personaId : (pages[leaf * 2]?.personaId ?? pages[leaf * 2 - 1]?.personaId)
    if (id && location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`)
    if (!id && location.hash) history.replaceState(null, '', location.pathname + location.search)
  }, [page, pages, leaf, mobile])
  useEffect(() => {
    const on = () => go(paginaDesdeHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [go])

  useEffect(() => {
    const t = setTimeout(() => setHint(false), 6000)
    return () => clearTimeout(t)
  }, [])

  // Tamaño del libro según la pantalla
  let pw: number
  let ph: number
  if (mobile) {
    // En el celular la página usa todo el alto disponible (es más alta que en escritorio),
    // así las letras pueden ser más grandes sin que el contenido se corte.
    const availH = h - (h < 520 ? 104 : 136)
    pw = Math.min(w - 20, 560)
    ph = Math.min(availH, Math.round(pw / 0.5))
    if (ph < pw / RATIO) pw = Math.round(ph * RATIO)
  } else {
    const availH = h - 170
    const availW = w - 120
    ph = Math.max(320, Math.min(availH, availW / 2 / RATIO, 900))
    pw = Math.round(ph * RATIO)
  }

  const etiqueta = mobile
    ? `${page + 1} / ${pages.length}`
    : leaf === 0
      ? 'Portada'
      : leaf === pages.length / 2
        ? 'Contraportada'
        : `${leaf * 2 - 1}–${Math.min(leaf * 2, pages.length - 1)} de ${pages.length - 1}`
  const tituloActual = mobile ? pages[page].titulo : (pages[leaf * 2]?.titulo ?? pages[leaf * 2 - 1]?.titulo)

  const fullscreen = () => {
    const el = document.documentElement
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else el.requestFullscreen?.().catch(() => {})
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <header className="bar">
          <a className="brand" href="#" onClick={(e) => { e.preventDefault(); go(0) }}>
            <Logo size={40} />
            <span>
              Investigadores RENACYT
              <small>FINESI · UNA Puno</small>
            </span>
          </a>
          <div className="bar-actions">
            <button className="ibtn wide" onClick={() => go(3)} aria-label="Ir al índice">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>
              <span>Índice</span>
            </button>
            <button className="ibtn" onClick={() => setSound((s) => !s)} aria-label={sound ? 'Silenciar sonido de páginas' : 'Activar sonido de páginas'} aria-pressed={sound}>
              {sound ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6" /></svg>
              )}
            </button>
            <button className="ibtn" onClick={fullscreen} aria-label="Pantalla completa">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6" /></svg>
            </button>
          </div>
        </header>

        <main className="desk">
          {mobile ? (
            <BookMobile pages={pages} page={page} dir={dir} onPage={go} pw={pw} ph={ph} />
          ) : (
            <Book pages={pages} leaf={leaf} onLeaf={setLeaf} pw={pw} ph={ph} />
          )}
          <AnimatePresence>
            {hint && (
              <motion.div className="hint" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 1.2 }}>
                {mobile ? 'Desliza la página para hojear' : 'Arrastra la página, haz clic o usa las flechas ← →'}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="controls">
          <button className="nav-btn" onClick={prev} disabled={page === 0} aria-label="Página anterior">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <div className="scrub">
            <div className="scrub-label">
              <strong>{tituloActual}</strong>
              <span>{etiqueta}</span>
            </div>
            <input
              type="range"
              min={0}
              max={mobile ? pages.length - 1 : pages.length / 2}
              value={mobile ? page : leaf}
              onChange={(e) => (mobile ? go(+e.target.value) : setLeaf(+e.target.value))}
              aria-label="Ir a una página"
            />
          </div>
          <button className="nav-btn" onClick={next} disabled={mobile ? page === pages.length - 1 : leaf === pages.length / 2} aria-label="Página siguiente">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        </footer>
      </div>
    </MotionConfig>
  )

  function paginaDesdeHash() {
    const id = decodeURIComponent(location.hash.slice(1))
    if (!id) return 0
    const i = construirPaginas(investigadores, () => {}).findIndex((pg) => pg.personaId === id)
    return i < 0 ? 0 : i
  }
}
