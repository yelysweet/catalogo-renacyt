import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Título que aparece palabra por palabra: cada palabra sube y pasa de
 * desenfocada a nítida cuando la página se hace visible.
 */
export function Palabras({ texto, visible, delay = 0, paso = 0.06 }: { texto: string; visible: boolean; delay?: number; paso?: number }) {
  const palabras = texto.split(' ')
  return (
    <span className="palabras" aria-label={texto}>
      {palabras.map((p, i) => (
        <span key={i} className="palabra" aria-hidden="true">
          <motion.span
            initial={{ y: '0.55em', opacity: 0, filter: 'blur(6px)' }}
            animate={visible ? { y: 0, opacity: 1, filter: 'blur(0px)' } : { y: '0.55em', opacity: 0, filter: 'blur(6px)' }}
            transition={{ delay: visible ? delay + i * paso : 0, duration: 0.7, ease: EASE }}
          >
            {p}
          </motion.span>
          {i < palabras.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  )
}

/** Resaltador: una franja de color que se pinta detrás del texto, como un marcador. */
export function Marca({ children, visible, delay = 0.8, color }: { children: ReactNode; visible: boolean; delay?: number; color?: string }) {
  return (
    <motion.mark
      className="marca"
      style={color ? { ['--marca' as string]: color } : undefined}
      initial={{ backgroundSize: '0% 100%' }}
      animate={{ backgroundSize: visible ? '100% 100%' : '0% 100%' }}
      transition={{ delay: visible ? delay : 0, duration: 0.9, ease: EASE }}
    >
      {children}
    </motion.mark>
  )
}
