import { expect, test } from '@playwright/test'

const anuncio = 'https://www.airbnb.com.br/rooms/1038217225573283858'

test('abertura, CTA e ausência de wa.me e de preço', async ({ page }) => {
  const erros: string[] = []
  page.on('pageerror', (e) => erros.push(e.message))
  page.on('console', (m) => m.type() === 'error' && erros.push(m.text()))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Uma perspectiva extraordinária de Itacaré.')
  await page.locator('#abertura').getByRole('link', { name: 'Consultar disponibilidade' }).click()
  await expect(page.locator('#consulta h2')).toBeInViewport()
  const html = await page.content()
  expect(html).not.toContain('wa.me')
  expect(html).not.toContain('R$')
  expect(erros).toEqual([])
})

test('links internos apontam para seções que existem', async ({ page }) => {
  await page.goto('/')
  const hashes = await page.locator('a[href*="#"]').evaluateAll((as) => as.map((a) => new URL((a as HTMLAnchorElement).href).hash.slice(1)))
  for (const id of new Set(hashes)) await expect(page.locator(`#${id}`)).toHaveCount(1)
})

test('prévia do link: og:image em JPEG 1200×630 abaixo de 280 KB', async ({ page, request }) => {
  for (const rota of ['/', '/galeria']) {
    await page.goto(rota)
    const url = await page.locator('meta[property="og:image"]').getAttribute('content')
    expect(url).toMatch(/^https?:\/\/.+\/og\/.+\.jpg$/)
    const res = await request.get(new URL(url!).pathname)
    expect(res.status()).toBe(200)
    expect((await res.body()).length).toBeLessThan(280 * 1024)
  }
})

test('menu no celular abre, navega e fecha', async ({ page }) => {
  test.skip(page.viewportSize()!.width >= 1024, 'só abaixo de 1024px')
  await page.goto('/')
  await page.getByRole('button', { name: 'Menu' }).click()
  const menu = page.getByRole('dialog', { name: 'Menu' })
  await expect(menu).toBeVisible()
  await menu.getByRole('link', { name: 'Quartos' }).click()
  await expect(menu).toBeHidden()
  await expect(page.locator('#quartos h2')).toBeInViewport()
})

test('lightbox: abre, navega por teclado, fecha com Esc e aceita link direto', async ({ page }) => {
  await page.goto('/galeria')
  await page.locator('[data-moldura]').first().click()
  const caixa = page.getByRole('dialog', { name: 'Fotos da Casa Bella Vista' })
  await expect(caixa).toBeVisible()
  await expect(caixa.getByText('1 / 41')).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(caixa.getByText('2 / 41')).toBeVisible()
  await expect(page).toHaveURL(/foto=porta-para-o-mar/)
  await page.keyboard.press('Escape')
  await expect(caixa).toBeHidden()
  await expect(page).not.toHaveURL(/foto=/)
  await page.goto('/galeria?foto=quarto-azul')
  await expect(caixa).toBeVisible()
})

async function escolherDatas(page: import('@playwright/test').Page) {
  await page.getByRole('button', { name: 'Próximo mês' }).click()
  const livres = page.locator('[role=grid]').first().locator('button[aria-disabled="false"]')
  await livres.nth(0).click()
  await livres.nth(3).click()
}

test('calendário sem iCal: avisa e leva datas ao Airbnb', async ({ page }) => {
  await page.goto('/#consulta')
  await expect(page.locator('[data-status="nao-configurado"]')).toBeVisible()
  await escolherDatas(page)
  const href = await page.getByTestId('consultar').getAttribute('href')
  expect(href).toContain(anuncio)
  expect(href).toMatch(/check_in=\d{4}-\d{2}-\d{2}&check_out=\d{4}-\d{2}-\d{2}&adults=2/)
})

test('calendário com iCal responde ok sem expor a URL', async ({ page, request }) => {
  const res = await request.get('http://localhost:3110/api/disponibilidade')
  const corpo = await res.text()
  expect(JSON.parse(corpo).status).toBe('ok')
  expect(corpo).not.toContain('.ics')
  await page.goto('http://localhost:3110/#consulta')
  await expect(page.locator('[data-status="ok"]')).toHaveCount(1)
})

test('calendário com iCal fora do ar não afirma disponibilidade', async ({ page }) => {
  await page.goto('http://localhost:3111/#consulta')
  await expect(page.locator('[data-status="erro"]')).toBeVisible()
})

test('todas as fotos carregam, sem o otimizador da hospedagem', async ({ page, request }) => {
  await page.goto('/galeria')
  const urls = await page.locator('[data-moldura] img').evaluateAll((imgs) =>
    imgs.flatMap((i) => (i as HTMLImageElement).srcset.split(', ').map((s) => s.split(' ')[0])),
  )
  expect(urls.length).toBeGreaterThan(100)
  for (const u of new Set(urls)) {
    expect(u).not.toContain('/_next/image')
    expect((await request.head(u)).status(), u).toBe(200)
  }
})

test('pré-carregamento aparece e sai sozinho', async ({ page }) => {
  await page.goto('/', { waitUntil: 'commit' })
  await expect(page.getByTestId('cortina')).toBeVisible()
  await expect(page.getByTestId('cortina')).toHaveCount(0, { timeout: 9000 })
})

test('com movimento reduzido não há pré-carregamento', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.getByTestId('cortina')).toBeHidden()
})
