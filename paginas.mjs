// Todas as páginas do site: início, cada evento, e as mesmas em inglês. Também o sitemap e o robots.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import vm from 'node:vm';

// Contorno de IMNOTKIQ na Mona Sans larga (licença OFL)
const NOME = 'M0 0L0 -729L215 -729L215 0ZM283 0L283 -729L605 -729L711 -345L740 -232L748 -232L777 -345L880 -729L1202 -729L1202 0L1002 0L1002 -248L1007 -536L997 -536L943 -337L838 0L648 0L544 -336L489 -536L479 -536L484 -246L484 0ZM1270 0L1270 -729L1530 -729L1832 -281L1840 -281L1834 -490L1834 -729L2048 -729L2048 0L1791 0L1489 -443L1480 -443L1487 -241L1487 0ZM2502 10Q2401 10 2323 -17Q2244 -43 2190 -93Q2136 -142 2108 -211Q2080 -280 2080 -365Q2080 -450 2108 -519Q2136 -588 2190 -637Q2244 -686 2323 -712Q2401 -739 2502 -739Q2602 -739 2679 -712Q2757 -686 2811 -637Q2865 -588 2893 -519Q2921 -450 2921 -365Q2921 -280 2893 -211Q2865 -142 2810 -93Q2756 -43 2679 -17Q2601 10 2502 10ZM2502 -160Q2563 -160 2609 -182Q2654 -204 2679 -250Q2704 -296 2704 -365Q2704 -418 2690 -456Q2676 -494 2649 -520Q2622 -545 2585 -558Q2547 -570 2502 -570Q2440 -570 2394 -548Q2348 -526 2323 -481Q2297 -435 2297 -365Q2297 -312 2312 -274Q2327 -236 2354 -210Q2380 -185 2418 -172Q2456 -160 2502 -160ZM3136 0L3136 -574L3350 -574L3350 0ZM2909 -558L2909 -729L3582 -729L3582 -558ZM4146 0L3934 -281L3810 -152L3810 -402L4117 -729L4395 -729L4088 -427L4418 0ZM3605 0L3605 -729L3820 -729L3820 0ZM4430 0L4430 -729L4645 -729L4645 0ZM5141 -133L5536 -158L5571 -158L5571 0L5099 0ZM5099 10Q4999 10 4920 -17Q4842 -43 4788 -93Q4734 -142 4706 -211Q4678 -280 4678 -365Q4678 -450 4706 -519Q4734 -588 4788 -637Q4842 -686 4921 -712Q4999 -739 5100 -739Q5199 -739 5277 -712Q5354 -686 5409 -637Q5463 -588 5491 -519Q5519 -450 5519 -365Q5519 -280 5490 -211Q5462 -142 5408 -93Q5354 -43 5277 -17Q5199 10 5099 10ZM5100 -160Q5161 -160 5206 -182Q5252 -204 5277 -250Q5302 -296 5302 -365Q5302 -418 5288 -456Q5274 -494 5247 -520Q5220 -545 5183 -558Q5145 -570 5100 -570Q5038 -570 4992 -548Q4946 -526 4920 -481Q4895 -435 4895 -365Q4895 -312 4910 -274Q4924 -236 4951 -210Q4978 -185 5016 -172Q5053 -160 5100 -160Z';

export function paginas(pub, SITE) {
  const w = {}; for (const a of ['eventos', 'ingles']) vm.runInNewContext(readFileSync(join(pub, `assets/js/${a}.js`), 'utf8'), { window: w });
  const e = t => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
  const N = '\u00a0', tudo = [...w.IMNOTKIQ_FOTOS, ...w.IMNOTKIQ_PILOTOS.map(p => ['fotos/' + p[2] + '.webp', p[3], p[0], p[1], p[5]])];
  const tam = f => { const b = readFileSync(join(pub, f)), c = b.toString('latin1', 12, 16); return c === 'VP8 ' ? [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383] : c === 'VP8X' ? [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)] : [1 + (b.readUInt32LE(21) & 16383), 1 + (b.readUInt32LE(21) >> 14 & 16383)]; };
  // Endereço com a marca do conteúdo: foto trocada não fica velha no navegador
  const v = f => f + '?v=' + createHash('sha256').update(readFileSync(join(pub, f))).digest('hex').slice(0, 8);
  const peq = f => { const q = f.replace('fotos/', 'fotos/p/'); return existsSync(join(pub, q)) ? q : ''; };
  const EV = w.IMNOTKIQ_EVENTOS.map(ev => ({ ...ev, titulo: ev.nome + ' ' + ev.ano, lista: ev.galeria.map(g => {
    if (Array.isArray(g)) return ['fotos/' + g[0] + '.webp', ...g.slice(1)];
    const f = tudo.find(x => x[0] === 'fotos/' + g + '.webp'); if (!f) throw new Error('Foto da galeria sem descrição em eventos.js: ' + g);
    if (f[4] !== ev.nome + ', ' + ev.ano) throw new Error('Foto de outra edição na galeria de ' + ev.nome + ': ' + g); return f;
  }) })).sort((a, b) => b.ano - a.ano);
  for (const ev of EV) for (const f of ev.lista) if (!w.IMNOTKIQ_EN[f[1]]) throw new Error('Descrição sem inglês em ingles.js: ' + f[1]);
  /* Onde a foto mora: página do evento e número dela */
  const onde = f => { for (const ev of EV) { const i = ev.lista.findIndex(x => x[0] === f); if (i >= 0) return { ev, i, f: ev.lista[i] }; } throw new Error('Foto fora das galerias: ' + f); };
  const total = EV.reduce((n, ev) => n + ev.lista.length, 0);
  const estrela = '<svg viewBox="66 138 348 320" aria-hidden="true"><path d="M365.0 375.5 260.2 377.1 190.0 457.7 188.7 378.3 66.0 380.2 187.8 317.5 185.0 138.0 283.6 268.1 414.0 200.9 317.0 312.1 365.0 375.5Z"/></svg>';
  const seta = '<svg class="seta" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10"/></svg>', esq = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg>', dir = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg>';
  const sitemap = [];

  for (const ing of [false, true]) {
    const d = (pt, i) => ing ? i : pt, t = a => ing ? w.IMNOTKIQ_EN[a] || a : a, casa = SITE + d('/', '/en/');
    const alt = f => e([t(f[2]), t(f[3])].filter(Boolean).join(', ') + '. ' + t(f[1]));
    // sz: o espaço que a foto ocupa na tela, pro navegador escolher entre a grande e a de fotos/p/. 'p' usa só a pequena.
    const img = (r, f, a, x = '', sz = '') => { const q = peq(f), u = sz === 'p' && q ? q : f, [l, h] = tam(u); return `<img src="${r}${v(u)}" alt="${a}" width="${l}" height="${h}" draggable="false"${sz && sz !== 'p' && q ? ` srcset="${r}${v(q)} ${tam(q)[0]}w, ${r}${v(f)} ${l}w" sizes="${sz}"` : ''}${x}>`; };
    const pessoa = { '@type': 'Person', '@id': SITE + '/#kaique', name: 'Kaique Mota', alternateName: 'imnotkiq', jobTitle: d('Fotógrafo automotivo', 'Automotive photographer'), url: casa, image: SITE + '/fotos/kaique-mota.webp', sameAs: ['https://www.instagram.com/imnotkiq/'], homeLocation: { '@type': 'City', name: t('Ribeirão Preto, SP') } };
    const imagem = (f, nome) => ({ '@type': 'ImageObject', contentUrl: SITE + '/' + f[0], name: [f[2], t(f[3]), nome].filter(Boolean).join(', '), caption: t(f[1]), creator: { '@type': 'Person', name: 'Kaique Mota' }, creditText: 'Kaique Mota (@imnotkiq)', copyrightNotice: '© Kaique Mota', acquireLicensePage: casa + '#contato' });
    const linha = (r, ev) => `<li><a href="${r}${ev.pagina}/"><b>${e(ev.nome).replace(/\S+-\S+/, '<em>$&</em>')}<i>${ev.ano}</i></b><span class="fotinhas">${ev.fotos.map(f => img(ing ? r + '../' : r, 'fotos/' + f + '.webp', '', ' loading="lazy"', 'p')).join('')}</span><span>${e(t(ev.local))}</span><span class="qtd">${ev.lista.length} ${d('fotos', 'photos')}</span>${seta}</a></li>`;

    function pagina({ caminho, titulo, desc, grafo, corpo, js, classe }) {
      const fundo = (ing ? 1 : 0) + (caminho ? 1 : 0), r = '../'.repeat(fundo), ini = caminho ? '../' : '', url = l => SITE + (l ? '/en/' : '/') + caminho;
      const outro = ing ? '../'.repeat(fundo) + caminho : ini + 'en/' + caminho;
      const nav = [['#fotos', d('Fotos', 'Photos')], ['#eventos', d('Eventos', 'Events')], ['#sobre', d('Sobre', 'About')], ['#contato', d('Contato', 'Contact')]];
      const h = `<!doctype html>
<html lang="${d('pt-BR', 'en')}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(titulo)}</title>
<meta name="description" content="${e(desc)}"><meta name="author" content="Kaique Mota"><meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url(ing)}"><link rel="alternate" hreflang="pt-BR" href="${url(0)}"><link rel="alternate" hreflang="en" href="${url(1)}"><link rel="alternate" hreflang="x-default" href="${url(0)}">
<meta property="og:type" content="website"><meta property="og:locale" content="${d('pt_BR', 'en_US')}"><meta property="og:site_name" content="imnotkiq"><meta property="og:title" content="${e(titulo)}"><meta property="og:description" content="${e(desc)}"><meta property="og:url" content="${url(ing)}"><meta property="og:image" content="${SITE}/assets/img/previa-9.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#000000">
<link rel="icon" href="/favicon.ico?v=2" sizes="48x48"><link rel="icon" href="${r}assets/img/estrela-branca.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${r}assets/img/icone-branco-180.png"><link rel="manifest" href="${r}site.webmanifest">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@100..125,400..850&display=swap">
<link rel="stylesheet" href="${r}assets/css/site.css"><script>try{if(sessionStorage.getItem('imq-idioma'))document.documentElement.className='troca'}catch(e){}addEventListener('pagereveal',function(e){var h=document.documentElement,v=e.viewTransition;if(!v||!h.classList.contains('troca'))return;h.classList.add('virou');v.finished.then(function(){h.classList.remove('virou')})})</script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }).replaceAll('<', '\\u003c')}</script></head>
<body class="${classe}">
<a class="pular" href="#conteudo">${d('Pular para o conteúdo', 'Skip to content')}</a>
<header class="topo" id="topo"><a class="marca" href="${ini || '#topo'}" aria-label="${d('imnotkiq, início', 'imnotkiq, home')}">${estrela}</a>
<nav class="idioma" aria-label="${d('Idioma', 'Language')}">${ing ? `<a href="${outro || '../'}" hreflang="pt-BR" lang="pt-BR" aria-label="PT, versão em português">PT</a>` : `<a href="${outro}" hreflang="en" lang="en" aria-label="EN, English version">EN</a>`}</nav></header>
<main id="conteudo" tabindex="-1">
${corpo(r, ini)}
</main>
<footer class="pe-site"><a class="nome-pe" href="${ini || '#topo'}">imnotkiq</a><nav aria-label="${d('Rodapé', 'Footer')}"><ul>${nav.map(([a, b]) => `<li><a href="${ini}${a}">${b}</a></li>`).join('')}<li><a href="https://www.instagram.com/imnotkiq/" target="_blank" rel="noopener">Instagram</a></li></ul></nav><p>© ${new Date().getFullYear()} Kaique Mota. ${t('Ribeirão Preto, SP')}</p></footer>
<script src="${r}assets/js/site.js"></script>${js ? `<script src="${r}assets/js/${js}.js"></script>` : ''}<script src="${r}assets/js/idioma.js"></script></body></html>
`;
      const dest = join(pub, ing ? 'en' : '', caminho, 'index.html'); mkdirSync(dirname(dest), { recursive: true }); writeFileSync(dest, h);
      return url(ing);
    }

    /* ---------- Início ---------- */
    const ABRE = [['murilo-sobral-subaru-brz-noite', 'lucas-hanazono-silvia-s15-noite'], ['matheus-sartor-bmw-m2', 'juninho-truck-caminhao-noite'], ['abertura/lucas-hanazono-silvia-s15', 'pedro-sombra-bmw-e36-noite'], ['abertura/marcio-kabeca-bmw-e36', 'marcio-kabeca-bmw-e36-noite']]; // deitada pra tela larga, em pé pro celular
    const MOSAICO = ['murilo-sobral-subaru-brz-por-do-sol', 'ford-mustang-race-100-200', 'valentina-piaz-nissan-370z-aceno', 'bmw-s1000rr-race-100-200', 'lucas-hanazono-silvia-s15', 'porsche-718-boxster-race-100-200', 'joao-barion-mustang-curva', 'hayabusa-race-100-200'];
    const link = (ini, o) => `${ini}${o.ev.pagina}/${o.i ? '#foto-' + (o.i + 1) : ''}`;
    const inicio = pagina({ caminho: '', classe: 'inicio',
      titulo: d('imnotkiq | Fotografia automotiva em Ribeirão Preto', 'imnotkiq | Automotive photography in Brazil'),
      desc: d('Fotografia automotiva por Kaique Mota, em Ribeirão Preto. Fotos do Ultimate Drift e da Race 100-200. Parcerias com marcas, equipes e eventos.', 'Automotive photography by Kaique Mota, based in Ribeirão Preto, Brazil. Photos from Ultimate Drift and Race 100-200. Partnerships with brands, teams and events.'),
      grafo: [{ '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'imnotkiq', alternateName: 'imnotkiq, por Kaique Mota', inLanguage: ['pt-BR', 'en'], publisher: { '@id': pessoa['@id'] } }, pessoa,
        { '@type': 'ProfessionalService', '@id': SITE + '/#servico', name: 'imnotkiq', description: d('Fotografia automotiva em eventos e pra marcas e equipes.', 'Automotive photography at events and for brands and teams.'), url: casa, image: SITE + '/assets/img/previa-9.jpg', logo: SITE + '/assets/img/icone-branco-512.png', founder: { '@id': pessoa['@id'] }, address: { '@type': 'PostalAddress', addressLocality: 'Ribeirão Preto', addressRegion: 'SP', addressCountry: 'BR' }, areaServed: EV.map(x => t(x.local)), sameAs: pessoa.sameAs },
        ...MOSAICO.map(f => { const o = onde('fotos/' + f + '.webp'); return imagem(o.f, o.ev.titulo); })],
      corpo: r => `<section class="capa"><div class="telas" aria-hidden="true">${ABRE.map(([f, c], i) => `<picture><source media="(max-aspect-ratio:1/1)" srcset="${r}${v('fotos/' + c + '.webp')}"><img src="${r}${v('fotos/' + f + '.webp')}" alt="" class="${'abcd'[i]}${i ? '" loading="lazy"' : ' vez" fetchpriority="high"'} draggable="false"></picture>`).join('')}</div>
<div class="frente"><h1 aria-label="imnotkiq"><svg viewBox="0 -739 5571 749" aria-hidden="true"><path d="${NOME}"/></svg></h1><p class="legenda"><span>${d('Fotógrafo automotivo', 'Automotive photographer')}</span><span>${d(`Ribeirão${N}Preto,${N}SP`, `Ribeirão${N}Preto,${N}BR`)}</span></p></div></section>
<section id="fotos"><div class="cab"><h2>${d('Fotos', 'Photos')}</h2><a class="mais" href="${EV[0].pagina}/">${d('Ver todas', 'See all')}${seta}</a></div>
<ul class="mosaico">${MOSAICO.map(f => { const o = onde('fotos/' + f + '.webp'); return `<li><a href="${link('', o)}">${img(r, o.f[0], alt(o.f), ' loading="lazy"', '(max-width:800px) 50vw, 25vw')}<span aria-hidden="true"><b>${e(o.f[2])}</b> ${e(t(o.f[3]) || o.ev.nome)}</span></a></li>`; }).join('')}</ul></section>
<section id="eventos"><div class="cab"><h2>${d('Eventos', 'Events')}</h2><p>${d('Te fotografei em algum? Procure pelo nome e pelo ano.', 'Did I photograph you at one? Look for its name and year.')}</p></div><ul class="lista">${EV.map(ev => linha('', ev)).join('')}</ul></section>
<section id="pilotos"><div class="cab"><h2>${d('Já fotografei', 'I’ve photographed')}</h2><p>${d('Escolha um nome pra ver a foto.', 'Pick a name to see the photo.')}</p></div><ul class="pilotos">${w.IMNOTKIQ_PILOTOS.map(p => `<li><a href="${link('', onde('fotos/' + p[2] + '.webp'))}"><b>${e(p[0])}</b><span>${e(t(p[1]))}</span></a></li>`).join('')}</ul></section>
<section id="sobre"><div class="retrato">${img(r, 'fotos/kaique-mota.webp', d('Kaique Mota segurando a câmera na altura do rosto', 'Kaique Mota holding the camera at face level'), ' loading="lazy"')}</div><div class="texto"><h2>${d('Sobre', 'About')}</h2>
${d(`<p>Sou Kaique Mota, fotógrafo automotivo em Ribeirão${N}Preto.</p><p>Comecei em${N}2024 e fotografo com uma Canon${N}80D.</p><p>Fotografo eventos, pilotos e${N}marcas. Já${N}fotografei o${N}Ultimate${N}Drift e${N}a${N}Race${N}100-200.</p>`, `<p>I’m Kaique Mota, an automotive photographer based in Ribeirão${N}Preto,${N}Brazil.</p><p>I started in${N}2024 and shoot with a Canon${N}80D.</p><p>I photograph events, drivers and${N}brands, including Ultimate${N}Drift and Race${N}100-200.</p>`)}<img class="assina" src="${r}assets/img/assinatura.svg" alt="" width="1091" height="1162" loading="lazy"></div></section>
<section id="contato"><h2>${d('Sua marca<br>na pista', 'Your brand<br>on track')}</h2><div><p class="oferta">${d(`Parcerias com marcas, equipes e${N}eventos.`, `Partnerships with brands, teams and${N}events.`)}</p><dl><div><dt>${d('Eventos', 'Events')}</dt><dd>${d(`Cobertura em fotos, do${N}começo ao${N}fim do${N}dia.`, `Photo coverage, from start to${N}finish of${N}the${N}day.`)}</dd></div><div><dt>${d('Pilotos e equipes', 'Drivers and teams')}</dt><dd>${d(`O carro na pista, pra${N}redes e${N}patrocinadores.`, `Your car on track, for social${N}media and${N}sponsors.`)}</dd></div><div><dt>${d('Marcas', 'Brands')}</dt><dd>${d(`Seu produto fotografado em${N}uso, na${N}pista.`, `Your product photographed in${N}use, on${N}track.`)}</dd></div></dl><p class="acoes"><a class="bt cheio" href="https://ig.me/m/imnotkiq" target="_blank" rel="noopener">${d('Chamar no direct', 'Send me a DM')}${seta}</a><a class="bt" href="https://www.instagram.com/imnotkiq/" target="_blank" rel="noopener">@imnotkiq</a></p></div></section>` });
    sitemap.push([ing, '', []]);

    /* ---------- Cada evento ---------- */
    for (const ev of EV) {
      const fotos = ev.lista, local = t(ev.local), desc = d(`${fotos.length} fotos de Kaique Mota no ${ev.titulo}, em ${ev.local}.`, `${fotos.length} photos by Kaique Mota from ${ev.titulo}, in ${local}.`);
      // Lista: cada nome uma vez, em ordem alfabética, e abre a primeira foto
      const nomes = []; fotos.forEach((f, i) => { if (!['Burnout', 'Balão'].includes(f[2]) && !nomes.some(x => x[0] === f[2])) nomes.push([f[2], t(f[3]), i]); }); nomes.sort((a, b) => a[0].localeCompare(b[0], 'pt'));
      const outros = EV.filter(x => x !== ev);
      pagina({ caminho: ev.pagina + '/', classe: 'evento', titulo: ev.titulo + ' | imnotkiq', desc, js: 'evento',
        grafo: [{ '@type': 'ImageGallery', name: ev.titulo, url: casa + ev.pagina + '/', inLanguage: d('pt-BR', 'en'), description: desc, author: pessoa, isPartOf: { '@id': SITE + '/#site' }, contentLocation: { '@type': 'City', name: local }, image: fotos.map(f => imagem(f, ev.titulo)) }],
        corpo: (r, ini) => `<section class="obra"><div class="cabeca"><a class="volta" href="${ini}#eventos">${esq}${d('Todos os eventos', 'All events')}</a><h1>${e(ev.nome).replace(/\S+-\S+/, '<em>$&</em>')} <span>${ev.ano}</span></h1></div>
<div class="palanque" role="group" aria-label="${d('Fotos', 'Photos')}"><div class="quadro" data-de="${d('de', 'of')}">${img(r, fotos[0][0], alt(fotos[0]), ' fetchpriority="high"')}</div>
<p class="credito" aria-live="polite"><span><b>${e(t(fotos[0][2]))}</b><span>${fotos[0][3] ? ', ' + e(t(fotos[0][3])) : ''}</span></span><i>1 ${d('de', 'of')} ${fotos.length}</i></p><div class="barra" aria-hidden="true"><i></i></div>
<div class="minis"><ul class="fita">${fotos.map((f, i) => `<li><a href="${r}${v(f[0])}" data-t="${e(t(f[2]))}" data-c="${e(t(f[3]))}"${i ? '' : ' aria-current="true"'}>${img(r, f[0], alt(f), '', 'p')}</a></li>`).join('')}</ul><div class="setas"><button type="button" id="eant" aria-label="${d('Foto anterior', 'Previous photo')}">${esq}</button><button type="button" id="eprox" aria-label="${d('Próxima foto', 'Next photo')}">${dir}</button></div></div></div>
<div class="pe"><dl class="ficha"><div><dt>${d('Cidade', 'City')}</dt><dd>${e(local)}</dd></div><div><dt>${d('Ano', 'Year')}</dt><dd>${ev.ano}</dd></div><div><dt>${d('Tipo', 'Type')}</dt><dd>${e(t(ev.tipo))}</dd></div><div><dt>${d('Fotos', 'Photos')}</dt><dd>${fotos.length}</dd></div></dl>
<p class="rot" id="tp">${d('Posts no Instagram', 'Instagram posts')}</p><ul class="posts" aria-labelledby="tp">${ev.posts.map((p, i) => `<li><a href="https://www.instagram.com/p/${p}/" target="_blank" rel="noopener" aria-label="Post ${i + 1}">${i + 1}</a></li>`).join('')}</ul>
${/^https?:\/\//i.test(ev.drive || '') ? `<a class="bt" href="${e(ev.drive)}" target="_blank" rel="noopener">${d('Abrir no Drive', 'Open in Drive')}</a>` : ''}<a class="bt cheio" href="${ini}#contato">${d('Fechar parceria', 'Partner with me')}</a></div></section>
<section class="nomes"><div class="cab"><h2>${ev.tipo === 'Drift' ? d('Pilotos', 'Drivers') : d('Na pista', 'On track')}</h2><p>${d('Escolha um nome pra ver a foto.', 'Pick a name to see the photo.')}</p></div><ul class="pilotos">${nomes.map(([a, b, i]) => `<li><button type="button" data-i="${i}"><b>${e(a)}</b><span>${e(b)}</span></button></li>`).join('')}</ul></section>
<section class="outros"><div class="cab"><h2>${d('Outros eventos', 'Other events')}</h2></div><ul class="lista">${outros.map(o => linha(ini, o)).join('')}</ul></section>` });
      sitemap.push([ing, ev.pagina + '/', fotos]);
    }
  }
  const x = (ing, c) => SITE + (ing ? '/en/' : '/') + c;
  writeFileSync(join(pub, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${sitemap.map(([ing, c, fs]) => `<url><loc>${x(ing, c)}</loc>\n<xhtml:link rel="alternate" hreflang="pt-BR" href="${x(false, c)}"/><xhtml:link rel="alternate" hreflang="en" href="${x(true, c)}"/>\n${ing ? '' : fs.map(f => `<image:image><image:loc>${SITE}/${f[0]}</image:loc></image:image>\n`).join('')}</url>`).join('\n')}\n</urlset>\n`);
  writeFileSync(join(pub, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
}
