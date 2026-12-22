// Datas puras no formato ISO "AAAA-MM-DD". Toda a aritmética é feita em UTC,
// para que o fuso do navegador nunca desloque um dia.
import { TZDate } from '@date-fns/tz'

export type DataISO = string

const RE = /^(\d{4})-(\d{2})-(\d{2})$/

export function paraUTC(d: DataISO): Date {
  const m = RE.exec(d)
  if (!m) throw new Error(`Data inválida: ${d}`)
  return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]))
}

export function deUTC(dt: Date): DataISO {
  return dt.toISOString().slice(0, 10)
}

export function ehDataISO(d: unknown): d is DataISO {
  if (typeof d !== 'string' || !RE.test(d)) return false
  return deUTC(paraUTC(d)) === d
}

export function somarDias(d: DataISO, n: number): DataISO {
  const dt = paraUTC(d)
  dt.setUTCDate(dt.getUTCDate() + n)
  return deUTC(dt)
}

export function diferencaEmDias(de: DataISO, ate: DataISO): number {
  return Math.round((paraUTC(ate).getTime() - paraUTC(de).getTime()) / 86_400_000)
}

/** Noites ocupadas por uma estadia: da entrada (inclusive) à saída (exclusive). */
export function noitesEntre(entrada: DataISO, saida: DataISO): DataISO[] {
  const n = diferencaEmDias(entrada, saida)
  return Array.from({ length: Math.max(0, n) }, (_, i) => somarDias(entrada, i))
}

/** Data de hoje num fuso (padrão: Itacaré (Bahia)). */
export function hojeNoFuso(fuso = 'America/Bahia', agora: Date = new Date()): DataISO {
  const t = new TZDate(agora.getTime(), fuso)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${t.getFullYear()}-${p(t.getMonth() + 1)}-${p(t.getDate())}`
}

export function periodoLivre(entrada: DataISO, saida: DataISO, bloqueadas: ReadonlySet<DataISO>): boolean {
  return noitesEntre(entrada, saida).every((n) => !bloqueadas.has(n))
}

/** Primeira noite bloqueada depois da entrada. A saída pode cair nela, mas não depois. */
export function primeiraNoiteBloqueadaApos(
  entrada: DataISO,
  bloqueadas: ReadonlySet<DataISO>,
): DataISO | null {
  let menor: DataISO | null = null
  for (const n of bloqueadas) if (n > entrada && (menor === null || n < menor)) menor = n
  return menor
}

/** Entrada: noite livre, não passada, e as `minNoites` primeiras noites da estadia precisam estar livres. */
export function podeSerEntrada(d: DataISO, hoje: DataISO, bloqueadas: ReadonlySet<DataISO>, minNoites = 1): boolean {
  if (d < hoje) return false
  for (let i = 0; i < minNoites; i++) if (bloqueadas.has(somarDias(d, i))) return false
  return true
}

/** Saída: depois da entrada (respeitando a estadia mínima) e sem atravessar noite ocupada. */
export function podeSerSaida(d: DataISO, entrada: DataISO, bloqueadas: ReadonlySet<DataISO>, minNoites = 1): boolean {
  if (d < somarDias(entrada, Math.max(1, minNoites))) return false
  const limite = primeiraNoiteBloqueadaApos(entrada, bloqueadas)
  return limite === null || d <= limite
}

const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC', ...opts })
const fmtBR = fmt({ day: '2-digit', month: '2-digit', year: 'numeric' })
const fmtCurto = fmt({ weekday: 'short', day: 'numeric', month: 'short' })
const fmtExtenso = fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const fmtMes = fmt({ month: 'long', year: 'numeric' })

/** 10/01/2027 */
export const formatarDataBR = (d: DataISO) => fmtBR.format(paraUTC(d))
/** sáb, 10 jan */
export const formatarCurto = (d: DataISO) =>
  fmtCurto.format(paraUTC(d)).replace(/\./g, '').replace(' de ', ' ').replace(/,\s*/, ', ')
/** sábado, 10 de janeiro de 2027 */
export const formatarExtenso = (d: DataISO) => fmtExtenso.format(paraUTC(d))
/** janeiro de 2027 */
export const formatarMes = (ano: number, mes0: number) => fmtMes.format(new Date(Date.UTC(ano, mes0, 1)))

/** Semanas de um mês (domingo primeiro), com null nos dias de fora. */
export function gradeDoMes(ano: number, mes0: number): (DataISO | null)[][] {
  const primeiro = new Date(Date.UTC(ano, mes0, 1))
  const dias = new Date(Date.UTC(ano, mes0 + 1, 0)).getUTCDate()
  const celulas: (DataISO | null)[] = Array(primeiro.getUTCDay()).fill(null)
  for (let d = 1; d <= dias; d++) celulas.push(deUTC(new Date(Date.UTC(ano, mes0, d))))
  while (celulas.length % 7) celulas.push(null)
  const semanas: (DataISO | null)[][] = []
  for (let i = 0; i < celulas.length; i += 7) semanas.push(celulas.slice(i, i + 7))
  return semanas
}
