'use client'

import { useState, type CSSProperties } from 'react'
import { categorias, fotosDe } from '@/content/galeria'
import type { CategoriaSlug } from '@/content/tipos'
import { montarLinhas } from '@/lib/galeria'
import { Foto } from '../ui/Foto'
import { proporcao } from '../ui/LinhaJustificada'
import { Lightbox } from './Lightbox'
import { useFotoNaUrl } from './useFotoNaUrl'

export function Galeria() {
  const [filtro, setFiltro] = useState<CategoriaSlug | null>(null)
  const fotos = fotosDe(filtro)
  // o link direto (?foto=) vale para qualquer foto, então o lightbox procura na lista em uso
  const { indice, abrir, mudar, fechar } = useFotoNaUrl(fotos)
  const linhas = montarLinhas(fotos, proporcao)

  const botao = (slug: CategoriaSlug | null, nome: string) => (
    <button
      key={nome}
      type="button"
      onClick={() => setFiltro(slug)}
      aria-pressed={filtro === slug}
      className="shrink-0 border-b border-transparent py-3 whitespace-nowrap aria-pressed:border-tinta aria-pressed:font-medium"
    >
      {nome}
    </button>
  )

  return (
    <>
      <div role="group" aria-label="Filtrar por ambiente" className="mb-8 flex gap-7 overflow-x-auto border-b border-tinta/15 text-[0.95rem] font-light">
        {botao(null, 'Todas as fotos')}
        {categorias.map((c) => botao(c.slug, c.nome))}
      </div>
      <div className="linhas" key={filtro ?? 'todas'}>
        {linhas.map((linha) => (
          <div key={linha.join()} className="linha" data-linha>
            {linha.map((id) => {
              const r = proporcao(id)
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => abrir(fotos.indexOf(id))}
                  className="group relative block cursor-zoom-in overflow-hidden bg-areia"
                  style={{ '--r': r, aspectRatio: r } as CSSProperties}
                  data-forma={r > 1 ? 'h' : 'v'}
                  data-moldura
                >
                  <Foto
                    id={id}
                    sizes={r > 1 ? '(min-width: 768px) 55vw, 100vw' : '(min-width: 768px) 28vw, 100vw'}
                    className="transition-transform duration-700 group-hover:scale-[1.03]"
                    prioridade={fotos.indexOf(id) < 2}
                  />
                </button>
              )
            })}
          </div>
        ))}
      </div>
      <Lightbox fotos={fotos} indice={indice} onMudar={mudar} onFechar={fechar} />
    </>
  )
}
