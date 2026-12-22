import { hojeNoFuso, somarDias } from '../../src/lib/datas'

const compacta = (d: string) => d.replaceAll('-', '')

/** Reservas relativas a hoje (em Itacaré), no formato do Airbnb. Usado nos testes e no servidor de fixtures. */
export function reservasDeTeste(hoje = hojeNoFuso()) {
  return [
    { inicio: somarDias(hoje, 10), fim: somarDias(hoje, 13), resumo: 'Reserved' },
    { inicio: somarDias(hoje, 13), fim: somarDias(hoje, 16), resumo: 'Airbnb (Not available)' },
    { inicio: somarDias(hoje, 20), fim: somarDias(hoje, 22), resumo: 'Reserved' },
  ]
}

export function icsDeTeste(hoje = hojeNoFuso()): string {
  const eventos = reservasDeTeste(hoje)
    .map(
      (r, i) =>
        `BEGIN:VEVENT\r\nDTEND;VALUE=DATE:${compacta(r.fim)}\r\nDTSTART;VALUE=DATE:${compacta(r.inicio)}\r\nUID:teste-${i}@airbnb.com\r\nSUMMARY:${r.resumo}\r\nEND:VEVENT\r\n`,
    )
    .join('')
  return `BEGIN:VCALENDAR\r\nPRODID;X-RICAL-TZSOURCE=TZINFO:-//Airbnb Inc//Hosting Calendar 1.0//EN\r\nCALSCALE:GREGORIAN\r\nVERSION:2.0\r\n${eventos}END:VCALENDAR\r\n`
}
