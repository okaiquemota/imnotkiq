/* Rolagem suave (Lenis), só com mouse ou touchpad. No celular fica a rolagem do aparelho, e quem pediu menos movimento não recebe nada disso */
(function(){
'use strict';
if(!window.Lenis||!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
/* lerp: quanto menor, mais longo o deslize */
var l=new Lenis({lerp:.08,wheelMultiplier:1,autoRaf:true,anchors:true});window.IMQ={lenis:l,vai:function(y){aqui();l.scrollTo(y)}};
/* Acerta o Lenis com o ponto real da página. Sem isso, ele ignora um pedido igual ao último destino que conhece */
function aqui(){l.scrollTo(scrollY,{immediate:true,force:true})}
/* Teclado: quem manda é o navegador. O deslize que ainda estava andando para, senão os dois brigam */
addEventListener('keydown',function(e){if(/^(End|Home|PageUp|PageDown|ArrowUp|ArrowDown| |Tab)$/.test(e.key))aqui()});
/* Aba escondida ou volta pelo navegador: recomeça do ponto onde a página está */
addEventListener('pageshow',function(e){if(e.persisted){l.resize();aqui()}});
})();
