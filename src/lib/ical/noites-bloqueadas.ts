import ICAL from 'ical.js'
import { TZDate } from '@date-fns/tz'
import { hojeNoFuso, noitesEntre, somarDias, type DataISO } from '../datas'

const p2 = (n: number) => String(n).padStart(2, '0')

function formatarNoFuso(ms: number, fuso: string): DataISO {
  // en-CA formata como AAAA-MM-DD
  return new Intl.DateTimeFormat('en-CA', { timeZone: fuso, year: 'numeric', month: '2-digit', day: '2-digit' }).format(ms)
}

/**
 * Data local (AAAA-MM-DD) de DTSTART/DTEND no fuso da casa.
 * - VALUE=DATE (formato do Airbnb): a data como está.
 * - UTC ("Z"): convertida para o fuso.
 * - Com TZID: o horário de parede daquele fuso, convertido para o fuso da casa.
 * - Flutuante (sem fuso): o horário de parede vale para o fuso da casa.
 */
function dataLocal(t: ICAL.Time, tzid: string | null, fuso: string): DataISO {
  const ymd = `${t.year}-${p2(t.month)}-${p2(t.day)}`
  if (t.isDate) return ymd
  if (t.zone === ICAL.Timezone.utcTimezone) {
    return formatarNoFuso(Date.UTC(t.year, t.month - 1, t.day, t.hour, t.minute, t.second), fuso)
  }
  if (tzid) {
    try {
      const ms = new TZDate(t.year, t.month - 1, t.day, t.hour, t.minute, t.second, tzid).getTime()
      if (!Number.isNaN(ms)) return formatarNoFuso(ms, fuso)
    } catch {
      // TZID fora do padrão IANA: usa o horário de parede
    }
  }
  return ymd
}

/**
 * Lê um arquivo ICS (como o exportado pelo Airbnb) e devolve as noites bloqueadas.
 * DTEND é exclusivo. Evento sem DTEND vale uma noite.
 * Lança erro se o texto não for um calendário válido.
 */
export function noitesBloqueadasDoIcs(texto: string, fuso = 'America/Bahia'): Set<DataISO> {
  if (!/BEGIN:VCALENDAR/.test(texto)) throw new Error('ICS inválido: sem VCALENDAR')
  const comp = new ICAL.Component(ICAL.parse(texto))
  const noites = new Set<DataISO>()
  for (const vevent of comp.getAllSubcomponents('vevent')) {
    const ev = new ICAL.Event(vevent)
    if (!ev.startDate) continue
    if (String(vevent.getFirstPropertyValue('status') ?? '').toUpperCase() === 'CANCELLED') continue
    const tz = (nome: string) => (vevent.getFirstProperty(nome)?.getParameter('tzid') as string | undefined) ?? null
    const inicio = dataLocal(ev.startDate, tz('dtstart'), fuso)
    const temFim = vevent.hasProperty('dtend') || vevent.hasProperty('duration')
    let fim = temFim && ev.endDate ? dataLocal(ev.endDate, tz('dtend') ?? tz('dtstart'), fuso) : somarDias(inicio, 1)
    if (fim <= inicio) fim = somarDias(inicio, 1)
    for (const n of noitesEntre(inicio, fim)) noites.add(n)
  }
  return noites
}

/** Junta conjuntos, descarta noites passadas e além do horizonte, e ordena. */
export function consolidarNoites(
  conjuntos: Iterable<Iterable<DataISO>>,
  { hoje = hojeNoFuso(), diasAFrente = 400 }: { hoje?: DataISO; diasAFrente?: number } = {},
): DataISO[] {
  const limite = somarDias(hoje, diasAFrente)
  const todas = new Set<DataISO>()
  for (const c of conjuntos) for (const n of c) if (n >= hoje && n <= limite) todas.add(n)
  return [...todas].sort()
}

export function noitesDeIntervalos(intervalos: { inicio: DataISO; fim: DataISO }[]): DataISO[] {
  return intervalos.flatMap((i) => noitesEntre(i.inicio, i.fim))
}
