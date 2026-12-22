import { readFileSync } from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { hojeNoFuso, somarDias } from '@/lib/datas'
import { icsDeTeste } from '../fixtures/gerar-ics'
import { limparCacheDisponibilidade, obterDisponibilidade } from '@/lib/ical/disponibilidade'

const fixture = readFileSync(path.join(import.meta.dirname, '..', 'fixtures', 'airbnb.ics'), 'utf8')

describe('obterDisponibilidade', () => {
  beforeEach(() => {
    limparCacheDisponibilidade()
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('sem variável de ambiente: nao-configurado', async () => {
    vi.stubEnv('AIRBNB_ICAL_URL', '')
    expect(await obterDisponibilidade()).toEqual({ status: 'nao-configurado' })
  })

  it('ok: devolve só as noites, sem a URL', async () => {
    vi.stubEnv('AIRBNB_ICAL_URL', 'https://exemplo.test/segredo.ics')
    vi.stubGlobal('fetch', vi.fn(async () => new Response(icsDeTeste())))
    const r = await obterDisponibilidade()
    expect(r.status).toBe('ok')
    const hoje = hojeNoFuso()
    if (r.status === 'ok') {
      expect(r.noitesBloqueadas).toContain(somarDias(hoje, 10))
      expect(r.noitesBloqueadas).toContain(somarDias(hoje, 15))
      expect(r.noitesBloqueadas).not.toContain(somarDias(hoje, 16))
    }
    expect(JSON.stringify(r)).not.toContain('segredo')
  })

  it('erro HTTP: indisponivel, sem afirmar nada', async () => {
    vi.stubEnv('AIRBNB_ICAL_URL', 'https://exemplo.test/x.ics')
    vi.stubGlobal('fetch', vi.fn(async () => new Response('erro', { status: 500 })))
    expect(await obterDisponibilidade()).toEqual({ status: 'indisponivel' })
  })

  it('usa o cache por 15 minutos', async () => {
    vi.stubEnv('AIRBNB_ICAL_URL', 'https://exemplo.test/x.ics')
    const f = vi.fn(async () => new Response(fixture))
    vi.stubGlobal('fetch', f)
    const t0 = Date.parse('2099-01-01T12:00:00Z')
    await obterDisponibilidade(t0)
    await obterDisponibilidade(t0 + 14 * 60_000)
    expect(f).toHaveBeenCalledTimes(1)
    await obterDisponibilidade(t0 + 16 * 60_000)
    expect(f).toHaveBeenCalledTimes(2)
  })

  it('se a atualização falha logo depois de um sucesso, mantém os dados recentes', async () => {
    vi.stubEnv('AIRBNB_ICAL_URL', 'https://exemplo.test/x.ics')
    const t0 = Date.parse('2099-01-01T12:00:00Z')
    vi.stubGlobal('fetch', vi.fn(async () => new Response(fixture)))
    await obterDisponibilidade(t0)
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('timeout') }))
    expect((await obterDisponibilidade(t0 + 20 * 60_000)).status).toBe('ok')
    expect((await obterDisponibilidade(t0 + 3 * 60 * 60_000)).status).toBe('indisponivel')
  })
})
