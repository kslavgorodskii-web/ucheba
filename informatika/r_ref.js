const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const fmt=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
function md(t){let o='',list='',tbl=[],L=t.split('\n');
 const flush=()=>{if(list){o+=`</${list}>`;list=''}if(tbl.length){const head=!/^(ЦВМ|АВМ|ГВМ|Универсальные|¬|Объём|Сервер)/.test(tbl[0][0]);o+='<div class="tw"><table>'+tbl.map((r,i)=>'<tr>'+r.map(c=>i||!head?`<td>${fmt(c)}</td>`:`<th>${fmt(c)}</th>`).join('')+'</tr>').join('')+'</table></div>';tbl=[]}};
 for(let i=0;i<L.length;i++){let l=L[i];
  if(l.startsWith('```')){flush();let b=l.slice(3);while(!b.endsWith('```')&&i<L.length-1)b+='\n'+L[++i];o+='<pre>'+esc(b.replace(/```$/,''))+'</pre>';continue}
  if(l.startsWith('|')){if(list)flush();tbl.push(l.replace(/^\| ?| ?\|$/g,'').split(' | '));continue}
  let m=l.match(/^(- |\d+\. )(.*)/);
  if(m){let k=m[1]=='- '?'ul':'ol';if(list!=k){flush();o+=`<${k}>`;list=k}o+=`<li>${fmt(m[2])}</li>`;continue}
  flush();if(!l.trim())continue;
  if(l.startsWith('## '))o+=`<h4>${fmt(l.slice(3))}</h4>`;else if(l.startsWith('+ '))o+=`<div class="ext">${fmt(l.slice(2))}</div>`;else o+=`<p>${fmt(l)}</p>`}
 flush();return o}
const knowTxt=n=>S.known[n]?'✓ Знаю':'Отметить: знаю';
const qBody=x=>`<div class="short"><span class="lbl">Скажи это первым</span>${fmt(x.short)}</div><div class="ans">${md(x.body)}</div><div class="src">Источник: ${x.src}</div><div class="row" style="margin-top:10px"><button class="okb ${S.known[x.n]?'on':''}" data-know="${x.n}">${knowTxt(x.n)}</button></div>`;
const qCard=(n,label)=>`<details class="card ${S.known[n]?'done':''}" data-q="${n}"><summary><span class="num">${label||n}</span><span>${Q[n-1].t}</span></summary><div class="in"></div></details>`;
const sol=t=>`<pre>${esc(t[2])}</pre><p><b>Ответ: ${esc(t[3])}</b></p>${t[4]?`<div class="short">${esc(t[4])}</div>`:''}`;
const tTxt=i=>S.tk[i]?'✓ Билет отработан':'Отметить билет отработанным';
const tBody=i=>T[i][0].map(n=>qCard(n,'в.'+n)).join('')+`<h3>Задача</h3><p>${esc(T[i][1])}</p><details class="card"><summary>Показать решение (сначала реши сам)</summary><div class="in">${sol(T[i])}</div></details><button class="okb ${S.tk[i]?'on':''}" data-tk="${i}">${tTxt(i)}</button>`;
$('#bilety').innerHTML='<h2>30 экзаменационных билетов</h2>'+T.map((t,i)=>`<details class="card ${S.tk[i]?'done':''}" data-t="${i}"><summary><span class="num">${i+1}</span><span>${t[0].map(n=>Q[n-1].t).join(' · ')}</span></summary><div class="in"></div></details>`).join('');
$('#voprosy').innerHTML=`<h2>64 вопроса к экзамену</h2><input class="s" id="find" type="search" placeholder="Поиск: энтропия, кэш, ГОСТ…" aria-label="Поиск по вопросам"><div class="row" style="margin-top:8px"><button id="only">Только невыученные</button></div>`+SEC.map((s,i)=>`<div class="sec"><h3>${s}</h3>${Q.filter(x=>x.s==i).map(x=>qCard(x.n)).join('')}</div>`).join('')+'<p id="none" class="sub" hidden>Ничего не найдено.</p>';
let only=false;
function filter(){const v=$('#find').value.toLowerCase().trim();let any=false;$$('#voprosy .sec').forEach(sec=>{let c=0;$$(':scope>details',sec).forEach(d=>{const x=Q[d.dataset.q-1],ok=(!v||(x.t+x.short+x.body).toLowerCase().includes(v))&&(!only||!S.known[x.n]);d.hidden=!ok;if(ok)c++});sec.hidden=!c;any=any||c>0});$('#none').hidden=any}
function fillD(d){const b=$(':scope>.in',d);if(!b||b.childElementCount)return;if(d.dataset.q)b.innerHTML=qBody(Q[d.dataset.q-1]);else if(d.dataset.t!==undefined)b.innerHTML=tBody(+d.dataset.t)}
document.addEventListener('toggle',e=>{if(e.target.open)fillD(e.target)},true);
// текст вставляем до раскрытия, чтобы высота анимировалась сразу до полной
document.addEventListener('click',e=>{const s=e.target.closest('summary');if(s)fillD(s.parentElement)},true);
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const nm={2:'двоичную',8:'восьмеричную',10:'десятичную',16:'шестнадцатеричную'},sb={2:'₂',8:'₈',10:'₁₀',16:'₁₆'};
const bs=(v,b)=>v.toString(b).toUpperCase().replace('.',',');
const GEN={
'Перевод систем':()=>{const f=pick([2,8,10,16]),t=pick([2,8,10,16].filter(x=>x!=f)),v=R(20,500)+pick([0,0,.25,.5,.125,.625]);return{q:`Переведите ${bs(v,f)}${sb[f]} в ${nm[t]} систему.`,a:bs(v,t),h:`В десятичной это ${bs(v,10)}. Целую часть делим на ${t}, дробную умножаем на ${t}.`}},
'Арифметика':()=>{const b=pick([2,8,16]),op=pick(['+','−','×']);let x=R(10,200),y=R(3,op=='×'?15:120);if(op=='−'&&y>x)[x,y]=[y,x];const r=op=='+'?x+y:op=='−'?x-y:x*y;return{q:`Вычислите: ${bs(x,b)}${sb[b]} ${op} ${bs(y,b)}${sb[b]} (ответ в той же системе).`,a:bs(r,b),h:`Проверка в десятичной: ${x} ${op} ${y} = ${r}.`}},
'Картинка':()=>{const w=pick([128,256,640,800,1024]),h=pick([64,128,480,600,512]),i=pick([4,8,16,24]),v=w*h*i/8;return{q:`Сколько байт занимает растр ${w}×${h} при ${2**i} цветах?`,a:String(v),h:`${2**i} = 2^${i} → ${i} бит. ${w}·${h}·${i}/8 = ${v}.`}},
'Звук':()=>{const f=pick([8,16,32,48,64]),i=pick([8,16,24,32]),t=pick([16,32,64,128]),c=pick([1,2]),v=f*1000*i*t*c/8/1024;return{q:`Объём в Кбайтах: ${c==1?'моно':'стерео'}, ${f} кГц, ${i} бит, ${t} с.`,a:bs(v,10),h:`${f*1000}·${i}·${t}·${c} бит, делим на 8 и на 1024.`}},
'Передача':()=>{const v=pick([1200,2400,9600,12800,19200]),t=pick([20,40,60,90,120,300]);return{q:`Скорость ${v} бит/с. За сколько секунд передадут файл ${v*t/8} байт?`,a:String(t),h:`${v*t/8}·8 = ${v*t} бит; делим на ${v}.`}},
'Хартли':()=>{const i=R(2,5),k=R(2,8),N=2**i*k;return{q:`Всего ${N} шаров. «Вынут красный» несёт ${i} бит. Сколько красных?`,a:String(k),h:`p = 1/${2**i}; красных ${N}/${2**i}.`}},
'Шеннон':()=>{const p=pick([[2,4,4],[2,4,8,8],[4,4,4,4],[2,8,8,8,8],[2,4,8,16,16]]),H=p.reduce((s,d)=>s+Math.log2(d)/d,0);return{q:`Энтропия (бит) при вероятностях ${p.map(d=>'1/'+d).join(', ')}?`,a:bs(H,10),h:'H = '+p.map(d=>`1/${d}·${Math.log2(d)}`).join(' + ')+'.'}},
'Мин. бит':()=>{const N=R(9,500),n=R(5,N),i=Math.ceil(Math.log2(N));return{q:`Участников ${N}, номер кодируется минимальным одинаковым числом бит. Записано ${n} номеров. Объём в битах?`,a:String(n*i),h:`2^${i} = ${2**i} ≥ ${N} → ${i} бит.`}},
'Логика':()=>{const ex=pick([['¬a ∨ (a∧b)',(a,b)=>!a||b],['(a→b) ∧ a',(a,b)=>a&&b],['a ⊕ (a∨b)',(a,b)=>!a&&b],['¬(a∧b) ∧ (a∨b)',(a,b)=>a!=b],['(a↔b) ∨ a',(a,b)=>a||!b],['¬(a∨b) ∨ b',(a,b)=>!a||b]]),a=[[0,0],[0,1],[1,0],[1,1]].map(([x,y])=>+!!ex[1](!!x,!!y)).join('');return{q:`F = ${ex[0]}. Введите значения для наборов 00, 01, 10, 11 (4 цифры подряд).`,a,h:'Постройте таблицу по действиям: ¬, ∧, ∨, ⊕, →, ↔.'}}};
let cur,kind='Перевод систем';
$('#zadachi').innerHTML=`<h2>Тренажёр задач</h2><p class="sub">Новые варианты задач тех типов, что есть в билетах.</p><div class="row">${Object.keys(GEN).map(k=>`<button data-gen="${k}">${k}</button>`).join('')}</div><div class="card"><p id="gq"></p><form id="gf" class="row"><input id="ga" autocomplete="off" aria-label="Ваш ответ" placeholder="Ответ"><button class="pri" type="submit">Проверить</button></form><p id="gr" aria-live="polite"></p><div class="row"><button id="gs">Решение</button><button id="gn">Следующая</button></div></div><h2>Все задачи из билетов</h2>`+T.map((t,i)=>`<details class="card"><summary><span class="num">${i+1}</span><span>${esc(t[1])}</span></summary><div class="in">${sol(t)}</div></details>`).join('');
function gen(){cur=GEN[kind]();$('#gq').textContent=cur.q;$('#ga').value='';$('#gr').textContent='';$$('[data-gen]').forEach(b=>b.classList.toggle('on',b.dataset.gen==kind))}
const norm=s=>s.toUpperCase().replace(/\s/g,'').replace(/\./g,',').replace(/А/g,'A').replace(/В/g,'B').replace(/С/g,'C').replace(/Е/g,'E');
$('#gf').addEventListener('submit',e=>{e.preventDefault();if(!$('#ga').value.trim())return;$('#gr').textContent=norm($('#ga').value)==norm(cur.a)?'✓ Верно!':'✗ Пока неверно, попробуй ещё.'});
$('#gf button').addEventListener('click',e=>{e.preventDefault();$('#gf').dispatchEvent(new Event('submit',{cancelable:true}))});
$('#ga').addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();$('#gf button').click()}});
$('#zadachi').addEventListener('click',e=>{const b=e.target;if(b.dataset.gen){kind=b.dataset.gen;gen()}if(b.id=='gn')gen();if(b.id=='gs')$('#gr').textContent=`Ответ: ${cur.a}. ${cur.h}`});
gen();
$('#shpora').innerHTML='<h2>Шпаргалка перед экзаменом</h2><div class="card ans">'+md(`## Информация
\`\`\`Хартли   I = n·log2 m ;  N = 2^i
Шеннон   H = −Σ p·log2 p
Событие  i = log2(1/p)
Получено I = H1 − H2
Смысл    C = Ic / V\`\`\`
## Объёмы (1 байт = 8 бит, 1 Кбайт = 1024)
\`\`\`Текст    V = символы·i ;  N = 2^i
Картинка V = ширина·высота·i
Звук     V = f·i·t·каналы
Видео    V = кадр·кадров/с·t
Передача V = скорость·t\`\`\`
## Степени двойки
\`\`\`2^3=8   2^4=16   2^5=32   2^6=64
2^7=128 2^8=256  2^10=1024
2^16=65536  2^20=1048576\`\`\`
## Тетрады
\`\`\`0 0000  4 0100  8 1000  C 1100
1 0001  5 0101  9 1001  D 1101
2 0010  6 0110  A 1010  E 1110
3 0011  7 0111  B 1011  F 1111\`\`\``)+'</div><h2>Законы и функции логики</h2><div class="card ans">'+md(Q[34].body)+md(Q[35].body)+'</div><h2>Все 64 ответа коротко</h2>'+Q.map(x=>`<div class="card"><span class="num">${x.n}</span> <b>${x.t}.</b> ${fmt(x.short)}</div>`).join('')+
`<h2>Внешние источники</h2><div class="card ans"><ul>${[['https://bigenc.ru/c/tsifrovaia-zapis-d4a834','БРЭ: цифровая запись'],['https://habr.com/en/articles/503786','Хабр: дискретизация и квантование'],['https://ipc.susu.ru/49728.html','ЮУрГУ: пути к файлам'],['https://thecode.media/path/','Абсолютный и относительный путь'],['https://urok.1sept.ru/articles/708102/pril8.doc','Поколения ЭВМ'],['https://portal.tpu.ru/SHARED/v/VIR/Met/Tab3/lect4.pdf','ТПУ: поколения ЭВМ'],['https://technav.ieee.org/topic/flash-memory/','IEEE: флэш-память']].map(([u,t])=>`<li><a href="${u}" target="_blank" rel="noopener" style="color:var(--acc)">${t}</a></li>`).join('')}</ul><p class="sub">Остальные жёлтые блоки — стандартные учебные сведения без отдельной ссылки.</p></div>`;
