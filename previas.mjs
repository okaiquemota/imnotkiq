// Imagem que aparece ao compartilhar o link de cada evento (1200 x 630). Precisa do Playwright:
// node previas.mjs
// Foto, ponto que fica no meio (altura, em %) e quanto ela aproxima
const FOTOS = {
  'ultimate-drift-2026': ['lucas-hanazono-silvia-s15', 68, 1],
  'race-100-200-2024': ['audi-tt-rs-race-100-200', 60, 1]
};
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
const { chromium } = createRequire(import.meta.url)('playwright');
const pub = join(dirname(fileURLToPath(import.meta.url)), 'public'), w = {};
runInNewContext(readFileSync(join(pub, 'assets/js/eventos.js'), 'utf8'), { window: w });
mkdirSync(join(pub, 'assets/img/previas'), { recursive: true });
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
for (const ev of w.IMNOTKIQ_EVENTOS.filter(x => x.pagina)) {
  const [foto, y, z] = FOTOS[ev.pagina] || [ev.capa[0], 60, 1];
  const src = 'data:image/webp;base64,' + readFileSync(join(pub, 'fotos', foto + '.webp')).toString('base64');
  await p.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@100..125,400..850&display=block">
<style>*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;background:#000;color:#fff;font-family:"Mona Sans",sans-serif;position:relative}
img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% ${y}%;scale:${z}}
body:after{content:"";position:absolute;inset:0;background:linear-gradient(#0009,#0000 26%,#0000 42%,#000c 78%,#000)}
svg{position:absolute;z-index:1;left:34px;top:30px;width:74px;fill:#fff}
h1{position:absolute;z-index:1;left:36px;bottom:74px;font-size:100px;font-weight:800;font-stretch:125%;text-transform:uppercase;letter-spacing:-.045em;line-height:.8;white-space:nowrap}
p{position:absolute;z-index:1;inset:auto 36px 32px;display:flex;justify-content:space-between;font-size:22px;font-weight:600}</style>
<img src="${src}"><svg viewBox="66 138 348 320"><path d="M365.0 375.5 260.2 377.1 190.0 457.7 188.7 378.3 66.0 380.2 187.8 317.5 185.0 138.0 283.6 268.1 414.0 200.9 317.0 312.1 365.0 375.5Z"/></svg>
<h1>${ev.nome}</h1><p><span>${ev.ano}, ${ev.local}</span><span>@imnotkiq</span></p>`, { waitUntil: 'networkidle' });
  const ok = await p.evaluate(async () => { await document.fonts.ready; await document.images[0].decode(); const h = document.querySelector('h1'); h.style.fontSize = 100 * 1128 / h.getBoundingClientRect().width + 'px'; return document.fonts.check('800 40px "Mona Sans"') && [...document.fonts].some(f => f.status === 'loaded'); });
  if (!ok) throw new Error('A fonte não carregou');
  await p.screenshot({ path: join(pub, 'assets/img/previas', ev.pagina + '.jpg'), type: 'jpeg', quality: 84 });
  console.log(ev.pagina);
}
await b.close();
