import { expect, test, type Page } from '@playwright/test'

/** Mede as fotos: em cada linha visual, topos e bases coincidem e as bordas encostam nas da grade. */
async function conferirLinhas(page: Page) {
  const problemas = await page.evaluate(() => {
    const falhas: string[] = []
    document.querySelectorAll<HTMLElement>('[data-linha]').forEach((linha, n) => {
      const caixa = linha.getBoundingClientRect()
      const fileiras = new Map<number, DOMRect[]>()
      linha.querySelectorAll<HTMLElement>(':scope > [data-moldura]').forEach((el) => {
        // offsetTop e offset* ignoram transformações de animação e de hover
        const r = new DOMRect(el.offsetLeft, el.offsetTop, el.offsetWidth, el.offsetHeight)
        fileiras.set(r.top, [...(fileiras.get(r.top) ?? []), r])
      })
      for (const rs of fileiras.values()) {
        const bases = rs.map((r) => r.bottom)
        if (Math.max(...bases) - Math.min(...bases) > 1) falhas.push(`linha ${n}: alturas ${rs.map((r) => r.height)}`)
        const total = rs.reduce((t, r) => t + r.width, 0)
        const vao = rs.length > 1 ? (caixa.width - total) / (rs.length - 1) : 0
        if (rs.length === 1 && Math.abs(total - caixa.width) > 2) falhas.push(`linha ${n}: foto não preenche (${total}/${caixa.width})`)
        if (vao > 20) falhas.push(`linha ${n}: sobra de ${vao}px entre fotos`)
      }
    })
    return falhas
  })
  expect(problemas).toEqual([])
}

for (const rota of ['/', '/galeria']) {
  test(`fotos alinhadas em ${rota}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(rota)
    expect(await page.locator('[data-linha]').count()).toBeGreaterThan(3)
    await conferirLinhas(page)
  })

  test(`sem rolagem horizontal em ${rota}`, async ({ page }) => {
    await page.goto(rota)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
  })
}

test('cada categoria da galeria fica alinhada', async ({ page }) => {
  await page.goto('/galeria')
  for (const nome of ['Arquitetura', 'Piscina e mar', 'Área social', 'Gastronomia', 'Suítes', 'Bem-estar', 'Mar e natureza']) {
    await page.getByRole('button', { name: nome, exact: true }).click()
    await conferirLinhas(page)
  }
})

test('quartos em quadros idênticos', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const tamanhos = await page
    .locator('[data-grade-quartos] > [data-moldura]')
    .evaluateAll((els) => els.map((e) => `${(e as HTMLElement).offsetWidth}x${(e as HTMLElement).offsetHeight}`))
  expect(tamanhos).toHaveLength(6)
  expect(new Set(tamanhos).size).toBe(1)
})
