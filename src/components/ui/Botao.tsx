import Link from 'next/link'
import type { AnchorHTMLAttributes } from 'react'

const estilos = {
  cheio: 'bg-noite text-papel outline outline-1 -outline-offset-4 outline-ouro/55 hover:bg-tinta hover:outline-ouro',
  ouro: 'bg-ouro text-noite hover:bg-[#dcc291]',
  contorno: 'border border-current/40 hover:border-current',
} as const

export const classeBotao = (v: keyof typeof estilos = 'cheio') =>
  `inline-flex min-h-12 items-center justify-center px-7 text-[0.75rem] font-medium tracking-[0.2em] uppercase whitespace-nowrap transition-[background-color,border-color,transform] duration-300 active:translate-y-px ${estilos[v]}`

export function Botao({
  href,
  variante,
  className = '',
  ...resto
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; variante?: keyof typeof estilos }) {
  const cls = `${classeBotao(variante)} ${className}`
  if (href.startsWith('http')) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...resto} />
  return <Link href={href} className={cls} {...resto} />
}
