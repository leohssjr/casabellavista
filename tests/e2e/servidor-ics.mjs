// Servidor de fixtures para os testes: /ok.ics (reservas relativas a hoje), /erro (500), /lento (não responde a tempo).
import http from 'node:http'

const porta = Number(process.env.PORTA_ICS ?? 4010)
const hoje = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bahia' }).format(new Date())
const somar = (d, n) => {
  const t = new Date(`${d}T00:00:00Z`)
  t.setUTCDate(t.getUTCDate() + n)
  return t.toISOString().slice(0, 10)
}
const c = (d) => d.replaceAll('-', '')

// Mantido igual a tests/fixtures/gerar-ics.ts
export function reservas(h = hoje()) {
  return [
    [somar(h, 10), somar(h, 13), 'Reserved'],
    [somar(h, 13), somar(h, 16), 'Airbnb (Not available)'],
    [somar(h, 20), somar(h, 22), 'Reserved'],
  ]
}

function ics() {
  const ev = reservas()
    .map(([i, f, s], k) => `BEGIN:VEVENT\r\nDTEND;VALUE=DATE:${c(f)}\r\nDTSTART;VALUE=DATE:${c(i)}\r\nUID:teste-${k}@airbnb.com\r\nSUMMARY:${s}\r\nEND:VEVENT\r\n`)
    .join('')
  return `BEGIN:VCALENDAR\r\nPRODID;X-RICAL-TZSOURCE=TZINFO:-//Airbnb Inc//Hosting Calendar 1.0//EN\r\nCALSCALE:GREGORIAN\r\nVERSION:2.0\r\n${ev}END:VCALENDAR\r\n`
}

http
  .createServer((req, res) => {
    if (req.url?.startsWith('/ok.ics')) {
      res.writeHead(200, { 'Content-Type': 'text/calendar; charset=utf-8' })
      res.end(ics())
    } else if (req.url?.startsWith('/lento')) {
      setTimeout(() => res.end(ics()), 20_000)
    } else {
      res.writeHead(500)
      res.end('erro')
    }
  })
  .listen(porta, () => console.log(`fixtures ICS em http://localhost:${porta}`))
