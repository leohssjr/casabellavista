import { defineConfig } from '@playwright/test'

// Rode `pnpm build` antes: os servidores abaixo usam `next start`.
const OK = 3110
const ERRO = 3111
const SEM = 3112
const ICS = 4010

const larguras = [
  [390, 844],
  [768, 1024],
  [1280, 800],
  [1920, 1080],
] as const

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: [['list']],
  timeout: 45_000,
  use: { baseURL: `http://localhost:${SEM}`, locale: 'pt-BR', timezoneId: 'America/Bahia', trace: 'retain-on-failure' },
  projects: larguras.map(([width, height]) => ({ name: `${width}px`, use: { viewport: { width, height } } })),
  webServer: [
    { command: 'node tests/e2e/servidor-ics.mjs', url: `http://localhost:${ICS}/ok.ics`, env: { PORTA_ICS: String(ICS) } },
    { command: `pnpm exec next start -p ${OK}`, url: `http://localhost:${OK}`, env: { AIRBNB_ICAL_URL: `http://localhost:${ICS}/ok.ics` } },
    { command: `pnpm exec next start -p ${ERRO}`, url: `http://localhost:${ERRO}`, env: { AIRBNB_ICAL_URL: `http://localhost:${ICS}/erro` } },
    { command: `pnpm exec next start -p ${SEM}`, url: `http://localhost:${SEM}`, env: { AIRBNB_ICAL_URL: '' } },
  ],
})
