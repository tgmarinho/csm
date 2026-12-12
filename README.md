# CSM Psicologia

Site estático da psicóloga Carla Suzana Marinho, em Dourados/MS.

O projeto publica uma landing page bilíngue (PT-BR e EN), página de links, páginas educativas por tema e blog estático. A comunicação deve permanecer acolhedora, profissional, ética e clara para pessoas que procuram atendimento psicológico online ou avaliação presencial em Dourados/MS.

## Stack

- **Astro** (output estático puro, zero JS desnecessário no cliente) em `src/`.
- **Cloudflare Workers com Static Assets** configurado via `wrangler.jsonc` (`assets.directory: "./dist"`, `not_found_handling: "404-page"`).
- **Pipeline de imagens do Astro** (`astro:assets` `<Picture>` / `<Image>` com Sharp) gerando variantes responsivas em AVIF, WebP e fallback JPEG com hash imutável em `dist/_astro/`.
- Fontes auto-hospedadas (`Cormorant Garamond` e `Plus Jakarta Sans`) em `public/assets/fonts/` com preload.
- Open Graph / Twitter Cards paisagem `1200×630` em `public/assets/img/og-card-pt-v2.jpg` e `public/assets/img/og-card-en-v2.jpg`.
- Headers de segurança e cache em `public/_headers`; redirects em `public/_redirects`.
- Checks de qualidade com `astro check`, `html-validate`, `linkinator` e Lighthouse CI.

## Scripts

```bash
npm run dev      # Astro dev server em http://localhost:3838
npm run build    # Gera o site estático em ./dist
npm run preview  # Preview local da pasta ./dist em http://localhost:3838
npm run check    # astro check + astro build + html-validate + linkinator
npm run audit:lhci # Build + Lighthouse CI em /, /en/, /links/, /blog/, /en/blog/
npm run deploy   # Build + npx wrangler deploy (Cloudflare Workers)
```

## Deploy no Cloudflare Workers (Static Assets)

### Via CLI (Wrangler)

```bash
npx wrangler login
npm run build
npx wrangler deploy
```

### Via integração Git no Cloudflare Dashboard

1. Em **Workers & Pages → Create → Workers → Connect to Git**, selecione o repositório `tgmarinho/csm`.
2. Configure:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Node.js version:** `22`
3. Depois do primeiro deploy, vincule o domínio customizado `csmpsicologia.com` em **Settings → Domains & Routes**.

## Estrutura

- `astro.config.mjs`: configuração do Astro (`output: "static"`, `build.format: "preserve"`).
- `wrangler.jsonc`: configuração do Cloudflare Workers com Static Assets (`./dist`).
- `src/layouts/BaseLayout.astro`: layout base com SEO, canonicals, `hreflang`, OG/Twitter `summary_large_image` e JSON-LD.
- `src/components/`: componentes reutilizáveis (`HomePage.astro`, `SiteHeader.astro`, `SiteFooter.astro`, `WhatsAppIcon.astro`).
- `src/data/`: dados factuais PT-BR e EN (`site.ts`, `home.ts`, `blog.ts`, `topics.ts`).
- `src/pages/`: páginas bilíngues (`/`, `/en/`, `/sobre.html`, `/links/`, `/blog/`, `/en/blog/`, `/temas/*.html`, `/en/topics/*.html`, `/404.html`).
- `src/assets/img/`: imagens de origem otimizadas no build pelo Astro.
- `src/styles/`: CSS modular (`site.css` e `links.css`).
- `src/scripts/site.ts`: interações leves (menu mobile, âncoras suaves, GA4 diferido).
- `public/`: arquivos estáticos servidos na raiz (`robots.txt`, `sitemap.xml`, `llms.txt`, `manifest.json`, `favicon.ico`, `_headers`, `_redirects`, fontes `.woff2` e OG cards `1200×630`).

## SEO, AI SEO e Ética

- Uma única tag `h1` por página, `lang="pt-BR"` e `lang="en"`, canonicals e `hreflang` entre PT-BR e EN.
- Open Graph e Twitter Card `summary_large_image` com imagens paisagem `1200×630` (`og-card-pt-v2.jpg` e `og-card-en-v2.jpg`).
- JSON-LD (`WebSite`, `Person`/`Psychologist`, `MedicalBusiness`/`LocalBusiness`, `FAQPage`, `BlogPosting`, `MedicalWebPage`, `BreadcrumbList`).
- Sem promessas de cura, diagnósticos, depoimentos de pacientes ou urgência comercial agressiva.
