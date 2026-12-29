// Embute public/ dentro do Worker (pasta gerado/), então o deploy é um arquivo só,
// sem depender do upload de "assets" do wrangler.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

// Endereço oficial. Se mudar, troque só aqui.
const SITE = 'https://imnotkiq.com.br';
const raiz = dirname(fileURLToPath(import.meta.url)), pub = join(raiz, 'public'), out = join(raiz, 'gerado');
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8' };
google();
rmSync(out, { recursive: true, force: true }); mkdirSync(out);
let imp = '', mapa = '', n = 0;
for (const f of readdirSync(pub, { recursive: true }).map(String).sort()) {
  if (f === '_headers' || statSync(join(pub, f)).isDirectory()) continue;
  const tipo = tipos[extname(f)]; if (!tipo) throw new Error('Tipo desconhecido: ' + f);
  const b = readFileSync(join(pub, f)), tag = createHash('sha256').update(b).digest('hex').slice(0, 16);
  writeFileSync(join(out, `f${n}.bin`), b);
  imp += `import f${n} from './f${n}.bin';\n`;
  mapa += `  ${JSON.stringify(f === 'index.html' ? '/' : '/' + f)}: [f${n}, ${JSON.stringify(tipo)}, '"${tag}"'],\n`; n++;
}
writeFileSync(join(out, 'worker.js'), `${imp}const SITE = ${JSON.stringify(SITE)};
const CASA = new URL(SITE).hostname, REDIRECIONA = ['www.imnotkiq.com.br', 'imnotkiq.okaiquemota.workers.dev'];
const A = {\n${mapa}};
export default { fetch(req) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Método não permitido', { status: 405, headers: { Allow: 'GET, HEAD' } });
  const url = new URL(req.url), p = url.pathname;
  if (url.hostname !== CASA && REDIRECIONA.includes(url.hostname)) return Response.redirect(SITE + p + url.search, 301);
  if (url.protocol === 'http:') { url.protocol = 'https:'; return Response.redirect(url.href, 301); }
  if (p === '/index.html') return Response.redirect(url.origin + '/', 301);
  const a = Object.hasOwn(A, p) ? A[p] : null;
  const h = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin' };
  if (url.origin !== SITE) h['X-Robots-Tag'] = 'noindex'; // prévia fora do Google
  if (!a) return new Response('Página não encontrada', { status: 404, headers: { ...h, 'Content-Type': 'text/plain; charset=utf-8' } });
  h['Content-Type'] = a[1]; h.ETag = a[2];
  h['Cache-Control'] = p.startsWith('/fotos/') ? 'public, max-age=86400' : 'public, max-age=0, must-revalidate';
  if ((req.headers.get('If-None-Match') || '').includes(a[2])) return new Response(null, { status: 304, headers: h });
  return new Response(req.method === 'HEAD' ? null : a[0], { headers: h });
} };
`);
console.log(n + ' arquivos embutidos');

// Google: dados estruturados, endereço oficial, sitemap com as fotos e robots, tudo a partir de eventos.js
function google() {
  const w = {}; vm.runInNewContext(readFileSync(join(pub, 'assets/js/eventos.js'), 'utf8'), { window: w });
  const pessoa = { '@type': 'Person', '@id': SITE + '/#kaique', name: 'Kaique Mota', alternateName: 'imnotkiq', jobTitle: 'Fotografia automotiva', url: SITE + '/', image: SITE + '/fotos/kaique-mota.webp', sameAs: ['https://www.instagram.com/imnotkiq/'], homeLocation: { '@type': 'City', name: 'Ribeirão Preto, SP' } };
  const fotos = w.IMNOTKIQ_FOTOS.map(([src, alt, titulo, carro, evento]) => ({ url: SITE + '/' + src, nome: [titulo, carro, evento].filter(Boolean).join(', '), alt }));
  const grafo = [
    { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'imnotkiq', alternateName: 'imnotkiq, por Kaique Mota', inLanguage: 'pt-BR', publisher: { '@id': pessoa['@id'] } }, pessoa,
    { '@type': 'ProfessionalService', '@id': SITE + '/#servico', name: 'imnotkiq', description: 'Fotografia automotiva: drift, moto e caminhão, em eventos e pra marcas e equipes.', url: SITE + '/', image: SITE + '/assets/img/previa-3.jpg', logo: SITE + '/assets/img/icone-branco-512.png', founder: { '@id': pessoa['@id'] }, address: { '@type': 'PostalAddress', addressLocality: 'Ribeirão Preto', addressRegion: 'SP', addressCountry: 'BR' }, areaServed: ['Ribeirão Preto, SP', 'Franca, SP'], sameAs: pessoa.sameAs },
    ...fotos.map(f => ({ '@type': 'ImageObject', contentUrl: f.url, name: f.nome, caption: f.alt, creator: { '@type': 'Person', name: 'Kaique Mota' }, creditText: 'Kaique Mota (@imnotkiq)', copyrightNotice: '© Kaique Mota', acquireLicensePage: SITE + '/#parcerias' }))];
  const f = join(pub, 'index.html');
  writeFileSync(f, readFileSync(f, 'utf8')
    .replace(/<!-- google -->[^]*<!-- \/google -->/, () => '<!-- google --><script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }).replaceAll('<', '\\u003c') + '</script><!-- /google -->')
    .replace(/(rel="canonical" href=")[^"]*/, '$1' + SITE + '/').replace(/(og:url" content=")[^"]*/, '$1' + SITE + '/').replace(/(og:image" content=")https?:\/\/[^/]+/, '$1' + SITE));
  const x = t => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  writeFileSync(join(pub, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n<url><loc>${SITE}/</loc>\n${fotos.map(i => `<image:image><image:loc>${x(i.url)}</image:loc></image:image>`).join('\n')}\n</url>\n</urlset>\n`);
  writeFileSync(join(pub, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
}
