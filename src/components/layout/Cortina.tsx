'use client'

import { useEffect, useState } from 'react'
import { monograma } from '../ui/marca-paths'

const MINIMO = 2300 // o desenho do monograma precisa terminar
const MAXIMO = 4500 // conexão lenta não prende o visitante
const SAIDA = 1600

/** Pré-carregamento. Sai quando a foto da abertura carrega, entre o tempo mínimo e o máximo. */
export function Cortina() {
  const [fase, setFase] = useState<'fechada' | 'saindo' | 'fora'>('fechada')

  useEffect(() => {
    let vivo = true
    const foto = document.querySelector<HTMLImageElement>('[data-abertura-foto] img')
    const pronta = foto ? foto.decode().catch(() => {}) : Promise.resolve()
    const esperar = (ms: number) => new Promise((r) => setTimeout(r, Math.max(0, ms)))
    const decorrido = performance.now()
    Promise.all([esperar(MINIMO - decorrido), Promise.race([pronta, esperar(MAXIMO - decorrido)])]).then(() => {
      if (vivo) setFase('saindo')
    })
    return () => {
      vivo = false
    }
  }, [])

  useEffect(() => {
    if (fase !== 'saindo') return
    const t = setTimeout(() => setFase('fora'), SAIDA)
    return () => clearTimeout(t)
  }, [fase])

  if (fase === 'fora') return null

  return (
    <div className="cortina" data-saindo={fase === 'saindo' || undefined} data-testid="cortina" aria-hidden>
      <div className="cortina-folha" />
      <div className="cortina-folha" />
      <div className="cortina-centro">
        <svg viewBox={monograma.viewBox} className="cortina-marca" fill="currentColor">
          <g transform={monograma.transform}>
            {monograma.paths.map((d, i) => (
              <path key={i} d={d} pathLength={1} />
            ))}
          </g>
        </svg>
        <span className="cortina-horizonte" />
        <p className="cortina-nome">Casa Bella Vista</p>
        <p className="cortina-local">Itacaré, Bahia</p>
      </div>
      <noscript>
        <style>{'.cortina{display:none}[data-entrada],[data-abertura-foto]{animation-play-state:running!important}'}</style>
      </noscript>
    </div>
  )
}
