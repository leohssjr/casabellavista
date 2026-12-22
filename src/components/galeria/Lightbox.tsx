'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef } from 'react'
import { midia, type MidiaId } from '@/content/midia.gerado'
import { IconeFechar, IconeSeta, IconeSetaEsquerda } from '../ui/Icones'

type Props = {
  fotos: MidiaId[]
  indice: number | null
  onMudar: (i: number) => void
  onFechar: () => void
  rotulo?: string
}

/** Lightbox em <dialog> nativo: foco preso, Esc fecha, setas/Home/End navegam, arrastar troca de foto. */
export function Lightbox({ fotos, indice, onMudar, onFechar, rotulo = 'Fotos da Casa Bella Vista' }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const toque = useRef<{ x: number; y: number } | null>(null)
  const aberto = indice !== null
  const total = fotos.length

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (aberto && !d.open) d.showModal()
    if (!aberto && d.open) d.close()
  }, [aberto])

  const ir = useCallback(
    (passo: number) => {
      if (indice === null) return
      onMudar((indice + passo + total) % total)
    },
    [indice, onMudar, total],
  )

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') ir(1)
    else if (e.key === 'ArrowLeft') ir(-1)
    else if (e.key === 'Home') onMudar(0)
    else if (e.key === 'End') onMudar(total - 1)
    else return
    e.preventDefault()
  }

  const id = indice !== null ? fotos[indice] : null
  const m = id ? midia[id] : null
  const vizinhos = indice !== null && total > 1 ? [fotos[(indice + 1) % total], fotos[(indice - 1 + total) % total]] : []

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={rotulo}
      onClose={onFechar}
      onKeyDown={onKeyDown}
      onPointerDown={(e) => {
        if (e.pointerType !== 'mouse') toque.current = { x: e.clientX, y: e.clientY }
      }}
      onPointerUp={(e) => {
        const t = toque.current
        toque.current = null
        if (!t) return
        const dx = e.clientX - t.x
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - t.y)) ir(dx < 0 ? 1 : -1)
      }}
    >
      {m && id && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-4 py-3 md:px-8 md:py-5">
            <p className="text-sm tabular-nums text-papel/70" aria-live="polite">
              {indice! + 1} / {total}
            </p>
            <button
              type="button"
              onClick={onFechar}
              className="-mr-2 inline-flex items-center gap-2 p-2 text-sm hover:bg-papel/10"
              autoFocus
            >
              <span>Fechar</span>
              <IconeFechar />
            </button>
          </div>
          <figure className="relative flex min-h-0 flex-1 flex-col">
            <div className="relative min-h-0 flex-1">
              <Image
                key={id}
                src={m.src}
                alt={m.alt}
                fill
                sizes="100vw"
                quality={85}
                placeholder="blur"
                blurDataURL={m.blurDataURL}
                className="lightbox-img object-contain"
                draggable={false}
              />
            </div>
            <div className="h-6 md:h-10" aria-hidden />
          </figure>
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => ir(-1)}
                className="absolute top-1/2 left-2 hidden -translate-y-1/2 bg-black/50 p-3 backdrop-blur hover:bg-papel hover:text-tinta md:left-6 md:block"
                aria-label="Foto anterior"
              >
                <IconeSetaEsquerda className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => ir(1)}
                className="absolute top-1/2 right-2 hidden -translate-y-1/2 bg-black/50 p-3 backdrop-blur hover:bg-papel hover:text-tinta md:right-6 md:block"
                aria-label="Próxima foto"
              >
                <IconeSeta className="size-5" />
              </button>
              <div className="flex justify-center gap-3 pb-5 md:hidden">
                <button type="button" onClick={() => ir(-1)} className="border border-papel/30 p-3" aria-label="Foto anterior">
                  <IconeSetaEsquerda className="size-5" />
                </button>
                <button type="button" onClick={() => ir(1)} className="border border-papel/30 p-3" aria-label="Próxima foto">
                  <IconeSeta className="size-5" />
                </button>
              </div>
            </>
          )}
          {/* pré-carrega as vizinhas */}
          <div aria-hidden className="pointer-events-none absolute size-px overflow-hidden opacity-0">
            {vizinhos.map((v) => (
              <Image key={v} src={midia[v].src} alt="" width={midia[v].width} height={midia[v].height} sizes="100vw" quality={85} loading="eager" />
            ))}
          </div>
        </div>
      )}
    </dialog>
  )
}
