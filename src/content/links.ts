export const links = {
  airbnb: 'https://www.airbnb.com.br/rooms/1038217225573283858',
  airbnbAvaliacoes: 'https://www.airbnb.com.br/rooms/1038217225573283858/reviews',
  instagram: 'https://www.instagram.com/bellavistaitacare/',
  instagramDirect: 'https://ig.me/m/bellavistaitacare',
  /** Só existe se o proprietário confirmar um número (variável NEXT_PUBLIC_WHATSAPP). */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP ?? '').replace(/\D/g, ''),
} as const

export const navegacao = [
  { rotulo: 'A casa', href: '/#residencia' },
  { rotulo: 'Piscina', href: '/#piscina' },
  { rotulo: 'Quartos', href: '/#quartos' },
  { rotulo: 'Serviços', href: '/#servicos' },
  { rotulo: 'Praias', href: '/#praias' },
  { rotulo: 'Galeria', href: '/galeria' },
] as const
