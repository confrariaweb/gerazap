/**
 * Gera favicon, ícones do PWA e a imagem padrão de compartilhamento (Open Graph)
 * em /public a partir de SVGs desenhados aqui.
 *
 * Uso: npm run imagens
 * Rode de novo só se mudar o desenho. Os arquivos gerados ficam versionados no Git.
 */
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { faComment, faLink, faArrowRight, faRobot, faUsers, faClock, faHeadset, faCheck } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import qrcode from 'qrcode-generator';
import { mkdir } from 'node:fs/promises';

const OUT = new URL('../public/', import.meta.url);
const GREEN = '#128C7E';
const GREEN_DARK = '#075E54';
const GREEN_LIGHT = '#25D366';

const [cw, ch, , , commentPath] = faComment.icon;
const [lw, lh, , , linkPath] = faLink.icon;

/** Ícone: quadrado verde arredondado com balão de conversa e um elo de link. */
function iconSvg({ size = 512, radius = 112, padding = 0.18 } = {}) {
  const inner = size * (1 - padding * 2);
  const bubbleScale = inner / Math.max(cw, ch);
  const bx = (size - cw * bubbleScale) / 2;
  const by = (size - ch * bubbleScale) / 2;
  const linkSize = inner * 0.5;
  const linkScale = linkSize / Math.max(lw, lh);
  const lx = (size - lw * linkScale) / 2;
  const ly = by + (ch * bubbleScale * 0.46 - (lh * linkScale) / 2);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <rect width="${size}" height="${size}" rx="${radius}" fill="${GREEN}"/>
  <path transform="translate(${bx} ${by}) scale(${bubbleScale})" d="${commentPath}" fill="#fff"/>
  <path transform="translate(${lx} ${ly}) scale(${linkScale})" d="${linkPath}" fill="${GREEN}"/>
</svg>`;
}

/** Imagem de compartilhamento 1200x630. */
function ogSvg() {
  const font = `font-family="Inter, 'DejaVu Sans', 'Liberation Sans', Arial, sans-serif"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${GREEN}"/>
      <stop offset="1" stop-color="${GREEN_DARK}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1080" cy="80" r="220" fill="${GREEN_LIGHT}" opacity="0.12"/>
  <circle cx="1130" cy="600" r="160" fill="#fff" opacity="0.06"/>

  <g transform="translate(80 80)">${iconSvg({ size: 96, radius: 22 }).replace(/<\/?svg[^>]*>/g, '')}</g>
  <text x="196" y="143" ${font} font-size="44" font-weight="700" fill="#fff">GeraZap</text>

  <text ${font} font-weight="800" fill="#fff" font-size="68">
    <tspan x="80" y="300">Gerador de Link</tspan>
    <tspan x="80" y="385">para WhatsApp</tspan>
  </text>
  <text x="80" y="455" ${font} font-size="30" fill="#fff" opacity="0.9">Link direto com mensagem pronta. Grátis e sem cadastro.</text>

  <rect x="80" y="505" width="470" height="64" rx="32" fill="#fff"/>
  <text x="315" y="547" ${font} font-size="28" font-weight="700" fill="${GREEN_DARK}" text-anchor="middle">geralinkzap.com.br</text>
</svg>`;
}

/** Monta um .ico contendo um único PNG (formato aceito por todos os navegadores atuais). */
function pngToIco(png, size) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0);
  entry.writeUInt8(size >= 256 ? 0 : size, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(6 + 16, 12);
  return Buffer.concat([header, entry, png]);
}

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

const icon = iconSvg();
// Versão "maskable": fundo sem cantos arredondados e com mais respiro (Android recorta o ícone).
const maskable = iconSvg({ radius: 0, padding: 0.26 });

await writeFile(new URL('favicon.svg', OUT), icon);
await writeFile(new URL('favicon.ico', OUT), pngToIco(await png(icon, 32), 32));
await writeFile(new URL('apple-touch-icon.png', OUT), await png(iconSvg({ radius: 0 }), 180));
await writeFile(new URL('icon-192.png', OUT), await png(icon, 192));
await writeFile(new URL('icon-512.png', OUT), await png(icon, 512));
await writeFile(new URL('icon-512-maskable.png', OUT), await png(maskable, 512));
await writeFile(
  new URL('og-default.png', OUT),
  await sharp(Buffer.from(ogSvg())).png({ compressionLevel: 9 }).toBuffer(),
);

/**
 * Ilustração da home: link wa.me -> QR Code -> conversa no WhatsApp com a mensagem pronta.
 * Também é usada como `screenshot` do WebApplication no JSON-LD.
 */
function heroSvg() {
  const font = `font-family="Inter, 'DejaVu Sans', 'Liberation Sans', Arial, sans-serif"`;
  const link = 'https://wa.me/5511999999999?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento';

  // QR Code real do link de exemplo
  const qr = qrcode(0, 'M');
  qr.addData(link);
  qr.make();
  const n = qr.getModuleCount();
  const qrSize = 230;
  const cell = qrSize / n;
  let qrRects = '';
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      if (qr.isDark(r, c))
        qrRects += `<rect x="${(c * cell).toFixed(2)}" y="${(r * cell).toFixed(2)}" width="${(cell + 0.3).toFixed(2)}" height="${(cell + 0.3).toFixed(2)}"/>`;

  const icon = (def, x, y, size, fill) => {
    const [w, h, , , d] = def.icon;
    const k = size / Math.max(w, h);
    return `<path transform="translate(${x} ${y}) scale(${k})" d="${d}" fill="${fill}"/>`;
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
  <rect width="1200" height="675" fill="#f0faf7"/>
  <circle cx="1120" cy="70" r="180" fill="${GREEN_LIGHT}" opacity="0.10"/>
  <circle cx="60" cy="640" r="150" fill="${GREEN}" opacity="0.08"/>

  <!-- 1. Link -->
  <g transform="translate(50 200)">
    <text x="0" y="0" ${font} font-size="22" font-weight="700" fill="${GREEN_DARK}">1. Seu link</text>
    <rect x="0" y="24" width="330" height="190" rx="22" fill="#fff" stroke="#d7ebe5" stroke-width="2"/>
    ${icon(faLink, 24, 48, 34, GREEN)}
    <text x="24" y="122" ${font} font-size="19" font-weight="700" fill="#1f2937">wa.me/5511999999999</text>
    <text x="24" y="152" ${font} font-size="16" fill="#6b7280">?text=Olá! Quero um</text>
    <text x="24" y="176" ${font} font-size="16" fill="#6b7280">orçamento</text>
  </g>

  ${icon(faArrowRight, 400, 290, 40, '#9ca3af')}

  <!-- 2. QR Code -->
  <g transform="translate(465 200)">
    <text x="0" y="0" ${font} font-size="22" font-weight="700" fill="${GREEN_DARK}">2. QR Code</text>
    <rect x="0" y="24" width="270" height="270" rx="22" fill="#fff" stroke="#d7ebe5" stroke-width="2"/>
    <g transform="translate(20 44)" fill="#111827">${qrRects}</g>
  </g>

  ${icon(faArrowRight, 755, 290, 40, '#9ca3af')}

  <!-- 3. Conversa -->
  <g transform="translate(820 70)">
    <text x="0" y="0" ${font} font-size="22" font-weight="700" fill="${GREEN_DARK}">3. Conversa aberta</text>
    <rect x="0" y="24" width="330" height="560" rx="40" fill="#111827"/>
    <rect x="12" y="36" width="306" height="536" rx="30" fill="#efeae2"/>
    <path d="M12 66 a30 30 0 0 1 30 -30 h246 a30 30 0 0 1 30 30 v52 h-306 z" fill="${GREEN_DARK}"/>
    <circle cx="52" cy="92" r="18" fill="#fff" opacity="0.9"/>
    ${icon(faWhatsapp, 41, 81, 22, GREEN_DARK)}
    <text x="82" y="88" ${font} font-size="17" font-weight="700" fill="#fff">Sua Loja</text>
    <text x="82" y="108" ${font} font-size="13" fill="#d1fae5">online</text>
    <rect x="64" y="440" width="202" height="40" rx="12" fill="#fff" opacity="0.85"/>
    <text x="165" y="466" ${font} font-size="14" fill="#4b5563" text-anchor="middle">Mensagem já escrita ↓</text>
    <rect x="24" y="512" width="236" height="44" rx="22" fill="#fff" stroke="${GREEN}" stroke-width="2"/>
    <text x="40" y="540" ${font} font-size="15" fill="#111827">Olá! Quero um orçamento.</text>
    <circle cx="284" cy="534" r="22" fill="${GREEN}"/>
    ${icon(faArrowRight, 273, 523, 22, '#fff')}
  </g>

  <text x="50" y="560" ${font} font-size="30" font-weight="800" fill="#1f2937">Link do WhatsApp com mensagem pronta</text>
  <text x="50" y="600" ${font} font-size="22" fill="#4b5563">Gere o link e o QR Code grátis em geralinkzap.com.br</text>
</svg>`;
}

await mkdir(new URL('img/', OUT), { recursive: true });
await writeFile(
  new URL('img/gerador-link-whatsapp.webp', OUT),
  await sharp(Buffer.from(heroSvg())).webp({ quality: 86 }).toBuffer(),
);

/**
 * Banner vertical (anúncio da casa) da Atendus para a lateral da home: 760x950 (exibido em ~380x475).
 * Textos baseados no que o site da Atendus afirma em 01/12/2026 (automação com IA 24h,
 * multi-atendentes, transferência humana). Não citar API oficial (está "em breve") nem
 * "grátis" (a Atendus não tem plano gratuito, confirmado pelo dono em 01/12/2026).
 */
function bannerAtendusSvg() {
  const font = `font-family="Inter, 'DejaVu Sans', 'Liberation Sans', Arial, sans-serif"`;
  const icon = (def, x, y, size, fill) => {
    const [w, h, , , d] = def.icon;
    const k = size / Math.max(w, h);
    return `<path transform="translate(${x} ${y}) scale(${k})" d="${d}" fill="${fill}"/>`;
  };
  const item = (def, y, title, text) => `
    <g transform="translate(56 ${y})">
      <rect width="64" height="64" rx="18" fill="#ffffff" opacity="0.12"/>
      ${icon(def, 16, 16, 32, '#a5f3fc')}
      <text x="88" y="27" ${font} font-size="27" font-weight="700" fill="#ffffff">${title}</text>
      <text x="88" y="58" ${font} font-size="22" fill="#c7d2fe">${text}</text>
    </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="950" viewBox="0 0 760 950">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1e1b4b"/>
      <stop offset="1" stop-color="#3730a3"/>
    </linearGradient>
    <linearGradient id="btn" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#22d3ee"/>
      <stop offset="1" stop-color="#34d399"/>
    </linearGradient>
  </defs>
  <rect width="760" height="950" fill="url(#bg)"/>  <!-- cantos arredondados via CSS -->
  <circle cx="700" cy="70" r="190" fill="#6366f1" opacity="0.35"/>
  <circle cx="40" cy="900" r="170" fill="#22d3ee" opacity="0.12"/>

  <!-- Marca -->
  <g transform="translate(56 56)">
    <rect width="60" height="60" rx="14" fill="#ffffff"/>
    <text x="30" y="43" ${font} font-size="38" font-weight="800" fill="#3730a3" text-anchor="middle">A</text>
    <text x="78" y="42" ${font} font-size="34" font-weight="800" fill="#ffffff">Atendus</text>
  </g>

  <!-- Chamada -->
  <text ${font} font-weight="800" fill="#ffffff" font-size="60">
    <tspan x="56" y="215">Automatize</tspan>
    <tspan x="56" y="285">seu WhatsApp</tspan>
    <tspan x="56" y="355" fill="#67e8f9">com IA</tspan>
  </text>
  <text ${font} font-size="25" fill="#e0e7ff">
    <tspan x="56" y="415">Um agente de IA responde seus</tspan>
    <tspan x="56" y="449">clientes 24 horas por dia.</tspan>
  </text>

  ${item(faClock, 492, 'Atendimento 24/7', 'Respostas automáticas na hora')}
  ${item(faUsers, 584, 'Multi-atendentes', 'Sua equipe no mesmo inbox')}
  ${item(faHeadset, 676, 'Transferência humana', 'IA e equipe juntas, sem atrito')}

  <!-- Botão -->
  <rect x="56" y="796" width="648" height="92" rx="46" fill="url(#btn)"/>
  <text x="360" y="855" ${font} font-size="34" font-weight="800" fill="#0f172a" text-anchor="middle">Automatize agora →</text>
</svg>`;
}

await writeFile(
  new URL('img/banner-atendus-automatizar-whatsapp.webp', OUT),
  await sharp(Buffer.from(bannerAtendusSvg())).webp({ quality: 88 }).toBuffer(),
);

console.log('Imagens geradas em public/');
