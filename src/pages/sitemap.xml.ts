import type { APIRoute } from 'astro';
import { getPublishedPosts, postUrl } from '../lib/blog';

/**
 * Sitemap em /sitemap.xml, gerado no build.
 * - Páginas fixas: todo arquivo .astro em src/pages (exceto 404 e rotas dinâmicas).
 * - Posts: todos os publicados, com <lastmod> = updatedDate ou pubDate.
 * Páginas novas entram automaticamente; não é preciso editar este arquivo.
 */
const pageFiles = Object.keys(import.meta.glob('./**/*.astro'));

function fileToPath(file: string): string {
  const path = file
    .replace(/^\./, '')
    .replace(/\.astro$/, '')
    .replace(/\/index$/, '');
  return `${path}/`;
}

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPublishedPosts();
  const postDate = (p: (typeof posts)[number]) => p.data.updatedDate ?? p.data.pubDate;
  const newestPost = posts.length
    ? new Date(Math.max(...posts.map((p) => postDate(p).valueOf())))
    : undefined;

  const entries: { path: string; lastmod?: Date }[] = [
    ...pageFiles
      .filter((f) => !f.includes('[') && !/\/404\.astro$/.test(f))
      .map((f) => {
        const path = fileToPath(f);
        // A listagem do blog muda sempre que um post é publicado ou atualizado.
        return { path, lastmod: path === '/blog/' ? newestPost : undefined };
      }),
    ...posts.map((p) => ({ path: postUrl(p), lastmod: postDate(p) })),
  ].sort((a, b) => a.path.localeCompare(b.path));

  const urls = entries
    .map(({ path, lastmod }) => {
      const loc = escapeXml(new URL(path, site).href);
      return lastmod
        ? `  <url><loc>${loc}</loc><lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod></url>`
        : `  <url><loc>${loc}</loc></url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
