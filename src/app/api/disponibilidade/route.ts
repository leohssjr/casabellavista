import { obterDisponibilidade } from '@/lib/ical/disponibilidade'

export const dynamic = 'force-dynamic'

export async function GET() {
  const dados = await obterDisponibilidade()
  const cacheavel = dados.status === 'ok'
  return Response.json(dados, {
    headers: {
      // A CDN guarda por 15 min e serve a versão anterior enquanto busca a nova.
      // Respostas de erro não ficam em cache, para a próxima visita tentar de novo.
      'Cache-Control': cacheavel
        ? 'public, max-age=0, s-maxage=900, stale-while-revalidate=3600'
        : 'no-store',
      'Netlify-CDN-Cache-Control': cacheavel
        ? 'public, durable, s-maxage=900, stale-while-revalidate=3600'
        : 'no-store',
    },
  })
}
