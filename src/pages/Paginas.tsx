import { useEffect, useRef, useState, type ReactNode } from 'react'
import { animate, motion } from 'framer-motion'
import {
  COLOR_NIVEL,
  ORDEN_NIVELES,
  colorDe,
  enlaces,
  fechaLarga,
  fotoUrl,
  porFechaRenacyt,
  iniciales,
  nombreCompleto,
  type Grupo,
  type Investigador,
} from '../data/investigadores'
import HuellaDatos from '../components/HuellaDatos'
import Logo from '../components/Logo'
import fotoDirector from '../assets/creditos/canqui-flores-bernabe.webp'
import { Marca, Palabras } from '../components/Texto'

export interface Pagina {
  key: string
  /** id del investigador, para enlazar con #id */
  personaId?: string
  titulo: string
  render: (visible: boolean) => ReactNode
}

type GoTo = (page: number) => void

const EASE = [0.22, 1, 0.36, 1] as const

const CAMPANA = (() => {
  const pts: string[] = []
  for (let i = 0; i <= 60; i++) {
    const x = 140 + (i / 60) * 150
    const z = (x - 215) / 22
    const y = 384 - 50 * Math.exp(-0.5 * z * z)
    pts.push(`${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
})()

const Folio = ({ n }: { n: number }) => <div className="folio">{n}</div>

const Reveal = ({ visible, delay = 0, children, className }: { visible: boolean; delay?: number; children: ReactNode; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 14 }}
    animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
    transition={{ delay: visible ? delay : 0, duration: 0.6, ease: EASE }}
  >
    {children}
  </motion.div>
)

/** Número que cuenta desde 0 cuando la página se hace visible. */
function Cuenta({ value, visible, delay = 0 }: { value: number; visible: boolean; delay?: number }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (!visible) {
      node.textContent = '0'
      return
    }
    const c = animate(0, value, { duration: 1.4, delay, ease: EASE, onUpdate: (v) => { node.textContent = Math.round(v).toString() } })
    return () => c.stop()
  }, [visible, value, delay])
  return <b ref={ref}>0</b>
}

/** Foto pequeña redonda; si no hay foto muestra iniciales. */
function MiniFoto({ p, size }: { p: Investigador; size: string }) {
  const [err, setErr] = useState(false)
  const src = fotoUrl(p)
  return (
    <span className="mini" style={{ width: size, height: size, background: colorDe(p) }}>
      {iniciales(p)}
      {src && !err && <img src={src} alt="" onError={() => setErr(true)} />}
    </span>
  )
}

const Icono = {
  medalla: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="15" r="5" /><path d="M8.5 10.5 6 3h4l2 5 2-5h4l-2.5 7.5" /></svg>
  ),
  externo: (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
  ),
}

const CAPITULOS: Record<Grupo, { n: number; titulo: string; texto: string }> = {
  egresados: {
    n: 1,
    titulo: 'Egresados',
    texto: 'Obtuvieron su registro RENACYT cuando aún eran estudiantes de pregrado y hoy continúan su camino como profesionales e investigadores.',
  },
  estudiantes: {
    n: 2,
    titulo: 'Estudiantes',
    texto: 'Todavía cursan la carrera y ya forman parte del registro nacional de investigadores. La nueva generación de la FINESI.',
  },
}

/** espacio: cuántas filas de contenido caben en una ficha (más en celulares altos, donde la página es más alta) */
export function construirPaginas(datos: Investigador[], goTo: GoTo, espacio = 6.3): Pagina[] {
  const amplio = espacio > 6.3
  const pags: Pagina[] = []
  const grupos: Grupo[] = ['egresados', 'estudiantes']
  // Cada capítulo se ordena por la fecha en que obtuvieron el RENACYT por primera vez
  const miembros = (g: Grupo) => datos.filter((d) => d.grupo === g).sort(porFechaRenacyt)
  const conNivel = datos.filter((d) => d.nivel)

  // Numeración: se calcula antes para que índice y listas puedan enlazar.
  const P_CIFRAS = 5
  const P_CAP: Record<Grupo, number> = { egresados: 7, estudiantes: 0 }
  const paginaPersona: Record<string, number> = {}
  let cursor = P_CAP.egresados + 2
  for (const g of grupos) {
    if (g !== 'egresados') {
      P_CAP[g] = cursor
      cursor += 2
    }
    for (const p of miembros(g)) {
      paginaPersona[p.id] = cursor
      cursor += 2
    }
  }
  const P_CIERRE = cursor

  // Totales para "El equipo en cifras"
  const suma = (k: 'software' | 'capitulos' | 'articulos') => datos.reduce((s, d) => s + (d.cifras?.[k] ?? 0), 0)
  const totDist = datos.reduce((s, d) => s + (d.distinciones?.length ?? 0), 0)
  const idiomas = new Map<string, number>()
  datos.forEach((d) => d.idiomas?.forEach((i) => idiomas.set(i, (idiomas.get(i) ?? 0) + 1)))
  const idiomasOrden = [...idiomas.entries()].sort((a, b) => b[1] - a[1])
  const labs = new Map<string, number>()
  // un investigador puede estar en varios laboratorios: 'Laboratorio ODIN · IICC'
  datos.forEach((d) => d.laboratorio?.split(' · ').forEach((l) => {
    const nombre = l.replace(/^Laboratorio /, '')
    labs.set(nombre, (labs.get(nombre) ?? 0) + 1)
  }))
  const ranking = datos.filter((d) => (d.cifras?.software ?? 0) > 0).sort((a, b) => (b.cifras!.software! - a.cifras!.software!))
  const maxSw = Math.max(1, ...ranking.map((d) => d.cifras!.software!))

  /* 0 · Portada */
  pags.push({
    key: 'portada',
    titulo: 'Portada',
    render: (v) => (
      <div className="page cover">
        <svg className="cover-lines" viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true">
          {['#2aa3e0', '#d71920', '#ffffff'].map((c, i) => (
            <motion.path
              key={c}
              d={`M-20 ${282 + i * 24} H${110 + i * 22} L${160 + i * 22} ${238 + i * 24} H320`}
              fill="none" stroke={c} strokeOpacity={c === '#ffffff' ? 0.85 : 1} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: v ? 1 : 0 }}
              transition={{ delay: 0.3 + i * 0.2, duration: 1.4, ease: 'easeInOut' }}
            />
          ))}
          <motion.path
            d={CAMPANA} fill="none" stroke="#f5c400" strokeWidth="4" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: v ? 1 : 0 }}
            transition={{ delay: 1.1, duration: 1.6, ease: 'easeInOut' }}
          />
        </svg>
        <div className="cover-top">
          <span className="cover-logo"><Logo size={96} light /></span>
          <span>Facultad de Ingeniería Estadística e Informática<br />Universidad Nacional del Altiplano · Puno</span>
        </div>
        <Reveal visible={v} delay={0.2} className="cover-title">
          <p>Catálogo</p>
          <h1>Investigadores RENACYT</h1>
          <h2>formados desde pregrado</h2>
        </Reveal>
        <div className="cover-foot">Edición 2026</div>
        <div className="corner-hint" aria-hidden="true" />
      </div>
    ),
  })

  /* 1 · Presentación */
  pags.push({
    key: 'presentacion',
    titulo: 'Presentación',
    render: (v) => (
      <div className="page">
        <Reveal visible={v} className="kicker">Presentación</Reveal>
        <h2 className="h-page"><Palabras texto="Investigar no empieza al egresar" visible={v} delay={0.1} /></h2>
        <Reveal visible={v} delay={0.2}>
          <p className="drop">
            Este catálogo reúne a {datos.length} integrantes de nuestra Escuela Profesional, {miembros('egresados').length} egresados
            y {miembros('estudiantes').length} estudiantes, que obtuvieron su registro en RENACYT desde pregrado. Cada uno
            demostró, <Marca visible={v}>desde las aulas</Marca>, que la estadística y la informática generan conocimiento científico verificable.
          </p>
          <p>
            Hojea el libro para conocer su trabajo: software registrado, publicaciones, distinciones y enlaces a sus perfiles. Cada
            retrato incluye una <em>huella de datos</em>, un diagrama de dispersión único generado a partir de su código RENACYT.
          </p>
        </Reveal>
        <Reveal visible={v} delay={0.35} className="sign">Facultad de Ingeniería Estadística e Informática</Reveal>
        <Folio n={1} />
      </div>
    ),
  })

  /* 2 · ¿Qué es RENACYT? */
  const puntos = [
    ['Registro nacional', 'Registro de CONCYTEC que reconoce a las personas que realizan actividades de ciencia, tecnología e innovación en el Perú.'],
    ['Perfil CTI Vitae', 'Cada investigador tiene un perfil público en CTI Vitae, donde se revisa su formación y producción científica.'],
    ['Niveles', 'Los investigadores se clasifican en niveles según su trayectoria y producción.'],
  ]
  pags.push({
    key: 'renacyt',
    titulo: '¿Qué es RENACYT?',
    render: (v) => (
      <div className="page">
        <Reveal visible={v} className="kicker">Contexto</Reveal>
        <h2 className="h-page"><Palabras texto="¿Qué es RENACYT?" visible={v} delay={0.1} /></h2>
        <ol className="puntos">
          {puntos.map(([t, d], i) => (
            <Reveal visible={v} delay={0.2 + i * 0.12} key={t}>
              <li>
                <span className="num">{i + 1}</span>
                <div><strong>{t}</strong><p>{d}</p></div>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal visible={v} delay={0.6} className="big-stat">
          <Cuenta value={datos.length} visible={v} delay={0.6} />
          <span>investigadores de nuestra escuela lo lograron desde pregrado</span>
        </Reveal>
        <Folio n={2} />
      </div>
    ),
  })

  /* 3 · Índice */
  const secciones: { t: string; n: number; sub?: string }[] = [
    { t: 'Presentación', n: 1 },
    { t: '¿Qué es RENACYT?', n: 2 },
    { t: 'Mapa de niveles', n: 4 },
    { t: 'El equipo en cifras', n: P_CIFRAS },
    ...grupos.map((g) => ({ t: `Capítulo ${CAPITULOS[g].n} · ${CAPITULOS[g].titulo}`, n: P_CAP[g], sub: `${miembros(g).length} investigadores` })),
    { t: 'Cierre y fuentes', n: P_CIERRE },
  ]
  pags.push({
    key: 'indice',
    titulo: 'Índice',
    render: (v) => (
      <div className="page">
        <Reveal visible={v} className="kicker">Contenido</Reveal>
        <h2 className="h-page"><Palabras texto="Índice" visible={v} delay={0.1} /></h2>
        <ul className="toc">
          {secciones.map((s, i) => (
            <motion.li key={s.t} initial={{ opacity: 0, x: -10 }} animate={v ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }} transition={{ delay: v ? 0.2 + i * 0.05 : 0 }}>
              <button onClick={() => goTo(s.n)} className={s.sub ? 'toc-cap' : undefined}>
                <span className="toc-name">{s.t}{s.sub && <small>{s.sub}</small>}</span>
                <span className="toc-dots" />
                <span className="toc-n">{s.n}</span>
              </button>
            </motion.li>
          ))}
        </ul>
        <Folio n={3} />
      </div>
    ),
  })

  /* 4 · Mapa de niveles */
  pags.push({
    key: 'mapa',
    titulo: 'Mapa de niveles',
    render: (v) => {
      const W = 300, BASE = 300, STEP = 26, R = 11
      const x = (i: number) => 26 + (248 * i) / (ORDEN_NIVELES.length - 1)
      const sinNivel = datos.filter((d) => !d.nivel)
      return (
        <div className="page">
          <Reveal visible={v} className="kicker">Panorama</Reveal>
          <h2 className="h-page"><Palabras texto="Mapa de niveles" visible={v} delay={0.1} /></h2>
          <p className="small">Cada estación es un nivel RENACYT. Toca un círculo para ir a su página.</p>
          <svg viewBox={`0 0 ${W} 350`} className="mapa">
            <motion.line x1="8" x2={W - 8} y1={BASE} y2={BASE} stroke="#1b2a52" strokeWidth="6" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: v ? 1 : 0 }} transition={{ delay: 0.2, duration: 1 }} />
            {ORDEN_NIVELES.map((n, i) => {
              const g = conNivel.filter((d) => d.nivel === n)
              const cx = x(i)
              return (
                <g key={n}>
                  {g.length > 0 && (
                    <motion.line x1={cx} x2={cx} y1={BASE} y2={BASE - STEP * g.length} stroke={COLOR_NIVEL[n]} strokeWidth="4" strokeLinecap="round"
                      initial={{ pathLength: 0 }} animate={{ pathLength: v ? 1 : 0 }} transition={{ delay: 0.5 + i * 0.08, duration: 0.5 }} />
                  )}
                  <circle cx={cx} cy={BASE} r="7" fill="#fff" stroke="#1b2a52" strokeWidth="3.5" />
                  <text x={cx} y={BASE + 24} textAnchor="middle" fontSize="11" fontWeight="800" fill={g.length ? '#1b2a52' : '#9aa3b5'}>{n}</text>
                  <text x={cx} y={BASE + 38} textAnchor="middle" fontSize="8.5" fill="#6b7489">{g.length || ''}</text>
                  {g.map((p, j) => {
                    const cy = BASE - STEP * (j + 1)
                    return (
                      <motion.g key={p.id} className="mapa-p" role="button" tabIndex={0} aria-label={`${nombreCompleto(p)}, nivel ${n}`}
                        onClick={(e) => { e.stopPropagation(); goTo(paginaPersona[p.id]) }}
                        onKeyDown={(e) => { if (e.key === 'Enter') goTo(paginaPersona[p.id]) }}
                        initial={{ opacity: 0, y: 14 }} animate={v ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                        transition={{ delay: v ? 0.7 + i * 0.08 + j * 0.05 : 0, type: 'spring', stiffness: 260, damping: 18 }}
                        whileHover={{ scale: 1.2 }} style={{ transformOrigin: `${cx}px ${cy}px` }}
                      >
                        <title>{nombreCompleto(p)}</title>
                        <circle cx={cx} cy={cy} r={R} fill={COLOR_NIVEL[n]} stroke="#fff" strokeWidth="2" />
                        <text x={cx} y={cy + 3.5} textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff" pointerEvents="none">{iniciales(p)}</text>
                      </motion.g>
                    )
                  })}
                </g>
              )
            })}
          </svg>
          {sinNivel.length > 0 && <p className="small">Nivel por confirmar: {sinNivel.map((d) => d.nombres.split(' ')[0] + ' ' + d.apellidos.split(' ')[0]).join(', ')}.</p>}
          <Folio n={4} />
        </div>
      )
    },
  })

  /* 5 · El equipo en cifras */
  const grandes = [
    { v: suma('software'), l: 'software registrados en INDECOPI' },
    { v: suma('capitulos'), l: 'capítulos de libro' },
    { v: suma('articulos'), l: 'artículos científicos' },
    { v: totDist, l: 'distinciones, premios y becas' },
  ]
  pags.push({
    key: 'cifras',
    titulo: 'El equipo en cifras',
    render: (v) => (
      <div className="page">
        <Reveal visible={v} className="kicker">El equipo en cifras</Reveal>
        <h2 className="h-page"><Palabras texto="Lo que han construido juntos" visible={v} delay={0.1} /></h2>
        <div className="grandes">
          {grandes.map((g, i) => (
            <Reveal visible={v} delay={0.2 + i * 0.1} key={g.l} className="grande">
              <Cuenta value={g.v} visible={v} delay={0.3 + i * 0.1} />
              <span>{g.l}</span>
            </Reveal>
          ))}
        </div>
        <Reveal visible={v} delay={0.6}>
          <h3 className="h-mini">Idiomas del equipo</h3>
          <div className="chips">
            {idiomasOrden.map(([k, n]) => <span key={k} className="chip">{k} <b>{n}</b></span>)}
          </div>
          {labs.size > 0 && (
            <>
              <h3 className="h-mini">Laboratorios</h3>
              <div className="chips">
                {[...labs.entries()].map(([k, n]) => <span key={k} className="chip">{k} <b>{n}</b></span>)}
              </div>
            </>
          )}
        </Reveal>
        <p className="nota">Suma de lo declarado en CTI Vitae; la coautoría cuenta para cada autor.</p>
        <Folio n={P_CIFRAS} />
      </div>
    ),
  })
  pags.push({
    key: 'cifras-software',
    titulo: 'Software registrado',
    render: (v) => (
      <div className="page">
        <Reveal visible={v} className="kicker">Producción tecnológica</Reveal>
        <h2 className="h-page"><Palabras texto="Software registrado por investigador" visible={v} delay={0.1} /></h2>
        <div className="barras">
          {ranking.map((d, i) => (
            <button key={d.id} className="barra" onClick={() => goTo(paginaPersona[d.id])}>
              <span className="barra-n">{d.nombres.split(' ')[0]} {d.apellidos.split(' ')[0]}</span>
              <span className="barra-track">
                <motion.i
                  style={{ background: colorDe(d) }}
                  initial={{ width: 0 }}
                  animate={{ width: v ? `${(d.cifras!.software! / maxSw) * 100}%` : 0 }}
                  transition={{ delay: v ? 0.3 + i * 0.06 : 0, duration: 0.8, ease: EASE }}
                />
              </span>
              <span className="barra-v">{d.cifras!.software}</span>
            </button>
          ))}
        </div>
        <p className="nota">Derechos de autor por software declarados en CTI Vitae. Toca un nombre para ir a su página.</p>
        <Folio n={P_CIFRAS + 1} />
      </div>
    ),
  })

  /* Capítulos y doble página por investigador */
  for (const g of grupos) {
    const cap = CAPITULOS[g]
    const gente = miembros(g)
    pags.push({
      key: `cap-${g}`,
      titulo: `Capítulo ${cap.n} · ${cap.titulo}`,
      render: (v) => (
        <div className="page chapter">
          <motion.span className="chapter-n" aria-hidden="true" initial={{ opacity: 0, scale: 0.8 }} animate={v ? { opacity: 0.07, scale: 1 } : { opacity: 0, scale: 0.8 }} transition={{ duration: 0.9, ease: EASE }}>
            {cap.n}
          </motion.span>
          <Reveal visible={v} delay={0.15} className="kicker">Capítulo {cap.n}</Reveal>
          <h2 className="chapter-t"><Palabras texto={cap.titulo} visible={v} delay={0.25} /></h2>
          <Reveal visible={v} delay={0.35}><p className="chapter-p">{cap.texto}</p></Reveal>
          <Reveal visible={v} delay={0.45} className="chapter-count"><b>{gente.length}</b> investigadores</Reveal>
          <Folio n={P_CAP[g]} />
        </div>
      ),
    })
    pags.push({
      key: `lista-${g}`,
      titulo: `Capítulo ${cap.n} · ${cap.titulo}`,
      render: (v) => (
        <div className="page">
          <Reveal visible={v} className="kicker">En este capítulo · por fecha de RENACYT</Reveal>
          <ul className="lista">
            {gente.map((p, i) => (
              <motion.li key={p.id} initial={{ opacity: 0, x: 12 }} animate={v ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }} transition={{ delay: v ? 0.1 + i * 0.04 : 0 }}>
                <button onClick={() => goTo(paginaPersona[p.id])}>
                  <MiniFoto p={p} size="6.4cqw" />
                  <span className="lista-t">
                    <strong>{nombreCompleto(p)}</strong>
                    <small>{p.nivel ? `Nivel ${p.nivel}` : 'Nivel por confirmar'} · RENACYT desde {fechaLarga(p.renacyt.primera)}</small>
                  </span>
                  <span className="toc-n">{paginaPersona[p.id]}</span>
                </button>
              </motion.li>
            ))}
          </ul>
          <Folio n={P_CAP[g] + 1} />
        </div>
      ),
    })

    gente.forEach((p, idx) => {
      const color = colorDe(p)
      const n = paginaPersona[p.id]
      const foto = fotoUrl(p)
      pags.push({
        key: `${p.id}-retrato`,
        personaId: p.id,
        titulo: nombreCompleto(p),
        render: (v) => (
          <div className="page portrait" style={{ ['--c' as string]: color }}>
            <div className="portrait-art">
              <HuellaDatos seed={p.codigo} color={color} visible={v} />
              {foto ? (
                <img className="portrait-photo" src={foto} alt={`Fotografía de ${nombreCompleto(p)}`} onError={(e) => e.currentTarget.remove()} />
              ) : (
                <motion.div className="portrait-ini" initial={{ scale: 0.6, opacity: 0 }} animate={v ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0 }} transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 16 }}>
                  {iniciales(p)}
                </motion.div>
              )}
              <span className="portrait-tag">{p.estado}</span>
            </div>
            <div className="portrait-text">
              <h2><Palabras texto={p.nombres} visible={v} delay={0.2} /><br /><span><Palabras texto={p.apellidos} visible={v} delay={0.35} /></span></h2>
              {p.resumen && <Reveal visible={v} delay={0.3}><p className="resumen">{p.resumen}</p></Reveal>}
              {(p.laboratorio || p.area || p.ingreso) && (
                <Reveal visible={v} delay={0.35} className="meta-lineas">
                  {p.area && <span><b>Área</b>{p.area}</span>}
                  {p.laboratorio && <span><b>Laboratorio</b>{p.laboratorio}</span>}
                  {p.ingreso && <span><b>Ingreso a la UNA</b>{p.ingreso}</span>}
                </Reveal>
              )}
              {p.idiomas && p.idiomas.length > 0 && (
                <Reveal visible={v} delay={0.45} className="chips small-chips">
                  {p.idiomas.map((i) => <span key={i} className="chip">{i}</span>)}
                </Reveal>
              )}
            </div>
            <Folio n={n} />
          </div>
        ),
      })

      const orcidId = p.orcid?.replace(/^https?:\/\/orcid\.org\//, '')
      const filas = [
        ['Formación', p.formacion],
        ['Actualmente', p.actual],
      ].filter((f): f is [string, string] => Boolean(f[1]))
      const cif = [
        { v: p.cifras?.software, l: 'software' },
        { v: p.cifras?.capitulos, l: p.cifras?.capitulos === 1 ? 'capítulo' : 'capítulos' },
        { v: p.cifras?.articulos, l: p.cifras?.articulos === 1 ? 'artículo' : 'artículos' },
      ].filter((c): c is { v: number; l: string } => Boolean(c.v))
      // Presupuesto de espacio: la ficha nunca debe desbordarse
      const tieneObras = (p.destacados ?? []).length > 0
      const libre = (d: number) => espacio - filas.length - (cif.length ? 1.5 : 0) - d
      let dist = (p.distinciones ?? []).slice(0, amplio ? 3 : tieneObras ? 2 : 3)
      // si no queda espacio para al menos un trabajo destacado, se muestra una distinción menos
      if (tieneObras && libre(dist.length) < 1.5 && dist.length > 1) dist = dist.slice(0, 1)
      // al menos un trabajo destacado, salvo en pantallas muy bajas donde no cabe
      const minimo = libre(dist.length) >= 0.8 ? 1 : 0
      const obras = (p.destacados ?? []).slice(0, Math.max(minimo, Math.min(3, Math.floor(libre(dist.length) / 1.5))))
      pags.push({
        key: `${p.id}-ficha`,
        personaId: p.id,
        titulo: nombreCompleto(p),
        render: (v) => (
          <div className="page ficha" style={{ ['--c' as string]: color }}>
            <Reveal visible={v} className="kicker"><span style={{ color }}>{cap.titulo} · {String(idx + 1).padStart(2, '0')}</span></Reveal>
            {/* En el celular se ve una página a la vez: esta cabecera recuerda de quién es la ficha */}
            <div className="ficha-id">
              <MiniFoto p={p} size="13cqw" />
              <div>
                <strong>{nombreCompleto(p)}</strong>
                <small>{p.estado}{p.area ? ` · ${p.area}` : ''}</small>
              </div>
            </div>
            {p.nivel ? (
              <div className="nivel-row">
                <motion.b initial={{ opacity: 0, x: 20 }} animate={v ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }} transition={{ delay: 0.15, duration: 0.7 }}>{p.nivel}</motion.b>
                <div className="nivel-side">
                  <span>Nivel RENACYT</span>
                  <div className="escala">
                    {ORDEN_NIVELES.map((nv, k) => (
                      <span key={nv} className={nv === p.nivel ? 'on' : k < ORDEN_NIVELES.indexOf(p.nivel!) ? 'done' : ''}>{nv}</span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="nivel-row"><div className="nivel-side"><span>Investigador RENACYT · nivel por confirmar</span></div></div>
            )}
            <Reveal visible={v} delay={0.2}>
              <dl className="datos">
                <div className="ids">
                  <div><dt>Código RENACYT</dt><dd className="mono">{p.codigo}</dd></div>
                  {orcidId && (
                    <div>
                      <dt>ORCID iD</dt>
                      <dd className="mono"><a href={p.orcid} target="_blank" rel="noopener noreferrer">{orcidId}</a></dd>
                    </div>
                  )}
                  <div><dt>RENACYT desde</dt><dd>{fechaLarga(p.renacyt.primera)}</dd></div>
                  <div><dt>Registro vigente</dt><dd>{fechaLarga(p.renacyt.registro)}</dd></div>
                </div>
                {filas.map(([k, val]) => (
                  <div key={k}><dt>{k}</dt><dd>{val}</dd></div>
                ))}
              </dl>
            </Reveal>
            {cif.length > 0 && (
              <Reveal visible={v} delay={0.3} className="cifras">
                {cif.map((c, i) => (
                  <div key={c.l}><Cuenta value={c.v} visible={v} delay={0.4 + i * 0.1} /><span>{c.l}</span></div>
                ))}
              </Reveal>
            )}
            {dist.length > 0 && (
              <Reveal visible={v} delay={0.4} className="bloque">
                <h3 className="h-mini">Distinciones</h3>
                <ul className="dist">
                  {dist.map((d) => <li key={d}><i>{Icono.medalla}</i>{d}</li>)}
                </ul>
              </Reveal>
            )}
            {obras.length > 0 && (
              <Reveal visible={v} delay={0.5} className="bloque">
                <h3 className="h-mini">Trabajos destacados</h3>
                <ul className="obras">
                  {obras.map((o) => <li key={o.titulo}><strong>{o.titulo}</strong><small>{o.tipo}</small></li>)}
                </ul>
              </Reveal>
            )}
            <Reveal visible={v} delay={0.6} className="links">
              {enlaces(p).map((l) => (
                <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer">{l.label}{Icono.externo}</a>
              ))}
            </Reveal>
            <Folio n={n + 1} />
          </div>
        ),
      })
    })
  }

  /* Cierre */
  pags.push({
    key: 'cierre',
    titulo: 'Cierre',
    render: (v) => (
      <div className="page closing">
        <h2 className="h-page"><Palabras texto="El siguiente nombre puede ser el tuyo" visible={v} /></h2>
        <Reveal visible={v} delay={0.15}>
          <p>
            Si eres estudiante de la Escuela Profesional de Ingeniería Estadística e Informática, crea tu perfil en CTI Vitae,
            registra tu producción y postula a RENACYT. Estos investigadores demostraron que se puede lograr desde pregrado.
          </p>
        </Reveal>
        <Reveal visible={v} delay={0.3} className="links">
          <a href="https://ctivitae.concytec.gob.pe/" target="_blank" rel="noopener noreferrer">Crear perfil en CTI Vitae</a>
        </Reveal>
        <Folio n={P_CIERRE} />
      </div>
    ),
  })

  /* Créditos */
  pags.push({
    key: 'creditos',
    titulo: 'Créditos',
    render: (v) => (
      <div className="page creditos">
        <Reveal visible={v} className="kicker">Créditos</Reveal>
        <h2 className="h-page"><Palabras texto="Dirección de Investigación" visible={v} delay={0.1} /></h2>
        <Reveal visible={v} delay={0.25}>
          <p className="small">Facultad de Ingeniería Estadística e Informática · Universidad Nacional del Altiplano, Puno</p>
        </Reveal>
        <Reveal visible={v} delay={0.35} className="director">
          <img src={fotoDirector} alt="Fotografía de Bernabé Canqui Flores" />
          <div>
            <small>Director de Investigación (2026)</small>
            <strong>Bernabé Canqui Flores</strong>
            <a href="https://ctivitae.concytec.gob.pe/appDirectorioCTI/VerDatosInvestigador.do?id_investigador=47878" target="_blank" rel="noopener noreferrer">
              Perfil en CTI Vitae{Icono.externo}
            </a>
          </div>
        </Reveal>
        <Reveal visible={v} delay={0.45} className="fuentes-bloque">
          <h3 className="h-mini">Fuentes</h3>
          <p>
            Perfil público de cada investigador en <a href="https://ctivitae.concytec.gob.pe/" target="_blank" rel="noopener noreferrer">CTI Vitae</a> de
            CONCYTEC; niveles y fechas de calificación según su Ficha RENACYT.
          </p>
          <p className="small">¿Formas parte del catálogo y falta un logro o hay un dato por corregir? Escríbenos a través de la Dirección de Investigación.</p>
        </Reveal>
        <Folio n={P_CIERRE + 1} />
      </div>
    ),
  })

  /* Contraportada */
  pags.push({
    key: 'contraportada',
    titulo: 'Contraportada',
    render: () => (
      <div className="page cover backcover">
        <div className="back-in">
          <Logo size={110} light />
          <p>Facultad de Ingeniería Estadística e Informática</p>
          <small>Universidad Nacional del Altiplano · Puno</small>
        </div>
      </div>
    ),
  })

  if (pags.length % 2 !== 0) {
    // el libro necesita un número par de páginas: agrega una página en blanco antes de la contraportada
    pags.splice(pags.length - 1, 0, { key: 'blanco', titulo: 'Notas', render: () => <div className="page" /> })
  }
  return pags
}
