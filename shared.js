// общий профиль для всех предметов (имя и группа); цель на день и прогресс у каждого предмета свои
const PKEY='study-profile',SUBJ_KEYS=['inf-exam-v2','matan-v1'];
const readJson=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
function shareProfile(p){try{localStorage.setItem(PKEY,JSON.stringify({set:true,name:p.name||'',group:p.group||''}))}catch(e){}}
function sharedProfile(){const q=readJson(PKEY);if(q&&q.set)return q;for(const k of SUBJ_KEYS){const s=readJson(k);if(s&&s.p&&s.p.set)return s.p}return null}
function adoptProfile(S){const q=sharedProfile();if(!q)return;S.p={goal:50,...S.p,set:true,name:String(q.name||''),group:String(q.group||'')};shareProfile(S.p)}
