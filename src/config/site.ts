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
  defaultTitle: 'Gerador de Link para WhatsApp com Mensagem Grátis | GeraZap',
  /** Sufixo aplicado aos títulos das demais páginas: "Título | GeraZap". */
  titleSuffix: ' | GeraZap',
  defaultDescription:
    'Crie seu link do WhatsApp com mensagem pronta e QR Code em segundos. Grátis e sem cadastro: ideal para bio do Instagram, site, anúncios e vendas.',

  /** Imagem padrão de compartilhamento (1200x630), dentro de /public. */
  defaultOgImage: '/og-default.png',
  defaultOgImageAlt: 'GeraZap - Gerador de link para WhatsApp grátis',

  themeColor: '#128C7E',

  /**
   * Perfis oficiais da marca em redes sociais (URLs completas).
   * Entram no JSON-LD Organization como `sameAs`, o que ajuda o Google a reconhecer a marca.
   * Vazio = o campo não é publicado.
   */
  social: [] as string[],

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

/**
 * Guias em destaque (ids = nomes dos arquivos em src/content/blog/).
 * Aparecem na seção "Guias essenciais" da home, na ordem desta lista.
 */
export const FEATURED_POSTS = [
  'como-criar-link-do-whatsapp',
  'qr-code-do-whatsapp',
  'mensagens-prontas-para-whatsapp',
  'como-colocar-link-do-whatsapp-na-bio-do-instagram',
  'whatsapp-business-ou-whatsapp-comum',
  'como-vender-pelo-whatsapp',
] as const;

/**
 * Banners de publicidade próprios (venda direta, fora do AdSense).
 * - `href` já leva UTMs para o anunciante medir no Google Analytics dele.
 * - No nosso GA4, as impressões e os cliques são medidos com os eventos
 *   `view_promotion` e `select_promotion` (promotion_id = `id`, creative_slot = chave do banner).
 * - Para trocar o anunciante, gere a nova imagem (scripts/gerar-imagens.mjs) e altere aqui.
 */
export const PROMO_BANNERS = {
  homeLateral: {
    id: 'atendus-automatizar-whatsapp',
    advertiser: 'Atendus',
    href: 'https://atendus.com.br/?utm_source=geralinkzap&utm_medium=banner&utm_campaign=automatizar-whatsapp&utm_content=home-lateral-v1',
    image: '/img/banner-atendus-automatizar-whatsapp.webp',
    width: 760,
    height: 950,
    alt: 'Atendus: automatize seu WhatsApp com IA. Atendimento 24/7, multi-atendentes e transferência humana.',
  },
} as const;

export type PromoSlot = keyof typeof PROMO_BANNERS;

/** Guias principais linkados no rodapé de todas as páginas. */
export const FOOTER_GUIDES = [
  { href: '/blog/como-criar-link-do-whatsapp/', label: 'Como criar link do WhatsApp' },
  { href: '/blog/qr-code-do-whatsapp/', label: 'QR Code do WhatsApp' },
  { href: '/blog/mensagens-prontas-para-whatsapp/', label: 'Mensagens prontas' },
  { href: '/blog/botao-do-whatsapp-no-site/', label: 'Botão do WhatsApp no site' },
  { href: '/blog/link-do-whatsapp-nao-funciona/', label: 'Link do WhatsApp não funciona' },
] as const;

/** Links do rodapé. */
export const FOOTER_LINKS = [
  { href: '/blog/', label: 'Blog' },
  { href: '/sobre/', label: 'Sobre' },
  { href: '/contato/', label: 'Contato' },
  { href: '/privacidade/', label: 'Privacidade' },
  { href: '/termos/', label: 'Termos de Uso' },
] as const;
