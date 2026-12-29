(function(){
'use strict';
var $=function(i){return document.getElementById(i)},el=function(t,p){return Object.assign(document.createElement(t),p)};
var fotos=window.IMNOTKIQ_FOTOS||[],eventos=window.IMNOTKIQ_EVENTOS||[],calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Versão em inglês (/en/): textos de ingles.js e arquivos uma pasta acima */
var EN=window.IMNOTKIQ_EN,raiz=EN?'../':'',T=function(s){return EN&&EN[s]||s};
fotos=fotos.map(function(f){f=f.slice();f[0]=raiz+f[0];f[1]=T(f[1]);f[2]=T(f[2]);f[3]=T(f[3]);return f});
/* Pilotos: mesma ordem de campos das fotos, pra abrir no mesmo visor */
var pilotos=(window.IMNOTKIQ_PILOTOS||[]).map(function(p){return [raiz+'fotos/'+p[2]+'.webp',T(p[3]),p[0],T(p[1]),'Ultimate Drift',0,T(p[4])]}),galeria=fotos;
$('ano').textContent=new Date().getFullYear();

/* Nome: ocupa a largura toda */
var nome=$('nome'),txt=nome.firstElementChild;
txt.replaceChildren.apply(txt,txt.textContent.split('').map(function(c,i){var s=el('i',{textContent:c});s.style.setProperty('--i',i);return s}));
function ajustar(){nome.style.fontSize='';var f=parseFloat(getComputedStyle(nome).fontSize);nome.style.fontSize=f*nome.clientWidth/(txt.offsetWidth-f*.055)+'px'}

/* Faixa de fotos */
function credito(f){return f[2]+', '+(f[3]?f[3]+(f[6]?' ('+f[6]+')':'')+', ':'')+f[4]}
var itens=fotos.map(function(f,i){
  var li=el('li'),b=el('button',{type:'button'}),s=el('span'),t=el('b',{textContent:f[2]});
  b.setAttribute('aria-label',T('Ampliar foto')+' '+(i+1)+' '+T('de')+' '+fotos.length+': '+credito(f)+'. '+f[1]);li.style.setProperty('--r',f[5]||.8);
  s.append(t,(f[3]?f[3]+', ':'')+f[4]);var md=el('div',{className:'moldura'});md.append(el('img',{src:f[0],alt:f[1]+'. '+credito(f),width:Math.round(980*(f[5]||.8)),height:980,draggable:false}));b.append(md,s);li.append(b);
  b.onclick=function(){ampliar(i)};
  return li});
$('faixa').append.apply($('faixa'),itens);
$('conta').textContent=fotos.length+' '+T('fotos')+'. '+T(matchMedia('(hover: hover)').matches?'Clica pra ver inteira.':'Toca pra ver inteira.');

/* Visor */
var atual=0,visor=$('visor');
var deNome=null;
function ver(i){atual=(i+galeria.length)%galeria.length;var f=galeria[atual];$('vfoto').src=f[0];$('vfoto').alt=f[1];$('vleg').textContent=credito(f)+' ('+(atual+1)+' '+T('de')+' '+galeria.length+')';if(!visor.open)visor.showModal();if(window.IMQ&&IMQ.lenis)IMQ.lenis.stop()}
/* Abrir e fechar: a própria foto da faixa cresce e volta pro lugar */
var faixa=$('faixa'),marca=function(e,v){e.style.viewTransitionName=v},passando=false;
function trocar(de,muda,para){
  if(calmo||!document.startViewTransition||passando){muda();return}
  var x=de(),y;passando=true;marca(x,'foto');
  document.startViewTransition(function(){marca(x,'');muda();y=para();marca(y,'foto');var f=$('vfoto');return f.decode?f.decode().catch(function(){}):0})
    .finished.finally(function(){if(y)marca(y,'');faixa.classList.remove('parada');passando=false})}
/* Contorno de IMNOTKIQ na Mona Sans larga (licença OFL): 729 de altura por 5571 de largura */
var TRACO='M0 0L0 -729L215 -729L215 0ZM283 0L283 -729L605 -729L711 -345L740 -232L748 -232L777 -345L880 -729L1202 -729L1202 0L1002 0L1002 -248L1007 -536L997 -536L943 -337L838 0L648 0L544 -336L489 -536L479 -536L484 -246L484 0ZM1270 0L1270 -729L1530 -729L1832 -281L1840 -281L1834 -490L1834 -729L2048 -729L2048 0L1791 0L1489 -443L1480 -443L1487 -241L1487 0ZM2502 10Q2401 10 2323 -17Q2244 -43 2190 -93Q2136 -142 2108 -211Q2080 -280 2080 -365Q2080 -450 2108 -519Q2136 -588 2190 -637Q2244 -686 2323 -712Q2401 -739 2502 -739Q2602 -739 2679 -712Q2757 -686 2811 -637Q2865 -588 2893 -519Q2921 -450 2921 -365Q2921 -280 2893 -211Q2865 -142 2810 -93Q2756 -43 2679 -17Q2601 10 2502 10ZM2502 -160Q2563 -160 2609 -182Q2654 -204 2679 -250Q2704 -296 2704 -365Q2704 -418 2690 -456Q2676 -494 2649 -520Q2622 -545 2585 -558Q2547 -570 2502 -570Q2440 -570 2394 -548Q2348 -526 2323 -481Q2297 -435 2297 -365Q2297 -312 2312 -274Q2327 -236 2354 -210Q2380 -185 2418 -172Q2456 -160 2502 -160ZM3136 0L3136 -574L3350 -574L3350 0ZM2909 -558L2909 -729L3582 -729L3582 -558ZM4146 0L3934 -281L3810 -152L3810 -402L4117 -729L4395 -729L4088 -427L4418 0ZM3605 0L3605 -729L3820 -729L3820 0ZM4430 0L4430 -729L4645 -729L4645 0ZM5141 -133L5536 -158L5571 -158L5571 0L5099 0ZM5099 10Q4999 10 4920 -17Q4842 -43 4788 -93Q4734 -142 4706 -211Q4678 -280 4678 -365Q4678 -450 4706 -519Q4734 -588 4788 -637Q4842 -686 4921 -712Q4999 -739 5100 -739Q5199 -739 5277 -712Q5354 -686 5409 -637Q5463 -588 5491 -519Q5519 -450 5519 -365Q5519 -280 5490 -211Q5462 -142 5408 -93Q5354 -43 5277 -17Q5199 10 5099 10ZM5100 -160Q5161 -160 5206 -182Q5252 -204 5277 -250Q5302 -296 5302 -365Q5302 -418 5288 -456Q5274 -494 5247 -520Q5220 -545 5183 -558Q5145 -570 5100 -570Q5038 -570 4992 -548Q4946 -526 4920 -481Q4895 -435 4895 -365Q4895 -312 4910 -274Q4924 -236 4951 -210Q4978 -185 5016 -172Q5053 -160 5100 -160Z';
var IMQ=window.IMQ={traco:TRACO,raiz:raiz,t:T,mostrar:function(){},fotos:fotos,eventos:eventos,itens:itens,atual:function(){return atual},ampliar:function(i){ampliar(i)}};
var naFaixa=function(){return itens[atual].querySelector('.moldura')},grande=function(){return $('vfoto')};
function ampliar(i){atual=i;trocar(naFaixa,function(){ver(i)},grande)}
function fechar(){if(!visor.open)return;if(IMQ.lenis)IMQ.lenis.start();if(deNome){visor.close();deNome.focus({preventScroll:true});deNome=null;galeria=fotos;atual=0;return}trocar(grande,function(){
  faixa.classList.add('parada');visor.close();itens[atual].querySelector('button').focus({preventScroll:true});IMQ.mostrar(atual);if(calmo||!document.startViewTransition)faixa.classList.remove('parada')},naFaixa)}
/* Visor no celular: arrastar pro lado troca a foto */
var tx=null;visor.addEventListener('touchstart',function(e){tx=e.touches.length===1?e.touches[0].clientX:null},{passive:true});visor.addEventListener('touchend',function(e){if(tx===null||(window.visualViewport&&visualViewport.scale>1.05))return;var d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>50)ver(atual+(d<0?1:-1))});
$('vant').onclick=function(){ver(atual-1)};$('vprox').onclick=function(){ver(atual+1)};$('vfecha').onclick=fechar;
visor.onclick=function(e){if(e.target===visor)fechar()};
visor.oncancel=function(e){e.preventDefault();fechar()};
visor.onkeydown=function(e){if(e.key==='ArrowLeft')ver(atual-1);if(e.key==='ArrowRight')ver(atual+1)};

/* Eventos */
eventos.forEach(function(ev){
  var tem=/^https?:\/\//i.test(ev.drive||''),li=el('li'),a=el(tem?'a':'div',{className:'linha'});
  if(tem)Object.assign(a,{href:ev.drive,target:'_blank',rel:'noopener'});
  var tiras=el('div',{className:'tiras'});(ev.fotos||[]).forEach(function(f){var d=el('div');d.append(el('img',{src:raiz+'fotos/'+f+'.webp',alt:''}));tiras.append(d)});
  a.append(el('h3',{textContent:ev.nome}),tiras,el('p',{textContent:T(ev.local)}),el(tem?'span':'p',{className:tem?'bt':'estado',textContent:T(tem?'Abrir no Drive':'Fotos em breve')}));
  li.append(a);$('lista').append(li)});

/* Quem já foi fotografado, em ordem alfabética: o nome abre a foto, e as setas do visor passam pelos pilotos */
$('pilotos').style.setProperty('--n',Math.ceil(pilotos.length/2));
pilotos.forEach(function(f,i){var li=el('li'),b=el('button',{type:'button'});b.append(el('b',{textContent:f[2]}),el('span',{textContent:f[3]}));b.onclick=function(){deNome=b;galeria=pilotos;ver(i)};li.append(b);$('pilotos').append(li)});

/* No celular, a barra do navegador some e volta na rolagem: isso muda só a altura e não deve refazer nada */
IMQ.aoMudar=function(f){var w=innerWidth,h=innerHeight,toque=matchMedia('(pointer: coarse)').matches;addEventListener('resize',function(){if(toque&&innerWidth===w&&Math.abs(innerHeight-h)<180)return;w=innerWidth;h=innerHeight;f()})};
IMQ.aoMudar(ajustar);
ajustar();if(document.fonts)document.fonts.ready.then(ajustar);
})();
