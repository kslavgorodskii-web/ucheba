function distract(c,key,n=3){const pool=shuf(DECK.filter(x=>x.id!=c.id&&x[key]!=c[key]&&(key=='d'||x.r)));const out=[];for(const x of [...pool.filter(x=>x.u==c.u),...pool.filter(x=>x.u!=c.u)]){if(!out.includes(x[key]))out.push(x[key]);if(out.length==n)break}return out}
const mcDef=c=>{const o=shuf([c.d,...distract(c,'d')]);return{t:'mc',c:c.id,p:c.t,sub:'Выбери верный ответ',o,a:o.indexOf(c.d),e:c.d}};
const mcTerm=c=>{const o=shuf([c.t,...distract(c,'t')]);return{t:'mc',c:c.id,p:c.d,sub:'Что это?',o,a:o.indexOf(c.t),e:c.t}};
const mcAny=c=>c.r?mcTerm(c):mcDef(c);
const quizStep=i=>{const x=QUIZ[i],o=shuf([1,2,3,4]);return{t:'mc',p:x[0],sub:'Выбери верный ответ',o:o.map(k=>x[k]),a:o.indexOf(1),e:x[1]}};
const genStep=k=>{const g=GEN[k]();return{t:'type',p:g.q,a:g.a,e:g.a,h:g.h}};
function matchStep(u,n){let pool=shuf((u<0?DECK:cardsOf(u)).filter(c=>c.d.length<=58&&c.t.length<=48));if(pool.length<n)pool=pool.concat(shuf(DECK.filter(c=>c.d.length<=58&&c.t.length<=48&&!pool.includes(c))));const cs=pool.slice(0,n);return{t:'match',pairs:cs.map(c=>[c.t,c.d]),cs:cs.map(c=>c.id)}}
const weakFirst=a=>a.map(c=>[c,(S.box[c.id]||0)+Math.random()*1.5]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);
function build(u,lv){
 let st=[];
 if(u<0){const w=weakFirst(DECK).slice(0,7);st=w.map(mcAny);st.push(matchStep(-1,4));shuf(quizOf(Math.floor(Math.random()*10))).slice(0,2).forEach(i=>st.push(quizStep(i)));const gk=Object.values(GENU).flat();st.push(genStep(gk[Math.floor(Math.random()*gk.length)]),genStep(gk[Math.floor(Math.random()*gk.length)]));return shuf(st)}
 const w=weakFirst(cardsOf(u)),qs=shuf(quizOf(u)),gs=GENU[u]||[];
 const gen=n=>Array.from({length:n},()=>genStep(gs[Math.floor(Math.random()*gs.length)]));
 if(lv==0){w.slice(0,3).forEach(c=>st.push({t:'learn',c},mcDef(c)));st.push(matchStep(u,4));w.slice(3,6).forEach(c=>st.push(mcAny(c)));qs.slice(0,2).forEach(i=>st.push(quizStep(i)))}
 else if(lv==1){st=[...w.slice(0,3).map(mcDef),...w.slice(3,6).map(mcAny),matchStep(u,4),...qs.slice(0,3).map(quizStep)];st.push(...(gs.length?gen(2):w.slice(6,8).map(mcAny)));st=shuf(st)}
 else{st=[...(gs.length?gen(3):[]),...qs.slice(0,5).map(quizStep),...w.slice(0,3).map(mcAny),matchStep(u,5)];let k=3;while(st.length<10&&k<w.length)st.push(mcAny(w[k++]));st=shuf(st)}
 return st}
let L=null;
const heart=n=>'❤️'.repeat(Math.max(0,n))+'🤍'.repeat(Math.max(0,5-n));
let AC=null;
function beep(ok){if(S.mute)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.connect(g);g.connect(AC.destination);o.type='sine';const t=AC.currentTime;if(ok){o.frequency.setValueAtTime(660,t);o.frequency.setValueAtTime(880,t+.09)}else{o.frequency.setValueAtTime(220,t);o.frequency.setValueAtTime(160,t+.1)}g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.start(t);o.stop(t+.23)}catch(e){}}
function startLesson(u,lv){L={u,lv,q:build(u,lv),prog:0,hearts:5,ok:0,bad:0,xp:0,sel:null,fb:false,mm:0,mt:0,open:true};L.total=L.q.length;$('#lesson').hidden=false;document.body.classList.add('noscroll');renderL()}
function closeL(){L=null;$('#lesson').hidden=true;document.body.classList.remove('noscroll');renderAll()}
const lname=()=>L.u<0?'Повторение слабых мест':`Раздел ${L.u+1} · ${['Знакомство','Практика','Босс-уровень'][L.lv]}`;
function head(){return `<div class="lh"><button class="x" data-act="quit" aria-label="Выйти из урока">✕</button><div class="pbar" role="progressbar" aria-valuenow="${Math.round(L.prog/L.total*100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.max(4,L.prog/L.total*100)}%"></i></div><div class="hh" id="hh" aria-label="Сердца: ${L.hearts}">❤️ ${L.hearts}</div></div>`}
function renderL(){
 if(!L)return;if(!L.q.length)return finish();
 const s=L.q[0];L.sel=null;L.fb=false;L.mt=0;let b='',btn='Проверить',dis=' disabled';
 if(s.t=='learn'){b=`<div class="lq">Новое понятие</div><div class="lcard"><b>${esc(s.c.t)}</b><p>${esc(s.c.d)}</p></div>`;btn='Понятно';dis=''}
 else if(s.t=='mc')b=`<div class="lq">${s.sub}</div><h2 class="lp">${esc(s.p)}</h2><div class="opts">${s.o.map((x,i)=>`<button class="opt" data-o="${i}"><span class="k">${i+1}</span><span>${esc(x)}</span></button>`).join('')}</div>`;
 else if(s.t=='type')b=`<div class="lq">Реши и введи ответ</div><h2 class="lp">${esc(s.p)}</h2><input id="lin" class="lin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Твой ответ" aria-label="Твой ответ">`;
 else{const l=shuf(s.pairs.map((p,i)=>[i,p[0]])),r=shuf(s.pairs.map((p,i)=>[i,p[1]]));s.m=0;L.pend=null;b=`<div class="lq">Найди пары: термин и определение</div><div class="mcols"><div>${l.map(x=>`<button class="tile" data-s="l" data-k="${x[0]}">${esc(x[1])}</button>`).join('')}</div><div>${r.map(x=>`<button class="tile" data-s="r" data-k="${x[0]}">${esc(x[1])}</button>`).join('')}</div></div>`;btn='Продолжить'}
 S.ses=JSON.parse(JSON.stringify(L));save();
 $('#lesson').innerHTML=`${head()}<div class="lbody"><div class="lname">${lname()}</div>${b}</div><div class="lf" id="lf"><button class="gbtn" id="lgo"${dis}>${btn}</button></div>`;
 const i=$('#lin');if(i)setTimeout(()=>i.focus(),30)}
function feedback(ok,msg){L.fb=true;const lf=$('#lf');lf.className='lf '+(ok?'good':'bad');const hh=$('#hh');if(hh){hh.textContent='❤️ '+L.hearts;if(!ok)hh.classList.add('hit')}
 lf.innerHTML=`<div class="fbm"><span class="ic" aria-hidden="true"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.500"/><path d="${ok?'m7.500 12.500 3 3 6-6.500':'m8.500 8.500 7 7M15.500 8.500l-7 7'}"/></svg></span><div class="t"><b>${ok?pick(['Верно!','Отлично!','Так держать!','Точно!']):'Неверно'}</b>${msg?`<div>${msg}</div>`:''}</div></div><button class="gbtn ${ok?'':'red'}" id="lgo">Продолжить</button>`;beep(ok);const g=$('#lgo');g&&g.focus()}
function bump(s,ok){if(!s.c)return;const k=s.c;S.box[k]=ok?Math.min(4,(S.box[k]||0)+1):0}
function check(){const s=L.q[0];let ok;
 if(s.t=='mc'){if(L.sel===null)return;ok=L.sel===s.a;$$('.opt').forEach((o,i)=>{o.disabled=true;if(i==s.a)o.classList.add('good');else if(i==L.sel)o.classList.add('no')})}
 else{const v=$('#lin').value.trim();if(!v)return;ok=norm(v)==norm(s.a);$('#lin').disabled=true;$('#lin').classList.add(ok?'okin':'noin')}
 if(ok){if(!s.retry){L.ok++;L.xp+=10}bump(s,1);feedback(true,'')}
 else{L.hearts--;if(!s.retry)L.bad++;bump(s,0);L.q.push({...s,retry:true});
  feedback(false,s.t=='type'?`Правильный ответ: <b>${esc(s.a)}</b><br><span class="hint">${esc(s.h||'')}</span>`:`Правильный ответ: <b>${esc(s.e)}</b>`)}}
function nextL(){const s=L.q.shift();if(!s.retry)L.prog++;if(L.hearts<=0)return fail();renderL()}
function tileClick(t){if(L.fb||t.classList.contains('ok'))return;const s=L.q[0],side=t.dataset.s;
 $$(`.tile[data-s="${side}"]`).forEach(x=>x.classList.remove('sel'));t.classList.add('sel');
 const other=$(`.tile.sel[data-s="${side=='l'?'r':'l'}"]`);if(!other)return;
 const a=$('.tile.sel[data-s="l"]'),b=$('.tile.sel[data-s="r"]');
 if(a.dataset.k==b.dataset.k){[a,b].forEach(x=>{x.classList.remove('sel');x.classList.add('ok');x.disabled=true});beep(true);s.m++;if(s.m==s.pairs.length){const c=s.cs;c.forEach(id=>bump({c:id},L.mt==0));if(L.mt==0){L.ok++;L.xp+=10}else{L.bad++;L.xp+=5}feedback(true,'')}}
 else{L.hearts--;L.mt++;beep(false);[a,b].forEach(x=>{x.classList.add('no');setTimeout(()=>x.classList.remove('no','sel'),450)});const hh=$('#hh');hh.textContent='❤️ '+L.hearts;hh.classList.add('hit');setTimeout(()=>hh.classList.remove('hit'),500);
  if(L.hearts<=0){L.fb=true;const lf=$('#lf');lf.className='lf bad';lf.innerHTML='<div class="fbm"><div class="t"><b>Сердца закончились</b></div></div><button class="gbtn red" id="lgo">Продолжить</button>';L.q[0].retry=true}}}
function finish(){const perfect=L.bad==0;L.xp+=5+(perfect?10:0);const t=today();S.xp+=L.xp;S.xpDay[t]=(S.xpDay[t]||0)+L.xp;touch();let st=perfect?3:L.bad<=2?2:1;
 if(L.u>=0){const k=L.u+':'+L.lv;S.done[k]=Math.max(S.done[k]||0,st)}S.ses=null;save();
 const acc=Math.round(L.ok/Math.max(1,L.ok+L.bad)*100);
 $('#lesson').innerHTML=`<div class="res"><div class="big-e" aria-hidden="true">${perfect?'🏆':'🎉'}</div><h1>Урок пройден!</h1><div class="stars" aria-label="Звёзд: ${st}">${[1,2,3].map(i=>`<span class="${i<=st?'on':''}">★</span>`).join('')}</div><div class="rs"><div><b>+${L.xp}</b>XP</div><div><b>${acc}%</b>точность</div><div><b>${L.hearts}</b>сердец</div></div><p class="sub">${perfect?'Без единой ошибки: бонус +10 XP.':'Ошибки вернулись в конец урока и повторены.'} Серия: ${S.streak} дн.</p></div><div class="lf"><button class="gbtn" data-act="close">Продолжить</button></div>`;confetti()}
function fail(){S.ses=null;save();$('#lesson').innerHTML=`<div class="res"><div class="big-e" aria-hidden="true">💔</div><h1>Сердца закончились</h1><p class="sub">Это нормально. Загляни в карточки раздела и попробуй ещё раз.</p></div><div class="lf col"><button class="gbtn" data-act="retry">Попробовать снова</button><button class="gbtn ghost2" data-act="close">К разделам</button></div>`}
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const w=$('#lesson');for(let i=0;i<26;i++){const s=document.createElement('span');s.className='cf';s.textContent=pick(['🎉','⭐','✨','🟢','🔵']);s.style.cssText=`left:${Math.random()*100}%;animation-delay:${Math.random()*.6}s;font-size:${14+Math.random()*14}px`;w.appendChild(s)}}
