/* Entrada das partes, carrossel, cartões, fundo e mouse. A abertura está em espiral.js */
(function(){
'use strict';
var calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* As partes entram de leve quando aparecem */
if(!calmo){var io=new IntersectionObserver(function(v){v.forEach(function(x){if(x.isIntersecting){x.target.classList.remove('espera');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});
  [].forEach.call(document.querySelectorAll('.cab,.mosaico,.lista li,.cartoes,.faixas,.cracha,.letreiro,.pilotos'),function(x){if(x.getBoundingClientRect().top>innerHeight){x.classList.add('espera');io.observe(x)}})}
/* Sobre: o retrato anda um pouco pro lado do mouse */
(function(){var c=document.querySelector('.retrato');if(!c||calmo||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;var g=c.parentNode;g.addEventListener('pointermove',function(e){var r=g.getBoundingClientRect();c.style.setProperty('--rx',((e.clientX-r.left)/r.width-.5)*-2.4+'%');c.style.setProperty('--ry',((e.clientY-r.top)/r.height-.5)*-2.4+'%')});g.addEventListener('pointerleave',function(){c.style.removeProperty('--rx');c.style.removeProperty('--ry')})})();
/* Laço das fotos soltas: só anda com a parte na tela, e a rolagem da página dá um empurrão */
function gira(g,calma,quadro){var vel=calma,antes=0,q=0,ys=scrollY,visto=false,anda=function(t){var dt=Math.min(.05,(t-antes)/1000||.016);antes=t;vel+=(calma-vel)*Math.min(1,dt*1.6);quadro(dt*vel,dt);q=visto?requestAnimationFrame(anda):0};
  quadro(0,0);if(calmo)return;new IntersectionObserver(function(v){visto=v[v.length-1].isIntersecting;if(visto&&!q){antes=performance.now();q=requestAnimationFrame(anda)}}).observe(g);
  addEventListener('scroll',function(){var d=scrollY-ys;ys=scrollY;if(visto&&Math.abs(d)<innerHeight)vel=Math.max(-calma*7,Math.min(calma*7,vel+d*calma*.016))},{passive:true})}
/* Fotos soltas: sobem devagar, sem parar. As de perto são maiores, mais claras e mais rápidas; as de longe, menores e apagadas */
(function(){var s=document.querySelector('.galaxia');if(!s)return;var g=s.firstElementChild,ls=[].slice.call(g.children),W=1,H=1,C=1,andou=0,resto=function(v){return v-Math.floor(v)},
  fs=ls.map(function(l,i){var p=resto(i*.6180339+.31);l.style.zIndex=Math.round(p*100);l.style.opacity=(.38+.62*p).toFixed(2);return{x:resto(i*.7548777+.12),y:resto(i*.5698403+.4),t:.3+.7*p*p,v:.45+.55*p}});
  var mede=function(){W=g.clientWidth;H=g.clientHeight;C=W<H?W*.4:Math.min(W*.145,H*.31);g.style.setProperty('--c',C.toFixed(0)+'px')},
  desenha=function(passo){andou+=passo;ls.forEach(function(l,i){var f=fs[i],a=C*1.25*f.t,y=resto(f.y-andou*f.v),k=f.t*(.9+.1*y);l.style.transform='translate3d('+((f.x*1.04-.52)*W).toFixed(1)+'px,'+(y*(H+a*1.1)-a*.55-H/2).toFixed(1)+'px,0) scale('+k.toFixed(4)+')'})};
  mede();addEventListener('resize',function(){mede();desenha(0)});gira(s,.1,desenha)})();
/* Rodapé: um anel de fotos gira atrás do nome, com o mesmo jeito da espiral da abertura */
(function(){var g=document.querySelector('.anel');if(!g)return;var ls=[].slice.call(g.children),n=ls.length,pos=0,R=1,TAU=Math.PI*2;
  var mede=function(){R=g.clientWidth*.4;g.style.setProperty('--c',(g.clientWidth*(innerWidth<801?.2:.115)).toFixed(0)+'px');g.style.setProperty('--p',(R*3).toFixed(0)+'px')},
  desenha=function(passo){pos=(pos+passo)%1;ls.forEach(function(l,i){var a=(i/n+pos)*TAU,z=Math.cos(a),f=(z+1)/2;l.style.transform='translate3d('+(Math.sin(a)*R).toFixed(1)+'px,'+(z*R*.11).toFixed(1)+'px,'+(z*R).toFixed(1)+'px) rotateY('+(z<0?a+Math.PI:a).toFixed(4)+'rad)';l.style.opacity=(.3+.7*f*f*(3-2*f)).toFixed(3);l.style.zIndex=Math.round(f*100)})};
  mede();addEventListener('resize',function(){mede();desenha(0)});gira(g,.022,desenha)})();
/* Nomes: no computador, a foto de cada um abre ao lado do mouse e vai atrás dele */
var nomes=document.querySelector('.pilotos');
if(nomes&&!calmo&&matchMedia('(hover:hover) and (pointer:fine)').matches){var cx=document.createElement('div'),x=0,y=0,mx=0,my=0,viva=0,atual='';cx.className='espia';cx.setAttribute('aria-hidden','true');document.body.appendChild(cx);
  var onde=function(e){var l=cx.offsetWidth,h=cx.offsetHeight;mx=e.clientX+28+l>innerWidth-12?e.clientX-28-l:e.clientX+28;my=Math.max(12,Math.min(innerHeight-h-12,e.clientY-h/2))},
  segue=function(){x+=(mx-x)*.14;y+=(my-y)*.14;cx.style.transform='translate3d('+x+'px,'+y+'px,0)';viva=cx.classList.contains('ve')||Math.abs(mx-x)>.5?requestAnimationFrame(segue):0},
  fecha=function(){cx.classList.remove('ve');atual=''};
  nomes.addEventListener('pointermove',function(e){var a=e.target.closest('a,button');if(e.pointerType==='touch'||!a)return;onde(e);var f=a.dataset.f;if(!f){var m=document.querySelectorAll('.fita img')[a.dataset.i];f=m&&m.src}
    if(!f||f===atual)return;atual=f;var n=new Image();n.alt='';n.src=f;n.decode().then(function(){if(atual!==f)return;if(!cx.classList.contains('ve')){x=mx;y=my;cx.textContent=''}cx.appendChild(n);n.getBoundingClientRect();n.className='ve';cx.classList.add('ve');while(cx.children.length>3)cx.firstChild.remove();if(!viva)viva=requestAnimationFrame(segue)}).catch(function(){})});
  nomes.addEventListener('pointerleave',fecha);addEventListener('scroll',fecha,{passive:true})}
/* Fotos: carrossel em curva, sem fim. Anda sozinho uma foto por vez, com a rolagem da página, arrastando, nas setas e no teclado. Sempre para com uma foto reta no centro */
(function(){var g=document.querySelector('.mosaico');if(!g)return;var ls=[].slice.call(g.children),n=ls.length,pos=0,alvo=0,vel=0,quadro=0,antes=0,visto=false,dentro=false,pega=null,mexeu=false,larg=1,assenta=0,ultimo=0,ys=scrollY;
  var perto=function(i){return((i-pos)%n+n*1.5)%n-n/2},
  /* Conta em larguras de foto: quanto cada uma vira (g), quanto recua (z) e onde fica (x), sempre com o mesmo vão entre as bordas já vistas em perspectiva */
  P=2.7,vao=.045,gira=function(d){return Math.max(-2.4,Math.min(2.4,d))*.26},fundo=function(d){d=Math.abs(d);return-.2*Math.min(d,1)-.05*Math.max(0,Math.min(d,3)-1)},
  borda=function(d,x,l){var a=gira(d);return(x+l*.5*Math.cos(a))*P/(P-fundo(d)-l*.5*Math.sin(a))},
  poe=function(d,b){var a=gira(d);return b*(P-fundo(d)+.5*Math.sin(a))/P+.5*Math.cos(a)},meia=2*poe(.5,vao/2),
  lugar=function(d){if(d<0)return-lugar(-d);if(d<=.5)return d*meia;return poe(d,borda(d-1,lugar(d-1),1)+vao)},
  desenha=function(){ls.forEach(function(l,i){var d=perto(i),m=Math.abs(d);l.style.transform='translate3d('+(lugar(d)*larg).toFixed(2)+'px,0,'+(fundo(d)*larg).toFixed(2)+'px) rotateY('+(-gira(d)).toFixed(4)+'rad)';l.style.setProperty('--o',(1-Math.min(m,1)*.4).toFixed(3));l.style.zIndex=9-Math.round(m);l.classList.toggle('meio',m<.5)})},
  passo=function(t){var dt=Math.min(.034,(t-antes)/1000||.016);antes=t;if(!pega){if(calmo){pos=alvo;vel=0}else{var w=6.2;vel+=((alvo-pos)*w*w-2*w*vel)*dt;pos+=vel*dt}}desenha();
    if(!pega&&Math.abs(alvo-pos)<.0006&&Math.abs(vel)<.002){pos=alvo;vel=0;desenha();quadro=0}else quadro=requestAnimationFrame(passo)},
  acorda=function(){if(!quadro){antes=performance.now();quadro=requestAnimationFrame(passo)}},
  vai=function(k){alvo=Math.round(alvo)+k;ultimo=Date.now();acorda()},
  mede=function(){larg=ls[0].offsetWidth;desenha()};
  g.classList.add('roda');mede();addEventListener('resize',mede);ls.forEach(function(l,i){l.style.setProperty('--d',Math.min(3,Math.abs(perto(i)))*.12+'s')});
  new IntersectionObserver(function(v){visto=v[v.length-1].isIntersecting;ultimo=Date.now()},{threshold:.35}).observe(g);
  /* Sozinho: para com o mouse em cima, com o foco do teclado dentro e em quem pediu menos movimento */
  g.parentNode.addEventListener('pointerover',function(e){dentro=e.pointerType==='mouse'&&!!e.target.closest('.mosaico,.setas')});g.parentNode.addEventListener('pointerleave',function(){dentro=false});
  if(!calmo){setInterval(function(){if(visto&&!dentro&&!pega&&!document.hidden&&!g.parentNode.querySelector(':focus-visible')&&Date.now()-ultimo>4200)vai(1)},300);
    addEventListener('scroll',function(){var dy=scrollY-ys;ys=scrollY;if(!visto||pega||Math.abs(dy)>innerHeight)return;alvo+=dy/innerHeight*1.5;ultimo=Date.now();clearTimeout(assenta);assenta=setTimeout(function(){if(!pega)vai(0)},140);acorda()},{passive:true})}
  g.addEventListener('wheel',function(e){if(e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();alvo+=Math.max(-.5,Math.min(.5,e.deltaX/larg));ultimo=Date.now();clearTimeout(assenta);assenta=setTimeout(function(){vai(0)},140);acorda()},{passive:false});
  /* Arrastar */
  g.addEventListener('pointerdown',function(e){if(e.button||pega)return;mexeu=false;pega={id:e.pointerId,x:e.clientX,p:pos,v:0,t:e.timeStamp,u:e.clientX,anda:false,dedo:e.pointerType==='touch'}});
  addEventListener('pointermove',function(e){if(!pega||e.pointerId!==pega.id)return;var x=e.clientX-pega.x;if(!pega.anda){if(Math.abs(x)<7)return;pega.anda=mexeu=true;pega.x=e.clientX;x=0;g.classList.add('pega');acorda()}
    var dt=Math.max(1,e.timeStamp-pega.t);pega.v=pega.v*.6+(pega.u-e.clientX)/dt/larg*400;pega.t=e.timeStamp;pega.u=e.clientX;pos=pega.p-x/larg;alvo=pos},{passive:true});
  var larga=function(e){if(!pega||e.pointerId!==pega.id)return;var p=pega;pega=null;g.classList.remove('pega');if(!p.anda)return;var q=e.timeStamp-p.t>90?0:p.v;vel=Math.max(-6,Math.min(6,q*2.5));alvo=Math.round(pos+Math.max(-4,Math.min(4,q)));if(p.dedo){var b0=Math.round(p.p);alvo=Math.max(b0-2,Math.min(b0+2,alvo))}vai(0);setTimeout(function(){mexeu=false},60)};
  addEventListener('pointerup',larga);addEventListener('pointercancel',larga);
  g.addEventListener('click',function(e){if(mexeu){e.preventDefault();e.stopImmediatePropagation()}},true);g.addEventListener('dragstart',function(e){e.preventDefault()});
  g.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible')){alvo=Math.round(pos+perto(ls.indexOf(e.target.closest('li'))));vai(0)}});
  [].forEach.call(g.parentNode.querySelectorAll('.setas button'),function(b,k){b.addEventListener('click',function(){vai(k?1:-1)})})})();
/* Eventos e Parcerias: o cartão clicado se alarga e os outros estreitam. Sempre fica um aberto */
[].forEach.call(document.querySelectorAll('.cartoes'),function(g){var cs=[].slice.call(g.children);cs.forEach(function(c){c.querySelector('button').addEventListener('click',function(){cs.forEach(function(x){var s=x===c;x.classList.toggle('aberto',s);x.querySelector('button').setAttribute('aria-expanded',s)})})})});
/* Fundo: as cruzinhas acendem em volta do mouse. No celular, acendem onde o dedo encosta e num caminho que desce junto com a página */
[].forEach.call(calmo?[]:document.querySelectorAll('.malha'),function(g){var cx=document.createElement('div'),C=60,R=1.75,viva={},ult='',mx=null,my=0,apaga=0,mouse=false;cx.className='luzes';cx.setAttribute('aria-hidden','true');g.appendChild(cx);
  var acende=function(px,py){var k=g.getBoundingClientRect(),x=px-k.left,y=py-k.top,cc=Math.round(x/C-.5),cl=Math.round(y/C-.5);if(y<-C*R||y>k.height+C*R)cc=cl=-99;var id=cc+','+cl;if(id===ult)return;ult=id;var quer={},novos=[],nc=Math.floor(k.width/C),nl=Math.floor(k.height/C);
    if(cc>-9)for(var l=cl-2;l<=cl+2;l++)for(var c=cc-2;c<=cc+2;c++){if(c<0||l<0||c>=nc||l>=nl)continue;var d=Math.hypot(c-cc,l-cl);if(d>R)continue;var borda=Math.min(1,(l+1)/4,(nl-l)/4),f=(1-d/R*.62)*.8*borda;if(f>.07)quer[c+','+l]=f}
    for(var a in viva)if(!(a in quer)){viva[a].classList.remove('on');viva[a].style.opacity=0}
    for(var b in quer){var i=viva[b];if(!i){i=document.createElement('i');i.dataset.k=b;var q=b.split(',');i.style.left=q[0]*C+'px';i.style.top=q[1]*C+'px';viva[b]=i;cx.appendChild(i);novos.push(i)}}
    if(novos.length)cx.getBoundingClientRect();for(b in quer){viva[b].classList.add('on');viva[b].style.opacity=quer[b].toFixed(2)}};
  cx.addEventListener('transitionend',function(e){var i=e.target;if(!i.classList.contains('on')){delete viva[i.dataset.k];i.remove()}});
  var fora=function(){acende(0,-1e5)},depois=function(t){clearTimeout(apaga);apaga=setTimeout(fora,t)};
  addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;mouse=true;mx=e.clientX;my=e.clientY;acende(mx,my)},{passive:true});document.documentElement.addEventListener('pointerleave',function(){mx=null;fora()});
  g.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')return;ult='';acende(e.clientX,e.clientY);depois(700)},{passive:true});
  addEventListener('scroll',function(){if(mouse){if(mx!==null)acende(mx,my);return}var k=g.getBoundingClientRect();if(k.top>innerHeight||k.bottom<0)return;acende(innerWidth*(.5+.38*Math.sin(k.top/260)),innerHeight*.55);depois(500)},{passive:true})});
/* Já fotografei: a fila rola pro lado com o dedo, arrastando, nas setas da tela e do teclado. O filtro traz quem bate pro começo, e a escolha fica no endereço */
(function(){var g=document.querySelector('.faixas');if(!g)return;var ls=[].slice.call(g.querySelectorAll('.faixa')),ativas=ls,ul=g.firstElementChild,barra=document.querySelector('.trilho .barra i'),bts=document.querySelectorAll('.trilho .setas button'),sel=[].slice.call(document.querySelectorAll('#pilotos .filtro select')),idi=document.querySelector('.idioma a'),pega=null,mexeu=false,quadro=0,pos=0,alvo=0,vel=0,forca=5.2,ate=0,antes=0;
  var aberta=function(){return ativas.findIndex(function(l){return l.classList.contains('aberto')})},
  abre=function(l){ls.forEach(function(x){var s=x===l;x.classList.toggle('aberto',s);x.querySelector('button').setAttribute('aria-expanded',s)})},
  /* Medidas de repouso, sem contar a transição: larguras da faixa fechada (f) e da aberta (a), com o vão */
  med=function(){var m=parseFloat(getComputedStyle(ul).paddingLeft),v=parseFloat(getComputedStyle(ul).columnGap),f=0,a=0;ls.forEach(function(l){l.style.transition='none'});var nada=!g.querySelector('.aberto');if(nada)ls[0].classList.add('aberto');var x=ls.filter(function(l){return!l.classList.contains('aberto')})[0],y=g.querySelector('.aberto');f=x.getBoundingClientRect().width;a=y.getBoundingClientRect().width;if(nada)ls[0].classList.remove('aberto');ls.forEach(function(l){l.style.transition=''});return{m:m,v:v,f:f,a:a,w:g.clientWidth}},
  M=med(),fim=function(){return Math.max(0,g.scrollWidth-g.clientWidth)},
  pinta=function(){var t=ul.offsetWidth,w=g.clientWidth;barra.style.transform='translateX('+(g.scrollLeft/t*100)+'%) scaleX('+Math.min(1,w/t)+')';bts[0].disabled=g.scrollLeft<2;var u=ativas[ativas.length-1];bts[1].disabled=g.scrollLeft>fim()-2||ativas.length<ls.length&&u.getBoundingClientRect().right<=w},
  /* Deslize próprio: uma mola sem balanço leva a fila até o alvo. Seta, teclado, roda e arrasto só mudam o alvo, então um movimento emenda no outro. A rolagem do navegador anda de pixel em pixel; o resto da conta vai no transform */
  para=function(){cancelAnimationFrame(quadro);quadro=0;vel=0;ul.style.transform=''},
  poe=function(){var r=Math.round(pos);g.scrollLeft=r;ul.style.transform='translate3d('+(r-pos).toFixed(2)+'px,0,0)'},
  passo=function(t){var dt=Math.min(.034,Math.max(.001,(t-antes)/1000)),x=Math.max(0,Math.min(fim(),alvo));antes=t;vel+=((x-pos)*forca*forca-2*forca*vel)*dt;pos+=vel*dt;
    if(!pega&&t>ate&&Math.abs(x-pos)<.3&&Math.abs(vel)<4){pos=x;poe();para()}else{poe();quadro=requestAnimationFrame(passo)}},
  leva=function(x,f){var m=2*M.m+ls.length*(M.f+M.v)-M.v+M.a-M.f-M.w;alvo=Math.max(0,Math.min(Math.max(m,0),x));forca=f||5.2;if(calmo){g.scrollLeft=alvo;return}if(!quadro){pos=g.scrollLeft;vel=0;antes=performance.now();quadro=requestAnimationFrame(passo)}},
  desliza=function(x){ate=performance.now()+1050;leva(x)},
  agora=function(){return quadro?alvo:g.scrollLeft},
  /* Traz a faixa pra dentro da tela só o necessário. Antes dela, todas estão fechadas */
  mostra=function(i,inicio){var x=i*(M.f+M.v),s=agora();if(inicio||x<s)desliza(x);else if(x+M.a+2*M.m>s+M.w)desliza(x+M.a+2*M.m-M.w)},
  vai=function(i,inicio){i=Math.max(0,Math.min(ativas.length-1,i));abre(ativas[i]);mostra(i,inicio);return i};
  g.addEventListener('scroll',pinta,{passive:true});addEventListener('resize',function(){M=med();pinta()});g.addEventListener('transitionend',function(e){if(e.propertyName==='width')pinta()});
  /* Setas: pulam o tanto de faixas que cabe na tela */
  [].forEach.call(bts,function(b,k){b.addEventListener('click',function(){var n=Math.max(1,Math.floor((M.w-2*M.m-M.a)/(M.f+M.v))),de=Math.round(agora()/(M.f+M.v));vai(de+(k?n:-n),true)})});
  ls.forEach(function(l){var b=l.querySelector('button');b.addEventListener('click',function(){if(mexeu)return;if(l.classList.contains('aberto'))abre(null);else vai(ativas.indexOf(l))})});
  g.addEventListener('keydown',function(e){var d={ArrowLeft:-1,ArrowRight:1,Home:-1e3,End:1e3}[e.key];if(!d||e.altKey||e.ctrlKey||e.metaKey)return;e.preventDefault();e.stopPropagation();var i=vai(ativas.indexOf(document.activeElement.closest('.faixa'))+d);ativas[i].querySelector('button').focus({preventScroll:true})});
  /* Arrastar com o mouse, com um resto de embalo. No toque, quem rola é o aparelho */
  g.addEventListener('pointerdown',function(e){mexeu=false;para();if(e.button||e.pointerType!=='mouse')return;pega={x:e.clientX,u:e.clientX,s:g.scrollLeft,t:e.timeStamp,v:0,anda:false}});
  addEventListener('pointermove',function(e){if(!pega||e.pointerType!=='mouse')return;var x=e.clientX-pega.x;if(!pega.anda){if(Math.abs(x)<7)return;pega.anda=mexeu=true;pega.x=e.clientX;x=0;g.classList.add('pega')}var dt=Math.max(1,e.timeStamp-pega.t);pega.v=pega.v*.6+(pega.u-e.clientX)/dt*.4;pega.t=e.timeStamp;pega.u=e.clientX;leva(pega.s-x,26)},{passive:true});
  var larga=function(e){if(!pega)return;var p=pega;pega=null;g.classList.remove('pega');if(!p.anda)return;if(e.timeStamp-p.t<90&&Math.abs(p.v)>.1)leva(agora()+Math.max(-1500,Math.min(1500,p.v*480)),4.2);setTimeout(function(){mexeu=false},60)};
  addEventListener('pointerup',larga);addEventListener('pointercancel',larga);
  g.addEventListener('click',function(e){if(mexeu){e.preventDefault();e.stopImmediatePropagation()}},true);g.addEventListener('dragstart',function(e){e.preventDefault()});
  /* Touchpad e Shift com a roda: pro lado, anda a fila; pra baixo, a página */
  g.addEventListener('wheel',function(e){if(e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();leva(agora()+e.deltaX*(e.deltaMode===1?32:1),13)},{passive:false});
  var filtra=function(campo,valor,inicio){var k=campo==='piloto'?'p':'c',c=valor?ls.filter(function(l){return l.dataset[k].split(' ').some(function(x){return x===valor||k==='c'&&x.indexOf(valor+'-')===0})}):[];if(!c.length)campo=valor='';
    ativas=valor?c:ls;g.classList.toggle('filtrada',!!valor);ls.forEach(function(l){var b=c.indexOf(l)>=0;l.classList.toggle('bate',b);l.inert=!!valor&&!b});sel.forEach(function(s){s.value=s.dataset.q===campo?valor:'';s.classList.toggle('tem',!!s.value)});
    if(valor){abre(c[0]);para();g.scrollLeft=0}else if(!inicio)mostra(Math.max(0,aberta()),true);pinta();var u=valor?'?'+campo+'='+valor:'';if(!inicio)history.replaceState(history.state,'',location.pathname+u+(valor?'#pilotos':''));idi.search=u};
  sel.forEach(function(s){s.addEventListener('change',function(){filtra(s.dataset.q,s.value)})});
  var u=new URLSearchParams(location.search),c=['piloto','carro'].filter(function(k){return u.get(k)})[0];if(c)filtra(c,u.get(c).toLowerCase(),true);else sel.forEach(function(s){s.value=''});pinta()})();
/* Mouse: o ponto que segue a seta, e botões, logo e idioma que se deixam puxar um pouco */
if(!calmo&&matchMedia('(hover:hover) and (pointer:fine)').matches){var mi=document.createElement('div'),px=0,py=0,ax=0,ay=0,anda=0;mi.className='mira';mi.setAttribute('aria-hidden','true');mi.innerHTML='<i><svg viewBox="0 0 24 24"><path d="M6 18 18 6M8 6h10v10"/></svg></i>';document.body.appendChild(mi);
  var vai=function(){px+=(ax-px)*.2;py+=(ay-py)*.2;mi.style.transform='translate3d('+px+'px,'+py+'px,0)';anda=Math.abs(ax-px)+Math.abs(ay-py)>.2?requestAnimationFrame(vai):0},
  tipo=function(t){t=t&&t.closest?t:null;var c=!t?'':t.closest('.mosaico a,.fotinhas,.vai')?'foto':t.closest('select,.manda,.bt,.setas button,.pilotos a,.pilotos button,.topo a,.fita a')?'some':t.closest('a,button')?'elo':'';['foto','some','elo'].forEach(function(k){mi.classList.toggle(k,k===c)})};
  addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;ax=e.clientX;ay=e.clientY;if(!mi.classList.contains('on')){px=ax;py=ay;mi.classList.add('on')}tipo(e.target);if(!anda)anda=requestAnimationFrame(vai)},{passive:true});
  document.documentElement.addEventListener('pointerleave',function(){mi.classList.remove('on')});
  addEventListener('scrollend',function(){if(mi.classList.contains('on'))tipo(document.elementFromPoint(ax,ay))});
  addEventListener('pointerdown',function(){mi.classList.add('aperta')});['pointerup','pointercancel','dragend','pageshow'].forEach(function(n){addEventListener(n,function(){mi.classList.remove('aperta')})});
  [].forEach.call(document.querySelectorAll('.bt,.setas button,.marca,.idioma a'),function(b){var c=null;b.addEventListener('pointerenter',function(){var k=b.getBoundingClientRect();c=[k.left+k.width/2,k.top+k.height/2]});
    b.addEventListener('pointermove',function(e){if(!c||e.pointerType==='touch')return;var l=function(d){return Math.max(-7,Math.min(7,d*.2)).toFixed(1)+'px'};b.style.translate=l(e.clientX-c[0])+' '+l(e.clientY-c[1])});b.addEventListener('pointerleave',function(){b.style.translate=''})})}
/* Mosaico: a foto clicada cresce até virar a foto grande da página do evento */
if(!calmo&&'onpagereveal' in window){[].forEach.call(document.querySelectorAll('.mosaico a'),function(a){a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;var m=a.querySelector('img'),u=new URL(a.href);try{sessionStorage.setItem('imq-foto',JSON.stringify({para:u.pathname+u.hash,src:m.currentSrc||m.src,alt:m.alt,tam:m.getAttribute('width')+'x'+m.getAttribute('height')}))}catch(x){return}m.style.viewTransitionName='foto'})});
  addEventListener('pageshow',function(){[].forEach.call(document.querySelectorAll('.mosaico img'),function(m){m.style.viewTransitionName=''})})}
/* "Voltar ao topo": o topo é fixo na tela, então o caminho é até o zero */
document.addEventListener('click',function(e){var l=e.target.closest('a[href="#topo"]');if(!l||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();e.stopPropagation();if(window.IMQ)IMQ.vai(0);else scrollTo({top:0,behavior:calmo?'instant':'smooth'})});
/* Foto que não carregou é pedida de novo até três vezes; texto não é copiado, só o e-mail */
addEventListener('error',function(e){var m=e.target,k;if(m.tagName!=='IMG'||(k=(+m.dataset.vez||0)+1)>3)return;m.dataset.vez=k;setTimeout(function(){m.removeAttribute('srcset');m.src=m.src.replace(/&vez=.*/,'')+(m.src.indexOf('?')<0?'?':'&')+'vez='+k},500*k)},true);
['copy','cut'].forEach(function(t){document.addEventListener(t,function(e){var s=String(getSelection()).trim();if(!s||s.indexOf('@')<0||s.length>40)e.preventDefault()})});
/* Toque no celular: o mesmo efeito do mouse, e dura um instante depois que o dedo sai. Rolar a página cancela */
var dedo=null,solta=function(t){var d=dedo;dedo=null;if(d)setTimeout(function(){d.classList.remove('toque')},t)};
document.addEventListener('touchstart',function(e){solta(0);dedo=e.target.closest('a,button');if(dedo)dedo.classList.add('toque')},{passive:true});
document.addEventListener('touchmove',function(){solta(0)},{passive:true});document.addEventListener('touchcancel',function(){solta(0)});document.addEventListener('touchend',function(){solta(450)});
addEventListener('pageshow',function(){[].forEach.call(document.querySelectorAll('.toque'),function(x){x.classList.remove('toque')})});
})();
