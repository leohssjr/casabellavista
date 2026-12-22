# Casa Bella Vista

Site da Casa Bella Vista, casa de temporada de alto padrão no Condomínio Villa da Fonte (Villas de São José), em Itacaré, Bahia.

Rotas: `/` (página principal), `/galeria` (fotos por ambiente, com lightbox e link direto `?foto=<id>`) e `/api/disponibilidade`.

Stack: Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP, ical.js. Testes com Vitest e Playwright.

## Rodar

Node 22 e pnpm 11.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

| Comando | O que faz |
|---|---|
| `pnpm build` / `pnpm start` | build e servidor de produção |
| `pnpm lint` / `pnpm typecheck` / `pnpm test` | verificações |
| `pnpm test:e2e` | testes de navegador (rode `pnpm build` antes) |
| `pnpm midia:imagens` | recorta as fotos e gera os tamanhos usados pelo site (use `--forcar` para refazer) |
| `pnpm midia:og` | prévias de link e ícones |
| `pnpm midia:logo` | vetoriza `logo.jpg` (precisa de Python com Pillow e do potrace) |

## Onde mudar o conteúdo

| O quê | Arquivo |
|---|---|
| Nome, capacidade, descrição | `src/content/propriedade.ts` |
| Airbnb, Instagram, menu | `src/content/links.ts` |
| Serviços (incluso, sob demanda, à parte) | `src/content/servicos.ts` |
| Dúvidas, avaliações | `src/content/duvidas.ts`, `avaliacoes.ts` |
| Ordem da galeria | `src/content/galeria.ts` |
| Quais fotos entram, recorte e texto alternativo | `scripts/midia/selecao.mjs` |
| Composição de cada seção | `src/components/secoes/` |

## Fotos e alinhamento

Toda foto sai em **3:2** ou **2:3**. Nas linhas justificadas, cada uma cresce na proporção da própria largura, então todas têm a mesma altura e as bordas coincidem. `tests/e2e/alinhamento.spec.ts` mede isso em quatro larguras de tela; rode depois de trocar fotos.

Os originais ficam em `midia/originais/` (fora do git). `bash scripts/midia/baixar-airbnb.sh` baixa de novo os do anúncio.

As imagens são servidas como arquivos prontos (`src/lib/loader.ts`), sem o otimizador da hospedagem, que tem cota por conta. Ao trocar uma foto, rode `pnpm midia:imagens` e faça commit dos arquivos gerados.

## Variáveis de ambiente

| Variável | Para quê |
|---|---|
| `AIRBNB_ICAL_URL` | calendário do anúncio, lido só no servidor. Sem ela, o site não mostra datas ocupadas |
| `NEXT_PUBLIC_WHATSAPP` | número oficial (só dígitos). Preenchido, o botão de consulta passa a abrir o WhatsApp |
| `NEXT_PUBLIC_SITE_URL` | domínio próprio, quando houver |

Depois de mudar uma variável, publique de novo.

## Hospedagem

**Vercel (atual):** cada push na `main` publica. O plano Hobby é para uso não comercial; para o site do cliente, use o Pro ou a Netlify.

**Netlify:** importe o repositório (o `netlify.toml` já define o build), cadastre as variáveis e aponte o domínio. O endereço das prévias de link se ajusta sozinho.

## Pendências com o proprietário

- Confirmar autorização de uso das fotos do anúncio.
- Confirmar quais quartos são suítes e quais são semissuítes, e a foto de cada um.
- Fotos das praias de São José e Prainha ao nível do chão.
- Fotos profissionais da academia.
- WhatsApp oficial e URL do iCal.
- O que mais está incluído na diária e os valores do chef e do concierge.
