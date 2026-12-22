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
  const comum = { alt: larga.alt, sizes: '100vw', quality: 85, fetchPriority: 'high' as const, loading: 'eager' as const }
  const { props: desktop } = getImageProps({ ...comum, src: larga.src, width: larga.width, height: larga.height })
  const { props: celular } = getImageProps({ ...comum, src: alta.src, width: alta.width, height: alta.height })

  return (
    <section id="abertura" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden text-papel">
      <picture className="absolute inset-0" data-abertura-foto>
        <source media="(min-aspect-ratio: 1/1)" srcSet={desktop.srcSet} sizes="100vw" />
        <img {...celular} alt={larga.alt} className="size-full object-cover" />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-t from-[#17110a]/85 via-[#17110a]/20 via-50% to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#17110a]/55 to-transparent" />

      <div className="caixa relative pt-24 pb-8">
        <h1 data-entrada className="max-w-4xl font-serif text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[1.02] font-light tracking-[-0.015em] text-balance">
          Uma perspectiva extraordinária de Itacaré.
        </h1>
        <p data-entrada className="mt-6 max-w-xl text-lg leading-relaxed font-light">
          Residência privada nos Villas de São José, com piscina de frente para o mar e equipe de apoio.
        </p>
        <div data-entrada className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Botao href="#consulta" variante="claro">
            Consultar disponibilidade
          </Botao>
          <Botao href="#residencia" variante="contorno">
            Descobrir a residência
          </Botao>
        </div>
        <ul data-entrada className="mt-12 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-papel/30 pt-5 text-sm font-light md:flex md:justify-between">
          {dados.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
