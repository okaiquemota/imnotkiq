/* Roda: as fotos ficam na borda de uma roda grande, que gira conforme a página rola.
   A do centro fica sempre reta, inteira e nítida. Com movimento reduzido, vale o carrossel simples (galeria.js). */
(function(){
'use strict';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var I=window.IMQ,$=function(i){return document.getElementById(i)},lim=function(v,a,b){return Math.min(b===undefined?1:b,Math.max(a||0,v))};
var sec=$('fotos'),faixa=$('faixa'),ant=$('fant'),prox=$('fprox'),barra=$('fbarra'),aviso=$('faviso'),itens=I.itens,F=I.fotos,n=itens.length;if(n<3)return;
I.roda=true;sec.classList.add('roda');
var pista=document.createElement('div'),palco=document.createElement('div'),pe=document.createElement('div'),leg=document.createElement('div');
pista.className='pista';palco.className='palco';pe.className='perna';leg.className='leg';leg.setAttribute('aria-hidden','true');
leg.innerHTML='<p class="nomef"></p><p class="carrof"></p><p class="evf"></p>';
sec.append(pista);pista.append(palco);pe.append(leg,sec.querySelector('.setas'));palco.append(faixa,pe,sec.querySelector('.barra'));
/* Janela de cor: fora do centro, a foto é impressão e só um retângulo em volta do carro fica em cor.
   Ideia das montagens do Instagram de Kaique. Medidas em fração da foto: esquerda, cima, direita, baixo */
var JAN={'pedro-sombra-bmw-e36':[.06,.42,.96,.77],'juninho-truck-caminhao-noite':[.21,.27,.86,.77],'joao-barion-mustang-traseira':[.1,.42,.95,.77],'kawasaki-ninja-h2-race-100-200':[.13,.26,.86,.79],'lucas-hanazono-silvia-s15':[.12,.5,.93,.8],'chevrolet-corvette-ultimate-drift':[.03,.44,.97,.82],'porsche-718-boxster-race-100-200':[.03,.33,.97,.75],'valentina-piaz-nissan-370z-aceno':[.05,.26,.94,.76],'bmw-e36-ultimate-drift':[.2,.46,.82,.74],'honda-cb1000r-race-100-200':[.03,.17,.97,.86],'juninho-truck-por-do-sol':[.18,.16,.88,.88],'gui-castagna-bmw-m2-desfile':[.25,.49,.97,.92],'bmw-s1000rr-race-100-200':[.2,.18,.92,.85],'subaru-impreza-ultimate-drift':[.12,.44,.86,.74],'pedro-sombra-bmw-e36-noite':[.05,.56,.9,.84]};
var P=itens.map(function(l){var f=document.createElement('i');f.className='foco';l.querySelector('button').append(f);return{l:l,m:l.querySelector('.moldura'),i:l.querySelector('img'),j:JAN[(l.querySelector('img').getAttribute('src').match(/([^/]+)\.\w+$/)||[])[1]]||[.14,.34,.86,.76]}}),W,H,R,cy,ang=[],pos=-.9,vis=false,rid=0,ult=0,ativa=-1,passo=0;
function medir(){
  W=palco.clientWidth;H=palco.clientHeight;var baixa=H<520,cel=W<801&&!baixa,nomeH=cel?parseFloat(getComputedStyle(leg.firstChild).fontSize)*1.9+96:0,h=cel?Math.min(W*1.06,H-nomeH-84):Math.min(H*(baixa?.62:.69),W*.74/.8),w=h*.8;R=Math.max(W*1.2,h*2.3);
  cy=cel?Math.max(h/2+44,(H-nomeH)*.5+12):H*(baixa?.36:.41);
  var a=0,ant2=0;P.forEach(function(p,i){var r=F[i][5]||.8;p.w=r>1?Math.min(w*1.4,W*.88):w;p.h=p.w/r;if(i)a+=(ant2/2+p.w/2+w*(W<801?.03:.13))/R;ant2=p.w;ang[i]=a;p.l.style.width=p.w+'px'});
  passo=W<801?250:lim(W*.24,300,420);pista.style.height=Math.round(passo*(n-1)+H)+'px'}
/* posição em "fotos": 0 é a primeira no centro. A rolagem demora mais em cada foto centrada */
function alvo(){var t=pista.getBoundingClientRect().top;if(t>0)return -.9*lim(t/(H*.8));
  var v=lim(-t/(passo*(n-1)))*(n-1),b=Math.floor(v),f=v-b;return b+f-Math.sin(f*6.28318)*.1}
function angDe(p){if(p<0)return p*(ang[1]-ang[0]);var b=Math.min(n-2,Math.floor(p));return ang[b]+(p-b)*(ang[b+1]-ang[b])}
function janela(j,z){var c=function(v,cheio){return ((cheio+(v-cheio)*z)*100).toFixed(2)+'%'},a=c(j[0],0),b=c(j[1],0),d=c(j[2],1),e=c(j[3],1);return 'polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,'+a+' '+b+','+a+' '+e+','+d+' '+e+','+d+' '+b+','+a+' '+b+')'}
function mostra(i){if(i===ativa)return;ativa=i;var f=F[i],t=[f[2],f[3],f[4]];[].forEach.call(leg.children,function(e,k){e.textContent=t[k];if(k===2){var o=document.createElement('i');o.textContent=(i+1)+' '+I.t('de')+' '+n;e.append(o)}e.style.animation='none';void e.offsetWidth;e.style.animation=''});
  ant.setAttribute('aria-disabled',i===0);prox.setAttribute('aria-disabled',i===n-1)}
function pintar(ag){
  rid=0;var q=alvo(),dt=ult?Math.min(6,(ag-ult)/16.7):1,d=q-pos;ult=ag;pos+=d*(1-Math.pow(.88,dt));if(Math.abs(d)<.0008)pos=q;
  var c=angDe(pos);P.forEach(function(p,i){var a=ang[i]-c,k=lim(Math.abs(pos-i)),x=R*Math.sin(a),y=R*(1-Math.cos(a)),fora=Math.abs(a)>1.5||Math.abs(x)>W/2+p.w*1.2;
    p.l.style.opacity=fora?0:1;p.l.style.pointerEvents=fora?'none':'';if(fora)return;var e=1-.2*(k*k*(3-2*k));
    p.l.style.zIndex=100-Math.round(Math.abs(pos-i)*4);p.l.style.transform='translate(-50%,-50%) translate('+x.toFixed(2)+'px,'+(cy-H/2+y).toFixed(2)+'px) rotate('+(a*57.2958).toFixed(3)+'deg) scale('+e.toFixed(4)+')';
    p.l.classList.toggle('focado',Math.abs(pos-i)<.16);p.m.style.setProperty('--sombra',(k*(p.x?0:.38)).toFixed(3));if(p.x){var z=lim((k-.1)/.62);z=z*z*(3-2*z);if(z!==p.nv){p.nv=z;p.x.style.visibility=z?'visible':'hidden';p.x.style.clipPath=janela(p.j,z)}}p.i.style.transform='translateX('+(lim(a*2.4,-1,1)*4).toFixed(2)+'%) scale(1.09)';if(p.x)p.x.style.transform=p.i.style.transform});
  mostra(Math.round(lim(pos,0,n-1)));leg.style.opacity=1-lim(-pos*1.6);barra.style.width=100/n+'%';barra.style.transform='translateX('+lim(pos,0,n-1)*100+'%)';
  if(vis&&pos!==q)rid=requestAnimationFrame(pintar);else ult=0}
function acorda(){if(!rid)rid=requestAnimationFrame(pintar)}
function ir(i,ja){i=lim(i,0,n-1);var y=pista.getBoundingClientRect().top+scrollY+i*passo+(i?0:1),l=I.lenis;
  if(ja){if(l)l.scrollTo(y,{immediate:true,force:true});else scrollTo({top:y,behavior:'instant'});pos=i;pintar(performance.now())}
  else if(l)l.scrollTo(y,{duration:1.2,force:true});else scrollTo({top:y,behavior:'smooth'})}
function anda(d){var i=Math.round(lim(alvo(),0,n-1))+d;if(i<0||i>=n)return;ir(i);aviso.textContent=I.t('Foto')+' '+(i+1)+' '+I.t('de')+' '+n+': '+F[i][2]}
ant.onclick=function(){anda(-1)};prox.onclick=function(){anda(1)};
I.mostrar=function(i){ir(i,true)};
/* Arrastar de lado, com dedo ou mouse, passa a foto */
var x0=null,y0=0,mexeu=false;
palco.addEventListener('pointerdown',function(e){if(e.button)return;x0=e.clientX;y0=e.clientY;mexeu=false});
addEventListener('pointermove',function(e){if(x0!==null&&Math.abs(e.clientX-x0)>8)mexeu=true});
addEventListener('pointerup',function(e){if(x0===null)return;var d=e.clientX-x0;if(Math.abs(d)>40&&Math.abs(d)>Math.abs(e.clientY-y0)*1.2)anda((d<0?1:-1)*Math.max(1,Math.round(Math.abs(d)/(P[0].w*1.1))));x0=null});
addEventListener('pointercancel',function(){x0=null});
faixa.addEventListener('dragstart',function(e){e.preventDefault()});
itens.forEach(function(l,i){var b=l.querySelector('button');
  b.addEventListener('click',function(e){if(mexeu&&e.detail){e.stopImmediatePropagation();mexeu=false;return}if(i!==Math.round(lim(pos,0,n-1))){e.stopImmediatePropagation();ir(i)}},true);
  b.addEventListener('focus',function(){if(b.matches(':focus-visible')&&Math.abs(pos-i)>.3)ir(i,true)});
  b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d||!itens[i+d])return;e.preventDefault();itens[i+d].querySelector('button').focus({preventScroll:true});ir(i+d,true)})});
addEventListener('scroll',acorda,{passive:true});
var lw=0,lh=0,regrava=0;new ResizeObserver(function(){if(palco.clientWidth===lw&&palco.clientHeight===lh)return;lw=palco.clientWidth;lh=palco.clientHeight;medir();acorda();clearTimeout(regrava);regrava=setTimeout(function(){P.forEach(function(p,i){if(p.x)grava(i)})},300)}).observe(palco);
new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting;acorda()},{rootMargin:'30%'}).observe(pista);
medir();acorda();
/* Quem está fora do centro vira impressão de xerox; ao chegar no centro, a janela de cor abre até a borda */
/* As fotos de fora ficam em torno de 87% do tamanho: o canvas desconta isso pro ponto sair igual ao do resto */
function grava(i){var p=P[i],h=I.pontos(p.h*.87),w=I.pontos(p.w*.87),C=I.cores,k=[[C.sujo,C.preto],[C.claro,C.fundo],[C.roxo,C.preto,C.claro],[C.sujo,C.fundo]][i%4];if(Math.abs(p.x.width-w)<3&&p.gr===I.g)return;p.gr=I.g;I.xerox(p.x,p.i,w,h,{luz:true,forca:.84,tinta:k[0],papel:k[1],brilho:k[2]})}
function imprimir(i){if(i>=n)return;var p=P[i],feito=function(){var c=document.createElement('canvas');c.className='xerox';c.setAttribute('aria-hidden','true');c.style.visibility='hidden';p.m.append(c);p.x=c;grava(i);acorda();(window.requestIdleCallback||setTimeout)(function(){imprimir(i+1)},{timeout:250})};
  if(p.i.complete&&p.i.naturalWidth)feito();else p.i.addEventListener('load',feito,{once:true})}
addEventListener('load',function(){setTimeout(function(){imprimir(0)},600)});
})();
