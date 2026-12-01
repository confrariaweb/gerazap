/**
 * Configuração central do site.
 * Tudo que aparece em várias páginas (nome, URL, IDs de analytics, contato)
 * fica aqui para ser alterado em um único lugar.
 */
export const SITE = {
  name: 'GeraZap',
  /** URL de produção, sem barra no final. Deve bater com `site` em astro.config.mjs. */
  url: 'https://geralinkzap.com.br',
  locale: 'pt-BR',
  ogLocale: 'pt_BR',

  /** Título usado na home e como fallback. */
  defaultTitle: 'Gerador de Link para WhatsApp - Crie seu Link Direto Grátis',
  /** Sufixo aplicado aos títulos das demais páginas: "Título | GeraZap". */
  titleSuffix: ' | GeraZap',
  defaultDescription:
    'Use nosso Gerador de Link de WhatsApp para criar links diretos com mensagem personalizada. Ideal para a Bio do Instagram, Facebook e Vendas. 100% Grátis!',

  /** Imagem padrão de compartilhamento (1200x630), dentro de /public. */
  defaultOgImage: '/og-default.png',
  defaultOgImageAlt: 'GeraZap - Gerador de link para WhatsApp grátis',

  themeColor: '#128C7E',

  /** Autor padrão dos artigos do blog. */
  defaultAuthor: 'Equipe GeraZap',

  /**
   * E-mail de contato exibido em /contato/ e na política de privacidade.
   * ATENÇÃO: confirme que esta caixa existe antes de publicar.
   */
  email: 'contato@geralinkzap.com.br',

  analytics: {
    /** Google Analytics 4 */
    gaId: 'G-D9153GV9J4',
    /** Google AdSense (o mesmo ID vai em public/ads.txt, sem o prefixo "ca-") */
    adsenseClient: 'ca-pub-9822083877980619',
    /**
     * Cloudflare Web Analytics. Se no painel da Cloudflare a injeção automática
     * estiver ativa para este domínio, troque por `null` para não contar visitas em dobro.
     */
    cloudflareBeaconToken: 'c9595abedfe04ee3a481da6b41a8806c' as string | null,
  },

  /**
   * Blocos de anúncio manuais do AdSense (o número do `data-ad-slot`).
   * Crie em AdSense > Anúncios > Por bloco de anúncios > Anúncios de display (responsivo).
   * Posições vazias usam o `padrao`; se o `padrao` também estiver vazio, nada é exibido
   * (os Anúncios automáticos continuam funcionando normalmente).
   */
  adSlots: {
    padrao: '',
    homeMeio: '',
    homeFim: '',
    blogLista: '',
    postTopo: '',
    postMeio: '',
    postFim: '',
  } as Record<AdPosition, string>,
} as const;

export type AdPosition =
  | 'padrao'
  | 'homeMeio'
  | 'homeFim'
  | 'blogLista'
  | 'postTopo'
  | 'postMeio'
  | 'postFim';

/** Links principais (menu do topo). */
export const NAV_LINKS = [
  { href: '/', label: 'Gerador' },
  { href: '/blog/', label: 'Blog' },
  { href: '/sobre/', label: 'Sobre' },
] as const;

/** Links do rodapé. */
export const FOOTER_LINKS = [
  { href: '/blog/', label: 'Blog' },
  { href: '/sobre/', label: 'Sobre' },
  { href: '/contato/', label: 'Contato' },
  { href: '/privacidade/', label: 'Privacidade' },
  { href: '/termos/', label: 'Termos de Uso' },
] as const;
