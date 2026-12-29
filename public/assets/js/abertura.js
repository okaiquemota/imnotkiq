/* Abertura: esteiras de fotos que passam sozinhas, uma pra cada lado, e aceleram com a rolagem.
   No meio da tela a foto fica em cor; perto das pontas vira impressão no grão do site.
   Tela deitada: 2 fileiras. Tela em pé: 3. Com movimento reduzido, as fileiras ficam paradas.
   Sem WebGL, fica a foto do index.html. */
(function(){
'use strict';
var I=window.IMQ,abre=document.querySelector('.abre'),quadro=abre.querySelector('picture'),calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
var FOTOS=['m2','e36-noite','mustang-pb','mustang-s15','bmw-vermelha','caminhao','e36-dupla','e36-fumaca','bmw-pb','audi-tt'],COL=5,LIN=2,RAZAO=1.5,TORTO=.045;
var lim=function(v,a,b){return Math.min(b,Math.max(a,v))};
var cv=document.createElement('canvas');cv.className='rolo';cv.setAttribute('aria-hidden','true');
var gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return;
/* px: ponto da tela; g: ponto do grão. li é a fileira, ix a foto dentro dela, (u,v) o lugar dentro da foto */
var FS='precision highp float;uniform sampler2D a,ruido;uniform vec2 r,des;uniform float k,t,alt,vao,cy,vel,entra,fil,cada;'+
'float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}'+
'const vec3 ROXO=vec3(.651,.282,1.),FUNDO=vec3(.196,.031,.322),SUJO=vec3(.902,.886,.863),PRETO=vec3(.027,.024,.035),CLARO=vec3(.839,.675,1.);'+
'void main(){vec2 px=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y),g=floor(gl_FragCoord.xy/k),q=px-vec2(r.x*.5,cy);float s=sin('+TORTO+'),c=cos('+TORTO+');q=vec2(q.x*c+q.y*s,q.y*c-q.x*s);'+
'float yy=q.y+(fil*(alt+vao)-vao)*.5,li=floor(yy/(alt+vao));if(li<0.||li>fil-1.){gl_FragColor=vec4(0.);return;}'+
'float v=(yy-li*(alt+vao))/alt,larg=alt*'+RAZAO+',lado=li==1.?-1.:1.;'+
'float dx=(lado>0.?des.x+li*larg*.31:des.y)+q.x+(v-.5)*alt*vel*lado,passo=larg+vao,ix=floor(dx/passo),u=(dx-ix*passo)/larg;'+
'float borda=min(min(u,1.-u)*larg,min(v,1.-v)*alt);if(borda<-.5){gl_FragColor=vec4(0.);return;}float al=clamp(borda+.5,0.,1.);'+
'float id=mod(ix,cada)+li*cada;vec2 uv=(vec2(mod(id,'+COL+'.),floor(id/'+COL+'.+.001))+clamp(vec2(u,v),.004,.996))/vec2('+COL+'.,'+LIN+'.);vec3 f=texture2D(a,uv).rgb;'+
'float h1=h(g)*.996+.004,h2=h(g+vec2(311.,97.)),h3=h(g+vec2(47.,211.));'+
'float em=smoothstep(.95,.7,r.x/r.y),longe=smoothstep(mix(.2,.3,em),mix(.46,.56,em),abs(px.x/r.x-.5-lado*.1));'+
'longe=clamp(longe+(texture2D(ruido,px/r.y*.3+vec2(t*.0062,-t*.0088)).r-.47)*.55,0.,1.);'+
'if(h2<longe*1.02){float l=pow(clamp(dot(f,vec3(.3,.59,.11))*1.25,0.,1.),1.25),w=mod(id,3.);vec3 ti=w<.5?ROXO:w<1.5?CLARO:SUJO,pa=w<.5?PRETO:w<1.5?FUNDO:PRETO;f=l>h3*.92+.04?(w<.5&&l>h1*.45+.62?CLARO:ti):pa;}'+
'al*=step(h1,entra*2.2-abs(px.x/r.x-.5)*1.2);gl_FragColor=vec4(f*al,al);}';
var p=gl.createProgram();[[gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'],[gl.FRAGMENT_SHADER,FS]].forEach(function(x){var s=gl.createShader(x[0]);gl.shaderSource(s,x[1]);gl.compileShader(s);gl.attachShader(p,s)});
gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return;gl.useProgram(p);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
var U={};['a','ruido','r','des','k','t','alt','vao','cy','vel','entra','fil','cada'].forEach(function(n){U[n]=gl.getUniformLocation(p,n)});
function textura(u,repete){gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());var w=repete?gl.REPEAT:gl.CLAMP_TO_EDGE;[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,w],[gl.TEXTURE_WRAP_T,w]].forEach(function(x){gl.texParameteri(gl.TEXTURE_2D,x[0],x[1])})}
/* Nuvem que se repete sem emenda: calculada uma vez, é o que deixa a passagem da cor pro grão irregular */
(function(){var N=128,d=new Uint8Array(N*N),s=new Float32Array(N*N),sem=11,rnd=function(){sem=(sem*16807)%2147483647;return sem/2147483647};
  [[8,.5],[16,.25],[32,.125],[64,.0625]].forEach(function(o){var n=o[0],G=[];for(var i=0;i<n*n;i++)G.push(rnd());for(var y=0;y<N;y++)for(var x=0;x<N;x++){var X=x*n/N,Y=y*n/N,a=X|0,b=Y|0,e=X-a,f=Y-b;e=e*e*(3-2*e);f=f*f*(3-2*f);var A=(a+1)%n,B=(b+1)%n;s[y*N+x]+=o[1]*((G[b*n+a]*(1-e)+G[b*n+A]*e)*(1-f)+(G[B*n+a]*(1-e)+G[B*n+A]*e)*f)}});
  for(var i=0;i<N*N;i++)d[i]=s[i]*255;textura(1,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,N,N,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,d)})();
textura(0);gl.uniform1i(U.a,0);gl.uniform1i(U.ruido,1);
quadro.append(cv);abre.classList.add('vivo');

var W=1,H=1,D=1,alt=1,ims=null,feito=0,pos=[0,0],v=0,vr=0,pega=null,entra=calmo?1:0,yant=scrollY,vis=true,rid=0,ult=0,s0=0;
function medir(){
  D=Math.min(devicePixelRatio||1,3);W=quadro.clientWidth;H=quadro.clientHeight;cv.width=Math.round(W*D);cv.height=Math.round(H*D);gl.viewport(0,0,cv.width,cv.height);
  var pe=W/H<1,fil=pe?3:2,vao=Math.max(8,W*.009),topo=W*TORTO*.5+4;
  /* A primeira fileira começa acima da borda da tela, então não sobra vazio em cima */
  alt=pe?H*.302:H*.383;
  gl.uniform2f(U.r,cv.width,cv.height);gl.uniform1f(U.k,I.k);gl.uniform1f(U.alt,alt*D);gl.uniform1f(U.vao,vao*D);gl.uniform1f(U.fil,fil);gl.uniform1f(U.cada,pe?3:5);gl.uniform1f(U.cy,((fil*(alt+vao)-vao)*.5-topo)*D);
  if(ims){mapa();if(!rid)pinta(s0)}}
/* As fotos vão pra uma imagem só, no tamanho em que aparecem */
function mapa(){var h=Math.min(560,Math.round(alt*D),Math.floor(Math.min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE))/COL/RAZAO));if(Math.abs(h-feito)<4)return;feito=h;
  var w=Math.round(h*RAZAO),c=document.createElement('canvas');c.width=w*COL;c.height=h*LIN;var x=c.getContext('2d');x.imageSmoothingQuality='high';ims.forEach(function(im,i){x.drawImage(im,i%COL*w,Math.floor(i/COL)*h,w,h)});
  gl.activeTexture(gl.TEXTURE0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c);c.width=c.height=0}
function pinta(s){var e=entra*entra*(3-2*entra);gl.uniform2f(U.des,pos[0]*D,pos[1]*D);gl.uniform1f(U.vel,lim((vr+v)*.00022,-.22,.22));gl.uniform1f(U.entra,e);gl.uniform1f(U.t,s%1000);gl.drawArrays(gl.TRIANGLES,0,3)}
function quadroNovo(ag){
  rid=0;if(!vis||document.hidden||!ims){ult=0;return}rid=requestAnimationFrame(quadroNovo);var dt=ult?Math.min(.05,(ag-ult)/1000):.016;ult=ag;s0=ag/1000;
  entra=Math.min(1,entra+dt/1.8);var y=scrollY;vr+=(lim((y-yant)/Math.max(dt,.008)*.32,-900,900)-vr)*(1-Math.exp(-dt*6));yant=y;
  if(!pega)v*=Math.exp(-dt*2.2);var auto=W*.026+18,d=vr+(pega?0:auto+v);pos[0]+=d*dt;pos[1]-=(vr+(pega?0:auto*.8+v))*dt;pinta(s0)}
function acorda(){if(!calmo&&!rid&&vis&&!document.hidden){yant=scrollY;rid=requestAnimationFrame(quadroNovo)}}
new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting;acorda()}).observe(abre);
document.addEventListener('visibilitychange',acorda);
cv.addEventListener('webglcontextlost',function(){vis=false;cv.remove();abre.classList.remove('vivo')});
/* Foto que não chega: tenta mais uma vez; se falhar de novo, outra entra no lugar dela */
function traz(n,outra){return new Promise(function(ok){var i=new Image();
  i.onload=function(){(i.decode?i.decode().catch(function(){}):Promise.resolve()).then(function(){ok(i)})};
  i.onerror=function(){if(outra)ok(null);else setTimeout(function(){traz(n,true).then(ok)},1500)};
  i.src=I.raiz+'fotos/abertura/'+n+'.webp'+(outra?'?2':'')})}
Promise.all(FOTOS.map(function(n){return traz(n)})).then(function(r){var boas=r.filter(Boolean);if(!boas.length)throw 0;return r.map(function(x,i){return x||boas[(i*3+1)%boas.length]})})
  .then(function(r){ims=r;medir();var l=alt*RAZAO;pos=W<H?[l*.5-W*.5,l*1.5-W*.5]:[l*.2,l*1.35];cv.classList.add('ok');pinta(0);acorda()}).catch(function(){cv.remove();abre.classList.remove('vivo')});
medir();I.aoMudar(medir);

/* Arrastar pros lados, com inércia */
if(calmo)return;
abre.addEventListener('pointerdown',function(e){if(e.button||e.target.closest('a,button'))return;pega={x:e.clientX,t:e.timeStamp};v=0});
addEventListener('pointermove',function(e){if(!pega)return;var d=pega.x-e.clientX,q=Math.max(4,e.timeStamp-pega.t);pos[0]+=d;pos[1]-=d;v=v*.6+lim(d/q*1000,-3000,3000)*.4;pega={x:e.clientX,t:e.timeStamp}});
['pointerup','pointercancel'].forEach(function(k){addEventListener(k,function(){pega=null})});
})();
