// As fotos já saem prontas em vários tamanhos (scripts/midia/processar-imagens.mjs),
// então o site não depende do otimizador de imagens da hospedagem.
export const larguras = [480, 828, 1280, 1920, 2560] as const

export default function loader({ src, width }: { src: string; width: number }) {
  const largura = larguras.find((l) => l >= width) ?? larguras[larguras.length - 1]
  return src.replace(/\.webp$/, `-${largura}.webp`)
}
