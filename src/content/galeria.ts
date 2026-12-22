import { midia, type MidiaId } from './midia.gerado'
import type { CategoriaSlug } from './tipos'

export const categorias: { slug: CategoriaSlug; nome: string }[] = [
  { slug: 'arquitetura', nome: 'Arquitetura' },
  { slug: 'piscina-e-mar', nome: 'Piscina e mar' },
  { slug: 'area-social', nome: 'Área social' },
  { slug: 'gastronomia', nome: 'Gastronomia' },
  { slug: 'suites', nome: 'Suítes' },
  { slug: 'bem-estar', nome: 'Bem-estar' },
  { slug: 'mar-e-natureza', nome: 'Mar e natureza' },
]

// Abertura de "Todas as fotos": a vista primeiro, depois a casa por dentro.
const primeiras: MidiaId[] = [
  'piscina-mata-e-mar', 'porta-para-o-mar', 'espreguicadeira-e-oceano',
  'piscina-e-mesa-de-jantar', 'piscina-de-cima',
  'fachada-aerea', 'sala-ao-entardecer',
  'quarto-amarelo', 'cafe-na-varanda', 'mesa-e-cozinha',
]

const todas = Object.keys(midia) as MidiaId[]

export function fotosDe(categoria: CategoriaSlug | null): MidiaId[] {
  if (categoria) return todas.filter((id) => midia[id].categoria === categoria)
  return [...primeiras, ...todas.filter((id) => !primeiras.includes(id))]
}
