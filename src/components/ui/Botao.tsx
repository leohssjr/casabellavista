import Link from 'next/link'
import type { AnchorHTMLAttributes } from 'react'

const estilos = {
  cheio: 'bg-mar text-papel hover:bg-mar-escuro',
  claro: 'bg-papel text-tinta hover:bg-areia',
  contorno: 'border border-current/40 hover:border-current',
} as const

export const classeBotao = (v: keyof typeof estilos = 'cheio') =>
  `inline-flex min-h-12 items-center justify-center px-7 text-[0.95rem] font-normal tracking-wide whitespace-nowrap transition-[background-color,border-color,transform] duration-300 active:translate-y-px ${estilos[v]}`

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
