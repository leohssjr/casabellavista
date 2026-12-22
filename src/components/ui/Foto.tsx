import Image from 'next/image'
import { midia, type MidiaId } from '@/content/midia.gerado'

/** Foto que preenche a moldura do pai. O pai define a proporção. */
export function Foto({
  id,
  sizes,
  className = '',
  prioridade = false,
}: {
  id: MidiaId
  sizes: string
  className?: string
  prioridade?: boolean
}) {
  const m = midia[id]
  return (
    <Image
      src={m.src}
      alt={m.alt}
      fill
      sizes={sizes}
      placeholder="blur"
      blurDataURL={m.blurDataURL}
      preload={prioridade}
      className={`object-cover ${className}`}
    />
  )
}
