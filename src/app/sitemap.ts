import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/galeria'].map((p) => ({ url: siteUrl + p, priority: p === '/' ? 1 : 0.7 }))
}
