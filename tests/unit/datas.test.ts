import { describe, expect, it } from 'vitest'
import {
  ehDataISO,
  formatarCurto,
  formatarDataBR,
  formatarExtenso,
  gradeDoMes,
  hojeNoFuso,
  noitesEntre,
  periodoLivre,
  podeSerEntrada,
  podeSerSaida,
  primeiraNoiteBloqueadaApos,
  somarDias,
} from '@/lib/datas'

const ocupadas = new Set(['2099-01-13', '2099-01-14', '2099-01-20'])

describe('aritmética de datas', () => {
  it('soma dias atravessando mês, ano e fevereiro bissexto', () => {
    expect(somarDias('2099-01-31', 1)).toBe('2099-02-01')
    expect(somarDias('2099-12-31', 1)).toBe('2100-01-01')
    expect(somarDias('2028-02-28', 1)).toBe('2028-02-29')
  })
  it('noites entre entrada e saída', () => {
    expect(noitesEntre('2099-01-10', '2099-01-13')).toEqual(['2099-01-10', '2099-01-11', '2099-01-12'])
    expect(noitesEntre('2099-01-10', '2099-01-10')).toEqual([])
  })
  it('valida datas ISO', () => {
    expect(ehDataISO('2099-02-28')).toBe(true)
    expect(ehDataISO('2099-02-30')).toBe(false)
    expect(ehDataISO('10/01/2099')).toBe(false)
  })
  it('hoje em Itacaré', () => {
    // 01:30 UTC do dia 2 ainda é dia 1 em Itacaré
    expect(hojeNoFuso('America/Bahia', new Date('2099-01-02T01:30:00Z'))).toBe('2099-01-01')
    expect(hojeNoFuso('America/Bahia', new Date('2099-01-02T03:30:00Z'))).toBe('2099-01-02')
  })
})

describe('regras de seleção', () => {
  it('entrada só em noite livre e não no passado', () => {
    expect(podeSerEntrada('2099-01-12', '2099-01-01', ocupadas)).toBe(true)
    expect(podeSerEntrada('2099-01-13', '2099-01-01', ocupadas)).toBe(false)
    expect(podeSerEntrada('2098-12-31', '2099-01-01', ocupadas)).toBe(false)
  })
  it('a saída pode cair no dia em que outra reserva começa', () => {
    expect(podeSerSaida('2099-01-13', '2099-01-10', ocupadas)).toBe(true)
    expect(periodoLivre('2099-01-10', '2099-01-13', ocupadas)).toBe(true)
  })
  it('não permite atravessar uma noite ocupada', () => {
    expect(podeSerSaida('2099-01-15', '2099-01-10', ocupadas)).toBe(false)
    expect(periodoLivre('2099-01-10', '2099-01-15', ocupadas)).toBe(false)
  })
  it('saída precisa ser depois da entrada', () => {
    expect(podeSerSaida('2099-01-10', '2099-01-10', ocupadas)).toBe(false)
    expect(podeSerSaida('2099-01-09', '2099-01-10', ocupadas)).toBe(false)
  })
  it('primeira noite ocupada depois da entrada', () => {
    expect(primeiraNoiteBloqueadaApos('2099-01-15', ocupadas)).toBe('2099-01-20')
    expect(primeiraNoiteBloqueadaApos('2099-01-21', ocupadas)).toBeNull()
  })
})

describe('estadia mínima', () => {
  // noite 2099-02-02 livre entre duas ocupações: a única opção seria uma noite avulsa
  const gap = new Set(['2099-02-01', '2099-02-03', '2099-02-04'])
  it('não oferece entrada numa noite avulsa entre duas ocupações', () => {
    expect(podeSerEntrada('2099-02-02', '2099-01-01', gap, 1)).toBe(true)
    expect(podeSerEntrada('2099-02-02', '2099-01-01', gap, 2)).toBe(false)
  })
  it('a saída respeita o mínimo', () => {
    expect(podeSerSaida('2099-01-11', '2099-01-10', new Set(), 2)).toBe(false)
    expect(podeSerSaida('2099-01-12', '2099-01-10', new Set(), 2)).toBe(true)
  })
  it('sem ocupação no meio, duas noites seguidas livres liberam a entrada', () => {
    expect(podeSerEntrada('2099-01-10', '2099-01-01', ocupadas, 2)).toBe(true)
    expect(podeSerEntrada('2099-01-12', '2099-01-01', ocupadas, 2)).toBe(false)
  })
})

describe('formatação pt-BR', () => {
  it('formatos', () => {
    expect(formatarDataBR('2027-01-10')).toBe('10/01/2027')
    expect(formatarExtenso('2027-01-10')).toBe('domingo, 10 de janeiro de 2027')
    expect(formatarCurto('2027-01-10')).toBe('dom, 10 jan')
  })
  it('grade do mês começa no domingo', () => {
    const g = gradeDoMes(2027, 0) // janeiro de 2027 começa numa sexta
    expect(g[0]).toEqual([null, null, null, null, null, '2027-01-01', '2027-01-02'])
    expect(g.flat().filter(Boolean)).toHaveLength(31)
  })
})
