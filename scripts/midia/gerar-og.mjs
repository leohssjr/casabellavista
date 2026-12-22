// Prévias de link (WhatsApp, Instagram): public/og/*.jpg em 1200×630 e abaixo de 280 KB,
// renderizadas no Chromium para usar as fontes e a logo do site. Também gera os ícones.
// Uso: pnpm midia:og (depois de pnpm midia:imagens)
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { chromium } from '@playwright/test'

const raiz = path.resolve(import.meta.dirname, '..', '..')
const ler = (p) => fs.readFile(path.join(raiz, p))

const marcaTs = (await ler('src/components/ui/marca-paths.ts')).toString()
const desenho = (nome) => {
  const b = marcaTs.split(`export const ${nome} =`)[1].split('} as const')[0]
  return {
    viewBox: /viewBox: '([^']+)'/.exec(b)[1],
    transform: /transform: '([^']+)'/.exec(b)[1],
    paths: [...b.matchAll(/^\s+'([Mm][^']+)',$/gm)].map((m) => m[1]),
  }
}
const monograma = desenho('monograma')
const svg = (d, cor, altura) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${d.viewBox}" height="${altura}" fill="${cor}"><g transform="${d.transform}">${d.paths.map((p) => `<path d="${p}"/>`).join('')}</g></svg>`

const dados = async (arquivo, tipo) => `data:${tipo};base64,${(await ler(arquivo)).toString('base64')}`
const boska = await dados('src/app/fonts/Boska-Light.woff2', 'font/woff2')

const cartoes = [
  { nome: 'home', foto: 'mar-e-natureza/mirante', y: 62, assunto: '6 quartos com vista para o mar<br>Piscina panorâmica' },
  { nome: 'galeria', foto: 'arquitetura/entrada', y: 50, assunto: 'Galeria de fotos' },
]

const html = (foto, y, assunto) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400&display=block" rel="stylesheet">
<style>
@font-face{font-family:Boska;src:url(${boska}) format('woff2')}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;color:#f9f4f0;font-family:Jost,sans-serif}
.foto{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% ${y}%}
.degrade{position:absolute;inset:0;background:linear-gradient(to top,rgba(23,17,10,.92) 0%,rgba(23,17,10,.62) 28%,rgba(23,17,10,0) 62%)}
.faixa{position:absolute;left:60px;right:60px;bottom:44px;display:flex;align-items:flex-end;justify-content:space-between;gap:40px}
.marca{display:flex;align-items:center;gap:28px}
.nome{font-family:Boska;font-size:58px;line-height:1;white-space:nowrap}
.local{margin-top:12px;font-size:19px;letter-spacing:.34em;text-transform:uppercase}
.assunto{font-weight:300;font-size:24px;line-height:1.4;text-align:right}
.moldura{position:absolute;inset:24px;border:1px solid rgba(249,244,240,.4)}
</style></head><body>
<img class="foto" src="${foto}"><div class="degrade"></div><div class="moldura"></div>
<div class="faixa">
  <div class="marca">${svg(monograma, '#f9f4f0', 108)}<div><div class="nome">Casa Bella Vista</div><div class="local">Itacaré · Bahia</div></div></div>
  <div class="assunto">${assunto}</div>
</div></body></html>`

const navegador = await chromium.launch()
const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } })
await fs.mkdir(path.join(raiz, 'public/og'), { recursive: true })
for (const c of cartoes) {
  const jpg = await sharp(path.join(raiz, `public/images/${c.foto}.webp`)).resize(1200).jpeg({ quality: 92 }).toBuffer()
  await pagina.setContent(html(`data:image/jpeg;base64,${jpg.toString('base64')}`, c.y, c.assunto), { waitUntil: 'networkidle' })
  await pagina.evaluate(() => document.fonts.ready)
  const png = await pagina.screenshot()
  let q = 88
  let buf
  do {
    buf = await sharp(png).jpeg({ quality: q, mozjpeg: true }).toBuffer()
    q -= 4
  } while (buf.length > 280 * 1024 && q > 50)
  await fs.writeFile(path.join(raiz, `public/og/${c.nome}.jpg`), buf)
  console.log(`og/${c.nome}.jpg ${Math.round(buf.length / 1024)} KB`)
}
await navegador.close()

// Ícones: monograma claro sobre o azul do mar
const [vx, vy, vw, vh] = monograma.viewBox.split(' ').map(Number)
const lado = Math.max(vw, vh) * 1.34
const icone = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx - (lado - vw) / 2} ${vy - (lado - vh) / 2} ${lado} ${lado}"><rect x="${vx - (lado - vw) / 2}" y="${vy - (lado - vh) / 2}" width="${lado}" height="${lado}" fill="#1f4f5c"/><g transform="${monograma.transform}" fill="#f9f4f0">${monograma.paths.map((p) => `<path d="${p}"/>`).join('')}</g></svg>\n`
await fs.writeFile(path.join(raiz, 'src/app/icon.svg'), icone)
await sharp(Buffer.from(icone), { density: 300 }).resize(180, 180).png().toFile(path.join(raiz, 'src/app/apple-icon.png'))
console.log('src/app/icon.svg, src/app/apple-icon.png')
