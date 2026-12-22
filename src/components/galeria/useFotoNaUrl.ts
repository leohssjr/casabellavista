'use client'

import { useSyncExternalStore } from 'react'
import type { MidiaId } from '@/content/midia.gerado'

// pushState/replaceState não disparam popstate: avisamos os assinantes com um evento próprio.
const EVENTO = 'casabellavista:foto'
const assinar = (cb: () => void) => {
  window.addEventListener('popstate', cb)
  window.addEventListener(EVENTO, cb)
  return () => {
    window.removeEventListener('popstate', cb)
    window.removeEventListener(EVENTO, cb)
  }
}
const fotoDaUrl = () => new URLSearchParams(window.location.search).get('foto')
const semFoto = () => null
const abertaAqui = () => (window.history.state as { casabellavista?: boolean } | null)?.casabellavista === true

/**
 * Estado do lightbox ligado ao parâmetro ?foto=<id>, para mandar o link de uma foto pelo WhatsApp.
 * Abrir empurra uma entrada no histórico; o botão voltar do navegador fecha a foto.
 */
export function useFotoNaUrl(fotos: MidiaId[]) {
  const id = useSyncExternalStore(assinar, fotoDaUrl, semFoto)
  const i = id ? fotos.indexOf(id as MidiaId) : -1
  const indice = i >= 0 ? i : null

  const navegar = (modo: 'push' | 'replace', foto: MidiaId | null) => {
    const u = new URL(window.location.href)
    if (foto) u.searchParams.set('foto', foto)
    else u.searchParams.delete('foto')
    // a marca diz se a entrada atual do histórico foi criada por nós ao abrir uma foto
    const estado = foto ? { foto, casabellavista: modo === 'push' || abertaAqui() } : null
    if (modo === 'push') window.history.pushState(estado, '', u.pathname + u.search + u.hash)
    else window.history.replaceState(estado, '', u.pathname + u.search + u.hash)
    window.dispatchEvent(new Event(EVENTO))
  }

  const abrir = (n: number) => navegar('push', fotos[n])
  const mudar = (n: number) => navegar('replace', fotos[n])
  // Aberta aqui: voltar fecha e mantém o histórico limpo. Link direto (?foto= na chegada): só limpa a URL.
  const fechar = () => (abertaAqui() ? window.history.back() : navegar('replace', null))
  return { indice, abrir, mudar, fechar }
}
