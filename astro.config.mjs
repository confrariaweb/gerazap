// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://geralinkzap.com.br',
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
  // O sitemap é gerado por src/pages/sitemap.xml.ts (arquivo único em /sitemap.xml).
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
