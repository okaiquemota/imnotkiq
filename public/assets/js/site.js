/* Fotos da abertura e entrada das partes */
(function(){
'use strict';
var calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Abertura: uma foto por vez, com passagem lenta. Só troca se a próxima já abriu */
var fs=[].slice.call(document.querySelectorAll('.telas img')),i=0;
if(fs.length&&!calmo){fs.forEach(function(f){f.loading='eager'});setInterval(function(){if(document.hidden||scrollY>innerHeight)return;var n=(i+1)%fs.length;if(!fs[n].complete||!fs[n].naturalWidth)return;fs[i].classList.remove('vez');fs[n].classList.add('vez');i=n},6500)}
/* As partes entram de leve quando aparecem */
if(!calmo){var io=new IntersectionObserver(function(v){v.forEach(function(x){if(x.isIntersecting){x.target.classList.remove('espera');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});
  [].forEach.call(document.querySelectorAll('.cab,.mosaico li,.lista li,#sobre>*,#contato>*,.pilotos'),function(x){if(x.getBoundingClientRect().top>innerHeight){x.classList.add('espera');io.observe(x)}})}
/* Foto que não carregou é pedida de novo até três vezes; texto não é copiado */
addEventListener('error',function(e){var m=e.target,k;if(m.tagName!=='IMG'||(k=(+m.dataset.vez||0)+1)>3)return;m.dataset.vez=k;setTimeout(function(){m.removeAttribute('srcset');m.src=m.src.replace(/&vez=.*/,'')+(m.src.indexOf('?')<0?'?':'&')+'vez='+k},500*k)},true);
['copy','cut'].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()})});
})();
