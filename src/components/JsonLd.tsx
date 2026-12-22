import { links } from '@/content/links'
import { midia } from '@/content/midia.gerado'
import { propriedade } from '@/content/propriedade'
import { siteUrl } from '@/lib/site'

export function JsonLd() {
  const dados = {
    '@context': 'https://schema.org',
    '@type': 'VacationRental',
    name: propriedade.nome,
    description: propriedade.descricao,
    url: siteUrl,
    identifier: 'casa-bella-vista-itacare',
    image: ['piscina-mata-e-mar', 'porta-para-o-mar', 'quarto-amarelo', 'mesa-e-cozinha'].map(
      (id) => siteUrl + midia[id as keyof typeof midia].src,
    ),
    address: { '@type': 'PostalAddress', addressLocality: propriedade.cidade, addressRegion: propriedade.uf, addressCountry: 'BR' },
    sameAs: [links.instagram, links.airbnb],
    checkinTime: '15:00',
    checkoutTime: '12:00',
    petsAllowed: true,
    containsPlace: {
      '@type': 'Accommodation',
      numberOfBedrooms: propriedade.quartos,
      occupancy: { '@type': 'QuantitativeValue', maxValue: propriedade.hospedes },
    },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, '\\u003c') }} />
}
