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
    /**
     * Perguntas frequentes do post: aparecem no fim do artigo e geram o JSON-LD FAQPage.
     * Use perguntas que as pessoas realmente buscam no Google.
     */
    faq: z
      .array(z.object({ question: z.string().min(10), answer: z.string().min(20) }))
      .default([]),
    /**
     * Chamada para ação do fim do post (opcional; há um texto padrão).
     * `message` já preenche a mensagem no gerador quando a pessoa clica.
     */
    cta: z
      .object({
        title: z.string().max(80).optional(),
        text: z.string().max(160).optional(),
        message: z.string().max(200).optional(),
      })
      .optional(),
    /** Rascunhos não são publicados, nem entram no sitemap/RSS. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
