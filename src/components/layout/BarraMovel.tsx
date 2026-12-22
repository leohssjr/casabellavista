'use client'

import { useEffect, useState } from 'react'
import { classeBotao } from '../ui/Botao'

/** Botão fixo no celular, entre o fim da abertura e a seção de consulta. */
export function BarraMovel() {
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const alvos = ['abertura', 'consulta', 'rodape'].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const naTela = new Set<string>()
    const obs = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? naTela.add(e.target.id) : naTela.delete(e.target.id)))
      setVisivel(naTela.size === 0)
    })
    alvos.forEach((a) => obs.observe(a))
    return () => obs.disconnect()
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-20 border-t border-tinta/10 bg-papel/95 p-3 transition-transform duration-500 lg:hidden ${
        visivel ? 'translate-y-0' : 'invisible translate-y-full'
      }`}
      data-testid="barra-movel"
    >
      <a href="#consulta" className={`${classeBotao()} w-full`}>
        Consultar disponibilidade
      </a>
    </div>
  )
}
