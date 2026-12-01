import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { getPublishedPosts, postUrl } from '../lib/blog';

/**
 * llms.txt (https://llmstxt.org): resumo do site em Markdown para assistentes de IA
 * (ChatGPT, Claude, Perplexity...) entenderem e citarem o conteúdo.
 */
export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const posts = await getPublishedPosts();

  const body = `# ${SITE.name}

> Ferramenta online e gratuita para criar links diretos para o WhatsApp (formato wa.me) com mensagem personalizada. Sem cadastro; o número e a mensagem são processados no navegador e não são armazenados.

O link gerado segue o formato \`https://wa.me/55DDDNUMERO?text=MENSAGEM\`, com a mensagem codificada para URL.

## Ferramenta

- [Gerador de link para WhatsApp](${url('/')}): cria o link a partir do número com DDD e de uma mensagem opcional.

## Blog

${posts.map((p) => `- [${p.data.title}](${url(postUrl(p))}): ${p.data.description}`).join('\n')}

## Institucional

- [Sobre](${url('/sobre/')})
- [Contato](${url('/contato/')})
- [Política de Privacidade](${url('/privacidade/')})
- [Termos de Uso](${url('/termos/')})
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
