import { useState } from 'react'

/**
 * Insignia de la facultad. Coloca la imagen oficial en public/logo.png
 * (de preferencia PNG con fondo transparente). Mientras no exista,
 * se muestra un emblema provisional.
 */
export default function Logo({ size = 48, light = false }: { size?: number; light?: boolean }) {
  const [error, setError] = useState(false)
  if (!error) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}logo.png`}
        alt="Insignia FINESI"
        width={size}
        height={size}
        style={{ width: size, height: size, objectFit: 'contain' }}
        onError={() => setError(true)}
      />
    )
  }
  const ink = light ? '#ffffff' : '#1b2a52'
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="Emblema FINESI provisional">
      <circle cx="50" cy="50" r="46" fill="none" stroke={ink} strokeWidth="4" />
      <circle cx="50" cy="50" r="38" fill="none" stroke={ink} strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M26 62 L40 48 L52 56 L72 34" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {[[26, 62], [40, 48], [52, 56], [72, 34]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill={light ? '#2952cc' : '#ffffff'} stroke={ink} strokeWidth="3" />
      ))}
      <text x="50" y="80" textAnchor="middle" fontSize="11" fontWeight="800" fill={ink} fontFamily="Inter, sans-serif" letterSpacing="1">FINESI</text>
    </svg>
  )
}
