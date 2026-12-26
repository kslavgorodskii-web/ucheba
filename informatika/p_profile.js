// ---------- профиль, продолжение урока, место в карточках
const escA=s=>esc(String(s)).replace(/"/g,'&quot;');
let PEDIT=false;adoptProfile(S);
function profileHtml(){
 const p=S.p||{},warn=saveOk?'':'<p class="sub" style="margin:8px 0 0;color:var(--bad)">Браузер запрещает сохранять данные (например, приватное окно). Прогресс пропадёт после закрытия.</p>';
 if(PEDIT||!p.set)return `<form class="card" id="pform"><b>${p.set?'Мой профиль':'Давай познакомимся'}</b><p class="sub" style="margin:4px 0 10px">Данные остаются только в этом браузере и никуда не отправляются.</p>
 <div class="pf"><label>Имя<input name="name" maxlength="40" autocomplete="given-name" value="${escA(p.name||'')}"></label><label>Группа<input name="group" maxlength="30" autocomplete="off" value="${escA(p.group||'')}"></label><label>Цель в день<select name="goal">${[20,50,100,150].map(g=>`<option value="${g}"${g==(p.goal||50)?' selected':''}>${g} XP</option>`).join('')}</select></label></div>
 <button class="gbtn" type="submit" style="margin-top:12px">Сохранить</button>${warn}</form>`;
 return `<div class="hello"><div><h1>Привет${p.name?', '+esc(p.name):''}!</h1>${p.group?`<p class="sub">Группа ${esc(p.group)}</p>`:''}${warn}</div><button data-prof="edit">Изменить</button></div>`}
function resumeHtml(){const s=S.ses;if(!s||!s.q||!s.q.length)return '';
 const n=s.u<0?'Повторение слабых мест':`Раздел ${s.u+1} · ${['Знакомство','Практика','Босс-уровень'][s.lv]}`;
 return `<button class="gbtn wide" data-prof="resume">Продолжить: ${n} (${s.prog} из ${s.total})</button>`}
const _pp=renderPath;renderPath=function(){_pp();$('#path').insertAdjacentHTML('afterbegin',profileHtml()+resumeHtml())};
document.addEventListener('submit',e=>{if(e.target.id!='pform')return;e.preventDefault();const f=new FormData(e.target);
 S.p={set:true,name:f.get('name').trim(),group:f.get('group').trim(),goal:+f.get('goal')||50};PEDIT=false;shareProfile(S.p);save();renderPath()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-prof]');if(!b)return;
 if(b.dataset.prof=='edit'){PEDIT=true;renderPath();$('#pform input').focus()}
 if(b.dataset.prof=='resume'&&S.ses){L=JSON.parse(JSON.stringify(S.ses));openSheet(()=>{$('#lesson').hidden=false;document.body.classList.add('noscroll');renderL()})}});
function restoreCards(){const c=S.cs;if(!c||!Array.isArray(c.ids))return;const by={};[...DECK,...QCARDS].forEach(x=>by[x.id]=x);const get=a=>(a||[]).map(i=>by[i]).filter(Boolean);
 Object.assign(CS,{key:c.key,i:c.i,only:c.only,sh:c.sh,kn:c.kn,ln:c.ln,list:get(c.ids),miss:get(c.miss),flip:false})}
// другая вкладка сохранила прогресс: берём свежие данные, чтобы не затереть их старыми
addEventListener('storage',e=>{if(e.key!='inf-exam-v2'||!e.newValue)return;try{S=Object.assign(BLANK(),JSON.parse(e.newValue))}catch(x){return}chips();if(TAB=='path'&&!L&&!$('#pform'))renderPath()});
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
