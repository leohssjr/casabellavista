import type { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { BarraMovel } from '@/components/layout/BarraMovel'
import { Movimento } from '@/components/Movimento'
import { Abertura } from '@/components/secoes/Abertura'
import { Avaliacoes } from '@/components/secoes/Avaliacoes'
import { BemEstar } from '@/components/secoes/BemEstar'
import { Consulta } from '@/components/secoes/Consulta'
import { Manifesto } from '@/components/secoes/Manifesto'
import { Piscina } from '@/components/secoes/Piscina'
import { Praias } from '@/components/secoes/Praias'
import { PreviaGaleria } from '@/components/secoes/PreviaGaleria'
import { Quartos } from '@/components/secoes/Quartos'
import { Residencia } from '@/components/secoes/Residencia'
import { Servicos } from '@/components/secoes/Servicos'
import { metadados } from '@/lib/seo'

export const metadata: Metadata = metadados({
  titulo: 'Casa Bella Vista | Casa de luxo em Itacaré com vista para o mar',
  caminho: '/',
  imagem: '/og/home.jpg',
  altImagem: 'Varanda da Casa Bella Vista com vista para o mar de Itacaré',
})

export default function Home() {
  return (
    <>
      <JsonLd />
      <Abertura />
      <Manifesto />
      <Residencia />
      <Piscina />
      <Quartos />
      <Servicos />
      <BemEstar />
      <Praias />
      <PreviaGaleria />
      <Avaliacoes />
      <Consulta />
      <BarraMovel />
      <Movimento />
    </>
  )
}
