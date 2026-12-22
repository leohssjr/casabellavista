export type CategoriaSlug =
  | 'arquitetura'
  | 'piscina-e-mar'
  | 'area-social'
  | 'gastronomia'
  | 'suites'
  | 'bem-estar'
  | 'mar-e-natureza'

export interface Midia {
  src: string
  width: number
  height: number
  blurDataURL: string
  alt: string
  categoria: CategoriaSlug
}
