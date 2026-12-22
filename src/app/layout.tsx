import type { Metadata, Viewport } from 'next'
import { Header } from '@/components/layout/Header'
import { Rodape } from '@/components/layout/Rodape'
import { propriedade } from '@/content/propriedade'
import { siteUrl } from '@/lib/site'
import { boska, jost } from './fontes'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Casa Bella Vista | Casa de luxo em Itacaré com vista para o mar',
  description: propriedade.descricao,
  applicationName: propriedade.nome,
}

export const viewport: Viewport = { themeColor: '#f9f4f0' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${boska.variable} ${jost.variable}`} data-scroll-behavior="smooth">
      <body className="antialiased">
        <div id="topo" className="absolute top-0 h-20 w-px" aria-hidden />
        <Header />
        <main>{children}</main>
        <Rodape />
      </body>
    </html>
  )
}
