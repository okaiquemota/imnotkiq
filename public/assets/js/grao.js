/* Grão: um tamanho de ponto só para o site inteiro.
   I.k é o lado do ponto em pixels da tela (sempre inteiro, pra não borrar) e I.g é o mesmo em px de CSS. */
(function(){
'use strict';
var I=window.IMQ,sem=7,N=65536,R=new Float32Array(N*2),raiz=document.documentElement;
function rnd(){sem=(sem*16807)%2147483647;return sem/2147483647}
for(var i=0;i<N;i++)R[i]=R[i+N]=rnd();
function de(){return rnd()*N|0}
function cor(c){return (c[0]|c[1]<<8|c[2]<<16|255<<24)>>>0}
function ponto(){var d=devicePixelRatio||1,k=Math.max(1,Math.round(d*.6));while(innerWidth*innerHeight*1.6*d*d/(k*k)>14e6)k++;var mudou=I.k!==k||I.d!==d;I.k=k;I.d=d;I.g=k/d;return mudou}
/* Quantos pontos cabem em v px, e o canvas do tamanho exato desses pontos */
I.pontos=function(v){return Math.max(1,Math.ceil(v/I.g-.01))};
I.encaixa=function(cv,w,h){cv.style.width=w*I.g+'px';cv.style.height=h*I.g+'px'};
I.cores={roxo:[166,72,255],fundo:[50,8,82],sujo:[230,226,220],preto:[7,6,9],claro:[214,172,255]};

/* Transforma a foto em grão de tinta. o.luz: a tinta pinta as partes claras; sem ela, as escuras.
   o.brilho: terceira cor, só nas luzes mais fortes, como nas edições em duas cores de Kaique */
I.xerox=function(cv,img,w,h,o){
  cv.width=w;cv.height=h;var c=cv.getContext('2d',{willReadFrequently:true}),nw=img.naturalWidth||img.width,nh=img.naturalHeight||img.height,s=Math.max(w/nw,h/nh)*(o.zoom||1),fx=o.fx===undefined?.5:o.fx,fy=o.fy===undefined?.5:o.fy;
  c.drawImage(img,(w-nw*s)*fx,(h-nh*s)*fy,nw*s,nh*s);var d=c.getImageData(0,0,w,h),p=d.data,P=new Uint32Array(p.buffer),n=w*h,hist=new Uint32Array(256),g=new Uint8Array(n),vaz=0,i,x,y;
  for(i=0,x=0;i<n;i++,x+=4){var v=(p[x]*77+p[x+1]*150+p[x+2]*29)>>8;g[i]=v;if(p[x+3]>127)hist[v]++;else vaz++}
  n-=vaz;var a=0,lo=0,hi=255,L=new Float32Array(256);for(i=0;i<256;i++){a+=hist[i];if(a<n*.04)lo=i;if(a<n*.94)hi=i}
  if(o.tons){lo=o.tons[0];hi=o.tons[1]}
  for(i=0;i<256;i++){var l=Math.min(1,Math.max(0,(i-lo)/(hi-lo||1)));L[i]=o.luz?Math.pow(l,1.35)*1.12*(o.forca||1):1-Math.pow(l,.75)*1.15}
  var t=cor(o.tinta),f=o.papel?cor(o.papel):0,b=o.brilho?cor(o.brilho):0;
  for(y=0,i=0;y<h;y++){var m=o.some?o.some(y/h):1,m2=(o.some2?o.some2(y/h):1)/255,r1=de(),r2=de(),r3=de();for(x=0;x<w;x++,i++){
    l=L[g[i]];var u=l*m>R[r1+x]*.94+.05?b&&l>R[r2+x]*.45+.62?b:t:f;P[i]=o.recorte&&p[i*4+3]*(o.beira?m2*o.beira(x/w,y/h):m2)<=R[r3+x]*.98+.01?0:u}}
  c.putImageData(d,0,0)};

/* Máscara de grão com W por H pontos. dens(y) diz quanta tinta fica em cada altura */
function folha(W,H,pinta){var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d'),d=x.createImageData(W,H);pinta(d,new Uint32Array(d.data.buffer));x.putImageData(d,0,0);return c}
function url(c){var k=I.k;if(k>1){var g=document.createElement('canvas');g.width=c.width*k;g.height=c.height*k;var x=g.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,0,0,g.width,g.height);c=g}return 'url('+c.toDataURL()+')'}
I.graos=function(W,H,dens){return url(folha(W,H,function(d,P){for(var y=0,i=0;y<H;y++){var v=dens(y/H),r=de();for(var x=0;x<W;x++,i++)P[i]=R[r+x]<v?4278190080:0}}))};
function some(v){v=1-v;return v*v*(3-2*v)*1.04-.02}
function vars(){
  var g=I.g,px=function(k,n){raiz.style.setProperty(k,n*g+'px')},im=function(k,v){raiz.style.setProperty(k,v)},W=raiz.clientWidth,H=innerHeight,pe=W/H<=.8;
  if(ponto.feito!==I.k+'/'+I.d){ponto.feito=I.k+'/'+I.d;px('--tg',400);px('--tw',900);px('--tp',640);
    im('--grao',I.graos(400,400,function(){return .66}));im('--falha',I.graos(400,400,function(){return .93}));
    /* Poeira de impressão no preto do fundo. Fica atrás das fotos */
    I.po=folha(640,640,function(d,P){for(var i=0;i<P.length;i++)if(rnd()<.05){var v=rnd();P[i]=(230|224<<8|234<<16|(v*v*v*150)<<24)>>>0}});im('--poeira',url(I.po));
    /* Dez níveis do mesmo grão: a foto dentro da estrela se desmancha ponto por ponto */
    var T=240,Q=new Float32Array(T*T).map(rnd);I.niveis=[];for(var k=1;k<=10;k++)I.niveis.push(url(folha(T,T,function(d,P){for(var i=0;i<T*T;i++)P[i]=Q[i]<k/11?4278190080:0})));
    var guarda=document.getElementById('guarda');if(!guarda){guarda=document.createElement('div');guarda.id='guarda';guarda.setAttribute('aria-hidden','true');document.body.append(guarda)}
    guarda.style.cssText='position:absolute;width:1px;height:1px;opacity:.01;pointer-events:none;background:'+I.niveis.join();px('--tn',T)}
  [['--dh','--desfaz',pe?Math.min(260,H*.2):260,some],['--dj','--desfazj',Math.min(260,H*.3),some],['--nh','--nasce',W*.34,function(y){return some(1-y)}]].forEach(function(z){var n=I.pontos(z[2]);px(z[0],n);if(z[4]!==n)im(z[1],I.graos(900,n,z[3]))})}
ponto();vars();I.aoMudar(function(){ponto();vars()});

/* Efeitos em WebGL em duas passadas: a forma é calculada pequena, que é leve, e o grão é aplicado
   ponto a ponto no tamanho certo. O mapa guarda quatro valores por ponto, que o grão lê em v */
I.gravura=function(cv,mapa,grao){
  var gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});if(!gl)return null;
  function sh(k,x){var s=gl.createShader(k);gl.shaderSource(s,x);gl.compileShader(s);return s}
  function prog(fs){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);return gl.getProgramParameter(p,gl.LINK_STATUS)?p:null}
  var A=prog(mapa),B=prog('precision highp float;uniform sampler2D s;uniform vec2 r;uniform float larga;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}void main(){vec2 p=floor(gl_FragCoord.xy);vec4 v=texture2D(s,gl_FragCoord.xy/r);float h1=h(p)*.996+.004,h2=h(p+vec2(311.,97.))*.996+.004;'+grao+'}');if(!A||!B)return null;
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  var tx=gl.createTexture(),fb=gl.createFramebuffer(),mw=1,mh=1,ub={};gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tx);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k[0],k[1])});gl.activeTexture(gl.TEXTURE0);
  gl.useProgram(B);['s','r','larga'].forEach(function(k){ub[k]=gl.getUniformLocation(B,k)});gl.uniform1i(ub.s,1);gl.useProgram(A);
  return{gl:gl,u:function(k){return gl.getUniformLocation(A,k)},
    /* maior: lado maior do mapa. Devolve a escala do mapa em relação ao CSS */
    tam:function(maior){cv.style.width=cv.style.height='';var W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return 0;var w=I.pontos(W),h=I.pontos(H),e=Math.min(1,maior/Math.max(W,H));cv.width=w;cv.height=h;I.encaixa(cv,w,h);mw=Math.round(W*e);mh=Math.round(H*e);
      gl.activeTexture(gl.TEXTURE1);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,mw,mh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tx,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.activeTexture(gl.TEXTURE0);
      gl.useProgram(B);gl.uniform2f(ub.r,w,h);var q=Math.min(1,Math.max(0,(W/H-.8)/.7));gl.uniform1f(ub.larga,q*q*(3-2*q));gl.useProgram(A);gl.uniform2f(this.u('r'),mw,mh);this.w=mw;this.h=mh;return e},
    pinta:function(){gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,mw,mh);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.useProgram(B);gl.drawArrays(gl.TRIANGLES,0,3);gl.useProgram(A)}}};
})();
