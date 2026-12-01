/**
 * Gera favicon, ícones do PWA e a imagem padrão de compartilhamento (Open Graph)
 * em /public a partir de SVGs desenhados aqui.
 *
 * Uso: npm run imagens
 * Rode de novo só se mudar o desenho. Os arquivos gerados ficam versionados no Git.
 */
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { faComment, faLink } from '@fortawesome/free-solid-svg-icons';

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

console.log('Imagens geradas em public/');
