import { cidade, monograma } from './marca-paths'

type Desenho = { viewBox: string; transform: string; paths: readonly string[] }

function Svg({ d, className, titulo }: { d: Desenho; className?: string; titulo?: string }) {
  return (
    <svg viewBox={d.viewBox} className={className} fill="currentColor" role={titulo ? 'img' : undefined} aria-label={titulo} aria-hidden={titulo ? undefined : true}>
      <g transform={d.transform}>
        {d.paths.map((p, i) => (
          <path key={i} d={p} />
        ))}
      </g>
    </svg>
  )
}

export const Monograma = (p: { className?: string; titulo?: string }) => <Svg d={monograma} {...p} />
export const Cidade = (p: { className?: string; titulo?: string }) => <Svg d={cidade} {...p} />
