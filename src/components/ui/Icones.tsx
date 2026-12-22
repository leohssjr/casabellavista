// Ícones de traço fino, desenhados para o site (24×24, stroke 1.25).
type P = { className?: string }
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.25,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export const IconeSeta = ({ className = 'size-4' }: P) => (
  <svg {...base} className={className}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)
export const IconeSetaEsquerda = ({ className = 'size-4' }: P) => (
  <svg {...base} className={className}>
    <path d="M20 12H5M11 6l-6 6 6 6" />
  </svg>
)
export const IconeFechar = ({ className = 'size-5' }: P) => (
  <svg {...base} className={className}>
    <path d="M5 5l14 14M19 5 5 19" />
  </svg>
)
