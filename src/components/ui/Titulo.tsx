import type { ReactNode } from 'react'

export const Ornamento = ({ className = '' }: { className?: string }) => (
  <span className={`ornamento ${className}`} aria-hidden>
    <i />
  </span>
)

/** Cabeçalho de seção centralizado: título, fio dourado e, se houver, um parágrafo. */
export function Cabecalho({ titulo, children, como: H = 'h2' }: { titulo: string; children?: ReactNode; como?: 'h1' | 'h2' }) {
  return (
    <div className="mx-auto mb-14 flex max-w-3xl flex-col items-center text-center">
      <H className="titulo">{titulo}</H>
      <Ornamento className="mt-6" />
      {children && <p className="texto mt-6">{children}</p>}
    </div>
  )
}
