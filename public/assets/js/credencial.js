/* Rodapé: a credencial fica pendurada por uma fita e balança de verdade.
   A fita é uma corrente de pontos (Verlet) e o cartão é o peso na ponta. Dá pra puxar com o mouse ou o dedo.
   Com movimento reduzido, ela fica parada no lugar. */
(function(){
'use strict';
var I=window.IMQ,q=function(s){return document.querySelector(s)},calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,lim=function(v){return Math.min(1,Math.max(0,v))};
var fim=q('.fim'),lista=q('#nomes'),caixa=q('.cracha'),fita=q('.fita'),card=q('.cartao'),c=fita.getContext('2d');
var nome=new Path2D(I.traco),estrela=new Path2D('M365.0 375.5 260.2 377.1 190.0 457.7 188.7 378.3 66.0 380.2 187.8 317.5 185.0 138.0 283.6 268.1 414.0 200.9 317.0 312.1 365.0 375.5Z');
var N=10,P=[],W,H,cw,ch,seg,ax,d,larg,braco,rid=0,ult=0,sobra=0,solta=false,visto=false,mao=null,giro=0,vgiro=0,t=0;

function medir(){
  W=caixa.clientWidth;H=caixa.clientHeight;cw=card.offsetWidth;ch=card.offsetHeight;d=Math.min(2,devicePixelRatio||1);fita.width=W*d;fita.height=H*d;
  var alto=W>=innerWidth-1,vista=Math.min(H,innerHeight),corda=alto?H-fim.querySelector('.convite').offsetHeight-fim.querySelector('.chao').offsetHeight-ch-innerHeight*.13:Math.max(vista*.13,(vista-ch)*.38);
  ax=alto?W*.56:W*.52;larg=Math.max(18,cw*.095);braco=ch*.5;seg=(Math.max(40,corda)+20)/(N-1);
  if(!P.length)for(var i=0;i<=N;i++)P.push({x:0,y:0,a:0,b:0});guarda(solta?0:1)}
/* Antes de aparecer, a credencial espera puxada pro lado; ao soltar, ela balança até parar */
function guarda(lado){var g=lado&&!calmo?.5:0;P.forEach(function(p,i){var r=i<N?i*seg:(N-1)*seg+braco;p.x=p.a=ax-Math.sin(g)*r;p.y=p.b=-20+Math.cos(g)*r});giro=vgiro=0;pinta()}

function passo(h){
  t+=h;var i,k,p,vento=Math.sin(t*.7)*22+Math.sin(t*1.5+1)*10;
  for(i=1;i<=N;i++){p=P[i];var vx=(p.x-p.a)*.9972,vy=(p.y-p.b)*.9972;p.a=p.x;p.b=p.y;p.x+=vx+vento*h*h;p.y+=vy+1900*h*h}
  if(mao){p=P[N];var dx=mao.x-p.x,dy=mao.y-p.y;p.x+=dx*.16;p.y+=dy*.16}
  for(k=0;k<22;k++)for(i=0;i<N;i++){var a=P[i],b=P[i+1],r=i===N-1?braco:seg,wa=i?1:0,wb=i===N-1?.12:1,x=b.x-a.x,y=b.y-a.y,l=Math.hypot(x,y)||1,e=(l-r)/l/(wa+wb);a.x+=x*e*wa;a.y+=y*e*wa;b.x-=x*e*wb;b.y-=y*e*wb}
  /* o cartão vira de leve quando corre pro lado */
  var v=(P[N].x-P[N].a)/h,alvo=Math.max(-32,Math.min(32,v*.022));vgiro+=((alvo-giro)*46-vgiro*7)*h;giro+=vgiro*h}

function banda(lado,cor){
  /* duas pontas da fita, que se juntam na presilha */
  var L=[],i;for(i=0;i<N;i++){var a=P[Math.max(0,i-1)],b=P[Math.min(N-1,i+1)],x=b.x-a.x,y=b.y-a.y,l=Math.hypot(x,y)||1,ab=1-i/(N-1);L.push({x:P[i].x+lado*ab*larg*1.7,y:P[i].y,nx:-y/l,ny:x/l})}
  c.beginPath();var m=larg/2;L.forEach(function(p,i){c[i?'lineTo':'moveTo'](p.x+p.nx*m,p.y+p.ny*m)});for(i=N-1;i>=0;i--)c.lineTo(L[i].x-L[i].nx*m,L[i].y-L[i].ny*m);c.closePath();c.fillStyle=cor;c.fill();return L}
function escreve(L){
  var k=larg*.46/729,comp=5571*k,vao=comp+larg*2.1,s=larg*1.1,i,ac=0;c.fillStyle='#070609';
  for(i=0;i<L.length-1;i++){var a=L[i],b=L[i+1],l=Math.hypot(b.x-a.x,b.y-a.y),an=Math.atan2(b.y-a.y,b.x-a.x);
    while(s<ac+l){var z=(s-ac)/l,x=a.x+(b.x-a.x)*z,y=a.y+(b.y-a.y)*z,e=larg*.62/340;
      c.save();c.translate(x,y);c.rotate(an);c.save();c.scale(e,e);c.translate(-240,-300);c.fill(estrela);c.restore();c.restore();
      /* a palavra segue a direção do trecho onde ela fica */
      var m=ponto(L,s+larg*.95+comp/2);if(m){c.save();c.translate(m.x,m.y);c.rotate(m.an);c.translate(-comp/2,larg*.23);c.scale(k,k);c.fill(nome,'evenodd');c.restore()}
      s+=vao}
    ac+=l}}
function ponto(L,s){for(var i=0;i<L.length-1;i++){var a=L[i],b=L[i+1],l=Math.hypot(b.x-a.x,b.y-a.y);if(s<=l)return{x:a.x+(b.x-a.x)*s/l,y:a.y+(b.y-a.y)*s/l,an:Math.atan2(b.y-a.y,b.x-a.x)};s-=l}return null}
function pinta(){
  c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);banda(1,'#6d22b8');escreve(banda(-1,'#a648ff'));
  var a=P[N-1],b=P[N],an=Math.atan2(b.x-a.x,b.y-a.y),sobe=cw/20*1.9;
  card.style.transform='translate('+(a.x-cw/2).toFixed(2)+'px,'+(a.y+Math.cos(an)*sobe).toFixed(2)+'px) translateX('+(Math.sin(an)*sobe).toFixed(2)+'px) rotate('+(-an*57.2958).toFixed(3)+'deg) perspective(900px) rotateY('+giro.toFixed(2)+'deg)'}

function quadro(ag){rid=0;if(!visto||document.hidden){ult=0;return}rid=requestAnimationFrame(quadro);
  if(!solta)return;var dt=ult?Math.min(.05,(ag-ult)/1000):.016;ult=ag;sobra+=dt;var h=1/240;while(sobra>=h){passo(h);sobra-=h}pinta()}
/* A lista cobre o rodapé: só anima quando a parte de baixo aparece */
function olha(){var v=innerHeight-lista.getBoundingClientRect().bottom,m=innerHeight*.3;visto=v>-40;if(calmo)return;
  if(!solta&&v>m){solta=true;ult=0}else if(solta&&v<-30){solta=false;mao=null;guarda(1)}
  if(visto&&!rid)rid=requestAnimationFrame(quadro)}

card.addEventListener('pointerdown',function(e){if(e.button||calmo)return;var r=caixa.getBoundingClientRect();mao={x:P[N].x,y:P[N].y,dx:e.clientX-r.left-P[N].x,dy:e.clientY-r.top-P[N].y};card.setPointerCapture(e.pointerId);card.classList.add('pega')});
card.addEventListener('pointermove',function(e){if(!mao)return;var r=caixa.getBoundingClientRect(),x=e.clientX-r.left-mao.dx,y=e.clientY-r.top-mao.dy,max=((N-1)*seg+braco)*1.02,l=Math.hypot(x-ax,y+20);if(l>max){x=ax+(x-ax)*max/l;y=-20+(y+20)*max/l}mao.x=x;mao.y=y});
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){card.addEventListener(n,function(){mao=null;card.classList.remove('pega')})});

/* Chegar no rodapé pelo teclado ou por um link leva até o fim da página, porque a lista fica por cima dele */
function descer(ja){var y=document.documentElement.scrollHeight;if(I.lenis){I.lenis.resize();I.lenis.scrollTo(y,{immediate:ja,force:true})}else scrollTo({top:y,behavior:ja?'instant':'smooth'})}
fim.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible'))descer(true)});
if(location.hash==='#parcerias')addEventListener('load',function(){descer(true);setTimeout(function(){descer(true)},900)});

addEventListener('scroll',olha,{passive:true});document.addEventListener('visibilitychange',olha);
new ResizeObserver(function(){if(caixa.clientWidth!==W||caixa.clientHeight!==H||card.offsetWidth!==cw)medir()}).observe(caixa);
medir();olha();if(document.fonts)document.fonts.ready.then(function(){medir();olha()});I.aoMudar(medir);
})();
