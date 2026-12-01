# GeraZap

Gerador gratuito de links para WhatsApp (`wa.me`) com blog de conteúdo, em produção em
[geralinkzap.com.br](https://geralinkzap.com.br/).

Site estático feito com [Astro](https://astro.build) e Tailwind CSS, servido por um
Cloudflare Worker (Static Assets).

## Comandos

| Comando           | O que faz                                                         |
| ----------------- | ----------------------------------------------------------------- |
| `npm install`     | Instala as dependências                                           |
| `npm run dev`     | Servidor local em `http://localhost:4321` com recarga automática  |
| `npm run build`   | Checa os tipos e gera o site em `dist/`                           |
| `npm run preview` | Gera e serve `dist/` com o Wrangler, igual à Cloudflare           |
| `npm run imagens` | Regenera favicon, ícones e a imagem de compartilhamento (`public/`) |

Requer Node.js 22.23.4 ou superior (o arquivo `.node-version` fixa a versão 24).

## Deploy

O deploy é automático: cada push na branch `main` dispara o **Workers Builds** da Cloudflare.
Configuração no painel (Workers & Pages > Worker > Settings > Build):

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`

O `wrangler.jsonc` publica a pasta `dist/` como arquivos estáticos. O campo `name` precisa ser
igual ao nome do Worker na Cloudflare.

## Escrevendo um post

1. Crie `src/content/blog/<url-do-post>.md`. O nome do arquivo vira a URL
   (`/blog/<url-do-post>/`), então use palavras-chave, minúsculas e hífens.
2. Comece com o cabeçalho:

   ```yaml
   ---
   title: Título do post (H1)
   seoTitle: Título para o Google, até ~60 caracteres (opcional)
   description: Resumo de 120 a 160 caracteres que aparece no Google.
   pubDate: 2026-12-01
   updatedDate: 2026-12-15 # opcional; atualiza o lastmod do sitemap
   tags: [instagram, vendas]
   image: /blog/minha-imagem.png # opcional, 1200x630 em public/
   draft: false # true = não publica
   ---
   ```

3. Escreva em Markdown usando `##` para as seções (o sumário é gerado a partir delas).
4. Faça links para o gerador (`/#gerador`) e para outros posts (`/blog/outro-post/`).

O build falha se faltar algum campo obrigatório. Sitemap, RSS, `llms.txt`, dados estruturados e
posts relacionados são atualizados automaticamente.

## Anúncios (AdSense)

- O script do AdSense é carregado em todas as páginas (exceto a 404) pelo `BaseLayout`. Com os
  **Anúncios automáticos** ligados no painel do AdSense, o Google posiciona anúncios sozinho.
- Também há blocos manuais em posições fixas (meio e fim da home, lista do blog, topo, meio e fim
  dos posts). Para ativá-los, crie blocos de display responsivos no AdSense e cole o número do
  `data-ad-slot` em `adSlots`, em `src/config/site.ts` (pode usar só o `padrao` para todos).
- Sem ID configurado, o bloco não aparece em produção. No `npm run dev` ele aparece como um
  retângulo tracejado amarelo, para visualizar a posição.

## Estrutura

```
src/
  config/site.ts        Nome, URL, e-mail e IDs de Analytics/AdSense
  content/blog/         Posts em Markdown
  content.config.ts     Campos obrigatórios dos posts
  components/           Gerador, SEO, JSON-LD, Header, Footer, ícones...
  layouts/              BaseLayout (todas as páginas) e PageLayout (páginas de texto)
  lib/                  Funções de SEO (schema.org) e do blog
  pages/                Rotas (cada arquivo vira uma URL)
public/                 Arquivos servidos como estão (ícones, ads.txt, _headers...)
scripts/                Geração de imagens
```

## SEO incluído

- `<title>`, description, canonical, Open Graph e Twitter Card em todas as páginas
- Dados estruturados: WebSite, Organization, WebApplication, FAQPage, BlogPosting,
  BreadcrumbList e CollectionPage
- `sitemap.xml` (com `lastmod` dos posts), `robots.txt`, `rss.xml` e `llms.txt`
- `ads.txt` do AdSense
- Página 404 com `noindex` e status HTTP 404
- `_redirects`: endereços antigos do sitemap redirecionam para `/sitemap.xml`
- `_headers`: cache longo para os arquivos com hash e cabeçalhos de segurança
- Ícones SVG inline (sem Font Awesome no navegador), fonte Inter hospedada no próprio site e
  CSS gerado no build (sem Tailwind via CDN)
