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
   faq: # opcional; vira a seção "Perguntas frequentes" + JSON-LD FAQPage
     - question: Pergunta que as pessoas buscam no Google?
       answer: Resposta direta, em uma a três frases.
   cta: # opcional; personaliza a chamada para ação do fim do post
     title: Crie seu link do WhatsApp agora
     text: Grátis, sem cadastro e pronto em segundos.
     message: Olá! Vim pelo blog. # já preenche a mensagem no gerador
   draft: false # true = não publica
   ---
   ```

   Textos com `:` seguido de espaço precisam ficar entre aspas simples (`'Título: subtítulo'`).

3. Escreva em Markdown usando `##` para as seções (o sumário é gerado a partir delas).
4. Faça links para o gerador (`/#gerador`) e para 2 a 4 outros posts (`/blog/outro-post/`).
   Todo post deve receber link de pelo menos dois outros posts, para não ficar órfão.

O build falha se faltar algum campo obrigatório ou se a descrição passar de 170 caracteres.
Sitemap, RSS, `llms.txt`, dados estruturados, posts relacionados e a paginação do blog
(12 posts por página, `POSTS_PER_PAGE` em `src/lib/blog.ts`) são atualizados automaticamente.
Todo post termina com a chamada para ação que leva ao gerador.

## Home: guias em destaque, rodapé e redes sociais

Em `src/config/site.ts`:

- `FEATURED_POSTS`: ids dos posts exibidos em "Guias essenciais" na home (na ordem da lista).
- `FOOTER_GUIDES`: guias linkados no rodapé de todas as páginas.
- `SITE.social`: URLs dos perfis oficiais da marca. Quando preenchido, entra no JSON-LD
  `Organization` como `sameAs`.

O gerador (`src/components/Gerador.astro`) também cria o QR Code do link no navegador. A biblioteca
`qrcode-generator` só é baixada quando a pessoa clica em "Gerar QR Code".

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
