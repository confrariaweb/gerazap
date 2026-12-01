import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Quantidade de posts por página na listagem do blog. */
export const POSTS_PER_PAGE = 12;

/** Posts publicados (sem rascunhos), do mais recente para o mais antigo. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort(
    (a, b) =>
      b.data.pubDate.valueOf() - a.data.pubDate.valueOf() ||
      a.data.title.localeCompare(b.data.title, 'pt-BR'),
  );
}

export function postUrl(post: Post): string {
  return `/blog/${post.id}/`;
}

/** URL de uma página da listagem: a 1ª é /blog/, as demais /blog/2/, /blog/3/... */
export function blogPageUrl(page: number): string {
  return page <= 1 ? '/blog/' : `/blog/${page}/`;
}

export function totalBlogPages(totalPosts: number): number {
  return Math.max(1, Math.ceil(totalPosts / POSTS_PER_PAGE));
}

/** Monta a URL do gerador com a mensagem já preenchida (ex.: /?msg=Olá#gerador). */
export function geradorUrl(message?: string): string {
  return message ? `/?msg=${encodeURIComponent(message)}#gerador` : '/#gerador';
}

export function countWords(text = ''): number {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`\[\]()!|-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
}

/** Tempo de leitura estimado, considerando ~200 palavras por minuto. */
export function readingTime(words: number): number {
  return Math.max(1, Math.round(words / 200));
}

const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

/** Posts relacionados: prioriza os que têm mais tags em comum. */
export function relatedPosts(current: Post, all: Post[], limit = 3): Post[] {
  const tags = new Set(current.data.tags);
  return all
    .filter((p) => p.id !== current.id)
    .map((p) => ({ p, score: p.data.tags.filter((t) => tags.has(t)).length }))
    .sort((a, b) => b.score - a.score || b.p.data.pubDate.valueOf() - a.p.data.pubDate.valueOf())
    .slice(0, limit)
    .map(({ p }) => p);
}
