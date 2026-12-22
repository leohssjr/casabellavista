'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { navegacao } from '@/content/links'
import { classeBotao } from '../ui/Botao'
import { IconeFechar } from '../ui/Icones'
import { Monograma } from '../ui/Marca'

export function Header() {
  const caminho = usePathname()
  const naHome = caminho === '/'
  const [rolou, setRolou] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)
  const solido = !naHome || rolou

  useEffect(() => {
    // um marcador no topo da página dispensa ouvir o evento de rolagem
    const marcador = document.getElementById('topo')
    if (!marcador) return
    const obs = new IntersectionObserver(([e]) => setRolou(!e.isIntersecting))
    obs.observe(marcador)
    return () => obs.disconnect()
  }, [caminho])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-colors duration-500 ${
        solido ? 'bg-papel/95 text-tinta shadow-[0_1px_0_rgb(205_176_122/0.7)]' : 'text-papel'
      }`}
    >
      <div className="caixa flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Casa Bella Vista, página inicial">
          <Monograma className="h-10 w-auto" />
          <span className="text-[0.8rem] tracking-[0.28em] uppercase">Casa Bella Vista</span>
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-7 text-[0.72rem] tracking-[0.2em] uppercase lg:flex">
          {navegacao.map((n) => (
            <Link key={n.href} href={n.href} className="underline-offset-8 hover:underline" aria-current={n.href === caminho ? 'page' : undefined}>
              {n.rotulo}
            </Link>
          ))}
        </nav>
        <Link href="/#consulta" className={`${classeBotao(solido ? 'cheio' : 'contorno')} !hidden !min-h-11 lg:!inline-flex`}>
          Consultar disponibilidade
        </Link>
        <button type="button" className="-mr-2 p-2 text-[0.72rem] tracking-[0.2em] uppercase lg:hidden" onClick={() => menu.current?.showModal()}>
          Menu
        </button>
      </div>

      <dialog
        ref={menu}
        className="lightbox !bg-papel !text-tinta"
        aria-label="Menu"
        onClick={(e) => (e.target as HTMLElement).closest('a') && menu.current?.close()}
      >
        <div className="caixa flex h-full flex-col">
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between">
            <Monograma className="h-10 w-auto" titulo="Casa Bella Vista" />
            <button type="button" className="-mr-2 p-2" onClick={() => menu.current?.close()} aria-label="Fechar menu">
              <IconeFechar />
            </button>
          </div>
          <nav aria-label="Menu" className="flex flex-1 flex-col justify-center gap-5 font-serif text-4xl">
            {navegacao.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.rotulo}
              </Link>
            ))}
          </nav>
          <Link href="/#consulta" className={`${classeBotao()} mb-8`}>
            Consultar disponibilidade
          </Link>
        </div>
      </dialog>
    </header>
  )
}
