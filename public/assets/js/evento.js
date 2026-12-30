/* Página de evento: troca a foto grande pelas miniaturas, setas, teclado, dedo ou nome */
(function(){
'use strict';
var q=function(s){return document.querySelector(s)},t=[].slice.call(document.querySelectorAll('.fita a')),quadro=q('.quadro'),foto=quadro.querySelector('img'),fita=q('.fita'),calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,i=0,vez=0,vis=t.map(function(_,k){return k}),sel=[].slice.call(document.querySelectorAll('.filtro select')),manda=q('.manda');
function achar(){var h=location.hash.match(/^#foto-(\d+)$/);return h&&t[h[1]-1]?h[1]-1:0}
function perto(k,m){var a=t[k],x=a.offsetLeft-(fita.clientWidth-a.offsetWidth)/2;fita.scrollTo({left:x,behavior:m&&!calmo?'smooth':'instant'})}
function carrega(k){var m=new Image();m.src=t[k].href;return m}
/* A foto que vem d passos depois, só entre as que passaram no filtro */
function passa(d){var p=vis.indexOf(i);return vis[(p+d+vis.length)%vis.length]}
function ver(n,inicio,forca){if(vis.indexOf(n)<0)filtra('','',true);if(n===i&&!inicio&&!forca)return;t[i].removeAttribute('aria-current');i=n;var a=t[i],mini=a.querySelector('img'),v=++vez,m=carrega(i);a.setAttribute('aria-current','true');
  q('.credito b').textContent=a.dataset.t;q('.credito span span').textContent=a.dataset.c?', '+a.dataset.c:'';q('.credito i').textContent=(vis.indexOf(i)+1)+' '+quadro.dataset.de+' '+vis.length;q('.barra i').style.transform='scaleX('+(vis.indexOf(i)+1)/vis.length+')';perto(i,!inicio);
  if(!inicio)history.replaceState(history.state,'',i?location.search+'#foto-'+(i+1):location.pathname+location.search);var l=q('.idioma a');l.hash=i?'foto-'+(i+1):'';
  /* A foto nova só entra depois de aberta; a antiga se apaga por cima dela */
  (m.decode?m.decode():Promise.resolve()).catch(function(){}).then(function(){if(v!==vez)return;m.alt=mini.alt;if(m.naturalWidth)m.style.setProperty('--ar',m.naturalWidth/m.naturalHeight);m.draggable=false;var velha=foto;foto=m;[].forEach.call(quadro.querySelectorAll('.sai'),function(x){x.remove()});quadro.prepend(m);if(calmo||inicio)velha.remove();else{velha.setAttribute('aria-hidden','true');velha.getBoundingClientRect();velha.classList.add('sai');setTimeout(function(){velha.remove()},420)}carrega(passa(1));carrega(passa(-1))})}
/* Filtro por piloto ou por carro, um de cada vez. O endereço guarda a escolha (?piloto= ou ?carro=), e é ele que o botão copia. "bmw" vale pra todos os BMW; nome de piloto tem que ser igual, senão Juninho traria Juninho Truck */
function filtra(campo,valor,quieto){var c=valor?t.map(function(_,k){return k}).filter(function(k){return(t[k].dataset[campo]||'').split(' ').some(function(x){return x===valor||campo==='carro'&&x.indexOf(valor+'-')===0})}):[];if(!c.length){campo=valor='';c=t.map(function(_,k){return k})}
  vis=c;t.forEach(function(a,k){a.parentNode.hidden=vis.indexOf(k)<0});sel.forEach(function(s){s.value=s.dataset.q===campo?valor:'';s.classList.toggle('tem',!!s.value)});manda.hidden=!valor;['#eant','#eprox'].forEach(function(b){q(b).disabled=vis.length<2});
  var u=valor?'?'+campo+'='+valor:'';history.replaceState(history.state,'',location.pathname+u+location.hash);q('.idioma a').search=u;if(!quieto)ver(vis.indexOf(i)<0?vis[0]:i,false,true)}
function lido(){var u=new URLSearchParams(location.search),c=['piloto','carro'].filter(function(k){return u.get(k)})[0];return c?[c,u.get(c).toLowerCase()]:['','']}
sel.forEach(function(s){s.addEventListener('change',function(){filtra(s.dataset.q,s.value)})});
/* No celular abre a folha de compartilhar; no computador, copia */
var folha=navigator.share&&matchMedia('(pointer:coarse)').matches,rotulo=folha?manda.dataset.manda:manda.textContent,espera=0;manda.textContent=rotulo;
manda.addEventListener('click',function(){var u=location.origin+location.pathname+location.search;if(folha)return void navigator.share({title:document.title,url:u}).catch(function(){});navigator.clipboard.writeText(u).then(function(){manda.textContent=manda.dataset.ok;clearTimeout(espera);espera=setTimeout(function(){manda.textContent=rotulo},2200)}).catch(function(){prompt('',u)})});
t.forEach(function(a,k){a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();ver(k)})});
q('#eant').onclick=function(){ver(passa(-1))};q('#eprox').onclick=function(){ver(passa(1))};
addEventListener('keydown',function(e){if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.target.closest('select'))return;var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();var f=t.indexOf(document.activeElement)>=0;ver(passa(d));if(f)t[i].focus({preventScroll:true})});
var x0=null,y0=0;quadro.addEventListener('touchstart',function(e){x0=e.touches.length===1?e.touches[0].clientX:null;y0=e.touches[0].clientY},{passive:true});
quadro.addEventListener('touchend',function(e){if(x0===null||(window.visualViewport&&visualViewport.scale>1.05))return;var d=e.changedTouches[0].clientX-x0,y=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(d)>45&&Math.abs(d)>Math.abs(y))ver(passa(d<0?1:-1))});
/* Nome na lista: filtra e sobe até as fotos dele */
[].forEach.call(document.querySelectorAll('.pilotos button'),function(b){b.onclick=function(){filtra(b.dataset.q,b.dataset.v,true);ver(vis.indexOf(+b.dataset.i)<0?vis[0]:+b.dataset.i,false,true);var pa=q('.palanque'),ln=window.IMQ;if(ln)ln.vai(Math.max(0,scrollY+pa.getBoundingClientRect().bottom-innerHeight));else pa.scrollIntoView({block:'end',behavior:calmo?'instant':'smooth'});t[i].focus({preventScroll:true})}});
addEventListener('hashchange',function(){ver(achar())});
var l0=lido();if(l0[0])filtra(l0[0],l0[1],true);var i0=achar();if(vis.indexOf(i0)<0||!location.hash)i0=vis[0];
if(i0||quadro.dataset.veio||vis.length<t.length)ver(i0,true);else{carrega(passa(1));q('.barra i').style.transform='scaleX('+1/t.length+')'}
addEventListener('load',function(){perto(i)});
})();
