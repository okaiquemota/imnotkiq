/* Página de evento: troca a foto grande pelas miniaturas, setas, teclado, dedo ou nome */
(function(){
'use strict';
var q=function(s){return document.querySelector(s)},t=[].slice.call(document.querySelectorAll('.fita a')),quadro=q('.quadro'),foto=quadro.querySelector('img'),fita=q('.fita'),calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,i=0,vez=0;
function achar(){var h=location.hash.match(/^#foto-(\d+)$/);return h&&t[h[1]-1]?h[1]-1:0}
function perto(k,m){var a=t[k],x=a.offsetLeft-(fita.clientWidth-a.offsetWidth)/2;fita.scrollTo({left:x,behavior:m&&!calmo?'smooth':'instant'})}
function carrega(k){var m=new Image();m.src=t[(k+t.length)%t.length].href;return m}
function ver(n,inicio){n=(n+t.length)%t.length;if(n===i&&!inicio)return;t[i].removeAttribute('aria-current');i=n;var a=t[i],mini=a.querySelector('img'),v=++vez,m=carrega(i);a.setAttribute('aria-current','true');
  q('.credito b').textContent=a.dataset.t;q('.credito span span').textContent=a.dataset.c?', '+a.dataset.c:'';q('.credito i').textContent=(i+1)+' '+quadro.dataset.de+' '+t.length;q('.barra i').style.transform='scaleX('+(i+1)/t.length+')';perto(i,!inicio);
  if(!inicio)history.replaceState(history.state,'',i?'#foto-'+(i+1):location.pathname+location.search);var l=q('.idioma a');l.hash=i?'foto-'+(i+1):'';
  /* A foto nova só entra depois de aberta; a antiga se apaga por cima dela */
  (m.decode?m.decode():Promise.resolve()).catch(function(){}).then(function(){if(v!==vez)return;m.alt=mini.alt;m.draggable=false;var velha=foto;foto=m;[].forEach.call(quadro.querySelectorAll('.sai'),function(x){x.remove()});quadro.prepend(m);if(calmo||inicio)velha.remove();else{velha.setAttribute('aria-hidden','true');velha.getBoundingClientRect();velha.classList.add('sai');setTimeout(function(){velha.remove()},420)}carrega(i+1);carrega(i-1)})}
t.forEach(function(a,k){a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();ver(k)})});
q('#eant').onclick=function(){ver(i-1)};q('#eprox').onclick=function(){ver(i+1)};
addEventListener('keydown',function(e){if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();var f=t.indexOf(document.activeElement)>=0;ver(i+d);if(f)t[i].focus({preventScroll:true})});
var x0=null,y0=0;quadro.addEventListener('touchstart',function(e){x0=e.touches.length===1?e.touches[0].clientX:null;y0=e.touches[0].clientY},{passive:true});
quadro.addEventListener('touchend',function(e){if(x0===null||(window.visualViewport&&visualViewport.scale>1.05))return;var d=e.changedTouches[0].clientX-x0,y=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(d)>45&&Math.abs(d)>Math.abs(y))ver(i+(d<0?1:-1))});
/* Nome na lista: sobe até a foto dele */
[].forEach.call(document.querySelectorAll('.pilotos button'),function(b){b.onclick=function(){ver(+b.dataset.i);q('.palanque').scrollIntoView({block:'end',behavior:calmo?'instant':'smooth'});t[i].focus({preventScroll:true})}});
addEventListener('hashchange',function(){ver(achar())});
if(achar())ver(achar(),true);else{carrega(1);q('.barra i').style.transform='scaleX('+1/t.length+')'}
addEventListener('load',function(){perto(i)});
})();
