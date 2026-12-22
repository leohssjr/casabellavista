import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Casa Bella Vista',
    short_name: 'Bella Vista',
    start_url: '/',
    display: 'browser',
    background_color: '#f9f4f0',
    theme_color: '#f9f4f0',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
