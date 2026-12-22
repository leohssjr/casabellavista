import { describe, expect, it } from 'vitest'
import { consulta, linkAirbnb } from '@/lib/contato'
import { montarLinhas } from '@/lib/galeria'

const pedido = { entrada: '2027-01-10', saida: '2027-01-15', adultos: 6, criancas: 2 }

describe('consulta', () => {
  it('sem número confirmado, leva ao Airbnb e nunca gera wa.me', () => {
    const c = consulta(undefined, '')
    expect(c.canal).toBe('Airbnb')
    expect(c.href).not.toContain('wa.me')
  })

  it('preenche datas e hóspedes no anúncio', () => {
    const u = new URL(linkAirbnb(pedido))
    expect(u.searchParams.get('check_in')).toBe('2027-01-10')
    expect(u.searchParams.get('check_out')).toBe('2027-01-15')
    expect(u.searchParams.get('adults')).toBe('6')
    expect(u.searchParams.get('children')).toBe('2')
  })

  it('com número, usa WhatsApp com as datas na mensagem', () => {
    const c = consulta(pedido, '5500000000000')
    expect(c.canal).toBe('WhatsApp')
    expect(decodeURIComponent(c.href)).toContain('10/01/2027 a 15/01/2027')
  })
})

describe('montarLinhas', () => {
  const soma = (l: number[]) => l.reduce((a, b) => a + b, 0)

  it('mantém a ordem e não deixa linha com uma foto vertical sozinha', () => {
    const itens = [1.5, 2 / 3, 2 / 3, 1.5, 1.5, 2 / 3, 1.5, 1.5, 2 / 3, 2 / 3]
    const linhas = montarLinhas(itens, (r) => r)
    expect(linhas.flat()).toEqual(itens)
    for (const l of linhas) expect(soma(l)).toBeGreaterThanOrEqual(2)
  })

  it('aceita lista vazia', () => {
    expect(montarLinhas([], () => 1)).toEqual([])
  })
})
