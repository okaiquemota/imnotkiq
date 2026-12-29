/* Efeitos: faróis e fumaça em grão na abertura e assinatura que se escreve */
(function(){
'use strict';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var lim=function(v){return Math.min(1,Math.max(0,v))},q=function(s){return document.querySelector(s)};

/* A assinatura se escreve inteira, uma vez, quando aparece na tela */
var assina=q('.frase .assina');assina.classList.add('espera');
new IntersectionObserver(function(v,o){if(!v[v.length-1].isIntersecting)return;o.disconnect();assina.classList.add('escreve');assina.classList.remove('espera')},{threshold:.6}).observe(assina);

/* Abertura: a foto fica pra trás na rolagem */
var abre=q('.abre'),quadro=abre.querySelector('picture'),foto=quadro.querySelector('img'),tela=document.createElement('canvas');
tela.className='fumaca';tela.setAttribute('aria-hidden','true');quadro.after(tela);
function fundo(){if(matchMedia('(pointer: coarse)').matches)return;var y=Math.min(scrollY,innerHeight);if(scrollY<innerHeight*1.1)quadro.style.transform=tela.style.transform='translateY('+y*.22+'px)'}

var ped=0;function rolar(){ped=0;fundo()}
addEventListener('scroll',function(){if(!ped)ped=requestAnimationFrame(rolar)},{passive:true});
fundo();

/* Fumaça (WebGL). Sem suporte, a abertura fica só com a foto */
var FS='precision highp float;uniform vec2 r;uniform float t,luz,sobe;uniform vec4 far;uniform float raio;uniform vec3 m[10];'+
'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}'+
'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
'float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return v;}'+
'void main(){vec2 px=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);float e=min(r.x,r.y*1.5);vec2 u=px/e;'+
'float ab=0.;for(int i=0;i<10;i++){vec2 d=(px-m[i].xy)/(r.y*.17);ab+=m[i].z*exp(-dot(d,d));}ab=min(ab,1.);'+
'vec2 s=u*2.3+vec2(t*.055,t*.035);vec2 w=vec2(fb(s+vec2(0,t*.05)),fb(s+vec2(5.2,1.3)-t*.04));'+
'float f=fb(s+w*1.7+vec2(t*.07,0.));float larga=smoothstep(.8,1.5,r.x/r.y);f=smoothstep(mix(.34,.3,larga),mix(.86,.84,larga),f);'+
'float yy=px.y/r.y,xx=px.x/r.x;float fy=far.y/r.y;float corpo=mix(smoothstep(fy-.06,fy+.2,yy)*(1.-smoothstep(fy+.16,fy+.36,yy)*.85),smoothstep(.12,.55,yy)*(1.-smoothstep(.62,.9,yy)*.8),larga);'+
'float lado=mix(.45,1.,smoothstep(.3,.95,xx))+.35*(1.-smoothstep(0.,.25,xx));'+
'float a=f*corpo*lado*sobe*(1.-.92*ab)*mix(.62,.86,larga);'+
'float d1=length(px-far.xy)/raio,d2=length(px-far.zw)/raio;float g=exp(-d1*d1*9.)+exp(-d2*d2*9.);float gl2=exp(-d1*1.5)+exp(-d2*1.5);'+
'float fim=smoothstep(.98,.8,yy);a*=fim;float br=fim*luz*(g*.5+gl2*(.05+.16*f));'+
/* mapa: névoa, pontos da fumaça, luz do farol e quanto a cor puxa pro roxo */
'gl_FragColor=vec4(a,a*mix(.42,.58,larga)*(1.-.75*smoothstep(1.2,.2,min(d1,d2))),br*.5,clamp(gl2*.62*luz,0.,.85));}';
var gv=window.IMQ.gravura(tela,FS,'vec3 roxo=vec3(.65,.28,1.),cor=mix(vec3(.64,.62,.70),roxo,v.a);float br=v.b*2.,pa=step(h1,v.g),pb=step(h2,br*mix(.5,.62,larga)-mix(.07,.035,larga));vec3 o=(cor*v.r+roxo*br)*.38;o=mix(o,cor*1.12,pa*.8);o=mix(o,roxo,pb*.85);gl_FragColor=vec4(o,max(max(v.r*.38,pa*.8),pb*.85));');
if(!gv){tela.remove();return}
var gl=gv.gl,un={};['t','luz','sobe','far','raio','m'].forEach(function(k){un[k]=gv.u(k)});
var esc=1,L=0,A=0,marcas=[],prox=0;for(var i=0;i<10;i++)marcas.push([0,0,0]);

/* Os faróis ficam em posições fixas da foto; aqui viram posições da tela */
function medir(){
  L=abre.clientWidth;A=abre.clientHeight;esc=gv.tam(L<801?900:960)||esc;
  var nw=foto.naturalWidth,nh=foto.naturalHeight;if(!nw)return;
  var cs=getComputedStyle(foto),w=foto.offsetWidth,h=foto.offsetHeight,op=cs.objectPosition.split(' ').map(parseFloat),s=Math.max(w/nw,h/nh);
  var ox=(w-nw*s)*op[0]/100+foto.offsetLeft,oy=(h-nh*s)*op[1]/100+foto.offsetTop,P=nw>nh?[.3066,.537,.442,.538]:[.305,.606,.44,.606];
  gl.uniform4f(un.far,(ox+P[0]*nw*s)*esc,(oy+P[1]*nh*s)*esc,(ox+P[2]*nw*s)*esc,(oy+P[3]*nh*s)*esc);
  gl.uniform1f(un.raio,nh*s*.13*esc)}
abre.addEventListener('pointermove',function(e){
  var r=tela.getBoundingClientRect(),x=(e.clientX-r.left)*esc,y=(e.clientY-r.top)*esc,u=marcas[(prox+9)%10];
  if(u[2]>.5&&Math.hypot(u[0]-x,u[1]-y)<gv.h*.05){u[0]=x;u[1]=y;u[2]=1;return}
  marcas[prox]=[x,y,1];prox=(prox+1)%10});

/* Faróis: acendem devagar e ficam vivos */
function farol(s){var k=lim((s-.4)/2.4);return k*k*(3-2*k)*(.95+.05*Math.sin(s*1.3))}
var ini=0,ult=0,visivel=true,quadroId=0;
function pintar(ag){
  quadroId=0;if(!visivel||document.hidden)return;
  quadroId=requestAnimationFrame(pintar);if(ag-ult<30)return;
  var dt=Math.min(.1,(ag-ult)/1000);ult=ag;if(!ini)ini=ag;var s=(ag-ini)/1000,v=[];
  marcas.forEach(function(k){k[2]*=Math.exp(-dt*.75);v.push(k[0],k[1],k[2])});
  gl.uniform1f(un.t,s+20);gl.uniform1f(un.luz,farol(s));gl.uniform1f(un.sobe,lim((s-.7)/4));gl.uniform3fv(un.m,new Float32Array(v));gv.pinta()}
function acorda(){if(!quadroId&&visivel&&!document.hidden)quadroId=requestAnimationFrame(pintar)}
new IntersectionObserver(function(e){visivel=e[e.length-1].isIntersecting;acorda()}).observe(abre);
document.addEventListener('visibilitychange',acorda);tela.addEventListener('webglcontextlost',function(){visivel=false;tela.remove()});
window.IMQ.aoMudar(medir);foto.addEventListener('load',medir);
function comecar(){medir();acorda()}
if(foto.complete)comecar();else{foto.addEventListener('load',comecar,{once:true})}
})();
