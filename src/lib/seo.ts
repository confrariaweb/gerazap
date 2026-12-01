import { SITE } from '../config/site';

/** Converte um caminho relativo em URL absoluta do site. */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE.url).toString();
}

/** Monta o <title> final: a home usa o título cheio; as demais recebem o sufixo do site. */
export function buildTitle(title?: string): string {
  if (!title) return SITE.defaultTitle;
  return title.endsWith(SITE.titleSuffix) || title === SITE.defaultTitle
    ? title
    : `${title}${SITE.titleSuffix}`;
}

/* ------------------------------------------------------------------ */
/* Dados estruturados (schema.org / JSON-LD)                          */
/* ------------------------------------------------------------------ */

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/icon-512.png'),
      width: 512,
      height: 512,
    },
    email: SITE.email,
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    inLanguage: SITE.locale,
    publisher: { '@id': ORG_ID },
  };
}

export function webApplicationSchema() {
  return {
    '@type': 'WebApplication',
    name: 'Gerador de Link para WhatsApp',
    url: `${SITE.url}/`,
    description:
      'Ferramenta online e gratuita para criar links diretos para o WhatsApp com mensagens personalizadas.',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'All',
    browserRequirements: 'Requer JavaScript',
    inLanguage: SITE.locale,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
    publisher: { '@id': ORG_ID },
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** FAQ: o conteúdo precisa ser o mesmo que aparece visível na página. */
export function faqSchema(items: readonly FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export interface Crumb {
  name: string;
  href: string;
}

export function breadcrumbSchema(crumbs: readonly Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.href),
    })),
  };
}

export function blogPostingSchema(post: {
  title: string;
  description: string;
  url: string;
  image: string;
  pubDate: Date;
  updatedDate?: Date;
  author: string;
  wordCount: number;
  tags: readonly string[];
}) {
  return {
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url: absoluteUrl(post.url),
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(post.url) },
    image: absoluteUrl(post.image),
    datePublished: post.pubDate.toISOString(),
    dateModified: (post.updatedDate ?? post.pubDate).toISOString(),
    author: { '@type': 'Organization', name: post.author, url: absoluteUrl('/sobre/') },
    publisher: { '@id': ORG_ID },
    inLanguage: SITE.locale,
    wordCount: post.wordCount,
    keywords: post.tags.join(', ') || undefined,
  };
}
