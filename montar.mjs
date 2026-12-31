// Embute public/ dentro do Worker (pasta gerado/), então o deploy é um arquivo só,
// sem depender do upload de "assets" do wrangler.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { paginas } from './paginas.mjs';

// Endereço oficial. Se mudar, troque só aqui.
const SITE = 'https://imnotkiq.com.br';
const raiz = dirname(fileURLToPath(import.meta.url)), pub = join(raiz, 'public'), out = join(raiz, 'gerado');
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8' };
// As páginas saem de paginas.mjs, em português e inglês, com o que está em eventos.js e ingles.js.
paginas(pub, SITE);
rmSync(out, { recursive: true, force: true }); mkdirSync(out);
let imp = '', mapa = '', n = 0; const balde = [];
for (const f of readdirSync(pub, { recursive: true }).map(String).sort()) {
  if (f === '_headers' || statSync(join(pub, f)).isDirectory()) continue;
  const tipo = tipos[extname(f)]; if (!tipo) throw new Error('Tipo desconhecido: ' + f);
  const b = f.endsWith('.html') ? junta(f) : readFileSync(join(pub, f)), tag = createHash('sha256').update(b).digest('hex').slice(0, 16);
  // Fotos moram no R2 (balde imnotkiq-fotos), com o nome tirado do conteúdo: versão nova nunca troca a foto da antiga
  if (f.startsWith('fotos/')) { const k = createHash('sha256').update(b).digest('hex').slice(0, 32) + extname(f); balde.push({ k, f, tipo }); mapa += `  ${JSON.stringify('/' + f)}: [${JSON.stringify(k)}, ${JSON.stringify(tipo)}, '"${tag}"'],\n`; continue; }
  writeFileSync(join(out, `f${n}.bin`), b);
  imp += `import f${n} from './f${n}.bin';\n`;
  mapa += `  ${JSON.stringify('/' + f.replace(/(^|\/)index\.html$/, '$1'))}: [f${n}, ${JSON.stringify(tipo)}, '"${tag}"'],\n`; n++;
}
writeFileSync(join(out, 'worker.js'), `${imp}const SITE = ${JSON.stringify(SITE)};
const CASA = new URL(SITE).hostname, REDIRECIONA = ['www.imnotkiq.com.br', 'imnotkiq.okaiquemota.workers.dev'];
const A = {\n${mapa}};
export default { async fetch(req, env) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Método não permitido', { status: 405, headers: { Allow: 'GET, HEAD' } });
  const url = new URL(req.url), p = url.pathname;
  if (url.hostname !== CASA && REDIRECIONA.includes(url.hostname)) return Response.redirect(SITE + p + url.search, 301);
  if (url.protocol === 'http:') { url.protocol = 'https:'; return Response.redirect(url.href, 301); }
  const certo = p.endsWith('/index.html') ? p.slice(0, -10) : p + '/';
  if (!Object.hasOwn(A, p) && Object.hasOwn(A, certo)) return Response.redirect(url.origin + certo + url.search, 301);
  const a = Object.hasOwn(A, p) && !p.endsWith('/404.html') ? A[p] : null;
  const h = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin' };
  if (url.origin !== SITE) h['X-Robots-Tag'] = 'noindex'; // prévia fora do Google
  if (!a) {
    // Quem abriu um endereço errado recebe a página 404 do site; foto ou arquivo que falta, só o aviso em texto
    const tela = (req.headers.get('Accept') || '').includes('text/html') || !/\\.[a-z0-9]+$/i.test(p);
    return new Response(req.method === 'HEAD' ? null : tela ? A[p.startsWith('/en/') ? '/en/404.html' : '/404.html'][0] : 'Não encontrado', { status: 404, headers: { ...h, 'Content-Type': (tela ? 'text/html' : 'text/plain') + '; charset=utf-8', 'Cache-Control': 'no-store' } });
  }
  h['Content-Type'] = a[1]; h.ETag = a[2];
  h['Cache-Control'] = !p.startsWith('/fotos/') ? 'public, max-age=0, must-revalidate' : url.searchParams.has('v') ? 'public, max-age=31536000, immutable' : 'public, max-age=86400';
  if ((req.headers.get('If-None-Match') || '').includes(a[2])) return new Response(null, { status: 304, headers: h });
  if (typeof a[0] === 'string') {
    if (req.method === 'HEAD') return new Response(null, { headers: h });
    const o = await env.FOTOS.get(a[0]);
    return o ? new Response(o.body, { headers: { ...h, 'Content-Length': String(o.size) } }) : new Response('Foto não encontrada', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  }
  return new Response(req.method === 'HEAD' ? null : a[0], { headers: h });
} };
`);
writeFileSync(join(out, 'balde.json'), JSON.stringify(balde));
console.log(n + ' arquivos embutidos, ' + balde.length + ' fotos pro R2 (node enviar-fotos.mjs)');

// CSS e JavaScript vão dentro da própria página: assim, no minuto em que uma versão nova se espalha,
// ninguém recebe a página nova com código velho. Em public/ os arquivos continuam separados.
function junta(f) {
  const le = c => readFileSync(c[0] === '/' ? join(pub, c) : join(pub, dirname(f), c), 'utf8'), so = t => t.replace(/<\/(?=script|style)/gi, '<\\/');
  return Buffer.from(readFileSync(join(pub, f), 'utf8')
    .replace(/<link rel="stylesheet" href="((?:\/|(?:\.\.\/)*)assets\/[^"]+)">/g, (_, c) => '<style>' + so(le(c)) + '</style>')
    .replace(/<script src="((?:\/|(?:\.\.\/)*)assets\/[^"]+)"><\/script>/g, (_, c) => '<script>' + so(le(c)) + '</script>'));
}

