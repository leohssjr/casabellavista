// Gera public/images/<categoria>/<id>.webp em exatamente 3:2 ou 2:3 e escreve src/content/midia.gerado.ts.
// Uso: pnpm midia:imagens [--forcar]
import fs from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { fotos } from './selecao.mjs'

const raiz = path.resolve(import.meta.dirname, '..', '..')
const forcar = process.argv.includes('--forcar')
const saida = {}

for (const f of fotos) {
  const origem = path.join(raiz, f.origem)
  const rel = `/images/${f.categoria}/${f.id}.webp`
  const destino = path.join(raiz, 'public', rel)
  await fs.mkdir(path.dirname(destino), { recursive: true })

  if (forcar || !existsSync(destino)) {
    if (!existsSync(origem)) throw new Error(`Original não encontrado: ${f.origem} (rode scripts/midia/baixar-airbnb.sh)`)
    const buf = await sharp(origem).rotate().toBuffer()
    const { width, height } = await sharp(buf).metadata()
    // maior retângulo da proporção pedida, centrado no ponto focal
    const [a, b] = f.forma === 'h' ? [3, 2] : [2, 3]
    const k = Math.floor(Math.min(width / a, height / b))
    const w = k * a
    const h = k * b
    const limitar = (v, max) => Math.min(Math.max(0, Math.round(v)), max)
    let img = sharp(buf).extract({
      left: limitar((width * f.foco[0]) / 100 - w / 2, width - w),
      top: limitar((height * f.foco[1]) / 100 - h / 2, height - h),
      width: w,
      height: h,
    })
    const unidade = Math.floor(Math.min(f.larguraMax, Math.max(w, h)) / 3)
    img = img.resize(f.forma === 'h' ? unidade * 3 : unidade * 2, f.forma === 'h' ? unidade * 2 : unidade * 3)
    if (f.tom === 'quente') img = img.recomb([[1.025, 0, 0], [0, 1.0, 0], [0, 0, 0.955]])
    await img.webp({ quality: 80, effort: 6, smartSubsample: true }).toFile(destino)
  }

  // um arquivo por largura, usados por src/lib/loader.ts
  for (const l of [480, 828, 1280, 1920, 2560]) {
    const variante = destino.replace(/\.webp$/, `-${l}.webp`)
    if (forcar || !existsSync(variante))
      await sharp(destino).resize({ width: l, withoutEnlargement: true }).webp({ quality: 76, effort: 6, smartSubsample: true }).toFile(variante)
  }

  const meta = await sharp(destino).metadata()
  const blur = await sharp(destino).resize(16, 16, { fit: 'inside' }).webp({ quality: 40 }).toBuffer()
  saida[f.id] = {
    src: rel,
    width: meta.width,
    height: meta.height,
    blurDataURL: `data:image/webp;base64,${blur.toString('base64')}`,
    alt: f.alt,
    categoria: f.categoria,
  }
  console.log(`${f.id.padEnd(28)} ${meta.width}×${meta.height} ${Math.round((await fs.stat(destino)).size / 1024)} KB`)
}

await fs.writeFile(
  path.join(raiz, 'src/content/midia.gerado.ts'),
  `// Arquivo gerado por scripts/midia/processar-imagens.mjs. Não edite à mão.
import type { Midia } from './tipos'

export const midia = ${JSON.stringify(saida, null, 2)} as const satisfies Record<string, Midia>

export type MidiaId = keyof typeof midia
`,
)
console.log(`\n${Object.keys(saida).length} imagens`)
