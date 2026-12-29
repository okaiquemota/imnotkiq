/* Cenas: rolagem macia, rastro de fotos na frase, títulos que esticam e a janela com o nome */
(function(){
'use strict';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var I=window.IMQ,lim=function(v){return Math.min(1,Math.max(0,v))},q=function(s){return document.querySelector(s)},mouse=matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Rolagem macia (Lenis, licença MIT), só com mouse */
if(mouse&&window.Lenis){var l=I.lenis=new Lenis({lerp:.075,anchors:{offset:0}});(function r(t){l.raf(t);requestAnimationFrame(r)})(performance.now())}

/* Rastro: as fotos vão ficando pelo caminho do mouse */
var frase=q('.frase');
if(mouse){
  var cx=document.createElement('div');cx.className='rastro';cx.setAttribute('aria-hidden','true');frase.prepend(cx);
  var nomes=I.fotos.map(function(f){return f[0]});I.eventos.forEach(function(e,k){(e.fotos||[]).forEach(function(f,j){nomes.splice(2+(j*2+k)*3,0,I.raiz+'fotos/'+f+'.webp')})});
  var pool=nomes.map(function(f){var i=new Image();i.src=f;i.alt='';cx.append(i);return i}),ux=null,uy=0,n=0,z=1;
  frase.addEventListener('pointermove',function(e){if(e.target.closest('.retrato')){ux=null;return}
    var r=frase.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(ux===null){ux=x;uy=y;return}
    var dx=x-ux,dy=y-uy,d=Math.hypot(dx,dy);if(d<innerWidth*.11)return;ux=x;uy=y;
    var i=pool[n++%pool.length],g=Math.max(-7,Math.min(7,dx*.035));i.style.zIndex=z++;i.getAnimations().forEach(function(a){a.cancel()});
    var c='translate('+x+'px,'+y+'px) translate(-50%,-50%) ';
    i.animate([{transform:c+'translate('+-dx*.6+'px,'+-dy*.6+'px) rotate('+g+'deg) scale(.86)',clipPath:'inset(30% 0 30% 0)',opacity:0,easing:'cubic-bezier(.16,1,.3,1)'},
      {transform:c+'rotate('+g*.3+'deg) scale(1)',clipPath:'inset(0 0 0 0)',opacity:1,offset:.38},
      {transform:c+'rotate('+g*.3+'deg) scale(1)',clipPath:'inset(0 0 0 0)',opacity:1,offset:.62,easing:'cubic-bezier(.6,0,.8,.3)'},
      {transform:c+'translate('+dx*.2+'px,24px) scale(.95)',clipPath:'inset(0 0 0 0)',opacity:0}],{duration:1900,fill:'both'})});
  frase.addEventListener('pointerleave',function(){ux=null})}

/* Janela: a foto aparece por dentro das letras e a câmera atravessa o nome */
/* Depois da janela entram faixas com outras fotos impressas, e só uma fica em cor, como numa edição de Kaique */
var suave=function(v){return v*v*(3-2*v)};
var sec=q('#cheia'),pal=document.createElement('div'),cv=document.createElement('canvas'),c=cv.getContext('2d'),img=sec.querySelector('img'),W,H,D,L,vis=false,ult=-1;
pal.className='palco2';sec.classList.add('janela');pal.append(sec.firstElementChild,cv);sec.append(pal);cv.setAttribute('aria-hidden','true');
/* O nome é a janela. Em tela em pé vira duas linhas, IMNOT e KIQ, cada uma na largura da tela; a câmera entra pelo T ou pelo I */
var partes=I.traco.match(/M[^M]+/g),meia=function(d){return partes.filter(function(x){return (parseFloat(x.slice(1))<3595)===d}).join('')},T={um:[{d:I.traco,x:0,w:5571,l:3243}],dois:[{d:meia(true),x:0,w:3582,l:0},{d:meia(false),x:3605,w:1966,l:4537}]},ALT=729,fundo=null;
function medir(){W=pal.clientWidth;H=pal.clientHeight;D=1/I.g;cv.width=I.pontos(W);cv.height=I.pontos(H);I.encaixa(cv,cv.width,cv.height);ult=-1;
  L=W/H<1.05?T.dois:T.um;L.forEach(function(t){t.p=t.p||new Path2D(t.d)});var alt=0,vao=H*.018;
  L.forEach(function(t){t.k=Math.min(W*(L.length>1?.92:.955)/t.w,H*.34/ALT);alt+=ALT*t.k});var y=-(alt+vao*(L.length-1))/2;L.forEach(function(t){y+=ALT*t.k;t.y=y;y+=vao});
  var u=L[L.length-1];L.k=u.k;L.ax=(u.l-u.x-u.w/2)*u.k;L.ay=u.y-ALT*.5*u.k;fundo=I.po?c.createPattern(I.po,'repeat'):null}
var tiras=document.createElement('div'),T5=[];tiras.className='repete';tiras.setAttribute('aria-hidden','true');pal.append(tiras);
/* Cada faixa é uma foto diferente. x e y: onde está o carro na foto, de 0 a 1. Sem cores, a foto sai natural.
   Tela larga: três colunas, que combinam com foto em pé. Tela em pé: cinco faixas deitadas */
var C=I.cores,TRES=[['lucas-hanazono-silvia-s15-noite',.48,.67,[C.claro,C.fundo,C.sujo]],['hayabusa-race-100-200',.55,.62],['bmw-e36-preto-e-branco',.505,.5,[C.sujo,C.preto]]],
  CINCO=[['lucas-hanazono-silvia-s15-noite',.5,.67,[C.claro,C.fundo,C.sujo]],['bmw-e36-preto-e-branco',.505,.5,[C.sujo,C.preto],1.2],['juninho-truck-caminhao-drift',.5,.48],['hayabusa-race-100-200',.55,.6,[C.roxo,C.preto,C.claro]],['valentina-piaz-nissan-370z',.55,.67,[C.fundo,C.sujo],1.15]],FOTO={},vez=0,colunas=false;
function foto(n,f){var i=FOTO[n];if(!i){i=FOTO[n]=new Image();i.src=I.raiz+'fotos/'+n+'.webp'}if(i.complete&&i.naturalWidth)f(i);else i.addEventListener('load',function(){f(i)},{once:true})}
function imprime(){
  if(!W)return;colunas=W/H>1.3;var K=colunas?TRES:CINCO,n=K.length,lw=colunas?Math.ceil(W/n):W,lh=colunas?H:Math.ceil(H/n),w=I.pontos(lw),l=I.pontos(lh),meio=n>>1,minha=++vez;tiras.replaceChildren();
  T5=K.map(function(k,i){var d=document.createElement('div'),t=document.createElement('canvas');d.style.cssText='left:'+(colunas?i*W/n:0)+'px;top:'+(colunas?0:i*H/n)+'px;width:'+lw+'px;height:'+lh+'px';I.encaixa(t,w,l);d.append(t);tiras.append(d);
    foto(k[0],function(im){if(minha!==vez)return;var nw=im.naturalWidth,nh=im.naturalHeight,z=k[4]||1.02,s=Math.max(w/nw,l/nh)*z,onde=function(c,lado,foto){var sobra=lado-foto;return sobra<-1?lim((lado/2-c*foto)/sobra):.5},fx=onde(k[1],w,nw*s),fy=onde(k[2],l,nh*s),o=k[3];
      if(o)I.xerox(t,im,w,l,{fx:fx,fy:fy,zoom:z,luz:o[0]!==C.preto&&o[0]!==C.fundo,tinta:o[0],papel:o[1],brilho:o[2]});
      else{t.width=w;t.height=l;var c2=t.getContext('2d');c2.imageSmoothingQuality='high';c2.drawImage(im,(w-nw*s)*fx,(l-nh*s)*fy,nw*s,nh*s)}});
    return{d:d,t:t,l:i%2?1:-1,a:i===meio?1:(i<meio?i:i-1)/(n-1)}});ult=-1}
function empilha(p){tiras.style.visibility=p?'visible':'hidden';var eixo=colunas?'translateY(':'translateX(';if(p)T5.forEach(function(x){var v=lim((p-x.a*.4)/.6);v=v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2;x.d.style.transform=eixo+(1-v)*101*x.l+'%)';x.t.style.transform=eixo+(1-v)*-60*x.l+'%)'})}
/* A cena segue a rolagem com um leve atraso, pra não andar aos trancos */
var rs=null,rq=0;
function desenha(){
  if(!vis){rs=null;return}var alvo=-sec.getBoundingClientRect().top;if(rs===null)rs=alvo;rs+=(alvo-rs)*.16;if(Math.abs(alvo-rs)<.4)rs=alvo;else if(!rq)rq=requestAnimationFrame(function(){rq=0;desenha()});
  var rol=rs,p=lim(rol/(H*1.3)),pt=lim((rol-H*1.24)/(H*.5));if(p+pt===ult)return;ult=p+pt;empilha(pt);
  var g=lim((p-.12)/.72),s=Math.exp(Math.log(Math.hypot(W,H)/(L.k*150))*Math.pow(g,1.7)),f=lim(g*1.5);
  f=f*f*(3-2*f);var es=1-suave(lim(p/.55)),pe=W/H<1.05,sc=pe?1+es*1.45:1.3-.3*lim(p/.9),tx=pe?0:-.14*W*es,ty=pe?0:.28*H*es;
  /* em pé, as letras começam em cima da fumaça, que é clara, e a foto vai se afastando até mostrar o carro */
  if(pe){tx=es*(sc-1)*W*.47;ty=es*(sc-1)*H*.06}
  img.style.filter=es>.01?'brightness('+(1+es*(pe?-.05:.14)).toFixed(3)+')':'';img.style.transform='translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale('+sc.toFixed(4)+')';cv.style.visibility=g>=1?'hidden':'';
  if(g>=1)return;
  c.setTransform(D,0,0,D,0,0);c.globalCompositeOperation='source-over';c.fillStyle='#070609';c.fillRect(0,0,W,H);if(fundo){c.setTransform(1,0,0,1,0,0);c.fillStyle=fundo;c.fillRect(0,0,cv.width,cv.height)}
  c.globalCompositeOperation='destination-out';c.fillStyle='#000';var ax=L.ax*(1-f),ay=L.ay*(1-f);
  L.forEach(function(t){var z=t.k*s;c.setTransform(D*z,0,0,D*z,D*(W/2+ax-L.ax*s-(t.x+t.w/2)*z),D*(H/2+ay+(t.y-L.ay)*s));c.fill(t.p)})}
new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting;desenha()}).observe(sec);

var ped=0;function tudo(){ped=0;desenha()}
addEventListener('scroll',function(){if(!ped)ped=requestAnimationFrame(tudo)},{passive:true});I.aoMudar(function(){medir();imprime();tudo()});
medir();tudo();function pronto(){imprime();tudo()}if(document.readyState==='complete')pronto();else addEventListener('load',pronto);
})();
