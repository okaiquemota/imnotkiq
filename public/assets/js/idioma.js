/* PT/EN: ao trocar de língua, a página abre no mesmo ponto da rolagem */
(function(){
'use strict';
var I=window.IMQ,partes=[].slice.call(document.querySelectorAll('main section,.fim')),chave='imq-idioma';
function lugar(){for(var i=partes.length-1;i>0;i--){var r=partes[i].getBoundingClientRect();if(r.top<=1)break}var b=partes[i].getBoundingClientRect();return[i,Math.max(0,-b.top/b.height)]}
document.querySelector('.idioma').addEventListener('click',function(e){var a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;if(a.hasAttribute('aria-current')){e.preventDefault();return}try{sessionStorage.setItem(chave,JSON.stringify(lugar()))}catch(x){}});
var volta=null;try{volta=JSON.parse(sessionStorage.getItem(chave));sessionStorage.removeItem(chave)}catch(x){}
if(!volta||!partes[volta[0]])return;
function ir(){var b=partes[volta[0]].getBoundingClientRect(),y=Math.round(b.top+scrollY+volta[1]*b.height);if(I.lenis){I.lenis.resize();I.lenis.scrollTo(y,{immediate:true,force:true})}else scrollTo({top:y,behavior:'instant'})}
var mexeu=false;['wheel','touchstart','keydown'].forEach(function(t){addEventListener(t,function(){mexeu=true},{once:true,passive:true})});
ir();if(document.fonts)document.fonts.ready.then(function(){requestAnimationFrame(function(){if(!mexeu)ir()})});
})();
