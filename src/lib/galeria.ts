/**
 * Divide fotos, na ordem, em linhas com soma de proporções próxima de `alvo`.
 * Programação dinâmica: minimiza o desvio de todas as linhas juntas, inclusive a última,
 * para nenhuma sobrar com uma foto gigante.
 */
export function montarLinhas<T>(itens: T[], proporcao: (i: T) => number, alvo = 3): T[][] {
  const n = itens.length
  if (!n) return []
  const custo = Array<number>(n + 1).fill(Infinity)
  const corte = Array<number>(n + 1).fill(0)
  custo[0] = 0
  for (let fim = 1; fim <= n; fim++) {
    let soma = 0
    for (let ini = fim - 1; ini >= 0 && fim - ini <= 4; ini--) {
      soma += proporcao(itens[ini])
      // linha curta fica alta demais: pesa o dobro
      const c = custo[ini] + (soma - alvo) ** 2 * (soma < alvo ? 2 : 1)
      if (c < custo[fim]) {
        custo[fim] = c
        corte[fim] = ini
      }
    }
  }
  const linhas: T[][] = []
  for (let fim = n; fim > 0; fim = corte[fim]) linhas.unshift(itens.slice(corte[fim], fim))
  return linhas
}
