import { Cabecalho } from '@/components/ui/Titulo'
import type { Metadata } from 'next'
import { Galeria } from '@/components/galeria/Galeria'
import { Botao } from '@/components/ui/Botao'
import { metadados } from '@/lib/seo'

export const metadata: Metadata = metadados({
  titulo: 'Galeria de fotos | Casa Bella Vista, Itacaré',
  descricao: 'Fotos da Casa Bella Vista em Itacaré: piscina, vista para o mar, área social, cozinha, quartos e academia.',
  caminho: '/galeria',
  imagem: '/og/galeria.jpg',
  altImagem: 'Porta de madeira da Casa Bella Vista aberta para o mar',
})

export default function PaginaGaleria() {
  return (
    <div className="caixa pt-32 pb-[var(--secao)]">
      <Cabecalho titulo="Galeria" como="h1">
        Os ambientes da casa, da piscina aos quartos.
      </Cabecalho>
      <Galeria />
      <div className="mt-16 flex flex-col items-start gap-6 border-t border-tinta/15 pt-10 md:flex-row md:items-center md:justify-between">
        <p className="font-serif text-3xl">Gostou do que viu?</p>
        <Botao href="/#consulta">Consultar disponibilidade</Botao>
      </div>
    </div>
  )
}
