// ===== состояние: хранится в localStorage, на сервер ничего не уходит
const KEY='matan-v1';
const BLANK=()=>({xp:0,xpDay:{},streak:0,last:'',done:{},bx:{},mist:{},best:{},lessons:0,ex:[],p:{},date:'',ses:null,fc:null,exam:null,tab:''});
let S=BLANK(),saveOk=true;
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
adoptProfile(S);
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));saveOk=true}catch(e){saveOk=false}}
const pad=n=>String(n).padStart(2,'0'),dstr=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>dstr(new Date()),yest=()=>{const d=new Date();d.setDate(d.getDate()-1);return dstr(d)};
const liveStreak=()=>S.last==today()||S.last==yest()?S.streak:0;
function touch(){if(S.last==today())return;S.streak=S.last==yest()?S.streak+1:1;S.last=today()}
function addXp(n){S.xp+=n;S.xpDay[today()]=(S.xpDay[today()]||0)+n}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const copy=o=>JSON.parse(JSON.stringify(o));
function math(el){try{renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false})}catch(e){}}
const CHECK='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12.500 4 4 8-9"/></svg>';
Object.assign(SVG,{exam:'<path d="M6 3.500h8l4.500 4.500v12.500H6zM9 14l2.200 2.200L15.500 11.500"/>',me:'<path d="M5 20v-8M12 20V4.500M19 20v-5.500"/>'});
const word=(n,a,b,c)=>n%10==1&&n%100!=11?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c;
const stepsHtml=a=>'<div class="steps">'+a.map((s,k)=>`<div><b>${k+1}.</b> ${s}</div>`).join('')+'</div>';

// ===== все карточки
const FCALL=(()=>{const o=CARDS.map(c=>({id:c.id,g:c.g,f:qtext(c),b:c.b}));
 const add=(arr,pre,g,fm)=>arr.forEach((r,i)=>o.push({id:pre+i,g,f:fm?fm(r):r[0],b:r[1]+(r[3]?`<div class="expl">${r[3]}</div>`:'')}));
 const d=r=>/Найти/.test(r[0])||/найти/.test(r[0])?r[0]:'Найти $y\'$: '+r[0];
 add(LIM,'l','lim');add(LIM2,'m','lim');add(DT,'d','dt',d);add(DT2,'x','dt',d);add(FN,'f','fn');add(DISC,'c','fn');
 FUN.forEach((r,i)=>o.push({id:'u'+i,g:'fun',f:'Исследуйте: '+r[0],b:'<div class="steps">'+r[1]+'</div>'}));
 PR.forEach((p,i)=>o.push({id:'p'+i,g:'pr',f:'Докажите: '+p[0],b:stepsHtml(p[1])}));return o})();
const FCBY={};FCALL.forEach(c=>FCBY[c.id]=c);
const known=()=>FCALL.filter(c=>(S.bx[c.id]||0)>=2).length;
const doneN=u=>(S.done[u.id]||[]).length,lessonsDone=()=>UNITS.reduce((a,u)=>a+doneN(u),0);
const mistN=()=>Object.keys(S.mist).filter(k=>ALLQ[k]).length;

// ===== вкладки
const TABS=['path','cards','match','exam','me'];let TAB='path',shownXp=null,IO=null;
const DRAW={path:drawPath,cards:drawFC,match:()=>{if(!M)drawMatchMenu()},exam:drawExam,me:drawMe};
function go(t){if(!TABS.includes(t))t='path';TAB=t;TABS.forEach(x=>$('#'+x).hidden=x!=t);
 $$('.bot button').forEach(b=>{b.classList.toggle('on',b.dataset.tab==t);b.setAttribute('aria-current',b.dataset.tab==t?'page':'false')});
 $('.bot .pill').style.transform=`translateX(${TABS.indexOf(t)*100}%)`;S.tab=t;save();chips();DRAW[t]();scrollTo(0,0);tabMotion();try{history.replaceState(null,'','#'+t)}catch(e){}}
function tabMotion(){enter($('#'+TAB));if(TAB=='path')pathMotion();if(TAB=='me')drawRings($('#me'))}
function chips(){$('#chS').innerHTML=ico('flame',1)+liveStreak();const x=$('#chX');if(shownXp===null)x.innerHTML=ico('star',1)+`<span>${S.xp}</span>`;else if(shownXp!=S.xp)count($('span',x),shownXp,S.xp);shownXp=S.xp}
function pathMotion(){drawRings($('.lead'));$$('.leg b em').forEach(e=>count(e,0,+e.textContent));if(IO)IO.disconnect();if(RM.matches||!window.IntersectionObserver)return;
 IO=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{IO.unobserve(e.target);anim(e.target,[{opacity:0,transform:'translateY(36px) scale(.97)'},{opacity:1,transform:'none'}],{duration:700,delay:i*70,fill:'backwards'});$$('.les',e.target).forEach((b,k)=>anim(b,[{transform:'scale(0)'},{transform:'none'}],{duration:500,delay:180+i*70+k*50,easing:SPR,fill:'backwards'}))}));
 $$('.unit').forEach(u=>IO.observe(u))}

// ===== главная
let PEDIT=false;
function profile(){const p=S.p,warn=saveOk?'':'<p class="sub" style="color:var(--bad)">Браузер запрещает сохранять данные (например, приватное окно). Прогресс пропадёт после закрытия.</p>';
 if(PEDIT||!p.set){const o=p;
  return `<form class="card" id="pform"><b>${p.set?'Мой профиль':'Давай познакомимся'}</b><p class="sub" style="margin:4px 0 10px">Данные остаются только в этом браузере и никуда не отправляются.</p><div class="pf"><label>Имя<input name="name" maxlength="40" autocomplete="given-name" value="${esc(o.name||'')}"></label><label>Группа<input name="group" maxlength="30" autocomplete="off" value="${esc(o.group||'')}"></label><label>Цель в день<select name="goal">${[20,50,100,150].map(g=>`<option value="${g}"${g==(o.goal||50)?' selected':''}>${g} XP</option>`).join('')}</select></label></div><button class="gbtn" type="submit" style="margin-top:12px">Сохранить</button>${warn}</form>`}
 return `<div class="hello"><div><h1>Привет${p.name?', '+esc(p.name):''}!</h1>${p.group?`<p class="sub">Группа ${esc(p.group)}</p>`:''}${warn}</div><button data-act="edit">Изменить</button></div>`}
const uname=id=>id=='mist'?'Работа над ошибками':UNITS.find(u=>u.id==id).name;
function drawPath(){const goal=S.p.goal||50,dx=S.xpDay[today()]||0,total=UNITS.length*LESS,dn=lessonsDone(),kn=known(),mc=mistN(),left=total-dn;
 let days=null;if(S.date){const a=new Date(S.date+'T00:00'),b=new Date();b.setHours(0,0,0,0);days=Math.round((a-b)/864e5)}
 const plan=days>0?(left?`Чтобы успеть, проходи по ${Math.ceil(left/Math.max(1,days-1))} ур. в день.`:'Все уроки пройдены, повторяй карточки и билеты.'):days===0?'Экзамен сегодня. Удачи!':days===null?'Укажи дату, и я посчитаю, сколько уроков проходить в день.':'';
 const nu=UNITS.find(u=>doneN(u)<LESS),nn=nu&&[1,2,3,4,5].find(n=>!(S.done[nu.id]||[]).includes(n)),s=S.ses,leg=(c,t,a,b)=>`<div style="--c:var(--${c})"><small>${t}</small><b><em>${a}</em> <span>из ${b}</span></b></div>`;
 let h=profile()+(s?`<button class="gbtn wide" data-act="resume">Продолжить: ${uname(s.u)} (${s.done} из ${s.total})</button>`:'')+
 `<div class="lead"><div class="card rings"><svg viewBox="0 0 120 120" aria-hidden="true">${ring(60,52,13,dx/goal*100,'var(--r1)')}${ring(60,37,13,dn/total*100,'var(--r2)')}${ring(60,22,13,kn/FCALL.length*100,'var(--r3)')}</svg><div class="leg">${leg('r1','Сегодня',dx,goal+' XP')}${leg('r2','Уроки',dn,total)}${leg('r3','Карточки',kn,FCALL.length)}</div></div>
 <div class="card side"><div class="row sb"><label for="dt"><b>Дата экзамена</b></label><input type="date" id="dt" value="${esc(S.date)}"></div>${days>0?`<div class="big" style="font-size:34px;margin-top:10px">Дней: ${days}</div>`:''}${plan?`<p class="sub" style="margin:6px 0 0">${plan}</p>`:''}</div></div>`+
 (nu&&!s?`<button class="gbtn wide" data-u="${nu.id}" data-n="${nn}">${dn?'Следующий урок':'Начать'}: ${nu.name}</button>`:'')+
 (mc&&!(s&&s.u=='mist')?`<div class="card mist"><div><b>Работа над ошибками</b><span class="sub">${mc} ${word(mc,'вопрос','вопроса','вопросов')}</span></div><button class="pri" data-u="mist" data-n="0">Исправить</button></div>`:'')+
 `<p class="sub note" style="margin-top:12px">${dx>=goal?'Цель на сегодня выполнена.':S.last==today()?'Серия на сегодня сохранена.':'Пройди один урок, чтобы сохранить серию.'}</p><div class="units">`+
 UNITS.map(u=>{const d=S.done[u.id]||[];return `<section class="unit card" style="--u:${u.g[0]};--u2:${u.g[1]}"><div class="uh"><span class="ui" aria-hidden="true">${u.ic}</span><div><b>${u.name}</b><small>${u.sub}</small></div><em>${d.length} из ${LESS}</em></div><div class="nodes five">${[1,2,3,4,5].map(n=>`<button class="les ${d.includes(n)?'dn':''} ${!s&&u==nu&&n==nn?'next':''}" data-u="${u.id}" data-n="${n}" aria-label="${u.name}, урок ${n}${d.includes(n)?', пройден':''}">${d.includes(n)?CHECK:n}</button>`).join('')}</div></section>`}).join('')+'</div>';
 $('#path').innerHTML=h;$$('.uh small').forEach(math)}

// ===== урок
let L=null,lastW=0;
function openSheet(){$('#lesson').hidden=false;document.body.classList.add('noscroll');lastW=0;anim($('#lesson'),[{transform:'translateY(100%)'},{transform:'none'}],{duration:600})}
function lesson(uid,no){const mist=uid=='mist',u=mist?null:UNITS.find(x=>x.id==uid);
 const qs=shuf(mist?Object.keys(S.mist).filter(k=>ALLQ[k]):u.build().map(q=>q.id)).slice(0,mist?8:u.n);if(!qs.length)return;
 const was=!$('#lesson').hidden;L={u:uid,no,queue:qs,total:qs.length,done:0,hearts:5,ok:0,tries:0,xp:0,re:{},cur:null,q:null};if(!was)openSheet();nextQ()}
function resume(){const s=copy(S.ses);if(!ALLQ[s.cur]){S.ses=null;save();return drawPath()}L=s;openSheet();renderQ()}
function closeL(){if(TAB)ghost($('#lesson'),[{transform:'none'},{transform:'translateY(100%)'}],{duration:500});L=null;$('#lesson').hidden=true;document.body.classList.remove('noscroll');$('#lesson').innerHTML='';chips();DRAW[TAB]();if(TAB=='path')tabMotion()}
function nextQ(){if(!L.queue.length)return finish();L.cur=L.queue.shift();L.q=ALLQ[L.cur].make();renderQ()}
function renderQ(){const q=L.q;L.sel=null;L.ord=[];L.checked=false;L.bank=null;S.ses=copy(L);save();
 const w=L.done/L.total*100;
 $('#lesson').innerHTML=`<div class="lh"><button class="x" data-act="quit" aria-label="Выйти из урока">✕</button><div class="pbar" role="progressbar" aria-valuenow="${Math.round(w)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${w}%"></i></div><div class="hh" id="hh" aria-label="Сердца: ${L.hearts}">❤️ ${L.hearts}</div></div>
 <div class="lbody"><div class="lname">${uname(L.u)}${L.no?` · урок ${L.no}`:''}</div>${q.t=='mc'?`<h2 class="lp">${q.q}</h2><div class="opts">${q.opts.map((o,i)=>`<button class="opt" data-o="${i}"><span class="k">${i+1}</span><span class="ot">${o}</span></button>`).join('')}</div>`:`<h2 class="lp">${q.q}</h2><div class="slot" id="slot"></div><div class="bank" id="bank"></div>`}</div><div class="lf" id="lf"><button class="gbtn" id="lgo" disabled>Проверить</button></div>`;
 if(q.t!='mc'){L.bank=shuf(q.steps.map((s,i)=>i));drawOrd()}math($('.lbody'));
 anim($('.pbar i'),[{width:lastW+'%'},{width:w+'%'}],{duration:700});lastW=w}
const stepBtn=(i,k)=>`<button class="step" data-st="${i}">${k===undefined?'':`<b>${k+1}</b>`}<span>${L.q.steps[i]}</span></button>`;
function drawOrd(){$('#slot').innerHTML=L.ord.map(stepBtn).join('')||'<span class="sub">Нажимай шаги по порядку</span>';$('#bank').innerHTML=L.bank.filter(i=>!L.ord.includes(i)).map(i=>stepBtn(i)).join('');$('#lgo').disabled=L.ord.length!=L.q.steps.length}
function tapStep(i){if(L.checked)return;const pos={};$$('.step').forEach(e=>pos[e.dataset.st]=e.getBoundingClientRect());
 L.ord.includes(i)?L.ord.splice(L.ord.indexOf(i),1):L.ord.push(i);drawOrd();math($('.lbody'));
 $$('.step').forEach(e=>{const a=pos[e.dataset.st],b=e.getBoundingClientRect(),dx=a.left-b.left,dy=a.top-b.top;if(dx||dy)anim(e,[{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:420})})}
function check(){const q=L.q;if(L.checked)return;let ok;
 if(q.t=='mc'){if(L.sel===null)return;ok=L.sel==q.ai;$$('.opt').forEach((o,i)=>{o.disabled=true;o.classList.remove('sel');if(i==q.ai)o.classList.add('good');else if(i==L.sel)o.classList.add('no')})}
 else{if(L.ord.length!=q.steps.length)return;ok=L.ord.every((o,k)=>o==k);if(!ok){L.ord=q.steps.map((_,i)=>i);drawOrd();math($('#slot'));$('#slot').classList.add('fixed')}else $('#slot').classList.add('good')}
 L.checked=true;L.tries++;
 if(ok){L.ok++;L.done++;L.xp+=10;delete S.mist[L.cur]}else{L.hearts--;S.mist[L.cur]=1;L.queue.push(L.cur)}
 save();const hh=$('#hh');hh.textContent='❤️ '+L.hearts;if(!ok)hh.classList.add('hit');
 const w=L.done/L.total*100;$('.pbar i').style.width=w+'%';anim($('.pbar i'),[{width:lastW+'%'},{width:w+'%'}],{duration:700});lastW=w;
 const f=$('#lf'),msg=ok?'':q.t=='mc'?q.ex:'Верный порядок показан выше.';f.className='lf '+(ok?'good':'bad');
 f.innerHTML=`<div class="fbm"><span class="ic" aria-hidden="true"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.500"/><path d="${ok?'m7.500 12.500 3 3 6-6.500':'m8.500 8.500 7 7M15.500 8.500l-7 7'}"/></svg></span><div class="t"><b>${ok?pick(['Верно!','Отлично!','Правильно!','Так держать!']):'Неверно'}</b>${msg?`<div>${msg}</div>`:''}</div></div><button class="gbtn ${ok?'':'red'}" id="lgo">Продолжить</button>`;math(f);$('#lgo').focus({preventScroll:true})}
function after(){if(L.hearts<=0)return fail();nextQ()}
function fail(){S.ses=null;save();$('#lesson').innerHTML='<div class="res"><div class="big-e" aria-hidden="true">💔</div><h1>Сердца закончились</h1><p class="sub">Ничего страшного: ошибки ждут тебя в «Работе над ошибками».</p></div><div class="lf col"><button class="gbtn" data-act="retry">Попробовать снова</button><button class="gbtn ghost2" data-act="close">К разделам</button></div>'}
function finish(){const perfect=L.ok==L.tries,xp=L.xp+(perfect?10:0),bad=L.tries-L.ok,st=perfect?3:bad<=2?2:1;addXp(xp);touch();S.lessons++;
 if(L.u!='mist'){const d=S.done[L.u]=S.done[L.u]||[];if(!d.includes(L.no))d.push(L.no)}S.ses=null;save();
 $('#lesson').innerHTML=`<div class="res"><div class="big-e" aria-hidden="true">${perfect?'🏆':'🎉'}</div><h1>Урок пройден!</h1><div class="stars" aria-label="Звёзд: ${st}">${[1,2,3].map(i=>`<span class="${i<=st?'on':''}">★</span>`).join('')}</div><div class="rs"><div><b>+${xp}</b>XP</div><div><b>${Math.round(L.ok/Math.max(1,L.tries)*100)}%</b>точность</div><div><b>${L.hearts}</b>${word(L.hearts,'сердце','сердца','сердец')}</div></div><p class="sub">${perfect?'Без единой ошибки: бонус +10 XP.':'Ошибки сохранены, к ним можно вернуться.'} Серия: ${S.streak} дн.</p></div><div class="lf"><button class="gbtn" data-act="close">Продолжить</button></div>`;
 count($('.rs b'),0,xp,x=>'+'+x);confetti()}

// ===== карточки
const FCG=[['all','Все'],['eq','Эквивалентности'],['der','Производные'],['mac','Маклорен'],['thm','Теоремы'],['def','Определения'],['lim','Пределы'],['dt','Задачи на производные'],['fn','Разрывы и экстремумы'],['fun','Исследования'],['pr','Доказательства']];
let F={g:'all',ids:[],i:0,kn:0,ln:0},FLIP=false,DX=0;
if(S.fc&&Array.isArray(S.fc.ids)&&S.fc.ids.every(i=>FCBY[i]))F=S.fc;
function startFC(g){F={g,ids:shuf(FCALL.filter(c=>g=='all'||c.g==g)).sort((a,b)=>(S.bx[a.id]||0)-(S.bx[b.id]||0)).map(c=>c.id),i:0,kn:0,ln:0};FLIP=false}
function drawFC(){if(!F.ids.length)startFC(F.g);S.fc=F;save();const sx=$('.chips')?$('.chips').scrollLeft:0,n=F.ids.length,c=FCBY[F.ids[F.i]];
 $('#cards').innerHTML=`<h1>Карточки</h1><div class="chips">${FCG.map(x=>`<button class="${F.g==x[0]?'on':''}" data-fg="${x[0]}">${x[1]}</button>`).join('')}</div><div class="bar" style="margin:12px 0"><i style="width:${F.i/n*100}%"></i></div><div class="row sb sub"><span>${Math.min(F.i+1,n)} / ${n}</span><span>Знаю ${F.kn} · Учу ${F.ln}</span></div>`+
 (c?`<div class="fcw"><div class="fc" id="fcard" role="button" tabindex="0" aria-label="Карточка. Нажми, чтобы перевернуть"><div class="face"><small>Вопрос</small><div>${c.f}</div></div><div class="face back"><small>Ответ</small><div>${c.b}</div></div></div></div><div class="dots" title="Насколько выучено">${[0,1,2,3].map(k=>`<i class="${k<(S.bx[c.id]||0)?'f':''}"></i>`).join('')}</div><div class="row c ctl"><button class="no" data-rate="0">Ещё учу</button><button class="yes" data-rate="1">Знаю</button></div><p class="sub c">Нажми, чтобы перевернуть. Смахни вправо, если знаешь, влево, если ещё учишь.</p>`
 :`<div class="card center"><div class="big-e">🎉</div><h3>Колода пройдена</h3><p>Знаю: <b>${F.kn}</b> · Учу: <b>${F.ln}</b></p><button class="pri" data-act="fcagain">Ещё раз</button></div>`);
 $('.chips').scrollLeft=sx;$$('.face').forEach(math)}
function flip(){const f=$('#fcard');if(f)f.classList.toggle('flip',FLIP=!FLIP)}
function rate(k){const id=F.ids[F.i],w=$('.fcw');if(!id)return;const from=DX;DX=0;w.style.transform='';const s=k?1:-1,pw=$('#cards .bar i').style.width;
 ghost(w,[{transform:`translateX(${from}px) rotate(${from/28}deg)`,opacity:1},{transform:`translateX(${s*Math.max(420,innerWidth*.6)}px) rotate(${s*16}deg)`,opacity:0}],{duration:480,easing:'cubic-bezier(.4,.1,.7,1)'});
 if(k){S.bx[id]=Math.min(4,(S.bx[id]||0)+1);addXp(1);F.kn++;touch()}else{S.bx[id]=0;F.ln++;F.ids.push(id)}
 F.i++;FLIP=false;drawFC();chips();anim($('.fcw')||$('#cards .card'),[{transform:'scale(.9)',opacity:0},{transform:'none',opacity:1}],{duration:520,easing:SPR});const b=$('#cards .bar i');anim(b,[{width:pw},{width:b.style.width}])}

// ===== пары
const MG=[['eq','Эквивалентности'],['der','Производные'],['mac','Маклорен'],['thm','Теоремы'],['def','Определения']];let M=null;
const sec=t=>(t/1000).toFixed(1).replace('.',',')+' с';
function drawMatchMenu(){$('#match').innerHTML=`<h1>Пары</h1><p class="sub">Соедини пары как можно быстрее. Ошибка добавляет 1 секунду.</p><div class="card list">${MG.map(g=>`<button class="li" data-mg="${g[0]}"><span>${g[1]}</span><span>${S.best[g[0]]?'Рекорд '+sec(S.best[g[0]]):'›'}</span></button>`).join('')}</div>`}
function startMatch(g){if(M)clearInterval(M.tm);const ps=shuf(CARDS.filter(c=>c.g==g)).slice(0,6),r=shuf(ps);M={g,sel:null,left:ps.length,t0:0,pen:0,tm:null};
 $('#match').innerHTML=`<div class="row sb" style="margin:18px 0 14px"><button data-act="mback">‹ Назад</button><b class="big" id="mtime" style="font-size:24px">0,0 с</b></div><div class="mgrid mg2 deal">${shuf(ps).map((p,i)=>`<button class="mt" style="--n:${i*2}" data-s="l" data-k="${p.id}"><span>${p.f}</span></button><button class="mt" style="--n:${i*2+1}" data-s="r" data-k="${r[i].id}"><span>${r[i].b}</span></button>`).join('')}</div>`;
 math($('#match'));setTimeout(()=>{const x=$('.deal');if(x)x.classList.remove('deal')},1000)}
const mtime=()=>Date.now()-M.t0+M.pen;
function pickM(b){if(!M||b.classList.contains('ok'))return;if(!M.t0){M.t0=Date.now();M.tm=setInterval(()=>{const e=$('#mtime');if(e&&M)e.textContent=sec(mtime())},100)}
 const a=M.sel;if(!a){M.sel=b;b.classList.add('sel');return anim(b,[{transform:'scale(.94)'},{transform:'none'}],{duration:350,easing:SPR})}
 a.classList.remove('sel');M.sel=null;if(a==b)return;if(a.dataset.s==b.dataset.s){M.sel=b;b.classList.add('sel');return}
 if(a.dataset.k!=b.dataset.k){M.pen+=1000;[a,b].forEach(x=>{x.classList.add('no');setTimeout(()=>x.classList.remove('no'),450)});return}
 [a,b].forEach(x=>{x.style.background='var(--oks)';ghost(x,[{transform:'none',opacity:1},{transform:'scale(1.08)',opacity:1,offset:.35},{transform:'scale(.7)',opacity:0}],{duration:480});x.classList.add('ok')});
 if(--M.left)return;clearInterval(M.tm);const t=mtime(),g=M.g,rec=!S.best[g]||t<S.best[g];if(rec)S.best[g]=t;addXp(15);touch();save();chips();M=null;
 $('#match').innerHTML=`<div class="card center" style="margin-top:26px"><div class="big-e">⚡</div><h1>${sec(t)}</h1><p class="sub" style="margin-top:8px">${rec?'Новый рекорд! ':''}+15 XP</p><div class="row c"><button class="pri" data-mg="${g}">Ещё раз</button><button data-act="mback">К выбору</button></div></div>`;
 anim($('#match .card'),[{transform:'scale(.85)',opacity:0},{transform:'none',opacity:1}],{duration:600,easing:SPR})}

// ===== экзамен (билет сохраняется, можно вернуться)
function buildExam(){const pr=shuf(PR),df=pick(CARDS.filter(c=>c.g=='def')),th=pick(CARDS.filter(c=>c.g=='thm')),lm=pick(LIMQ).make(),dm=pick(DERQ).make(),fu=pick(FUN);
 const ans=m=>`<b>Ответ:</b> ${m.opts[m.ai]}${m.sol?`<div class="expl">${m.sol}</div>`:''}`;
 return[{w:5,t:'Теория, модуль 1',q:'Сформулируйте и докажите: '+pr[0][0],a:stepsHtml(pr[0][1])},{w:3,t:'Определение',q:'Дайте определение: '+df.f,a:df.b},{w:4,t:'Предел',q:'Найдите: '+lm.q,a:ans(lm)},{w:5,t:'Теория, модуль 2',q:'Сформулируйте и докажите: '+pr[1][0],a:stepsHtml(pr[1][1])},{w:3,t:'Производная',q:'Найдите: '+dm.q,a:ans(dm)},{w:6,t:'Исследование функции',q:'Исследуйте и постройте график: '+fu[0],a:fu[1]},{w:4,t:'Дополнительный вопрос',q:'Сформулируйте: '+th.f,a:th.b}]}
const num=x=>String(Math.round(x*10)/10).replace('.',',');
function drawExam(){const v=$('#exam'),E=S.exam;
 if(!E){const last=S.ex.slice(-5).reverse().map(r=>`<div class="li"><span>${esc(r.d)}</span><span>${num(r.s)} из 30</span></div>`).join('');
  v.innerHTML=`<h1>Экзамен</h1><div class="card"><h3 style="margin:0 0 6px">Пробный билет</h3><p class="sub">Семь частей, как на экзамене: теория, определение, предел, производная, исследование функции и дополнительный вопрос. Отвечай вслух или на бумаге, потом сверься и оцени себя. Максимум 30 баллов.</p><button class="gbtn" data-act="exnew">Взять билет</button></div>${last?`<h3>Последние попытки</h3><div class="card list">${last}</div>`:''}`;return}
 if(E.i>=E.p.length){const tot=E.sc.reduce((a,b)=>a+b,0);
  v.innerHTML=`<div class="center" style="padding-top:26px"><div class="big-e">${tot>=24?'🏆':tot>=15?'🎉':'💪'}</div><h1><em id="tot">${num(tot)}</em> из 30</h1><p class="sub" style="margin-top:6px">Время: ${E.min} мин.</p></div><div class="card list">${E.p.map((p,k)=>`<div class="li"><span>${p.t}</span><span>${num(E.sc[k])} из ${p.w}</span></div>`).join('')}</div><button class="gbtn" data-act="exend">Готово</button>`;return}
 const p=E.p[E.i];
 v.innerHTML=`<div class="row sb sub" style="margin-top:18px"><span>Часть ${E.i+1} из ${E.p.length} · ${p.w} ${word(p.w,'балл','балла','баллов')}</span><span id="et"></span></div><div class="bar"><i style="width:${E.i/E.p.length*100}%"></i></div><div class="card" id="exq" style="padding:24px"><span class="sub">${p.t}</span><div class="exq">${p.q}</div></div>${E.rev?`<div class="card ansc" id="exa">${p.a}</div><p class="sub center">Как получилось?</p><div class="three"><button class="no" data-ev="0">Не знаю</button><button data-ev="1">Частично</button><button class="yes" data-ev="2">Знаю</button></div>`:'<button class="gbtn" data-act="exrev">Показать ответ</button>'}<p class="center" style="margin-top:18px"><button data-act="exquit">Прервать билет</button></p>`;
 math(v);etick()}
function etick(){const e=$('#et'),E=S.exam;if(!e||!E)return;const s=Math.max(0,Math.round((Date.now()-E.t0)/1000));e.textContent=Math.floor(s/60)+':'+pad(s%60)}
setInterval(etick,1000);
function evalPart(k){const E=S.exam;E.sc.push(k*E.p[E.i].w/2);const pw=E.i/E.p.length*100;E.i++;E.rev=false;const end=E.i>=E.p.length;
 if(end){const tot=E.sc.reduce((a,b)=>a+b,0);E.min=Math.round((Date.now()-E.t0)/60000);S.ex.push({d:new Date().toLocaleDateString('ru-RU'),s:tot});S.ex=S.ex.slice(-10);addXp(Math.round(tot));touch()}
 save();drawExam();chips();scrollTo(0,0);if(end){enter($('#exam'));if(E.sc.reduce((a,b)=>a+b,0)>=24)confetti($('#exam'))}else{anim($('#exq'),[{opacity:0,transform:'translateX(56px)'},{opacity:1,transform:'none'}]);const b=$('#exam .bar i');anim(b,[{width:pw+'%'},{width:b.style.width}])}}

// ===== успехи
function drawMe(){const total=UNITS.length*LESS,pct=Math.round((lessonsDone()/total*.55+known()/FCALL.length*.45)*100);
 $('#me').innerHTML=`<h1>Успехи</h1><div class="card rings"><svg viewBox="0 0 120 120" aria-hidden="true">${ring(60,50,14,pct,'var(--btn)')}</svg><div><div class="big" style="font-size:40px;line-height:1.1">${pct}%</div><b>Готовность к экзамену</b><p class="sub" style="margin:4px 0 0">Считается по урокам и выученным карточкам.</p></div></div>
 <div class="kpis">${[[liveStreak(),'дней подряд'],[S.xp,'очков XP'],[S.lessons,'уроков пройдено'],[mistN(),'ошибок к разбору']].map(x=>`<div class="card"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>
 <h3>По разделам</h3><div class="card prog">${UNITS.map(u=>`<div><div class="row sb"><b>${u.name}</b><span>${doneN(u)} из ${LESS}</span></div><div class="bar"><i style="width:${doneN(u)/LESS*100}%;background:${u.g[0]}"></i></div></div>`).join('')}</div>
 <div class="card"><b>Резервная копия</b><p class="sub" style="margin:4px 0 12px">Профиль и прогресс хранятся в этом браузере. Сохрани копию файлом, чтобы перенести их на другое устройство.</p><div class="row"><button data-act="exp">Сохранить копию</button><button data-act="imp">Загрузить копию</button><button data-act="rst">Сбросить прогресс</button></div><input type="file" id="bkf" accept=".json,application/json" hidden></div>`}

// ===== события
const ACT={edit(){PEDIT=true;drawPath();$('#pform input').focus()},resume,close:closeL,retry(){lesson(L.u,L.no)},stay(){$('#qm').remove()},
 quit(){if($('#qm'))return $('#qm').remove();$('#lesson').insertAdjacentHTML('beforeend','<div class="modal" id="qm"><div class="mc"><h3>Выйти из урока?</h3><p>Урок сохранится, его можно будет продолжить на вкладке «Учиться».</p><button class="gbtn" data-act="stay">Остаться</button><button class="gbtn ghost2" data-act="close">Выйти</button></div></div>')},
 fcagain(){startFC(F.g);drawFC();enter($('#cards'))},mback(){if(M)clearInterval(M.tm);M=null;drawMatchMenu();enter($('#match'))},
 exnew(){S.exam={p:buildExam(),i:0,sc:[],rev:false,t0:Date.now()};save();drawExam();enter($('#exam'))},exrev(){S.exam.rev=true;save();drawExam();anim($('#exa'),[{opacity:0,transform:'translateY(-24px) scale(.97)'},{opacity:1,transform:'none'}])},
 exend(){S.exam=null;save();drawExam();enter($('#exam'))},exquit(b){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Точно прервать?';return}ACT.exend()},
 exp(){const u=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='matan-progress-'+today()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)},
 imp(){$('#bkf').click()},rst(b){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Точно сбросить?';return}try{localStorage.removeItem(KEY)}catch(e){}location.reload()}};
let sx=null,dragged=false;
document.addEventListener('click',e=>{if(dragged&&e.detail){dragged=false;if(e.target.closest('#cards')){e.stopPropagation();e.preventDefault()}}},true);
document.addEventListener('click',e=>{if(e.target.closest('#fcard'))return flip();const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab)go(d.tab);else if(d.u)lesson(d.u,+d.n);else if(d.act)ACT[d.act](b);
 else if(b.id=='lgo'&&L)L.checked?after():check();
 else if(d.o!==undefined&&L&&!L.checked){L.sel=+d.o;$$('.opt').forEach(x=>x.classList.toggle('sel',x==b));$('#lgo').disabled=false}
 else if(d.st!==undefined&&L)tapStep(+d.st);
 else if(d.fg){startFC(d.fg);drawFC();anim($('.fcw'),[{transform:'rotateX(-18deg) scale(.92)',opacity:0},{transform:'none',opacity:1}],{duration:600})}
 else if(d.rate!==undefined)rate(+d.rate);else if(d.mg)startMatch(d.mg);else if(d.k)pickM(b);else if(d.ev!==undefined)evalPart(+d.ev)});
document.addEventListener('submit',e=>{if(e.target.id!='pform')return;e.preventDefault();const f=new FormData(e.target);S.p={set:true,name:f.get('name').trim(),group:f.get('group').trim(),goal:+f.get('goal')||50};PEDIT=false;shareProfile(S.p);save();drawPath();tabMotion()});
document.addEventListener('change',e=>{if(e.target.id=='dt'){S.date=e.target.value;save();drawPath()}
 if(e.target.id=='bkf'&&e.target.files[0])e.target.files[0].text().then(t=>{try{const o=JSON.parse(t);if(!o||typeof o!='object'||!('xp' in o)||!('mist' in o))throw 0;S=Object.assign(BLANK(),o);if(S.p&&S.p.set)shareProfile(S.p);else adoptProfile(S);F=S.fc&&Array.isArray(S.fc.ids)&&S.fc.ids.every(i=>FCBY[i])?S.fc:{g:'all',ids:[],i:0,kn:0,ln:0};save();go('me')}catch(x){alert('Не удалось прочитать файл копии')}})});
document.addEventListener('keydown',e=>{if(L&&!$('#lesson').hidden){if($('#qm'))return;if(e.key=='Enter'){const g=$('#lgo');if(g&&!g.disabled){e.preventDefault();g.click()}}else if(/^[1-4]$/.test(e.key)){const o=$(`.opt[data-o="${e.key-1}"]`);if(o)o.click()}return}
 if(TAB=='cards'&&!/INPUT|SELECT|BUTTON/.test(e.target.tagName)){if(e.key==' '||e.key=='Enter'){e.preventDefault();flip()}else if(e.key=='ArrowRight')rate(1);else if(e.key=='ArrowLeft')rate(0)}});
document.addEventListener('pointerdown',e=>{dragged=false;sx=e.isPrimary&&e.target.closest('#fcard')?e.clientX:null});
document.addEventListener('pointermove',e=>{if(sx===null)return;DX=e.clientX-sx;if(Math.abs(DX)>8)dragged=true;if(dragged)$('.fcw').style.transform=`translateX(${DX}px) rotate(${DX/28}deg)`});
const drop=()=>{const w=$('.fcw');if(w&&w.style.transform){anim(w,[{transform:w.style.transform},{transform:'none'}],{easing:SPR});w.style.transform=''}DX=0};
document.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>70)rate(dx>0?1:0);else drop()});
document.addEventListener('pointercancel',()=>{if(sx!==null){sx=null;drop()}});
addEventListener('hashchange',()=>go(location.hash.slice(1)));
addEventListener('storage',e=>{if(e.key!=KEY||!e.newValue)return;try{S=Object.assign(BLANK(),JSON.parse(e.newValue))}catch(x){return}chips();if(TAB=='path'&&!L&&!$('#pform'))drawPath()});
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
$$('.bot button').forEach(b=>b.insertAdjacentHTML('afterbegin',ico(b.dataset.tab)));
go(location.hash.slice(1)||S.tab);
