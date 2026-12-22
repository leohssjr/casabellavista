import type { Metadata } from 'next'
import { propriedade } from '@/content/propriedade'

/** Metadados de uma rota. A imagem (public/og/*.jpg, 1200×630) é a prévia no WhatsApp. */
export function metadados({
  titulo,
  descricao = propriedade.descricao,
  caminho,
  imagem,
  altImagem,
}: {
  titulo: string
  descricao?: string
  caminho: string
  imagem: string
  altImagem: string
}): Metadata {
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: propriedade.nome,
      url: caminho,
      title: titulo,
      description: descricao,
      images: [{ url: imagem, width: 1200, height: 630, alt: altImagem, type: 'image/jpeg' }],
    },
    twitter: { card: 'summary_large_image', title: titulo, description: descricao, images: [imagem] },
  }
}
