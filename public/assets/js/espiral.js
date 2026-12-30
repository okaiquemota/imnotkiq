/* Abertura: as fotos sobem em espiral em volta do nome. Fica logo depois das fotos na página, pra já nascer no lugar */
(function(){
'use strict';
var g=document.querySelector('.espiral'),ls=[].slice.call(g.children),n=ls.length,calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,raiz=document.documentElement,TAU=Math.PI*2;
/* pos: quanto a espiral andou, em fotos. vel: fotos por segundo; sentido muda a cada estrela */
var pos=0,sentido=1,vel=0,antes=0,quadro=0,visto=true,raio=0,passo=0,volta=12,tx=0,ty=0,ax=0,ay=0,ys=0,BASE=.42,SALTO=9;
try{var c=JSON.parse(sessionStorage.getItem('imq-capa'));sessionStorage.removeItem('imq-capa');if(c){pos=c[0];sentido=c[1]}}catch(e){}
/* O tamanho sai da tela: a coluna inteira passa um pouco do alto e do pé, pra foto trocar de lado sem ninguém ver */
function mede(){var l=g.clientWidth,a=g.clientHeight,pe=l<a;volta=pe?9.5:12;raio=pe?Math.min(l*.47,a*.34):Math.min(l*.33,a*.72);var c=raio*TAU/volta*(pe?.8:.74);passo=(a*1.12+c*2.2)/(n/volta);g.style.setProperty('--c',c.toFixed(1)+'px');g.style.setProperty('--p',(raio*3).toFixed(0)+'px')}
function desenha(){var cs=Math.cos(ty),sn=Math.sin(ty);for(var i=0;i<n;i++){var u=((i+pos)%n+n)%n-n/2,b=u/volta*TAU+tx,x=raio*Math.sin(b),z=raio*Math.cos(b),y=-u/volta*passo,f=(z/raio+1)/2,s=ls[i].style;
  /* Atrás do nome a foto vira de costas; meia-volta a mais deixa ela sempre do lado certo */
  s.transform='translate3d('+x.toFixed(1)+'px,'+(y*cs-z*sn).toFixed(1)+'px,'+(y*sn+z*cs).toFixed(1)+'px) rotateX('+(-ty).toFixed(4)+'rad) rotateY('+(z<0?b+Math.PI:b).toFixed(4)+'rad)';
  s.opacity=(.36+.64*f*f*(3-2*f)).toFixed(3);s.zIndex=Math.round(f*100)}}
function anda(t){var dt=Math.min(.05,(t-antes)/1000||.016);antes=t;vel+=(BASE*sentido-vel)*Math.min(1,dt*1.5);pos=(pos+vel*dt)%n;tx+=(ax-tx)*Math.min(1,dt*2.5);ty+=(ay-ty)*Math.min(1,dt*2.5);desenha();quadro=visto?requestAnimationFrame(anda):0}
mede();vel=BASE*sentido;ax=0;desenha();
addEventListener('resize',function(){mede();desenha()});
var est=document.querySelector('.marca');est.setAttribute('aria-label',est.dataset.foto);
/* Estrela: a próxima abertura traz outras fotos pra frente e gira pro outro lado, começando rápido */
function vira(){pos=(pos+SALTO)%n;sentido=-sentido;vel=sentido*5;desenha()}
var ultima=null;
est.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey||scrollY>innerHeight*.5)return;e.preventDefault();if(scrollY)window.IMQ?IMQ.vai(0):scrollTo({top:0});if(calmo||!document.startViewTransition)return vira();
  if(ultima)ultima.skipTransition();raiz.classList.add('virou','logo');var t=document.createElement('div');t.className='traco';var v=ultima=document.startViewTransition(function(){document.body.appendChild(t);vira()});
  v.ready.catch(function(){});v.finished.then(function(){t.remove();if(ultima===v){ultima=null;raiz.classList.remove('virou','logo')}})});
document.querySelector('.idioma a').addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;try{sessionStorage.setItem('imq-capa',JSON.stringify([(pos+SALTO)%n,-sentido]))}catch(x){}});
if(calmo)return;
if(raiz.classList.contains('troca'))vel=sentido*5;
/* Fora da tela, para de vez */
function olha(){visto=scrollY<g.clientHeight;if(visto&&!quadro){antes=performance.now();quadro=requestAnimationFrame(anda)}}olha();
ys=scrollY;addEventListener('scroll',function(){var d=scrollY-ys;ys=scrollY;olha();if(visto&&Math.abs(d)<innerHeight)vel=Math.max(-7,Math.min(7,vel+d*.012*sentido))},{passive:true});
if(matchMedia('(hover:hover) and (pointer:fine)').matches)addEventListener('pointermove',function(e){if(e.pointerType==='touch'||!visto)return;ax=(e.clientX/innerWidth-.5)*.3;ay=(e.clientY/innerHeight-.5)*-.16},{passive:true});
})();
