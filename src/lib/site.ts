// URL pública do site: canonical, og:image (prévia do WhatsApp), sitemap e JSON-LD.
// Vercel define VERCEL_PROJECT_PRODUCTION_URL; Netlify define URL.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || vercel || process.env.URL || 'http://localhost:3000'
).replace(/\/$/, '')
