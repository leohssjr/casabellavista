import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { consolidarNoites, noitesBloqueadasDoIcs, noitesDeIntervalos } from '@/lib/ical/noites-bloqueadas'

const fixture = readFileSync(path.join(import.meta.dirname, '..', 'fixtures', 'airbnb.ics'), 'utf8')
const cal = (eventos: string) => `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//teste//PT\r\n${eventos}END:VCALENDAR\r\n`
const ev = (linhas: string) => `BEGIN:VEVENT\r\nUID:${Math.random()}\r\n${linhas}END:VEVENT\r\n`
const ordenado = (s: Set<string>) => [...s].sort()

describe('noitesBloqueadasDoIcs', () => {
  it('lê o formato do Airbnb com DTEND exclusivo', () => {
    const n = noitesBloqueadasDoIcs(fixture)
    expect(n.has('2099-01-10')).toBe(true)
    expect(n.has('2099-01-12')).toBe(true)
    // reservas encostadas: 10→13 e 13→20 cobrem 10..19
    expect(n.has('2099-01-13')).toBe(true)
    expect(n.has('2099-01-19')).toBe(true)
    expect(n.has('2099-01-20')).toBe(false)
    expect(n.has('2099-01-09')).toBe(false)
  })

  it('atravessa virada de mês e de ano', () => {
    const n = noitesBloqueadasDoIcs(fixture)
    expect(['2099-01-30', '2099-01-31', '2099-02-01'].every((d) => n.has(d))).toBe(true)
    expect(n.has('2099-02-02')).toBe(false)
    expect(['2099-12-30', '2099-12-31', '2100-01-01', '2100-01-02'].every((d) => n.has(d))).toBe(true)
    expect(n.has('2100-01-03')).toBe(false)
  })

  it('evento de um dia (DTEND no dia seguinte) bloqueia uma noite', () => {
    const n = noitesBloqueadasDoIcs(cal(ev('DTSTART;VALUE=DATE:20990305\r\nDTEND;VALUE=DATE:20990306\r\n')))
    expect(ordenado(n)).toEqual(['2099-03-05'])
  })

  it('evento sem DTEND vale uma noite', () => {
    const n = noitesBloqueadasDoIcs(cal(ev('DTSTART;VALUE=DATE:20990305\r\n')))
    expect(ordenado(n)).toEqual(['2099-03-05'])
  })

  it('converte horários em UTC para o fuso de Itacaré', () => {
    // 2099-03-10 02:00Z = 2099-03-09 23:00 em Itacaré (UTC-3)
    const n = noitesBloqueadasDoIcs(cal(ev('DTSTART:20990310T020000Z\r\nDTEND:20990312T020000Z\r\n')))
    expect(ordenado(n)).toEqual(['2099-03-09', '2099-03-10'])
  })

  it('respeita TZID', () => {
    // 22:00 em Lisboa (UTC+0 em março) = 19:00 em Itacaré, mesmo dia
    const n = noitesBloqueadasDoIcs(
      cal(ev('DTSTART;TZID=Europe/Lisbon:20990310T220000\r\nDTEND;TZID=Europe/Lisbon:20990312T100000\r\n')),
    )
    expect(ordenado(n)).toEqual(['2099-03-10', '2099-03-11'])
  })

  it('aceita DURATION no lugar de DTEND', () => {
    const n = noitesBloqueadasDoIcs(cal(ev('DTSTART;VALUE=DATE:20990401\r\nDURATION:P2D\r\n')))
    expect(ordenado(n)).toEqual(['2099-04-01', '2099-04-02'])
  })

  it('ignora eventos cancelados e une sobrepostos', () => {
    const n = noitesBloqueadasDoIcs(
      cal(
        ev('DTSTART;VALUE=DATE:20990501\r\nDTEND;VALUE=DATE:20990504\r\n') +
          ev('DTSTART;VALUE=DATE:20990503\r\nDTEND;VALUE=DATE:20990505\r\n') +
          ev('STATUS:CANCELLED\r\nDTSTART;VALUE=DATE:20990510\r\nDTEND;VALUE=DATE:20990512\r\n'),
      ),
    )
    expect(ordenado(n)).toEqual(['2099-05-01', '2099-05-02', '2099-05-03', '2099-05-04'])
  })

  it('calendário vazio não bloqueia nada', () => {
    expect(noitesBloqueadasDoIcs(cal('')).size).toBe(0)
  })

  it('rejeita conteúdo que não é ICS', () => {
    expect(() => noitesBloqueadasDoIcs('<html>erro</html>')).toThrow()
    expect(() => noitesBloqueadasDoIcs('BEGIN:VCALENDAR\r\nisso não é ics')).toThrow()
  })
})

describe('consolidarNoites', () => {
  it('une com bloqueios manuais, descarta o passado e ordena', () => {
    const r = consolidarNoites(
      [new Set(['2099-01-05', '2098-12-31']), noitesDeIntervalos([{ inicio: '2099-01-03', fim: '2099-01-05' }])],
      { hoje: '2099-01-01', diasAFrente: 30 },
    )
    expect(r).toEqual(['2099-01-03', '2099-01-04', '2099-01-05'])
  })

  it('descarta noites além do horizonte', () => {
    expect(consolidarNoites([['2099-03-01']], { hoje: '2099-01-01', diasAFrente: 30 })).toEqual([])
  })
})
