/* Efeitos: assinatura que se escreve e abertura que fica pra trás na rolagem */
(function(){
'use strict';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var q=function(s){return document.querySelector(s)};

/* A assinatura se escreve inteira, uma vez, quando aparece na tela */
var assina=q('.frase .assina');assina.classList.add('espera');
new IntersectionObserver(function(v,o){if(!v[v.length-1].isIntersecting)return;o.disconnect();assina.classList.add('escreve');assina.classList.remove('espera')},{threshold:.6}).observe(assina);

/* Abertura: a foto fica pra trás na rolagem */
var abre=q('.abre'),quadro=abre.querySelector('picture'),ped=0;
function fundo(){ped=0;if(matchMedia('(pointer: coarse)').matches)return;if(scrollY<innerHeight*1.1)quadro.style.transform='translateY('+Math.min(scrollY,innerHeight)*.22+'px)'}
addEventListener('scroll',function(){if(!ped)ped=requestAnimationFrame(fundo)},{passive:true});fundo();
})();
