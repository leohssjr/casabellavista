import { links } from '@/content/links'
import { formatarDataBR, type DataISO } from './datas'

export interface Pedido {
  entrada: DataISO
  saida: DataISO
  adultos: number
  criancas: number
}

/** Anúncio no Airbnb com datas e hóspedes já preenchidos. */
export function linkAirbnb(p?: Pedido, base: string = links.airbnb): string {
  if (!p) return base
  const u = new URL(base)
  u.searchParams.set('check_in', p.entrada)
  u.searchParams.set('check_out', p.saida)
  u.searchParams.set('adults', String(p.adultos))
  if (p.criancas) u.searchParams.set('children', String(p.criancas))
  return u.toString()
}

export function linkWhatsapp(numero: string, p?: Pedido): string {
  const texto = p
    ? `Olá! Quero consultar a Casa Bella Vista de ${formatarDataBR(p.entrada)} a ${formatarDataBR(p.saida)}, para ${p.adultos + p.criancas} hóspedes.`
    : 'Olá! Vi o site da Casa Bella Vista e gostaria de consultar datas e valores.'
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`
}

/** Canal principal de consulta: WhatsApp quando houver número confirmado; senão, Airbnb. */
export function consulta(p?: Pedido, numero: string = links.whatsapp) {
  return numero
    ? { canal: 'WhatsApp', href: linkWhatsapp(numero, p) }
    : { canal: 'Airbnb', href: linkAirbnb(p) }
}
