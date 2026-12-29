/* Carrossel: rolagem nativa (dedo, trackpad e teclado), setas, arrasto com o mouse e barra de progresso */
(function(){
'use strict';
if(window.IMQ.roda)return;
var I=window.IMQ,faixa=document.getElementById('faixa'),ant=document.getElementById('fant'),prox=document.getElementById('fprox'),barra=document.getElementById('fbarra'),aviso=document.getElementById('faviso');
var calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,itens=I.itens,max=0,ped=0;
var folga=function(){return parseFloat(getComputedStyle(faixa).paddingLeft)};
var posDe=function(i){return itens[i].offsetLeft-itens[0].offsetLeft};
function atual(){var x=faixa.scrollLeft,m=0;itens.forEach(function(l,i){if(Math.abs(posDe(i)-x)<Math.abs(posDe(m)-x))m=i});return m}
/* Profundidade: quem sai fica pra trás e a próxima passa por cima; quem chega vem de longe e se abre.
   A foto anda um pouco dentro da moldura. Parada no lugar, ela fica reta e inteira na cor. */
var pecas=itens.map(function(l){return{l:l,b:l.querySelector('button'),m:l.querySelector('.moldura'),i:l.querySelector('img'),t:l.querySelector('span')}}),lim=function(v){return Math.min(1,Math.max(0,v))};
function fundo(){if(calmo)return;var x=faixa.scrollLeft,W=faixa.clientWidth,fimd=lim((faixa.scrollWidth-W-x)/(W*.25));
  var g=pecas.map(function(p,i){return[posDe(i)-x,p.l.offsetWidth]});
  pecas.forEach(function(p,i){var e=g[i][0],w=g[i][1],sai=lim(-e/w),vem=lim((e-W*.42)/(W*.58))*fimd;
    p.m.style.visibility=sai>=1?'hidden':'';
    p.b.style.transform=sai?'translateX('+Math.min(-e,w)*.8+'px)':'';
    p.m.style.transform=sai?'scale('+(1-.16*sai)+')':vem?'perspective(1400px) rotateY('+-20*vem+'deg) scale('+(1-.1*vem)+')':'';
    p.m.style.setProperty('--sombra',(sai*.72).toFixed(3));p.t.style.opacity=1-lim(sai*2.2);
    p.i.style.transform='translateX('+(Math.max(-1,Math.min(1,e/W))*4).toFixed(2)+'%) scale(1.09)'})}
function estado(){ped=0;fundo();max=faixa.scrollWidth-faixa.clientWidth;var x=faixa.scrollLeft;
  ant.setAttribute('aria-disabled',x<4);prox.setAttribute('aria-disabled',x>max-4);
  barra.style.transform='translateX('+(max?x/max:0)*(100/(faixa.clientWidth/faixa.scrollWidth)-100)+'%)';barra.style.width=faixa.clientWidth/faixa.scrollWidth*100+'%'}
function ir(i,suave){faixa.scrollTo({left:posDe(Math.max(0,Math.min(itens.length-1,i))),behavior:suave&&!calmo?'smooth':'instant'})}
function passo(d){var x=faixa.scrollLeft;if(d<0?x<4:x>max-4)return;var i=Math.max(0,Math.min(itens.length-1,atual()+d));ir(i,true);aviso.textContent=I.t('Foto')+' '+(i+1)+' '+I.t('de')+' '+itens.length+': '+I.fotos[i][2]}
ant.onclick=function(){passo(-1)};prox.onclick=function(){passo(1)};
faixa.addEventListener('scroll',function(){if(!ped)ped=requestAnimationFrame(estado)},{passive:true});
new ResizeObserver(estado).observe(faixa);

/* Teclado: a foto com foco aparece inteira; setas andam entre as fotos */
itens.forEach(function(l,i){var b=l.querySelector('button');
  b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d||!itens[i+d])return;e.preventDefault();itens[i+d].querySelector('button').focus({preventScroll:true});I.mostrar(i+d,true)});
  b.addEventListener('focus',function(){if(b.matches(':focus-visible'))I.mostrar(i,true)})});
I.mostrar=function(i,suave){var r=itens[i].getBoundingClientRect(),f=folga();if(r.left>=f-2&&r.right<=innerWidth-f+2)return;ir(i,suave)};

/* Arrastar com o mouse, sem abrir a foto sem querer */
var x0=null,s0=0,mexeu=false,ult=0,v=0;
faixa.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;x0=ult=e.clientX;s0=faixa.scrollLeft;mexeu=false;v=0});
addEventListener('pointermove',function(e){if(x0===null)return;var d=e.clientX-x0;if(!mexeu&&Math.abs(d)>6){mexeu=true;faixa.classList.add('puxando')}if(mexeu){v=e.clientX-ult;ult=e.clientX;faixa.scrollLeft=s0-d}});
function larga(){if(x0===null)return;x0=null;if(!mexeu)return;var alvo=faixa.scrollLeft-v*9,m=0;itens.forEach(function(l,i){if(Math.abs(posDe(i)-alvo)<Math.abs(posDe(m)-alvo))m=i});ir(m,true);setTimeout(function(){faixa.classList.remove('puxando')},calmo?0:550)}
addEventListener('pointerup',larga);addEventListener('pointercancel',larga);
faixa.addEventListener('click',function(e){if(mexeu&&e.detail){e.preventDefault();e.stopPropagation()}mexeu=false},true);
faixa.addEventListener('dragstart',function(e){e.preventDefault()});
estado();
})();
