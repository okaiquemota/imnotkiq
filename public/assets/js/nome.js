/* Nome da abertura: as letras não mudam de forma, só a luz se mexe.
   Ao abrir, um facho de farol atravessa e acende o nome. Com o mouse por perto, a luz acompanha.
   Contorno da fonte Mona Sans (licença OFL). Com movimento reduzido, fica o texto normal. */
(function(){
'use strict';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var D=window.IMQ.traco,LARG=5571;
var nome=document.getElementById('nome'),txt=nome.firstElementChild,abre=document.querySelector('.abre'),mouse=matchMedia('(hover: hover) and (pointer: fine)').matches;
var regua=document.createElement('i');regua.className='regua';txt.append(regua);
nome.insertAdjacentHTML('beforeend','<svg class="nomesvg" aria-hidden="true"><defs><linearGradient id="facho" gradientUnits="userSpaceOnUse" x1="0" x2="1100" y1="0" y2="-260"><stop offset="0" stop-color="#f6f4f8"/><stop offset=".42" stop-color="#fff"/><stop offset=".62" stop-color="#d2a0ff"/><stop offset=".8" stop-color="#a648ff" stop-opacity=".22"/><stop offset="1" stop-color="#a648ff" stop-opacity="0"/></linearGradient><radialGradient id="luz" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="2300"><stop offset="0"/><stop offset=".22"/><stop offset=".5"/><stop offset="1"/></radialGradient></defs><path d="'+D+'" fill="url(#facho)"/></svg>');
nome.classList.add('vetor');
var p=nome.querySelector('path'),facho=nome.querySelector('#facho'),luz=nome.querySelector('#luz'),st=[].slice.call(luz.children),W=1,k=1,base=0;
/* cor de repouso e cor com a luz do mouse, do centro pra fora */
var REP=[246,244,248],COR=[[255,255,255],[255,255,255],[209,198,224],[132,120,148]];
function medir(){W=nome.clientWidth;k=W/LARG;base=regua.getBoundingClientRect().bottom-nome.getBoundingClientRect().top;p.setAttribute('transform','translate(0 '+base.toFixed(2)+') scale('+k.toFixed(5)+')')}
function mola(o,alvo,w,dt){var y=o.x-alvo,t=(o.v+w*y)*dt,e=Math.exp(-w*dt);o.x=alvo+(y+t)*e;o.v=(o.v-w*t)*e}
var alvoF=0,mx={x:.5,v:0},my={x:0,v:0},forca={x:0,v:0},ax=.5,ay=0,dentro=false,t0=0,ult=0,rid=0,fase=document.documentElement.classList.contains('troca')?1:0;if(fase)p.setAttribute('fill','#f6f4f8');
function quadro(ag){
  rid=0;if(!t0)t0=ag;var dt=ult?Math.min(.05,(ag-ult)/1000):.016,s=(ag-t0)/1000;ult=ag;
  if(!fase){var t=Math.min(1,Math.max(0,(s-.55)/1.7));t=t*t*(3-2*t);facho.setAttribute('gradientTransform','translate('+(-1150+t*(LARG+1500)).toFixed(1)+' 0)');
    if(t<1){rid=requestAnimationFrame(quadro);return}fase=1;p.setAttribute('fill','#f6f4f8')}
  if(!mouse)return;
  mola(mx,ax,9,dt);mola(my,ay,9,dt);mola(forca,dentro?alvoF:0,4,dt);var F=Math.min(1,Math.max(0,forca.x));
  if(F<.002&&(!dentro||!alvoF)){p.setAttribute('fill','#f6f4f8');ult=0;return}
  st.forEach(function(e,i){e.setAttribute('stop-color','rgb('+COR[i].map(function(c,j){return Math.round(REP[j]+(c-REP[j])*F)}).join()+')')});
  luz.setAttribute('gradientTransform','translate('+(mx.x*LARG).toFixed(1)+' '+my.x.toFixed(1)+')');if(p.getAttribute('fill')!=='url(#luz)')p.setAttribute('fill','url(#luz)');
  if(Math.abs(mx.x-ax)>.0003||Math.abs(my.x-ay)>.5||Math.abs(forca.x-(dentro?alvoF:0))>.0008)rid=requestAnimationFrame(quadro);else ult=0}
function acorda(){if(!rid)rid=requestAnimationFrame(quadro)}
if(mouse){abre.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=nome.getBoundingClientRect();ax=(e.clientX-r.left)/W;ay=Math.max(-1300,Math.min(300,(e.clientY-r.top-base)/k));var longe=Math.max(0,r.top-e.clientY)/(innerHeight*.28);alvoF=longe>1?0:1-longe*longe*(3-2*longe);if(!dentro&&forca.x<.02){mx.x=ax;my.x=ay;mx.v=my.v=0}dentro=true;acorda()});
  abre.addEventListener('pointerleave',function(){dentro=false;acorda()})}
new ResizeObserver(medir).observe(nome);if(document.fonts)document.fonts.ready.then(medir);medir();acorda();
})();
