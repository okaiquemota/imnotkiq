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
// Página em inglês (public/en/index.html): sai de index.html com estes textos trocados.
// O que o JavaScript escreve (fotos, eventos, botões) está em public/assets/js/ingles.js.
const INGLES = [
  ['<html lang="pt-BR">', '<html lang="en">'],
  ['imnotkiq | Fotografia automotiva em Ribeirão Preto', 'imnotkiq | Automotive photography in Brazil'],
  ['Fotografia de drift, moto e caminhão por Kaique Mota, em Ribeirão Preto. Fotos do Ultimate Drift e da Race 100-200. Parcerias com marcas, equipes e eventos.', 'Drift, motorcycle and truck photography by Kaique Mota, based in Ribeirão Preto, Brazil. Photos from Ultimate Drift and Race 100-200. Partnerships with brands, teams and events.'],
  ['content="pt_BR"', 'content="§"'], ['content="en_US"', 'content="pt_BR"'], ['content="§"', 'content="en_US"'],
  ['Fileiras de fotos de drift: BMW M2, BMW E36, Ford Mustang, Nissan Silvia e caminhão na pista, com o nome IMNOTKIQ', 'Rows of drift photos: BMW M2, BMW E36, Ford Mustang, Nissan Silvia and a truck on track, with the name IMNOTKIQ'],
  ['Fileiras de fotos de drift: BMW M2, BMW E36, Ford Mustang, Nissan Silvia e caminhão na pista', 'Rows of drift photos: BMW M2, BMW E36, Ford Mustang, Nissan Silvia and a truck on track'],
  ['Pular para o conteúdo', 'Skip to content'], ['imnotkiq, início', 'imnotkiq, home'], ['aria-label="Idioma"', 'aria-label="Language"'],
  ['<a href="./" hreflang="pt-BR" lang="pt-BR" aria-label="PT, português" aria-current="true">', '<a href="../" hreflang="pt-BR" lang="pt-BR" aria-label="PT, português">'],
  ['<a href="en/" hreflang="en" lang="en" aria-label="EN, English">', '<a href="./" hreflang="en" lang="en" aria-label="EN, English" aria-current="true">'],
  ['<p>Fotografia automotiva</p><p>Ribeirão Preto, SP</p>', '<p>Automotive photography</p><p>Ribeirão Preto, BR</p>'],
  ['Kaique Mota segurando a câmera na altura do rosto', 'Kaique Mota holding the camera at face level'],
  ['Da beira<br>da pista', 'From<br>trackside'], ['Foto anterior', 'Previous photo'], ['Próxima foto', 'Next photo'], ['aria-label="Fotos"', 'aria-label="Photos"'],
  ['Carro branco de drift no fim da tarde, coberto de fumaça', 'White drift car in the late afternoon, covered in smoke'],
  ['Ache as<br>suas fotos', 'Find your<br>photos'], ['Te fotografei em algum evento?<br>A pasta completa fica no Drive.', 'Did I photograph you at an event?<br>The full folder is on Drive.'],
  ['Já fotografei', 'Who I’ve<br>photographed'], ['Sua marca<br>na pista', 'Your brand<br>on track'], ['<span>Fotógrafo</span>', '<span>Photographer</span>'],
  ['Parcerias com marcas, equipes e eventos</p>', 'Partnerships with brands, teams and events</p>'], ['Fechar parceria', 'Partner with me'], ['Voltar ao topo', 'Back to top'],
  ['Foto ampliada', 'Enlarged photo'], ['>Anterior<', '>Previous<'], ['>Próxima<', '>Next<'], ['>Fechar<', '>Close<'],
  ['<script src="assets/js/eventos.js">', '<script src="assets/js/ingles.js"></script><script src="assets/js/eventos.js">'],
];
google();
rmSync(out, { recursive: true, force: true }); mkdirSync(out);
let imp = '', mapa = '', n = 0;
for (const f of readdirSync(pub, { recursive: true }).map(String).sort()) {
  if (f === '_headers' || statSync(join(pub, f)).isDirectory()) continue;
  const tipo = tipos[extname(f)]; if (!tipo) throw new Error('Tipo desconhecido: ' + f);
  const b = f.endsWith('.html') ? junta(f) : readFileSync(join(pub, f)), tag = createHash('sha256').update(b).digest('hex').slice(0, 16);
  writeFileSync(join(out, `f${n}.bin`), b);
  imp += `import f${n} from './f${n}.bin';\n`;
  mapa += `  ${JSON.stringify('/' + f.replace(/(^|\/)index\.html$/, '$1'))}: [f${n}, ${JSON.stringify(tipo)}, '"${tag}"'],\n`; n++;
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
  if (p === '/en' || p === '/en/index.html') return Response.redirect(url.origin + '/en/', 301);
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

// CSS e JavaScript vão dentro da própria página: assim, no minuto em que uma versão nova se espalha,
// ninguém recebe a página nova com código velho. Em public/ os arquivos continuam separados.
function junta(f) {
  const le = c => readFileSync(join(pub, dirname(f), c), 'utf8'), so = t => t.replace(/<\/(?=script|style)/gi, '<\\/');
  return Buffer.from(readFileSync(join(pub, f), 'utf8')
    .replace(/<link rel="stylesheet" href="((?:\.\.\/)?assets\/[^"]+)">/g, (_, c) => '<style>' + so(le(c)) + '</style>')
    .replace(/<script src="((?:\.\.\/)?assets\/[^"]+)"><\/script>/g, (_, c) => '<script>' + so(le(c)) + '</script>'));
}

// Google: dados estruturados, endereço oficial, sitemap com as fotos e robots, tudo a partir de eventos.js
function google() {
  const w = {}; for (const a of ['eventos', 'ingles']) vm.runInNewContext(readFileSync(join(pub, `assets/js/${a}.js`), 'utf8'), { window: w });
  // Pilotos com foto que não está na faixa entram também na busca
  const extras = w.IMNOTKIQ_PILOTOS.map(p => ['fotos/' + p[2] + '.webp', p[3], p[0], p[1], 'Ultimate Drift']).filter(p => !w.IMNOTKIQ_FOTOS.some(f => f[0] === p[0]));
  const f = join(pub, 'index.html'), antes = readFileSync(f, 'utf8'), fim = (h, casa, grafo) => h
    .replace(/<!-- google -->[^]*<!-- \/google -->/, () => '<!-- google --><script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }).replaceAll('<', '\\u003c') + '</script><!-- /google -->')
    .replace(/(rel="canonical" href=")[^"]*/, '$1' + casa).replace(/(og:url" content=")[^"]*/, '$1' + casa).replace(/(og:image" content=")https?:\/\/[^/]+/, '$1' + SITE).replace(/(hreflang="[^"]+" href=")https?:\/\/[^/]+/g, '$1' + SITE);
  writeFileSync(f, fim(antes, SITE + '/', dados(false)));
  let en = antes.replace(/<!-- google -->[^]*<!-- \/google -->/, '<!-- google --><!-- /google -->');
  for (const [pt, ing] of INGLES) { if (!en.includes(pt)) throw new Error('Texto sem tradução em montar.mjs, mudou no index.html: ' + pt); en = en.replaceAll(pt, ing); }
  en = en.replace(/(src|srcset|href)="(?=assets\/|fotos\/|site\.webmanifest)/g, '$1="../').replace(/<meta name="claude:search"[^>]*>\n/, '');
  mkdirSync(join(pub, 'en'), { recursive: true }); writeFileSync(join(pub, 'en/index.html'), fim(en, SITE + '/en/', dados(true)));
  for (const t of [...w.IMNOTKIQ_FOTOS, ...extras].map(i => i[1])) if (!w.IMNOTKIQ_EN[t]) console.log('Aviso: descrição sem inglês em ingles.js: ' + t);
  const fotos = [...w.IMNOTKIQ_FOTOS, ...extras].map(i => ({ url: SITE + '/' + i[0] }));
  const linguas = `<xhtml:link rel="alternate" hreflang="pt-BR" href="${SITE}/"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}/en/"/>`;
  const x = t => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  writeFileSync(join(pub, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n<url><loc>${SITE}/</loc>\n${linguas}\n${fotos.map(i => `<image:image><image:loc>${x(i.url)}</image:loc></image:image>`).join('\n')}\n</url>\n<url><loc>${SITE}/en/</loc>\n${linguas}\n</url>\n</urlset>\n`);
  writeFileSync(join(pub, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

  function dados(ing) {
    const t = a => ing ? w.IMNOTKIQ_EN[a] || a : a, casa = SITE + (ing ? '/en/' : '/');
    const pessoa = { '@type': 'Person', '@id': SITE + '/#kaique', name: 'Kaique Mota', alternateName: 'imnotkiq', jobTitle: ing ? 'Automotive photographer' : 'Fotografia automotiva', url: casa, image: SITE + '/fotos/kaique-mota.webp', sameAs: ['https://www.instagram.com/imnotkiq/'], homeLocation: { '@type': 'City', name: t('Ribeirão Preto, SP') } };
    return [
      { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'imnotkiq', alternateName: 'imnotkiq, por Kaique Mota', inLanguage: ['pt-BR', 'en'], publisher: { '@id': pessoa['@id'] } }, pessoa,
      { '@type': 'ProfessionalService', '@id': SITE + '/#servico', name: 'imnotkiq', description: ing ? 'Automotive photography: drift, motorcycles and trucks, at events and for brands and teams.' : 'Fotografia automotiva: drift, moto e caminhão, em eventos e pra marcas e equipes.', url: casa, image: SITE + '/assets/img/previa-5.jpg', logo: SITE + '/assets/img/icone-branco-512.png', founder: { '@id': pessoa['@id'] }, address: { '@type': 'PostalAddress', addressLocality: 'Ribeirão Preto', addressRegion: 'SP', addressCountry: 'BR' }, areaServed: [t('Ribeirão Preto, SP'), t('Franca, SP')], sameAs: pessoa.sameAs },
      ...[...w.IMNOTKIQ_FOTOS, ...extras].map(([src, alt, titulo, carro, evento]) => ({ '@type': 'ImageObject', contentUrl: SITE + '/' + src, name: [titulo, t(carro), evento].filter(Boolean).join(', '), caption: t(alt), creator: { '@type': 'Person', name: 'Kaique Mota' }, creditText: 'Kaique Mota (@imnotkiq)', copyrightNotice: '© Kaique Mota', acquireLicensePage: casa + '#parcerias' }))];
  }
}
