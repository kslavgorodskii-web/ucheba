// ---------- анимации (Web Animations). При «Уменьшении движения» в системе отключаются
const RM=matchMedia('(prefers-reduced-motion:reduce)');
const OUT='cubic-bezier(.22,1,.36,1)',SPR='cubic-bezier(.34,1.4,.5,1)';
const anim=(el,k,o)=>{if(!el||RM.matches||!el.animate)return;el.animate(k,{duration:500,easing:OUT,...o})};
// копия элемента, которая доигрывает уход, пока под ней уже новое состояние
function ghost(el,k,o){if(!el||RM.matches)return;const r=el.getBoundingClientRect(),g=el.cloneNode(true);g.removeAttribute('id');$$('[id]',g).forEach(x=>x.removeAttribute('id'));$$('.cf',g).forEach(x=>x.remove());g.classList.add('ghost');g.setAttribute('aria-hidden','true');g.inert=true;
 g.style.cssText+=`;position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;margin:0;z-index:30;transform:none;right:auto;bottom:auto`;document.body.appendChild(g);
 const d=(o&&o.duration)||450;g.animate(k,{duration:d,easing:OUT,fill:'forwards',...o});setTimeout(()=>g.remove(),d)}
function enter(el){if(!el)return;clearTimeout(el._t);el.classList.remove('enter');void el.offsetWidth;el.classList.add('enter');el._t=setTimeout(()=>el.classList.remove('enter'),1100)}
function count(el,from,to,f=x=>x){if(!el)return;if(RM.matches||from==to||document.hidden){el.textContent=f(to);return}const t0=performance.now(),id=el._c=(el._c||0)+1;const step=t=>{if(el._c!=id)return;const p=Math.min(1,Math.max(0,(t-t0)/900)),e=1-Math.pow(1-p,4);el.textContent=f(Math.round(from+(to-from)*e));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
// кольца рисуем покадрово: анимация stroke-dashoffset через CSS/WAAPI местами не перерисовывалась
function drawRing(c,delay){if(RM.matches||document.hidden)return;const end=+c.getAttribute('stroke-dashoffset'),set=v=>c.setAttribute('stroke-dashoffset',v),t0=performance.now()+delay;c.style.opacity=0;let fin=false;
 const step=t=>{if(fin)return;const p=(t-t0)/1300;if(p>=0){c.style.opacity='';set(100-(100-end)*(1-Math.pow(1-Math.min(1,p),4)))}if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step);
 setTimeout(()=>{fin=true;c.style.opacity='';set(end)},delay+1350)}
const drawRings=root=>{$$('.ring',root).forEach((c,i)=>drawRing(c,120+i*90));$$('.bar i,.ubar i',root).forEach(b=>anim(b,[{width:0},{width:b.style.width}],{duration:1000,delay:150,fill:'backwards'}))};
let IO=null;
function pathMotion(){enter($('#path'));drawRings($('.lead'));$$('.leg b em').forEach(e=>count(e,0,+e.textContent));
 if(IO)IO.disconnect();if(RM.matches||!window.IntersectionObserver)return;
 IO=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{IO.unobserve(e.target);anim(e.target,[{opacity:0,transform:'translateY(36px) scale(.97)'},{opacity:1,transform:'none'}],{duration:700,delay:i*70,fill:'backwards'});drawRings(e.target)}));
 $$('.unit').forEach(u=>IO.observe(u))}
// вкладки
const pill=(root,i)=>{const p=$('.pill',root);if(p)p.style.transform=`translateX(${i*100}%)`};
const _go=go;go=function(t){_go(t);pill($('.bot'),TABS.indexOf(TAB));if(TAB=='path')pathMotion();else enter($('#'+TAB))};
const _ref=refGo;refGo=function(r){_ref(r);pill($('.seg'),['voprosy','zadachi','shpora'].indexOf(r));enter($('#'+r))};
// урок: лист снизу, плавная полоса, счётчики
let lastW=0,sheetUp=false;
const _rl=renderL;renderL=function(){const opening=$('#lesson').hidden||sheetUp;_rl();if(!L)return;
 const b=$('.pbar i');if(b){anim(b,[{width:(opening?0:lastW)+'%'},{width:b.style.width}],{duration:700});lastW=parseFloat(b.style.width)}};
function openSheet(f){lastW=0;sheetUp=true;f();sheetUp=false;anim($('#lesson'),[{transform:'translateY(100%)'},{transform:'none'}],{duration:600})}
const _sl=startLesson;startLesson=function(u,lv){const was=!$('#lesson').hidden;if(was)_sl(u,lv);else openSheet(()=>_sl(u,lv))};
const _cl=closeL;closeL=function(){ghost($('#lesson'),[{transform:'none'},{transform:'translateY(100%)'}],{duration:500});_cl();if(TAB=='path')pathMotion()};
const _fin=finish;finish=function(){_fin();count($('.rs b'),0,L.xp,x=>'+'+x)};
confetti=function(){if(RM.matches)return;const w=$('#lesson'),C=['#ff375f','#ff9f0a','#ffd60a','#30d158','#0a84ff','#bf5af2'];for(let i=0;i<60;i++){const s=document.createElement('span');s.className='cf';s.style.cssText=`left:${Math.random()*100}%;background:${pick(C)};--dx:${Math.random()*160-80}px;--rot:${Math.random()*900-450}deg;animation-delay:${.25+Math.random()*.9}s`;w.appendChild(s);setTimeout(()=>s.remove(),4200)}};
// карточки: улетают в сторону ответа
let DX=0;
const _ca=cardAct;cardAct=function(a){const w=$('.fcw'),side=a=='know'?1:a=='learn'?-1:0,from=DX;DX=0;
 if(side&&w){w.style.transform='';ghost(w,[{transform:`translateX(${from}px) rotate(${from/28}deg)`,opacity:1},{transform:`translateX(${side*Math.max(420,innerWidth*.6)}px) rotate(${side*16}deg)`,opacity:0}],{duration:480,easing:'cubic-bezier(.4,.1,.7,1)'})}
 const bw=$('#cards .bar i'),pw=bw?bw.style.width:0;_ca(a);
 if(side&&w){anim($('.fcw')||$('#cards .card'),[{transform:'scale(.9)',opacity:0},{transform:'none',opacity:1}],{duration:520,easing:SPR});const b=$('#cards .bar i');if(b)anim(b,[{width:pw},{width:b.style.width}])}
 if(a=='star')anim($('[data-cact=star]'),[{transform:'scale(.6)'},{transform:'scale(1.3)'},{transform:'none'}],{duration:450});
 if(/shuf|only|again|all/.test(a))anim($('.fcw')||$('#cards .card'),[{transform:'rotateX(-18deg) scale(.92)',opacity:0},{transform:'none',opacity:1}],{duration:600})};
// подбор: пары растворяются
const _mc=matchClick;matchClick=function(i){const j=M.sel,els=[j,i].filter(x=>x!==null).map(x=>$(`[data-mi="${x}"]`)),was=!!M.gone[i],pre=els.map(e=>e&&e.getBoundingClientRect());
 const copies=els.map(e=>e&&e.cloneNode(true));_mc(i);
 if(!was&&M.gone[i])copies.forEach((c,n)=>{if(!c||RM.matches)return;const r=pre[n];c.removeAttribute('data-mi');c.className='mt ghost';c.inert=true;c.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:9;background:var(--oks);box-shadow:inset 0 0 0 2px var(--ok)`;document.body.appendChild(c);c.animate([{transform:'none',opacity:1},{transform:'scale(1.08)',opacity:1,offset:.35},{transform:'scale(.7)',opacity:0}],{duration:480,easing:'ease-out',fill:'forwards'});setTimeout(()=>c.remove(),480)});
 else if(M.sel===i)anim($(`[data-mi="${i}"]`),[{transform:'scale(.94)'},{transform:'none'}],{duration:350,easing:SPR});
 if(M.fin)anim($('#match .card'),[{transform:'scale(.85)',opacity:0},{transform:'none',opacity:1}],{duration:600,easing:SPR})};
// мелочи: ответ в тренажёре, отметки «знаю», билет
$('#gf').addEventListener('submit',()=>{const g=$('#gr'),ok=g.textContent.startsWith('✓');anim(ok?g:$('#ga'),ok?[{transform:'scale(.8)',opacity:0},{transform:'none',opacity:1}]:[{transform:'none'},{transform:'translateX(-7px)'},{transform:'translateX(6px)'},{transform:'translateX(-3px)'},{transform:'none'}],{duration:420})});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.know||b.dataset.tk!==undefined)anim(b,[{transform:'scale(.92)'},{transform:'scale(1.05)'},{transform:'none'}],{duration:420});
 if(b.dataset.act=='draw')anim($('#mock .card'),[{transform:'translateY(-30px) rotateX(-35deg) scale(.95)',opacity:0},{transform:'none',opacity:1}],{duration:750});
 if(b.dataset.gen||b.id=='gn')anim($('#gq'),[{opacity:0,transform:'translateX(30px)'},{opacity:1,transform:'none'}])});
$('.seg').insertAdjacentHTML('afterbegin','<i class="pill"></i>');
$$('.bot button').forEach(b=>b.insertAdjacentHTML('afterbegin',ico(b.dataset.tab)));
// ---------- старт
restoreCards();
_ref('voprosy');
go(location.hash.slice(1)||S.tab);
