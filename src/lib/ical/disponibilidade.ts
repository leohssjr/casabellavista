import 'server-only'
import { bloqueiosManuais } from '@/content/bloqueios-manuais'
import { calendario } from '@/content/calendario'
import { consolidarNoites, noitesBloqueadasDoIcs, noitesDeIntervalos } from './noites-bloqueadas'
import type { DataISO } from '../datas'

export type Disponibilidade =
  | { status: 'ok'; atualizadoEm: string; noitesBloqueadas: DataISO[] }
  | { status: 'indisponivel' }
  | { status: 'nao-configurado' }

const QUINZE_MIN = 15 * 60 * 1000
const DUAS_HORAS = 2 * 60 * 60 * 1000
const TIMEOUT = 8000

// Cache na memória da função. Na Netlify ele vive enquanto a instância estiver quente;
// a CDN guarda a resposta por 15 min (ver Cache-Control na rota).
let cache: { em: number; noites: Set<DataISO> } | null = null

async function baixarIcs(url: string): Promise<string> {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(TIMEOUT),
    headers: { Accept: 'text/calendar, text/plain;q=0.9, */*;q=0.1' },
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.text()
}

export async function obterDisponibilidade(agora = Date.now()): Promise<Disponibilidade> {
  const url = process.env.AIRBNB_ICAL_URL?.trim()
  if (!url) return { status: 'nao-configurado' }

  if (!cache || agora - cache.em > QUINZE_MIN) {
    try {
      const noites = noitesBloqueadasDoIcs(await baixarIcs(url), calendario.fuso)
      cache = { em: agora, noites }
    } catch (erro) {
      // Nunca afirmar disponibilidade sem dados recentes.
      console.error('[disponibilidade] falha ao ler o iCal:', erro instanceof Error ? erro.message : erro)
      if (!cache || agora - cache.em > DUAS_HORAS) return { status: 'indisponivel' }
    }
  }

  return {
    status: 'ok',
    atualizadoEm: new Date(cache!.em).toISOString(),
    noitesBloqueadas: consolidarNoites([cache!.noites, noitesDeIntervalos(bloqueiosManuais)]),
  }
}

/** Só para testes. */
export function limparCacheDisponibilidade() {
  cache = null
}
