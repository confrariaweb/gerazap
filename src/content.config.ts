import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Artigos do blog: cada arquivo .md/.mdx em src/content/blog/ vira /blog/<nome-do-arquivo>/.
 * O nome do arquivo é a URL, então use palavras-chave, minúsculas e hífens.
 * O build falha se algum campo obrigatório faltar ou estiver fora do limite.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    /** Título exibido na página (H1). Ideal: até ~60 caracteres. */
    title: z.string().max(100),
    /** Título alternativo só para o <title>/Google, quando o H1 for longo. */
    seoTitle: z.string().max(70).optional(),
    /** Resumo para o Google e redes sociais. Ideal: 120 a 160 caracteres. */
    description: z.string().min(50).max(170),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().optional(),
    /** Imagem de compartilhamento (1200x630) em /public. Se omitida, usa a padrão. */
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    /** Rascunhos não são publicados, nem entram no sitemap/RSS. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
