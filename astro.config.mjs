// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readdirSync, readFileSync } from 'node:fs';

const SITE_URL = 'https://geralinkzap.com.br';

/**
 * Lê a data de atualização (ou publicação) de cada post para preencher o
 * <lastmod> do sitemap. O Google usa o lastmod quando ele é consistente e real.
 */
function blogLastmod() {
  const dir = new URL('./src/content/blog/', import.meta.url);
  /** @type {Record<string, string>} */
  const map = {};
  for (const file of readdirSync(dir)) {
    if (!/\.mdx?$/.test(file)) continue;
    const src = readFileSync(new URL(file, dir), 'utf8');
    const fm = src.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
    if (/^draft:\s*true/m.test(fm)) continue;
    const date =
      fm.match(/^updatedDate:\s*['"]?([\d-]+)/m)?.[1] ?? fm.match(/^pubDate:\s*['"]?([\d-]+)/m)?.[1];
    if (date) map[`${SITE_URL}/blog/${file.replace(/\.mdx?$/, '')}/`] = new Date(date).toISOString();
  }
  return map;
}
const lastmodByUrl = blogLastmod();

export default defineConfig({
  site: SITE_URL,
  // URLs sempre terminando em "/" (ex.: /blog/meu-post/), igual ao que o Worker serve.
  trailingSlash: 'always',
  // Compacta o HTML sem perder espaços entre texto e tags (o padrão do Astro 7, 'jsx',
  // apaga o espaço quando o texto quebra de linha antes de um <strong>, <a> etc.).
  compressHTML: true,
  build: {
    format: 'directory',
    // CSS pequeno vai inline no HTML: evita uma requisição bloqueante.
    inlineStylesheets: 'auto',
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const lastmod = lastmodByUrl[item.url];
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
