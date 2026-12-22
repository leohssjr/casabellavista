import { getImageProps } from 'next/image'
import { propriedade } from '@/content/propriedade'
import { midia } from '@/content/midia.gerado'
import { Botao } from '../ui/Botao'

const dados = [
  `${propriedade.cidade}, ${propriedade.estado}`,
  `Até ${propriedade.hospedes} hóspedes`,
  `${propriedade.quartos} quartos`,
  'Acesso privativo às praias',
]

export function Abertura() {
  const larga = midia['piscina-mata-e-mar']
  const alta = midia['espreguicadeira-e-oceano']
  const comum = { alt: larga.alt, sizes: '100vw', fetchPriority: 'high' as const, loading: 'eager' as const }
  const { props: desktop } = getImageProps({ ...comum, src: larga.src, width: larga.width, height: larga.height })
  const { props: celular } = getImageProps({ ...comum, src: alta.src, width: alta.width, height: alta.height })

  return (
    <section id="abertura" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden text-papel">
      <picture className="absolute inset-0" data-abertura-foto>
        <source media="(min-aspect-ratio: 1/1)" srcSet={desktop.srcSet} sizes="100vw" />
        <img {...celular} alt={larga.alt} className="size-full object-cover" />
      </picture>
      {/* no celular a foto tem céu claro atrás do título: o véu sobe mais */}
      <div className="absolute inset-0 bg-gradient-to-t from-noite/85 via-noite/60 via-55% to-noite/20 lg:from-noite/90 lg:via-noite/35 lg:to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-noite/75 to-transparent" />
      <div className="pointer-events-none absolute inset-4 top-[5rem] hidden border border-ouro/35 lg:block" aria-hidden />

      <div className="caixa relative pt-24 pb-9 [text-shadow:0_1px_18px_rgb(23_17_11/0.55)] lg:pb-12">
        <h1 data-entrada className="max-w-4xl font-serif text-[clamp(2.625rem,6vw,5.25rem)] leading-[1.08] text-balance">
          Uma perspectiva extraordinária de Itacaré.
        </h1>
        <p data-entrada className="mt-6 max-w-xl text-lg leading-relaxed">
          Residência privada nos Villas de São José, com piscina de frente para o mar e equipe de apoio.
        </p>
        <div data-entrada className="mt-8 flex flex-col gap-3 [text-shadow:none] sm:flex-row">
          <Botao href="#consulta" variante="ouro">
            Consultar disponibilidade
          </Botao>
          <Botao href="#residencia" variante="contorno">
            Descobrir a residência
          </Botao>
        </div>
        <ul data-entrada className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-ouro/50 pt-5 text-[0.7rem] leading-relaxed tracking-[0.18em] uppercase md:flex md:justify-between">
          {dados.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
