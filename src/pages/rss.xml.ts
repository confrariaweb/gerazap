import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { getPublishedPosts, postUrl } from '../lib/blog';

/** Feed RSS do blog: ajuda agregadores e acelera a descoberta de posts novos. */
export const GET: APIRoute = async ({ site }) => {
  const posts = await getPublishedPosts();
  return rss({
    title: `${SITE.name} - Blog`,
    description: 'Dicas práticas para usar o link do WhatsApp e vender mais pelo Zap.',
    site: site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postUrl(post),
      categories: post.data.tags,
      author: `${SITE.email} (${post.data.author ?? SITE.defaultAuthor})`,
    })),
    customData: `<language>pt-br</language>`,
  });
};
