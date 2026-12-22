'use client'

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { calendario } from '@/content/calendario'
import {
  diferencaEmDias,
  formatarCurto,
  formatarExtenso,
  formatarMes,
  gradeDoMes,
  hojeNoFuso,
  paraUTC,
  podeSerEntrada,
  podeSerSaida,
  somarDias,
  type DataISO,
} from '@/lib/datas'
import { links } from '@/content/links'
import { propriedade } from '@/content/propriedade'
import { consulta } from '@/lib/contato'
import { classeBotao } from '../ui/Botao'
import { IconeSeta, IconeSetaEsquerda } from '../ui/Icones'

/** Contador de hóspedes: o total respeita a capacidade da ficha. */
function Contador({
  rotulo,
  valor,
  min,
  podeAumentar,
  onMudar,
}: {
  rotulo: string
  valor: number
  min: number
  podeAumentar: boolean
  onMudar: (v: number) => void
}) {
  const botao =
    'flex size-10 items-center justify-center border border-tinta/25 text-lg leading-none transition-colors hover:border-tinta disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-tinta/25'
  return (
    <div className="flex items-center justify-between gap-4 sm:justify-start">
      <span className="min-w-20 text-sm font-medium">{rotulo}</span>
      <div className="flex items-center gap-3">
        <button type="button" className={botao} onClick={() => onMudar(valor - 1)} disabled={valor <= min} aria-label={`Menos ${rotulo.toLowerCase()}`}>
          −
        </button>
        <span className="w-6 text-center tabular-nums" aria-live="polite" data-testid={`qtd-${rotulo.toLowerCase()}`}>
          {valor}
        </span>
        <button type="button" className={botao} onClick={() => onMudar(valor + 1)} disabled={!podeAumentar} aria-label={`Mais ${rotulo.toLowerCase()}`}>
          +
        </button>
      </div>
    </div>
  )
}

type Estado =
  | { status: 'carregando' }
  | { status: 'ok'; bloqueadas: Set<DataISO>; atualizadoEm: string }
  | { status: 'erro' }
  | { status: 'nao-configurado' }

const SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
const SEMANA_LONGA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
const VAZIO: ReadonlySet<DataISO> = new Set()
const MIN = calendario.estadiaMinima

const mesDe = (d: DataISO) => ({ ano: +d.slice(0, 4), mes0: +d.slice(5, 7) - 1 })
const indiceMes = (m: { ano: number; mes0: number }) => m.ano * 12 + m.mes0
const deIndice = (i: number) => ({ ano: Math.floor(i / 12), mes0: i % 12 })

// "Hoje" só existe no navegador, no fuso de Itacaré: o HTML do build não fixa uma data que envelhece.
const semAssinatura = () => () => {}
const hojeNoCliente = () => hojeNoFuso(calendario.fuso)
const hojeNoServidor = () => null

export function CalendarioReserva() {
  const hoje = useSyncExternalStore(semAssinatura, hojeNoCliente, hojeNoServidor)
  const [estado, setEstado] = useState<Estado>({ status: 'carregando' })
  const [mesEscolhido, setMesInicio] = useState<number | null>(null)
  const [entradaSel, setEntrada] = useState<DataISO | null>(null)
  const [saidaSel, setSaida] = useState<DataISO | null>(null)
  const [passando, setPassando] = useState<DataISO | null>(null)
  const [focoSel, setFoco] = useState<DataISO | null>(null)
  const [adultos, setAdultos] = useState(2)
  const [criancas, setCriancas] = useState(0)
  const grade = useRef<HTMLDivElement>(null)
  const moverFoco = useRef(false)

  const limiteMes = hoje ? indiceMes(mesDe(hoje)) : 0
  const mesInicio = mesEscolhido ?? limiteMes
  const foco = focoSel ?? hoje

  useEffect(() => {
    let vivo = true
    fetch('/api/disponibilidade', { headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d) => {
        if (!vivo) return
        if (d?.status === 'ok' && Array.isArray(d.noitesBloqueadas)) {
          setEstado({ status: 'ok', bloqueadas: new Set(d.noitesBloqueadas), atualizadoEm: d.atualizadoEm })
        } else setEstado({ status: d?.status === 'nao-configurado' ? 'nao-configurado' : 'erro' })
      })
      .catch(() => vivo && setEstado({ status: 'erro' }))
    return () => {
      vivo = false
    }
  }, [])

  const bloqueadas = estado.status === 'ok' ? estado.bloqueadas : VAZIO
  // Se a disponibilidade chegar depois de uma escolha que ficou inválida, a escolha deixa de valer.
  const entrada = hoje && entradaSel && podeSerEntrada(entradaSel, hoje, bloqueadas, MIN) ? entradaSel : null
  const saida = entrada && saidaSel && podeSerSaida(saidaSel, entrada, bloqueadas, MIN) ? saidaSel : null
  const escolhendoSaida = entrada !== null && saida === null

  const habilitada = useCallback(
    (d: DataISO) => {
      if (!hoje || d < hoje) return false
      if (escolhendoSaida) return podeSerSaida(d, entrada!, bloqueadas, MIN) || (d < entrada! && podeSerEntrada(d, hoje, bloqueadas, MIN))
      return podeSerEntrada(d, hoje, bloqueadas, MIN)
    },
    [hoje, escolhendoSaida, entrada, bloqueadas],
  )

  const escolher = (d: DataISO) => {
    if (!habilitada(d)) return
    if (escolhendoSaida && d > entrada!) setSaida(d)
    else {
      setEntrada(d)
      setSaida(null)
    }
  }

  const ultimoMes = limiteMes + calendario.mesesAFrente - 1
  const meses = [deIndice(mesInicio), deIndice(mesInicio + 1)]

  // Navegação por teclado (grade): setas, PageUp/PageDown, Home/End
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!foco) return
    const passos: Record<string, () => DataISO> = {
      ArrowRight: () => somarDias(foco, 1),
      ArrowLeft: () => somarDias(foco, -1),
      ArrowDown: () => somarDias(foco, 7),
      ArrowUp: () => somarDias(foco, -7),
      PageDown: () => somarDias(foco, 30),
      PageUp: () => somarDias(foco, -30),
      Home: () => somarDias(foco, -paraUTC(foco).getUTCDay()),
      End: () => somarDias(foco, 6 - paraUTC(foco).getUTCDay()),
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      escolher(foco)
      return
    }
    const f = passos[e.key]
    if (!f) return
    e.preventDefault()
    let novo = f()
    if (hoje && novo < hoje) novo = hoje
    const im = indiceMes(mesDe(novo))
    if (im > ultimoMes) return
    if (im < mesInicio) setMesInicio(Math.max(limiteMes, im))
    // no mobile só um mês aparece; no desktop, dois
    const visiveis = window.matchMedia('(min-width: 768px)').matches ? 2 : 1
    if (im > mesInicio + visiveis - 1) setMesInicio(Math.min(ultimoMes, im - visiveis + 1))
    moverFoco.current = true
    setFoco(novo)
  }

  useEffect(() => {
    if (!moverFoco.current || !foco) return
    moverFoco.current = false
    grade.current?.querySelector<HTMLButtonElement>(`[data-data="${foco}"]`)?.focus()
  }, [foco, mesInicio])

  const fimPreview = saida ?? (escolhendoSaida && passando && passando > entrada! && podeSerSaida(passando, entrada!, bloqueadas, MIN) ? passando : null)
  const noites = entrada && saida ? diferencaEmDias(entrada, saida) : 0
  const destino = consulta(entrada && saida ? { entrada, saida, adultos, criancas } : undefined)

  const resumo = useMemo(() => {
    if (!entrada) return 'Escolha a data de entrada.'
    if (!saida) return `Entrada ${formatarCurto(entrada)}. Agora escolha a saída.`
    return `Entrada ${formatarCurto(entrada)} · Saída ${formatarCurto(saida)} · ${noites} ${noites === 1 ? 'noite' : 'noites'}`
  }, [entrada, saida, noites])

  const focoVisivel = (d: DataISO) => {
    if (!foco) return false
    const im = indiceMes(mesDe(foco))
    const visivel = im >= mesInicio && im <= mesInicio + 1
    return visivel ? d === foco : d === (hoje ?? '')
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        {/* com o calendário em dia não há aviso; só a falha e o carregamento aparecem */}
        <p className="flex items-center gap-2 text-sm text-tinta/75" role="status" data-status={estado.status}>
          {estado.status !== 'ok' && (
            <>
              <span
                aria-hidden
                className={`size-2 shrink-0 ${estado.status === 'carregando' ? 'animate-pulse bg-tinta/40' : 'bg-madeira'}`}
              />
              {calendario.status[estado.status === 'nao-configurado' ? 'naoConfigurado' : estado.status === 'erro' ? 'erro' : 'carregando']}
            </>
          )}
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setMesInicio(Math.max(limiteMes, mesInicio - 1))}
            disabled={!hoje || mesInicio <= limiteMes}
            className="border border-tinta/20 p-2.5 transition-colors hover:border-tinta disabled:opacity-30"
            aria-label="Mês anterior"
          >
            <IconeSetaEsquerda />
          </button>
          <button
            type="button"
            onClick={() => setMesInicio(Math.min(ultimoMes - 1, mesInicio + 1))}
            disabled={!hoje || mesInicio >= ultimoMes - 1}
            className="border border-tinta/20 p-2.5 transition-colors hover:border-tinta disabled:opacity-30"
            aria-label="Próximo mês"
          >
            <IconeSeta />
          </button>
        </div>
      </div>

      <div ref={grade} className="mt-8 grid gap-10 md:grid-cols-2 md:gap-12" onKeyDown={onKeyDown}>
        {hoje ? (
          meses.map((m, k) => (
            <div key={`${m.ano}-${m.mes0}`} className={k === 1 ? 'hidden md:block' : ''}>
              <p className="mb-4 font-serif text-2xl first-letter:uppercase" id={`mes-${m.ano}-${m.mes0}`}>
                {formatarMes(m.ano, m.mes0)}
              </p>
              <table role="grid" aria-labelledby={`mes-${m.ano}-${m.mes0}`} className="w-full table-fixed border-collapse">
                <thead>
                  <tr>
                    {SEMANA.map((s, i) => (
                      <th key={i} scope="col" abbr={SEMANA_LONGA[i]} className="pb-2 text-center text-xs font-medium text-tinta/75">
                        {s}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {gradeDoMes(m.ano, m.mes0).map((semana, i) => (
                    <tr key={i}>
                      {semana.map((d, j) => {
                        if (!d) return <td key={j} />
                        const passado = d < hoje
                        const ocupado = bloqueadas.has(d)
                        const ativa = habilitada(d)
                        const ehEntrada = d === entrada
                        const ehSaida = d === saida
                        const noIntervalo = entrada && fimPreview && d > entrada && d < fimPreview
                        const rotulo = [
                          formatarExtenso(d),
                          ehEntrada && 'entrada',
                          ehSaida && 'saída',
                          passado ? 'data passada' : ocupado ? 'ocupado' : null,
                          !passado && !ativa && !ocupado && 'indisponível para esta escolha',
                        ]
                          .filter(Boolean)
                          .join(', ')
                        return (
                          <td key={j} className="p-0 py-0.5">
                            <div
                              className={`relative ${noIntervalo || (ehEntrada && fimPreview) || (ehSaida && entrada) ? 'bg-areia' : ''} ${
                                ehEntrada && fimPreview ? '' : ''
                              } ${ehSaida || (d === fimPreview && !saida) ? '' : ''}`}
                            >
                              <button
                                type="button"
                                data-data={d}
                                tabIndex={focoVisivel(d) ? 0 : -1}
                                aria-label={rotulo}
                                aria-disabled={!ativa}
                                aria-pressed={ehEntrada || ehSaida}
                                onClick={() => {
                                  setFoco(d)
                                  escolher(d)
                                }}
                                onMouseEnter={() => setPassando(d)}
                                onMouseLeave={() => setPassando(null)}
                                className={`mx-auto flex aspect-square w-full max-w-12 items-center justify-center text-sm tabular-nums transition-colors duration-200 ${
                                  ehEntrada || ehSaida
                                    ? 'bg-mar font-medium text-papel'
                                    : passado
                                      ? 'cursor-default text-tinta/25'
                                      : ocupado && !ativa
                                        ? 'cursor-not-allowed text-tinta/50 line-through decoration-1'
                                        : ativa
                                          ? 'hover:bg-tinta hover:text-papel'
                                          : 'cursor-not-allowed text-tinta/30'
                                } ${d === hoje && !ehEntrada ? 'underline decoration-madeira decoration-2 underline-offset-4' : ''}`}
                              >
                                {+d.slice(8)}
                              </button>
                            </div>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))
        ) : (
          <div className="h-[22rem] md:col-span-2" aria-hidden />
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-tinta/75" aria-hidden>
        <span className="flex items-center gap-2">
          <span className="size-3 bg-mar" /> Entrada e saída
        </span>
        <span className="flex items-center gap-2">
          <span className="line-through">14</span> Ocupado
        </span>
        <span className="flex items-center gap-2">
          <span className="underline decoration-madeira decoration-2 underline-offset-4">7</span> Hoje
        </span>
        {MIN > 1 && <span>Estadia mínima: {MIN} noites</span>}
      </div>

      <div className="mt-10 border-t border-tinta/15 pt-8">
        <p className="text-lg" aria-live="polite" data-testid="resumo-periodo">
          {resumo}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-10" role="group" aria-label="Quantidade de hóspedes">
          <Contador
            rotulo="Adultos"
            valor={adultos}
            min={1}
            podeAumentar={adultos + criancas < propriedade.hospedes}
            onMudar={setAdultos}
          />
          <Contador
            rotulo="Crianças"
            valor={criancas}
            min={0}
            podeAumentar={adultos + criancas < propriedade.hospedes}
            onMudar={setCriancas}
          />
        </div>
        <p className="mt-2 text-xs text-tinta/75">A casa recebe até {propriedade.hospedes} hóspedes.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a href={destino.href} target="_blank" rel="noopener noreferrer" className={classeBotao()} data-testid="consultar">
            Consultar no {destino.canal}
          </a>
          {entrada && (
            <button
              type="button"
              onClick={() => {
                setEntrada(null)
                setSaida(null)
              }}
              className={classeBotao('contorno')}
            >
              Limpar
            </button>
          )}
          <a href={links.instagramDirect} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 text-sm underline-offset-8 hover:underline sm:ml-auto">
            Perguntar pelo Instagram
            <IconeSeta />
          </a>
        </div>
      </div>
    </div>
  )
}
