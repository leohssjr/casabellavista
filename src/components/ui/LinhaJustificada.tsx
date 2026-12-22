import type { CSSProperties, ReactNode } from 'react'
import { midia, type MidiaId } from '@/content/midia.gerado'
import { Foto } from './Foto'

export const proporcao = (id: MidiaId) => midia[id].width / midia[id].height

export function Moldura({
  id,
  sizes,
  className = '',
  children,
}: {
  id: MidiaId
  sizes: string
  className?: string
  children?: ReactNode
}) {
  const r = proporcao(id)
  return (
    <div
      className={`relative overflow-hidden bg-areia ${className}`}
      style={{ '--r': r, aspectRatio: r } as CSSProperties}
      data-forma={r > 1 ? 'h' : 'v'}
      data-moldura
      data-revelar
    >
      {children ?? <Foto id={id} sizes={sizes} />}
    </div>
  )
}

/** Uma linha de fotos com a mesma altura e bordas alinhadas. */
export function LinhaJustificada({ fotos }: { fotos: MidiaId[] }) {
  const soma = fotos.reduce((t, id) => t + proporcao(id), 0)
  return (
    <div className="linha" data-linha>
      {fotos.map((id) => (
        <Moldura key={id} id={id} sizes={`(min-width: 768px) ${Math.ceil((proporcao(id) / soma) * 100)}vw, 100vw`} />
      ))}
    </div>
  )
}
