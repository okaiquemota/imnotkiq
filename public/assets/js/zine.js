/* Zine: foto vira impressão, título vira tinta falhada, fumaça vira linha.
   Tudo é desenhado aqui com o grão de grao.js, sem imagem pronta. */
(function(){
'use strict';
var I=window.IMQ,q=function(s){return document.querySelector(s)},todos=function(s){return [].slice.call(document.querySelectorAll(s))},calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,lim=function(v){return Math.min(1,Math.max(0,v))},SUJO=I.cores.sujo,FUNDO=I.cores.fundo,PRETO=I.cores.preto;

/* Títulos: a tinta começa cheia em cima e vai virando grão embaixo */
function tinta(e,fim,ini){var h=Math.ceil(e.offsetHeight||e.getBoundingClientRect().height),q=h+'/'+I.g;if(!h||e._h===q)return;e._h=q;var c=I.pontos(720),l=I.pontos(h);e.style.webkitMask=e.style.mask=I.graos(c,l,function(y){return 1-(1-fim)*Math.pow(lim((y-ini)/(.9-ini)),1.5)})+' 0 0/'+c*I.g+'px '+l*I.g+'px repeat-x'}
function encher(){
  var W=document.documentElement.clientWidth;todos('.titulo h2').forEach(function(h){
    if(!h.querySelector('span')){var ps=h.innerHTML.split(/<br\s*\/?>/i);h.innerHTML=ps.map(function(x){return '<span>'+x+'</span>'}).join(' ')}
    var sp=[].slice.call(h.children),duas=W/innerHeight<1.05;h.style.fontSize='100px';sp.forEach(function(x){x.style.fontSize=''});
    h.classList.toggle('duas',duas);if(duas)sp.forEach(function(x){x.style.fontSize=100*W*1.02/x.offsetWidth+'px'});else{var u=sp[sp.length-1];h.style.fontSize=100*W*1.015/(u.offsetLeft+u.offsetWidth-sp[0].offsetLeft)+'px'}
    sp.forEach(function(x){tinta(x,.7,.35)})});
  todos('.linha h3').forEach(function(e){tinta(e,.72,.4)});var cf2=q('.contato h2'),lc=cf2.clientWidth;if(!cf2.querySelector('span'))cf2.innerHTML=cf2.innerHTML.split(/<br\s*\/?>/i).map(function(x){return '<span>'+x+'</span>'}).join(' ');
  var pt=[].slice.call(cf2.children),emp=W/innerHeight<1.05;cf2.classList.toggle('duas',emp);cf2.style.fontSize='100px';pt.forEach(function(x){x.style.fontSize=''});if(emp)pt.forEach(function(x){var t=100*lc/x.offsetWidth;x.style.fontSize=t+'px';x.style.fontSize=t*lc/x.offsetWidth+'px'});else cf2.style.fontSize=100*lc/(pt[1].offsetLeft+pt[1].offsetWidth-pt[0].offsetLeft)+'px';pt.forEach(function(x){tinta(x,.7,.35)});
  var sn=q('.nomesvg');if(sn)tinta(sn,.66,.5);encosta()}

/* Retrato: Kaique impresso em grão */
var ret=q('.retrato'),eu=ret.querySelector('.eu'),ecv=document.createElement('canvas');ecv.className='grao';ecv.setAttribute('aria-hidden','true');eu.after(ecv);
/* A foto original corta o braço na borda esquerda. Quando essa borda aparece na tela, o braço se desfaz em grão antes dela */
function beira(x,y){var a=lim((y-.55)/.25);a=a*a*(3-2*a)*.17;if(x>=a)return 1;var v=x/a;return Math.pow(v,1.6)*(3-2*v)/(3-2*v+(1-v)*.6)}
function retrata(){if(!eu.naturalWidth)return;var solta=ret.getBoundingClientRect().left>2;var w=I.pontos(ret.clientWidth),h=I.pontos(ret.clientHeight);I.encaixa(ecv,w,h);I.xerox(ecv,eu,w,h,{luz:true,recorte:true,tinta:SUJO,papel:PRETO,some:function(y){return y<.55?1:1-.72*lim((y-.55)/.25)},some2:function(y){return y<.84?1:1-lim((y-.84)/.15)},beira:solta?beira:null});ret.classList.add('impresso')}
if(eu.complete&&eu.naturalWidth)retrata();else eu.addEventListener('load',retrata);
function encosta(){ret.style.marginBottom='';var h=q('#fotos .titulo h2').getBoundingClientRect(),b=q('.frase').getBoundingClientRect();ret.style.marginBottom=-(h.top-b.bottom+Math.min(h.height*.6,ret.offsetHeight*.2))+'px'}
/* Linhas: fumaça desenhada em linhas de grão. Contornam o retrato na frase e correm soltas nos eventos */
var telas=[];
function linhas(host,o){
  var cv=document.createElement('canvas');cv.className='linhas';cv.setAttribute('aria-hidden','true');host.prepend(cv);
  var FS='precision highp float;uniform vec2 r;uniform float t,rol,ret,solto;uniform sampler2D f;uniform vec2 m;uniform vec4 cx;uniform vec3 tx;'+
  'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}'+
  'float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}'+
  'void main(){vec2 px=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);float e=mix(r.y,min(r.y*1.6,r.x*1.5),solto);vec2 u=px/e,c=px/r;'+
  'vec2 iu=(px-cx.xy)/cx.zw;float l=solto>.5?0.:texture2D(f,clamp(iu,0.,1.)).r;'+
  'float w1=n(u*1.5+vec2(t*.05,rol*.6+solto*7.)),w2=n(u*3.1+vec2(-t*.04,4.));vec2 dm=(px-m)/r.y;float gm=exp(-dot(dm,dm)*22.);'+
  'float cam=u.y*8.5+w1*3.2+w2*.7+l*6.5+gm*.9+solto*u.x*1.6;float id=floor(cam),d=abs(fract(cam)-.5)*2.;'+
  'float esp=mix(.12,.62,n(vec2(u.x*1.6+id*3.7,id*1.3+t*.05)));float tinta=1.-smoothstep(esp*.35,esp+.22,d);'+
  'float dens=smoothstep(.22,.62,n(u*1.25+vec2(9.+t*.03,id*.21)));dens=mix(dens,1.,smoothstep(.02,.4,l)*.8)*(1.-smoothstep(.42,.58,l));'+
  'float texto=ret>.5?1.-.95*smoothstep(tx.y+tx.z*1.3,tx.y+tx.z*.1,px.y):1.-.88*smoothstep(tx.x+tx.z*1.6,tx.x-tx.z*.6,px.x)*smoothstep(.12,.3,c.y)*smoothstep(tx.y+tx.z*1.7,tx.y+tx.z*.4,px.y);texto=mix(texto,1.,solto);'+
  'float borda=smoothstep(0.,mix(.2,.45,solto),c.y)*smoothstep(mix(.8,1.,solto),mix(.6,.7,solto),c.y);gl_FragColor=vec4(tinta*dens*texto*borda*.95,borda,step(mix(.74,.5,solto),h(vec2(id,2.7))),1.);}';
  var gv=I.gravura(cv,FS,'float a=max(step(h1,v.r),step(.9975,h2)*v.g*.7);gl_FragColor=vec4(mix(vec3(.65,.282,1.),vec3(.9,.886,.863),step(.5,v.b))*a,a);');if(!gv){cv.remove();return}var gl=gv.gl;
  var U={};['t','rol','ret','solto','m','cx','tx'].forEach(function(k){U[k]=gv.u(k)});var ok=false,vis=false,rid=0,ult=0,mx=-9999,my=-9999,ax=-9999,ay=-9999,e=1;gl.uniform1f(U.solto,o.eu?0:1);
  /* a silhueta borrada guia as linhas; borrada à mão, porque o Safari não tem filtro no canvas */
  function silhueta(){var T=192,c=document.createElement('canvas');c.width=c.height=T;var x=c.getContext('2d',{willReadFrequently:true}),k,i,j;
    if(o.eu){x.beginPath();x.ellipse(73,96,19,19,0,0,6.3);x.fill();x.drawImage(o.eu,36,36,120,120);x.drawImage(o.eu,36,36,120,120)}
    var d=x.getImageData(0,0,T,T).data,a=new Float32Array(T*T),b=new Float32Array(T*T),R=11;for(i=0;i<T*T;i++)a[i]=d[i*4+3];
    for(k=0;k<3;k++){[1,T].forEach(function(pas){var out=pas===1?T:1;for(j=0;j<T;j++){var s=0,z=j*out;for(i=-R;i<T;i++){if(i+R<T)s+=a[z+(i+R)*pas];if(i-R-1>=0)s-=a[z+(i-R-1)*pas];if(i>=0)b[z+i*pas]=s/(2*R+1)}}var tr=a;a=b;b=tr})}
    var B=new Uint8Array(T*T);for(i=0;i<T*T;i++)B[i]=a[i];
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,T,T,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,B);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k[0],k[1])});ok=true;medir()}
  function medir(){var k=e=gv.tam(960);if(!e)return;var W=host.clientWidth,cel=W<801&&W<innerHeight*1.2;gl.uniform1f(U.ret,cel?1:0);
    if(o.eu){var as=o.eu.getBoundingClientRect(),lb=cv.getBoundingClientRect(),tb=o.texto.getBoundingClientRect();gl.uniform4f(U.cx,(as.left-lb.left-as.width*.3)*k,(as.top-lb.top-as.height*.3)*k,as.width*1.6*k,as.height*1.6*k);if(cel)gl.uniform3f(U.tx,0,-9,1);else gl.uniform3f(U.tx,(tb.right-lb.left)*k,(tb.bottom-lb.top)*k,W*.03*k)}
    desenha(true)}
  function quadro(ag,uma){rid=0;if(!ok)return;if(uma!==true){if(!vis||document.hidden)return;if(!calmo)rid=requestAnimationFrame(quadro);if(ag-ult<40)return}ult=ag;mx+=(ax-mx)*.18;my+=(ay-my)*.18;
    gl.uniform1f(U.t,calmo?6:ag/1000);gl.uniform1f(U.rol,scrollY/innerHeight);gl.uniform2f(U.m,mx*e,my*e);gv.pinta()}
  function desenha(uma){if(uma===true)quadro(performance.now(),true);if(!rid&&vis)rid=requestAnimationFrame(quadro)}
  host.addEventListener('pointermove',function(v){if(v.pointerType!=='mouse')return;var b=cv.getBoundingClientRect();ax=v.clientX-b.left;ay=v.clientY-b.top;if(mx<-999){mx=ax;my=ay}});
  new IntersectionObserver(function(v){vis=v[v.length-1].isIntersecting;desenha()}).observe(cv);document.addEventListener('visibilitychange',desenha);
  cv.addEventListener('webglcontextlost',function(){vis=false;cv.remove()});telas.push(medir);
  if(!o.eu||o.eu.complete&&o.eu.naturalWidth)silhueta();else o.eu.addEventListener('load',silhueta)}
linhas(q('.frase'),{eu:eu,texto:q('.autor')});linhas(q('#eventos'),{});

/* Eventos: fotos impressas em grão. A cor aparece com o mouse, ou no meio da tela no celular */
var tiras=todos('.tiras div');
tiras.forEach(function(d,i){var im=d.firstElementChild,f=function(){var c=d.querySelector('canvas')||document.createElement('canvas'),w=I.pontos(d.clientWidth),h=I.pontos(d.clientHeight);c.setAttribute('aria-hidden','true');I.encaixa(c,w,h);I.xerox(c,im,w,h,{luz:true,tinta:i%3===1?I.cores.claro:SUJO,papel:i%3===1?FUNDO:PRETO});d.append(c)};d.refaz=f;if(im.complete&&im.naturalWidth)f();else im.addEventListener('load',f,{once:true})});
if(matchMedia('(hover: none)').matches){var it=new IntersectionObserver(function(v){v.forEach(function(x){x.target.classList.toggle('viva',x.isIntersecting)})},{rootMargin:'-38% 0px -38% 0px'});tiras.forEach(function(d){it.observe(d)})}

/* Final: o carro inteiro impresso no roxo, e a tinta fecha embaixo pro nome entrar, como na abertura */
var ct=q('#contato'),cf=document.createElement('canvas'),im=new Image();cf.className='lambe';cf.setAttribute('aria-hidden','true');ct.prepend(cf);
/* onde está o carro na foto: centro e tamanho, de 0 a 1 */
var CARRO={x:.475,y:.638,w:.72,h:.25};
function imprime(){if(!im.naturalWidth||!ct.clientWidth)return;var W=ct.clientWidth,H=ct.clientHeight,topo=ct.querySelector('h2').getBoundingClientRect().top-ct.getBoundingClientRect().top,w=I.pontos(W),l=I.pontos(H),g=I.g;
  var nw=im.naturalWidth,nh=im.naturalHeight,s=Math.min(topo*.8/(CARRO.h*nh),W*.97/(CARRO.w*nw))/g,fw=nw*s,fh=nh*s,x=w/2-CARRO.x*fw,y=topo/g*(W>H?.53:.6)-CARRO.y*fh,m=document.createElement('canvas');
  if(fw>=w)x=Math.min(0,Math.max(w-fw,x));m.width=w;m.height=l;var c=m.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,w,l);c.drawImage(im,x,y,fw,fh);
  function some(x0,y0,x1,y1,a,b,cor){var z=c.createLinearGradient(x0,y0,x1,y1);z.addColorStop(0,'rgba('+cor+','+a+')');z.addColorStop(1,'rgba('+cor+','+b+')');c.fillStyle=z;c.fillRect(Math.min(x0,x1),Math.min(y0,y1),Math.abs(x1-x0)||w,Math.abs(y1-y0)||l)}
  if(x>0){some(x-1,0,x+fw*.16,0,1,0,'255,255,255');some(x+fw+1,0,x+fw*.84,0,1,0,'255,255,255')}
  some(0,Math.max(-1,y-1),0,Math.max(0,y)+topo/g*.3,1,0,'255,255,255');
  var fim=topo/g,ini=fim*.8;some(0,ini,0,fim,0,1,'0,0,0');c.fillStyle='#000';c.fillRect(0,fim-1,w,l);
  I.encaixa(cf,w,l);I.xerox(cf,m,w,l,{tinta:PRETO,papel:null,tons:[18,205]})}
im.onload=imprime;im.src='fotos/gui-castagna-bmw-m2.jpg';

function refaz(){encher();imprime();telas.forEach(function(f){f()})}
refaz();if(document.fonts){document.fonts.ready.then(refaz);if(document.fonts.load)document.fonts.load('850 expanded 50px "Mona Sans"','DA').then(refaz,function(){})}
if(!calmo){var io=new IntersectionObserver(function(v){v.forEach(function(x){if(x.isIntersecting){x.target.classList.add('entrou');io.unobserve(x.target)}})},{rootMargin:'0px 0px -12% 0px'});todos('.titulo,.frase').forEach(function(t){t.classList.add('sobe');io.observe(t)})}
I.aoMudar(function(){retrata();refaz();tiras.forEach(function(d){if(d.querySelector('canvas'))d.refaz()})});
})();
