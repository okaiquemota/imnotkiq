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
/* Encaixe: na página inicial, quando a roda para, a página segue até a próxima parte e para nela. Só vai pra frente na direção de quem rolou, ou volta se passou um pouco do ponto; com um toque só na roda, fica onde está. Parte mais alta que a tela tem dois pontos, começo e fim */
var capa=document.querySelector('.capa'),relogio=0,de=0,gesto=false,
topo=function(x){var y=0;for(;x;x=x.offsetParent)y+=x.offsetTop;return y},
pontos=function(){var h=innerHeight,p=[0],fim=document.documentElement.scrollHeight-h;[].forEach.call(document.querySelectorAll('main section:not(.capa)'),function(s){var t=s.querySelector('.cab h2'),a=topo(t||s),b=topo(s)+s.offsetHeight,sobra=h-(b-a),y=a-(t?Math.max(84,sobra/2):sobra/2);p.push(y);if(t&&b+28-h>y+60)p.push(b+28-h)});p.push(fim);return p.map(function(y){return Math.round(Math.max(0,Math.min(fim,y)))}).sort(function(a,b){return a-b})},
encaixa=function(){gesto=false;var y=l.targetScroll,d=Math.sign(y-de),h=innerHeight,ir=null,perto=1e9;if(!d)return;
  pontos().forEach(function(p){var k=(p-y)*d,ok=k>=0?k<=h*.8:-k<=h*.3&&(p-de)*d>8;if(ok&&Math.abs(k)<perto){perto=Math.abs(k);ir=p}});
  if(ir===null||perto<2)return;l.scrollTo(ir,Math.abs(l.velocity)>3?{lerp:.065}:{duration:1.1,easing:function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}})};
if(capa){addEventListener('wheel',function(e){if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;if(!gesto){gesto=true;de=scrollY}clearTimeout(relogio);relogio=setTimeout(encaixa,150)},{passive:true});
['pointerdown','keydown'].forEach(function(t){addEventListener(t,function(){clearTimeout(relogio);gesto=false})})}
/* Aba escondida ou volta pelo navegador: recomeça do ponto onde a página está */
addEventListener('pageshow',function(e){if(e.persisted){l.resize();aqui()}});
})();
