/* Entrada das partes, carrossel, cartões, fundo e mouse. A abertura está em espiral.js */
(function(){
'use strict';
var calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* As partes entram de leve quando aparecem */
if(!calmo){var io=new IntersectionObserver(function(v){v.forEach(function(x){if(x.isIntersecting){x.target.classList.remove('espera');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});
  [].forEach.call(document.querySelectorAll('.cab,.espaco,.mosaico,.lista li,.cartoes,.faixas,.retrato,.letreiro,#contato>*,.pilotos'),function(x){if(x.getBoundingClientRect().top>innerHeight){x.classList.add('espera');io.observe(x)}})}
/* Contato: a frase acende da esquerda pra direita conforme a página desce */
var ct=document.querySelector('#contato h2'),ls=ct?[].slice.call(ct.querySelectorAll('span')):[],luz=0,rodando=0;
if(ls.length&&!calmo){ct.classList.add('acende');var alvo=function(){var h=innerHeight,y=ct.getBoundingClientRect().top+scrollY,a=y-h*.85,b=Math.min(y-h*.4,document.documentElement.scrollHeight-h-30);return Math.max(0,Math.min(1,(scrollY-a)/Math.max(1,b-a)))},
  passo=function(){var d=alvo()-luz;luz=Math.abs(d)<.002?alvo():luz+d*.12;ls.forEach(function(s,k){s.style.setProperty('--p',Math.max(0,Math.min(1,luz*ls.length-k))*125-25+'%')});if(Math.abs(d)>=.002)requestAnimationFrame(passo);else rodando=0},
  acorda=function(){if(!rodando){rodando=1;requestAnimationFrame(passo)}};addEventListener('scroll',acorda,{passive:true});addEventListener('resize',acorda);acorda()}
/* Sobre: a frase acende pedaço por pedaço, a assinatura se escreve e o retrato se inclina */
(function(){var f=document.querySelector('.fala');if(!f||calmo)return;document.documentElement.classList.add('js');var ps=[].slice.call(f.children),as=document.querySelector('.assina'),
  olha=function(){var r=f.getBoundingClientRect(),h=innerHeight,q=(h*.88-r.top)/(r.height+h*.08);ps.forEach(function(p,k){p.classList.toggle('luz',q>k/ps.length)});if(q>=1)as.classList.add('luz')};
  addEventListener('scroll',olha,{passive:true});addEventListener('resize',olha);olha();
  var c=document.querySelector('#sobre .retrato'),d=c.firstChild;if(matchMedia('(hover:hover) and (pointer:fine)').matches){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();d.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*14+'deg');d.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*10+'deg')});c.addEventListener('pointerleave',function(){d.style.removeProperty('--rx');d.style.removeProperty('--ry')})}})();
/* Nomes: no computador, a foto de cada um abre ao lado do mouse e vai atrás dele */
var nomes=document.querySelector('.pilotos');
if(nomes&&!calmo&&matchMedia('(hover:hover) and (pointer:fine)').matches){var cx=document.createElement('div'),x=0,y=0,mx=0,my=0,viva=0,atual='';cx.className='espia';cx.setAttribute('aria-hidden','true');document.body.appendChild(cx);
  var onde=function(e){var l=cx.offsetWidth,h=cx.offsetHeight;mx=e.clientX+28+l>innerWidth-12?e.clientX-28-l:e.clientX+28;my=Math.max(12,Math.min(innerHeight-h-12,e.clientY-h/2))},
  segue=function(){x+=(mx-x)*.14;y+=(my-y)*.14;cx.style.transform='translate3d('+x+'px,'+y+'px,0)';viva=cx.classList.contains('ve')||Math.abs(mx-x)>.5?requestAnimationFrame(segue):0},
  fecha=function(){cx.classList.remove('ve');atual=''};
  nomes.addEventListener('pointermove',function(e){var a=e.target.closest('a,button');if(e.pointerType==='touch'||!a)return;onde(e);var f=a.dataset.f;if(!f){var m=document.querySelectorAll('.fita img')[a.dataset.i];f=m&&m.src}
    if(!f||f===atual)return;atual=f;var n=new Image();n.alt='';n.src=f;n.decode().then(function(){if(atual!==f)return;if(!cx.classList.contains('ve')){x=mx;y=my;cx.textContent=''}cx.appendChild(n);n.getBoundingClientRect();n.className='ve';cx.classList.add('ve');while(cx.children.length>3)cx.firstChild.remove();if(!viva)viva=requestAnimationFrame(segue)}).catch(function(){})});
  nomes.addEventListener('pointerleave',fecha);addEventListener('scroll',fecha,{passive:true})}
/* Grade infinita: arrasta pra qualquer lado, com embalo, e anda devagar sozinha. No celular, puxar pra cima ou pra baixo continua rolando a página */
(function(){var g=document.querySelector('.grade');if(!g)return;var ls=[].slice.call(g.children),C=7,L=ls.length/C,k=1,w=1,h=1,x=0,y=0,vx=0,vy=0,quadro=0,antes=0,pega=null,mexeu=false,dentro=false,alvo=null,dica=g.parentNode.querySelector('.dica');
  var volta=function(v,t){return((v+k)%t+t)%t-k},
  desenha=function(){ls.forEach(function(l,i){l.style.transform='translate3d('+volta(i%C*k+x,C*k).toFixed(2)+'px,'+volta((i/C|0)*k+y,L*k).toFixed(2)+'px,0)'})},
  mede=function(){var n=ls[0].offsetWidth;if(k>1){x*=n/k;y*=n/k}k=n;w=g.clientWidth;h=g.clientHeight;desenha()},
  perto=function(){var r=g.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0},
  anda=function(t){var dt=Math.min(.05,(t-antes)/1000||.016);antes=t;
    if(alvo){var q=1-Math.exp(-dt*7);x+=(alvo[0]-x)*q;y+=(alvo[1]-y)*q;if(Math.abs(alvo[0]-x)+Math.abs(alvo[1]-y)<.5)alvo=null}
    else if(!pega){var so=calmo||dentro||g.contains(document.activeElement),q2=1-Math.exp(-dt*2.6);vx+=((so?0:-k*.055)-vx)*q2;vy+=((so?0:-k*.03)-vy)*q2;x+=vx*dt;y+=vy*dt}
    desenha();quadro=perto()&&(pega||alvo||Math.abs(vx)+Math.abs(vy)>.3||!calmo&&!dentro)?requestAnimationFrame(anda):0},
  acorda=function(){if(!quadro&&perto()){antes=performance.now();quadro=requestAnimationFrame(anda)}};
  mede();x=-k*.35;y=-k*.45;desenha();acorda();addEventListener('resize',function(){mede();acorda()});addEventListener('scroll',acorda,{passive:true});
  g.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')dentro=true});g.addEventListener('pointerleave',function(){dentro=false;acorda()});
  g.addEventListener('pointerdown',function(e){if(e.button||pega)return;mexeu=false;alvo=null;pega={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,anda:false}});
  addEventListener('pointermove',function(e){if(!pega||e.pointerId!==pega.id)return;var dx=e.clientX-pega.x,dy=e.clientY-pega.y;if(!pega.anda){if(Math.hypot(dx,dy)<7)return;pega.anda=mexeu=true;vx=vy=0;g.classList.add('pega');dica.classList.add('sai');dx=dy=0}
    var dt=Math.max(4,e.timeStamp-pega.t)/1000;vx=vx*.6+dx/dt*.4;vy=vy*.6+dy/dt*.4;x+=dx;y+=dy;pega.x=e.clientX;pega.y=e.clientY;pega.t=e.timeStamp;acorda()},{passive:true});
  var larga=function(e){if(!pega||e.pointerId!==pega.id)return;var p=pega;pega=null;g.classList.remove('pega');if(!p.anda)return;if(calmo||e.timeStamp-p.t>90)vx=vy=0;var m=Math.hypot(vx,vy),lim=k*7;if(m>lim){vx*=lim/m;vy*=lim/m}setTimeout(function(){mexeu=false},60);acorda()};
  addEventListener('pointerup',larga);addEventListener('pointercancel',larga);
  g.addEventListener('click',function(e){if(mexeu){e.preventDefault();e.stopImmediatePropagation()}},true);g.addEventListener('dragstart',function(e){e.preventDefault()});
  /* Dois dedos de lado no touchpad também andam; pra baixo, a página rola */
  g.addEventListener('wheel',function(e){if(e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();alvo=null;vx=vy=0;x-=e.deltaX;dica.classList.add('sai');desenha()},{passive:false});
  /* Teclado: uma parada só no Tab; as setas passam de foto em foto e a escolhida vem pro meio */
  var centra=function(i){var a=volta(i%C*k+x,C*k),b=volta((i/C|0)*k+y,L*k);alvo=[x+(w-k)/2-a,y+(h-k)/2-b];if(calmo){x=alvo[0];y=alvo[1];alvo=null;desenha()}else acorda()};
  g.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible'))centra(ls.indexOf(e.target.closest('li')))});
  g.addEventListener('keydown',function(e){var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d||e.altKey||e.ctrlKey||e.metaKey)return;e.preventDefault();var i=ls.indexOf(document.activeElement.closest('li')),n=(i%C+d[0]+C)%C+((i/C|0)+d[1]+L)%L*C;ls[i].firstChild.tabIndex=-1;ls[n].firstChild.tabIndex=0;ls[n].firstChild.focus({preventScroll:true})})})();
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
  var larga=function(e){if(!pega||e.pointerId!==pega.id)return;var p=pega;pega=null;g.classList.remove('pega');if(!p.anda)return;var q=e.timeStamp-p.t>90?0:p.v;vel=Math.max(-6,Math.min(6,q*2.5));alvo=Math.round(pos+Math.max(-1.4,Math.min(1.4,q*.8)));if(p.dedo){var b0=Math.round(p.p);alvo=Math.max(b0-1,Math.min(b0+1,alvo))}vai(0);setTimeout(function(){mexeu=false},60)};
  addEventListener('pointerup',larga);addEventListener('pointercancel',larga);
  g.addEventListener('click',function(e){if(mexeu){e.preventDefault();e.stopImmediatePropagation()}},true);g.addEventListener('dragstart',function(e){e.preventDefault()});
  g.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible')){alvo=Math.round(pos+perto(ls.indexOf(e.target.closest('li'))));vai(0)}});
  [].forEach.call(g.parentNode.querySelectorAll('.setas button'),function(b,k){b.addEventListener('click',function(){vai(k?1:-1)})})})();
/* Eventos e Já fotografei: o cartão ou a faixa que recebe o mouse, o toque ou o teclado se alarga e os outros estreitam. Sempre fica um aberto */
[].forEach.call(document.querySelectorAll('.cartoes,.faixas'),function(g){var cs=[].slice.call(g.querySelectorAll('.cartao,.faixa')),espera=0,abre=function(c){cs.forEach(function(x){var s=x===c;x.classList.toggle('aberto',s);x.querySelector('button').setAttribute('aria-expanded',s)})};
  cs.forEach(function(c){c.addEventListener('pointerenter',function(e){if(e.pointerType!=='mouse')return;clearTimeout(espera);espera=setTimeout(function(){abre(c)},70)});c.addEventListener('pointerleave',function(){clearTimeout(espera)});c.querySelector('button').addEventListener('click',function(){abre(c)})})});
/* Fundo: as cruzinhas acendem em volta do mouse. No celular, acendem onde o dedo encosta e num caminho que desce junto com a página */
[].forEach.call(calmo?[]:document.querySelectorAll('.malha'),function(g){var cx=document.createElement('div'),C=48,R=2.7,viva={},ult='',mx=null,my=0,apaga=0,mouse=false;cx.className='luzes';cx.setAttribute('aria-hidden','true');g.appendChild(cx);
  var acende=function(px,py){var k=g.getBoundingClientRect(),x=px-k.left,y=py-k.top,cc=Math.floor(x/C),cl=Math.floor(y/C);if(y<-C*R||y>k.height+C*R)cc=cl=-99;var id=cc+','+cl;if(id===ult)return;ult=id;var quer={},novos=[],nc=Math.floor(k.width/C),nl=Math.floor(k.height/C);
    if(cc>-9)for(var l=cl-3;l<=cl+3;l++)for(var c=cc-3;c<=cc+3;c++){if(c<0||l<0||c>=nc||l>=nl)continue;var d=Math.hypot(c-cc,l-cl);if(d>R)continue;var acaso=Math.abs(Math.sin(c*12.9898+l*78.233)*43758.5453)%1,borda=Math.min(1,(l+1)/4,(nl-l)/4),f=(1-d/R*.8)*(.35+.65*acaso)*.75*borda;if(f>.07)quer[c+','+l]=f}
    for(var a in viva)if(!(a in quer)){viva[a].classList.remove('on');viva[a].style.opacity=0}
    for(var b in quer){var i=viva[b];if(!i){i=document.createElement('i');i.dataset.k=b;var q=b.split(',');i.style.left=q[0]*C+'px';i.style.top=q[1]*C+'px';viva[b]=i;cx.appendChild(i);novos.push(i)}}
    if(novos.length)cx.getBoundingClientRect();for(b in quer){viva[b].classList.add('on');viva[b].style.opacity=quer[b].toFixed(2)}};
  cx.addEventListener('transitionend',function(e){var i=e.target;if(!i.classList.contains('on')){delete viva[i.dataset.k];i.remove()}});
  var fora=function(){acende(0,-1e5)},depois=function(t){clearTimeout(apaga);apaga=setTimeout(fora,t)};
  addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;mouse=true;mx=e.clientX;my=e.clientY;acende(mx,my)},{passive:true});document.documentElement.addEventListener('pointerleave',function(){mx=null;fora()});
  g.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')return;ult='';acende(e.clientX,e.clientY);depois(700)},{passive:true});
  addEventListener('scroll',function(){if(mouse){if(mx!==null)acende(mx,my);return}var k=g.getBoundingClientRect();if(k.top>innerHeight||k.bottom<0)return;acende(innerWidth*(.5+.38*Math.sin(k.top/260)),innerHeight*.55);depois(500)},{passive:true})});
/* Já fotografei: o filtro alarga as faixas que batem e afina as outras. A escolha fica no endereço */
(function(){var g=document.querySelector('.faixas');if(!g)return;var ls=[].slice.call(g.querySelectorAll('.faixa')),sel=[].slice.call(document.querySelectorAll('#pilotos .filtro select')),idi=document.querySelector('.idioma a');
  var filtra=function(campo,valor,inicio){var k=campo==='piloto'?'p':'c',c=valor?ls.filter(function(l){return l.dataset[k].split(' ').some(function(x){return x===valor||k==='c'&&x.indexOf(valor+'-')===0})}):[];if(!c.length)campo=valor='';
    g.classList.toggle('filtrada',!!valor);ls.forEach(function(l){var b=c.indexOf(l)>=0;l.classList.toggle('bate',b);l.inert=!!valor&&!b});sel.forEach(function(s){s.value=s.dataset.q===campo?valor:'';s.classList.toggle('tem',!!s.value)});
    if(valor&&!g.querySelector('.bate.aberto'))c[0].querySelector('button').click();var u=valor?'?'+campo+'='+valor:'';if(!inicio)history.replaceState(history.state,'',location.pathname+u+(valor?'#pilotos':''));idi.search=u};
  sel.forEach(function(s){s.addEventListener('change',function(){filtra(s.dataset.q,s.value)})});
  var u=new URLSearchParams(location.search),c=['piloto','carro'].filter(function(k){return u.get(k)})[0];if(c)filtra(c,u.get(c).toLowerCase(),true);else sel.forEach(function(s){s.value=''})})();
/* Mouse: o ponto que segue a seta, e botões, logo e idioma que se deixam puxar um pouco */
if(!calmo&&matchMedia('(hover:hover) and (pointer:fine)').matches){var mi=document.createElement('div'),px=0,py=0,ax=0,ay=0,anda=0;mi.className='mira';mi.setAttribute('aria-hidden','true');mi.innerHTML='<i><svg viewBox="0 0 24 24"><path d="M6 18 18 6M8 6h10v10"/></svg></i>';document.body.appendChild(mi);
  var vai=function(){px+=(ax-px)*.2;py+=(ay-py)*.2;mi.style.transform='translate3d('+px+'px,'+py+'px,0)';anda=Math.abs(ax-px)+Math.abs(ay-py)>.2?requestAnimationFrame(vai):0},
  tipo=function(t){t=t&&t.closest?t:null;var c=!t?'':t.closest('.mosaico a,.grade a,.fotinhas,.vai')?'foto':t.closest('select,.manda,.bt,.setas button,.pilotos a,.pilotos button,.topo a,.fita a')?'some':t.closest('a,button')?'elo':'';['foto','some','elo'].forEach(function(k){mi.classList.toggle(k,k===c)})};
  addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;ax=e.clientX;ay=e.clientY;if(!mi.classList.contains('on')){px=ax;py=ay;mi.classList.add('on')}tipo(e.target);if(!anda)anda=requestAnimationFrame(vai)},{passive:true});
  document.documentElement.addEventListener('pointerleave',function(){mi.classList.remove('on')});
  addEventListener('scrollend',function(){if(mi.classList.contains('on'))tipo(document.elementFromPoint(ax,ay))});
  addEventListener('pointerdown',function(){mi.classList.add('aperta')});['pointerup','pointercancel','dragend','pageshow'].forEach(function(n){addEventListener(n,function(){mi.classList.remove('aperta')})});
  [].forEach.call(document.querySelectorAll('.bt,.setas button,.marca,.idioma a'),function(b){var c=null;b.addEventListener('pointerenter',function(){var k=b.getBoundingClientRect();c=[k.left+k.width/2,k.top+k.height/2]});
    b.addEventListener('pointermove',function(e){if(!c||e.pointerType==='touch')return;var l=function(d){return Math.max(-7,Math.min(7,d*.2)).toFixed(1)+'px'};b.style.translate=l(e.clientX-c[0])+' '+l(e.clientY-c[1])});b.addEventListener('pointerleave',function(){b.style.translate=''})})}
/* Mosaico: a foto clicada cresce até virar a foto grande da página do evento */
if(!calmo&&'onpagereveal' in window){[].forEach.call(document.querySelectorAll('.mosaico a,.grade a'),function(a){a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;var m=a.querySelector('img'),u=new URL(a.href);try{sessionStorage.setItem('imq-foto',JSON.stringify({para:u.pathname+u.hash,src:m.currentSrc||m.src,alt:m.alt,tam:m.getAttribute('width')+'x'+m.getAttribute('height')}))}catch(x){return}m.style.viewTransitionName='foto'})});
  addEventListener('pageshow',function(){[].forEach.call(document.querySelectorAll('.mosaico img,.grade img'),function(m){m.style.viewTransitionName=''})})}
/* "Voltar ao topo": o topo é fixo na tela, então o caminho é até o zero */
document.addEventListener('click',function(e){var l=e.target.closest('a[href="#topo"]');if(!l||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();e.stopPropagation();if(window.IMQ)IMQ.vai(0);else scrollTo({top:0,behavior:calmo?'instant':'smooth'})});
/* Foto que não carregou é pedida de novo até três vezes; texto não é copiado */
addEventListener('error',function(e){var m=e.target,k;if(m.tagName!=='IMG'||(k=(+m.dataset.vez||0)+1)>3)return;m.dataset.vez=k;setTimeout(function(){m.removeAttribute('srcset');m.src=m.src.replace(/&vez=.*/,'')+(m.src.indexOf('?')<0?'?':'&')+'vez='+k},500*k)},true);
['copy','cut'].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()})});
/* Toque no celular: o mesmo efeito do mouse, e dura um instante depois que o dedo sai. Rolar a página cancela */
var dedo=null,solta=function(t){var d=dedo;dedo=null;if(d)setTimeout(function(){d.classList.remove('toque')},t)};
document.addEventListener('touchstart',function(e){solta(0);dedo=e.target.closest('a,button');if(dedo)dedo.classList.add('toque')},{passive:true});
document.addEventListener('touchmove',function(){solta(0)},{passive:true});document.addEventListener('touchcancel',function(){solta(0)});document.addEventListener('touchend',function(){solta(450)});
addEventListener('pageshow',function(){[].forEach.call(document.querySelectorAll('.toque'),function(x){x.classList.remove('toque')})});
})();
