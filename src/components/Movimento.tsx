'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/**
 * Animações ligadas à rolagem: revelação das fotos abaixo da dobra e parallax da
 * varanda. A entrada da abertura é CSS (globals.css), para não atrasar o LCP.
 * Sem JS ou com movimento reduzido, tudo já está visível.
 */
export function Movimento() {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-revelar]').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) return
        gsap.fromTo(
          el,
          { clipPath: 'inset(12% 0% 0% 0%)', autoAlpha: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', autoAlpha: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    })
  })
  return null
}
