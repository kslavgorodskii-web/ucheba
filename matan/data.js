/* ===== ДАННЫЕ: карточки (термин → определение) ===== */
const R=String.raw;
const CARDS=[];
function add(g,rows,pre){rows.forEach((r,i)=>CARDS.push({id:g+i,g,f:r[0],b:r[1],pre:pre||''}))}
add('eq',[
[R`$\sin x$`,R`$x$`],[R`$\operatorname{tg}x$`,R`$x$`],[R`$\arcsin x$`,R`$x$`],[R`$\operatorname{arctg}x$`,R`$x$`],
[R`$1-\cos x$`,R`$\frac{x^2}2$`],[R`$e^x-1$`,R`$x$`],[R`$a^x-1$`,R`$x\ln a$`],[R`$\ln(1+x)$`,R`$x$`],
[R`$\log_a(1+x)$`,R`$\frac{x}{\ln a}$`],[R`$(1+x)^\mu-1$`,R`$\mu x$`],[R`$\sqrt{1+x}-1$`,R`$\frac x2$`]],R`При $x\to0$: `);
add('der',[
[R`$(x^\mu)'$`,R`$\mu x^{\mu-1}$`],[R`$(a^x)'$`,R`$a^x\ln a$`],[R`$(e^x)'$`,R`$e^x$`],[R`$(\ln x)'$`,R`$\frac1x$`],
[R`$(\log_ax)'$`,R`$\frac1{x\ln a}$`],[R`$(\sin x)'$`,R`$\cos x$`],[R`$(\cos x)'$`,R`$-\sin x$`],[R`$(\operatorname{tg}x)'$`,R`$\frac1{\cos^2x}$`],
[R`$(\operatorname{ctg}x)'$`,R`$-\frac1{\sin^2x}$`],[R`$(\arcsin x)'$`,R`$\frac1{\sqrt{1-x^2}}$`],[R`$(\arccos x)'$`,R`$-\frac1{\sqrt{1-x^2}}$`],
[R`$(\operatorname{arctg}x)'$`,R`$\frac1{1+x^2}$`],[R`$(\operatorname{arcctg}x)'$`,R`$-\frac1{1+x^2}$`]],'Производная: ');
add('mac',[
[R`$e^x$`,R`$1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\dots$`],[R`$\sin x$`,R`$x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots$`],[R`$\cos x$`,R`$1-\frac{x^2}{2!}+\frac{x^4}{4!}-\dots$`],
[R`$\ln(1+x)$`,R`$x-\frac{x^2}2+\frac{x^3}3-\dots$`],[R`$(1+x)^\mu$`,R`$1+\mu x+\frac{\mu(\mu-1)}{2!}x^2+\dots$`]],'Ряд Маклорена для ');
add('thm',[
["Теорема Ферма",R`$x_0$ — локальный экстремум и $f'(x_0)$ существует ⇒ $f'(x_0)=0$`],
["Теорема Ролля",R`$f\in C[a,b]$, дифф. на $(a,b)$, $f(a)=f(b)$ ⇒ $\exists c$: $f'(c)=0$`],
["Теорема Лагранжа",R`$f\in C[a,b]$, дифф. на $(a,b)$ ⇒ $\exists c$: $f(b)-f(a)=f'(c)(b-a)$`],
["Теорема Коши",R`$\dfrac{f(b)-f(a)}{g(b)-g(a)}=\dfrac{f'(c)}{g'(c)}$`],
["Правило Лопиталя",R`$\lim\frac fg=\lim\frac{f'}{g'}$ для неопределённостей $\frac00$ и $\frac\infty\infty$`],
["1-я теорема Вейерштрасса",R`Непрерывная на отрезке функция ограничена`],
["2-я теорема Вейерштрасса",R`Непрерывная на отрезке функция достигает наибольшего и наименьшего значений`],
["Теорема Больцано–Коши о нуле",R`$f\in C[a,b]$, $f(a)f(b)\lt0$ ⇒ $\exists c$: $f(c)=0$`],
["Единственность предела",R`Предел, если существует, единственный`],
["Ограниченность сходящейся последовательности",R`Всякая сходящаяся последовательность ограничена`],
["Сохранение знака предела",R`$\lim f=a\gt0$ ⇒ $f\gt0$ в проколотой окрестности точки`],
["Предельный переход в неравенстве",R`$f\ge g$, $\lim f=a$, $\lim g=b$ ⇒ $a\ge b$`],
["Теорема о промежуточной функции",R`$f\le h\le g$, $\lim f=\lim g=a$ ⇒ $\lim h=a$`],
["Дифференцируемость и непрерывность",R`Дифференцируема в точке ⇒ непрерывна в этой точке`],
["Производная произведения",R`$(uv)'=u'v+uv'$`],
["Производная частного",R`$\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$`],
["Производная сложной функции",R`$(f(g(x)))'=f'(g(x))\cdot g'(x)$`],
["Производная обратной функции",R`$g'(y)=\dfrac1{f'(x)}$`],
["1-й достаточный признак экстремума",R`$f'$ меняет знак «+→−» — максимум, «−→+» — минимум`],
["2-й достаточный признак экстремума",R`$f'(x_0)=0$: $f''(x_0)\gt0$ — минимум, $f''(x_0)\lt0$ — максимум`],
["Достаточное условие выпуклости",R`$f''\gt0$ — выпукла вниз, $f''\lt0$ — выпукла вверх`],
["Необходимое условие перегиба",R`В точке перегиба $f''(x_0)=0$ (если $f''$ существует)`],
["Достаточное условие перегиба",R`$f''$ меняет знак при переходе через $x_0$ ⇒ $x_0$ — абсцисса перегиба`],
["Наклонная асимптота",R`$y=kx+b$: $k=\lim\frac{f(x)}x$, $b=\lim(f(x)-kx)$`],
["1-й замечательный предел",R`$\lim_{x\to0}\frac{\sin x}x=1$`],
["2-й замечательный предел",R`$\lim_{x\to0}(1+x)^{1/x}=e$`],
["Остаток Тейлора в форме Лагранжа",R`$R_n=\dfrac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$`]]);
add('def',[
[R`Предел функции при $x\to a$ (на языке ε–δ)`,R`$\forall\varepsilon\,\exists\delta:\ 0\lt|x-a|\lt\delta\Rightarrow|f(x)-A|\lt\varepsilon$`],
[R`Предел при $x\to+\infty$`,R`$\forall\varepsilon\,\exists M:\ x\gt M\Rightarrow|f(x)-A|\lt\varepsilon$`],
["Бесконечно малая функция","Функция, предел которой равен нулю"],
[R`Эквивалентные функции $\alpha\sim\beta$`,R`$\lim\frac\alpha\beta=1$`],
[R`$\alpha=o(\beta)$`,R`$\lim\frac\alpha\beta=0$`],
["Непрерывность в точке",R`$\lim_{x\to x_0}f(x)=f(x_0)$`],
["Устранимый разрыв","Односторонние пределы конечны и равны, но не совпадают со значением функции (или оно не определено)"],
["Разрыв типа «скачок»","Односторонние пределы конечны, но различны"],
["Разрыв 2 рода","Хотя бы один из односторонних пределов бесконечен или не существует"],
["Производная в точке",R`$\lim_{\Delta x\to0}\frac{\Delta y}{\Delta x}$`],
["Геометрический смысл производной","Угловой коэффициент (тангенс угла наклона) касательной"],
["Экономический смысл производной","Предельная величина (например, предельные издержки)"],
["Дифференциал",R`$dy=f'(x)\,dx$ — главная линейная часть приращения функции`],
["Локальный максимум",R`$f(x)\le f(x_0)$ для всех $x$ из окрестности $x_0$`],
["Точка перегиба","Точка графика с касательной, где меняется направление выпуклости"],
["Вертикальная асимптота $x=a$",R`$\lim_{x\to a\pm0}f(x)=\infty$ (хотя бы с одной стороны)`],
["Горизонтальная асимптота",R`$y=A$, где $\lim_{x\to\pm\infty}f(x)=A$`],
["Число $e$",R`$e=\lim_{n\to\infty}\left(1+\frac1n\right)^n\approx2{,}718$`]]);

/* ===== ЗАДАЧИ ИЗ БИЛЕТОВ (вопрос, ответ, неверные, пояснение) ===== */
const LIM=[
[R`$\displaystyle\lim_{x\to4}\frac{\sin\pi x}{\sqrt{13-x}-3}$`,R`$-6\pi$`,[R`$6\pi$`,R`$-\frac{\pi}6$`,R`$-3\pi$`],R`$t=x-4$: $\sin\pi t\sim\pi t$, $\sqrt{9-t}-3\sim-\frac t6$.`],
[R`$\displaystyle\lim_{x\to\pi}\frac{x-\pi}{9^{\sin x}-1}$`,R`$-\frac1{\ln9}$`,[R`$\frac1{\ln9}$`,R`$-\ln9$`,R`$-1$`],R`$9^{\sin x}-1\sim\sin x\ln9\sim-(x-\pi)\ln9$.`],
[R`$\displaystyle\lim_{x\to0}\frac{5^x-1}{\operatorname{arctg}3x}$`,R`$\frac{\ln5}3$`,[R`$3\ln5$`,R`$\ln5$`,R`$\frac53$`],R`$5^x-1\sim x\ln5$, $\operatorname{arctg}3x\sim3x$.`],
[R`$\displaystyle\lim_{x\to-\infty}\left(\sqrt{x^2+5x+4}+x\right)$`,R`$-\frac52$`,[R`$\frac52$`,R`$0$`,R`$-\infty$`],R`Сопряжённое: $\frac{5x+4}{\sqrt{\cdots}-x}$, при $x\to-\infty$ знаменатель $\approx-2x$.`],
[R`$\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+2x-3}-x\right)$`,R`$1$`,[R`$0$`,R`$2$`,R`$+\infty$`],R`Сопряжённое: $\frac{2x-3}{\sqrt{\cdots}+x}\to\frac22$.`],
[R`$\displaystyle\lim_{x\to0}\frac{\ln(x^2+x+1)}{\arcsin x}$`,R`$1$`,[R`$0$`,R`$\frac12$`,R`$2$`],R`$\ln(1+(x^2+x))\sim x$, $\arcsin x\sim x$.`],
[R`$\displaystyle\lim_{x\to0}\frac{e^{5x}-e^{-2x}}{\ln(1+3x)}$`,R`$\frac73$`,[R`$\frac37$`,R`$\frac53$`,R`$1$`],R`$e^{-2x}(e^{7x}-1)\sim7x$, $\ln(1+3x)\sim3x$.`],
[R`$\displaystyle\lim_{x\to0}\frac{x-\ln(1+x)}{x^2}$`,R`$\frac12$`,[R`$0$`,R`$1$`,R`$-\frac12$`],R`$\ln(1+x)=x-\frac{x^2}2+o(x^2)$. Нельзя заменять $\ln(1+x)\sim x$ в разности!`],
[R`$\displaystyle\lim_{x\to0}\left(\frac1{\arcsin x^2}-\frac1{x^2}\right)$`,R`$0$`,[R`$-\frac16$`,R`$\frac16$`,R`$1$`],R`$\arcsin t=t+\frac{t^3}6+\dots$, разность $\sim-\frac{x^2}6\to0$.`],
[R`$\displaystyle\lim_{x\to1}\frac{\log_2(2x-1)}{\sqrt x-1}$`,R`$\frac4{\ln2}$`,[R`$\frac2{\ln2}$`,R`$4\ln2$`,R`$\frac1{\ln2}$`],R`$\log_2(1+(2x-2))\sim\frac{2(x-1)}{\ln2}$, $\sqrt x-1\sim\frac{x-1}2$.`],
[R`$\displaystyle\lim_{x\to0}x^2e^{3/\operatorname{arctg}(2x^2)}$`,R`$+\infty$`,[R`$0$`,R`$1$`,R`$3$`],R`Показатель $\sim\frac3{2x^2}\to+\infty$, показательная быстрее степенной.`]];
const DT=[
[R`$y=\dfrac{(5x+2)^3}{(3x+1)^4}$`,R`$-\dfrac{3(5x+2)^2(5x+3)}{(3x+1)^5}$`,[R`$\dfrac{3(5x+2)^2(5x+3)}{(3x+1)^5}$`,R`$-\dfrac{3(5x+2)^2(5x+1)}{(3x+1)^5}$`,R`$\dfrac{15(5x+2)^2}{4(3x+1)^3}$`],R`Выносим $(5x+2)^2$ и $(3x+1)^{-5}$: в скобках $15(3x+1)-12(5x+2)=-15x-9$.`],
[R`$y=\cos u,\ u=\ln\dfrac{1+\pi}{\operatorname{arcctg}2x}$`,R`$-\sin u\cdot\dfrac{2}{(1+4x^2)\operatorname{arcctg}2x}$`,[R`$\sin u\cdot\dfrac{2}{(1+4x^2)\operatorname{arcctg}2x}$`,R`$-\sin u\cdot\dfrac{2}{1+4x^2}$`,R`$-\sin u\cdot\dfrac{1}{\operatorname{arcctg}2x}$`],R`$u'=-\frac{(\operatorname{arcctg}2x)'}{\operatorname{arcctg}2x}=\frac{2}{(1+4x^2)\operatorname{arcctg}2x}$.`],
[R`Неявная: $\cos y=e^y(x^2+y)$. Найти $y'$`,R`$-\dfrac{2xe^y}{\sin y+e^y(x^2+y+1)}$`,[R`$\dfrac{2xe^y}{\sin y+e^y(x^2+y+1)}$`,R`$-\dfrac{2xe^y}{\sin y+e^y(x^2+y)}$`,R`$-\dfrac{2xe^y}{\sin y-e^y(x^2+y+1)}$`],R`$-\sin y\,y'=e^yy'(x^2+y)+e^y(2x+y')$.`],
[R`$x=\ln(t^2+1),\ y=\sqrt{1+t^2}$. Найти $y'_x$`,R`$\dfrac{\sqrt{1+t^2}}2$`,[R`$\sqrt{1+t^2}$`,R`$\dfrac1{2\sqrt{1+t^2}}$`,R`$\dfrac t2$`],R`$y'_x=\frac{y'_t}{x'_t}=\frac{t/\sqrt{1+t^2}}{2t/(t^2+1)}$.`],
[R`Тот же случай: найти $y''_{xx}$`,R`$\dfrac{\sqrt{1+t^2}}4$`,[R`$\dfrac{\sqrt{1+t^2}}2$`,R`$\dfrac{t}{4\sqrt{1+t^2}}$`,R`$\dfrac{1}{4\sqrt{1+t^2}}$`],R`$y''_{xx}=\frac{(y'_x)'_t}{x'_t}=\frac{t/(2\sqrt{1+t^2})}{2t/(t^2+1)}$.`],
[R`$y=\dfrac x3-\operatorname{arcctg}3x$`,R`$\dfrac13+\dfrac3{1+9x^2}$`,[R`$\dfrac13-\dfrac3{1+9x^2}$`,R`$\dfrac13+\dfrac1{1+9x^2}$`,R`$\dfrac13-\dfrac1{1+9x^2}$`],R`$(-\operatorname{arcctg}3x)'=+\frac3{1+9x^2}$, поэтому $y'\gt0$ всюду.`],
[R`$y=x^3\ln x$`,R`$x^2(3\ln x+1)$`,[R`$3x^2\ln x$`,R`$x^2(\ln x+3)$`,R`$x^2(3\ln x-1)$`],R`$(x^3)'\ln x+x^3\cdot\frac1x$.`],
[R`$y=x^2e^{1-x}$`,R`$x(2-x)e^{1-x}$`,[R`$x(2+x)e^{1-x}$`,R`$2xe^{1-x}$`,R`$x(x-2)e^{1-x}$`],R`$2xe^{1-x}-x^2e^{1-x}$.`],
[R`$y=\dfrac{x}{(2x+2)^2}$`,R`$\dfrac{1-x}{4(x+1)^3}$`,[R`$\dfrac{1+x}{4(x+1)^3}$`,R`$\dfrac{1-x}{4(x+1)^2}$`,R`$\dfrac{x-1}{4(x+1)^3}$`],R`$y=\frac x{4(x+1)^2}$; $y'=\frac{(x+1)-2x}{4(x+1)^3}$.`]];
const FN=[
[R`$y=\dfrac{x^3-4x}{x^2+2x+1}$: наклонная асимптота`,R`$y=x-2$`,[R`$y=x$`,R`$y=x+2$`,R`$y=x-1$`],R`$x^3-4x=(x^2+2x+1)(x-2)+(2-x)$.`],
[R`$y=x+\operatorname{arcctg}5x$ при $x\to-\infty$: асимптота`,R`$y=x+\pi$`,[R`$y=x$`,R`$y=x-\pi$`,R`$y=x+\frac\pi2$`],R`$\operatorname{arcctg}5x\to\pi$ при $x\to-\infty$.`],
[R`$y=\frac x3-\operatorname{arcctg}3x$ при $x\to-\infty$: асимптота`,R`$y=\frac x3-\pi$`,[R`$y=\frac x3$`,R`$y=\frac x3+\pi$`,R`$y=x-\pi$`],R`$-\operatorname{arcctg}3x\to-\pi$.`],
[R`$y=e^{x-x^3/3}$: точка максимума`,R`$x=1$`,[R`$x=-1$`,R`$x=0$`,R`$x=3$`],R`$y'=(1-x^2)e^{\cdots}$; «+» → «−» в $x=1$.`],
[R`$y=x^2e^{1-x}$: точка минимума`,R`$(0;0)$`,[R`$(2;\frac4e)$`,R`$(1;1)$`,R`$(-2;4e^3)$`],R`$y'=x(2-x)e^{1-x}$: «−» → «+» в $x=0$.`],
[R`$y=\dfrac x{(2x+2)^2}$: вертикальная асимптота и поведение`,R`$x=-1$, $y\to-\infty$ с обеих сторон`,[R`$x=-1$, $y\to+\infty$ с обеих сторон`,R`$x=1$, $y\to-\infty$`,R`$x=-1$, слева $-\infty$, справа $+\infty$`],R`Числитель $\to-1$, знаменатель $\to0^+$.`],
[R`$y=\dfrac{4x^2-4}{x^2+3}$: горизонтальная асимптота`,R`$y=4$`,[R`$y=0$`,R`$y=3$`,R`$y=-4$`],R`$y=4-\frac{16}{x^2+3}$.`],
[R`$y=\dfrac{4x^2-4}{x^2+3}$: точки перегиба`,R`$x=\pm1$`,[R`$x=0$`,R`$x=\pm\sqrt3$`,R`$x=\pm2$`],R`$y''=\frac{96(1-x^2)}{(x^2+3)^3}$.`],
[R`$y=x^3+3x^2-4$: точка перегиба`,R`$x=-1$`,[R`$x=0$`,R`$x=-2$`,R`$x=1$`],R`$y''=6x+6$.`],
[R`$y=x^3\ln x$: предел при $x\to0+$`,R`$0$ (асимптоты нет)`,[R`$-\infty$`,R`$+\infty$`,R`$1$`],R`Степенная $x^3$ побеждает логарифм.`],
[R`$y=x^3\ln x$: точка минимума`,R`$x=e^{-1/3}$`,[R`$x=e^{-3}$`,R`$x=e^{-1}$`,R`$x=1$`],R`$3\ln x+1=0$.`],
[R`$y=(x^2-1)e^{1-x^2}$ в точке $x=0$`,R`Минимум, $y=-e$`,[R`Максимум, $y=-e$`,R`Перегиб`,R`Экстремума нет`],R`$y'=2x(2-x^2)e^{1-x^2}$: «−» → «+» в $0$.`],
[R`$y=e^{-x^2+x+1}$: точка максимума`,R`$x=\frac12$`,[R`$x=1$`,R`$x=-\frac12$`,R`$x=0$`],R`$y'=(1-2x)e^{\cdots}$.`],
[R`$f=\dfrac{3^x-9}{x^2-4}$: характер разрыва в $x=2$`,R`Устранимый`,[R`2 рода`,R`Скачок`,R`Нет разрыва`],R`Числитель тоже $=0$, предел $\frac{9\ln3}4$ конечен.`],
[R`$f=\dfrac{3^x-9}{x^2-4}$: характер разрыва в $x=-2$`,R`2 рода (бесконечный)`,[R`Устранимый`,R`Скачок`,R`Нет разрыва`],R`Числитель $\ne0$, знаменатель $\to0$.`],
[R`$y=e^{1/(x(x-1))}$ при $x\to0+$`,R`$y\to0$`,[R`$y\to+\infty$`,R`$y\to1$`,R`$y\to e$`],R`$x(x-1)\to0^-$, показатель $\to-\infty$.`],
[R`$y=e^{1/(x(x-1))}$ при $x\to0-$`,R`$y\to+\infty$`,[R`$y\to0$`,R`$y\to1$`,R`$y\to-\infty$`],R`$x(x-1)\to0^+$, показатель $\to+\infty$.`],
[R`$y=x+\operatorname{arcctg}5x$: точки экстремума`,R`$x=\pm\frac25$`,[R`$x=\pm\frac15$`,R`$x=0$`,R`$x=\pm5$`],R`$y'=\frac{25x^2-4}{1+25x^2}$.`]];
const PR=[
["Теорема Ферма (максимум)",[R`Пусть $x_0$ — локальный максимум: $f(x)\le f(x_0)$ рядом`,R`При $\Delta x\gt0$: $\frac{\Delta y}{\Delta x}\le0$, значит $f'(x_0)\le0$`,R`При $\Delta x\lt0$: $\frac{\Delta y}{\Delta x}\ge0$, значит $f'(x_0)\ge0$`,R`Следовательно, $f'(x_0)=0$`]],
["Теорема Ролля",[R`По Вейерштрассу $f$ достигает $m$ и $M$`,R`Если $m=M$, то $f\equiv$ const и $f'=0$ всюду`,R`Иначе одно из значений достигается во внутренней точке $c$ (ведь $f(a)=f(b)$)`,R`$c$ — локальный экстремум, по Ферма $f'(c)=0$`]],
["Теорема Лагранжа",[R`Строим $F(x)=f(x)-f(a)-\frac{f(b)-f(a)}{b-a}(x-a)$`,R`$F$ непрерывна на $[a,b]$, дифф. на $(a,b)$, $F(a)=F(b)=0$`,R`По теореме Ролля $\exists c$: $F'(c)=0$`,R`$f'(c)-\frac{f(b)-f(a)}{b-a}=0$ — это и требовалось`]],
["Теорема Коши",[R`$g(b)\ne g(a)$, иначе по Ролля $g'(c)=0$`,R`Строим $F=f-f(a)-\lambda(g-g(a))$, $\lambda=\frac{f(b)-f(a)}{g(b)-g(a)}$`,R`$F(a)=F(b)=0$, по Ролля $F'(c)=0$`,R`$f'(c)-\lambda g'(c)=0\Rightarrow\frac{f'(c)}{g'(c)}=\lambda$`]],
["Правило Лопиталя ($0/0$)",[R`Доопределяем $f(x_0)=g(x_0)=0$ — функции непрерывны`,R`На $[x_0,x]$ применяем теорему Коши`,R`$\frac{f(x)}{g(x)}=\frac{f'(c)}{g'(c)}$, $c\in(x_0,x)$`,R`При $x\to x_0$ также $c\to x_0$, получаем $\lim\frac{f'}{g'}$`]],
["Дифференцируемость ⇒ непрерывность",[R`$\Delta y=f'(x_0)\Delta x+o(\Delta x)$`,R`При $\Delta x\to0$ оба слагаемых стремятся к 0`,R`$\lim\Delta y=0$ — это определение непрерывности`]],
["Единственность предела",[R`Допустим $x_n\to a$ и $x_n\to b$, $a\ne b$`,R`Берём $\varepsilon=\frac{|a-b|}2$`,R`При $n\ge\max(N_1,N_2)$: $|a-b|\le|a-x_n|+|x_n-b|\lt2\varepsilon$`,R`Получили $|a-b|\lt|a-b|$ — противоречие`]],
["2-й признак экстремума",[R`$f''(x_0)=\lim\frac{f'(x)-f'(x_0)}{x-x_0}=\lim\frac{f'(x)}{x-x_0}\gt0$`,R`В проколотой окрестности $f'$ и $x-x_0$ одного знака`,R`Значит $f'\lt0$ слева и $f'\gt0$ справа от $x_0$`,R`По 1-му признаку $x_0$ — минимум`]],
["Производная произведения",[R`$\Delta(uv)=\Delta u\cdot v(x+\Delta x)+u(x)\Delta v$`,R`Делим на $\Delta x$`,R`$\Delta x\to0$, $v(x+\Delta x)\to v(x)$ (непрерывность $v$)`,R`$(uv)'=u'v+uv'$`]],
["Ограниченность сходящейся последовательности",[R`Берём $\varepsilon=1$: при $n\ge N$ $|x_n-a|\lt1$`,R`Отсюда $|x_n|\lt|a|+1$ при $n\ge N$`,R`$|x_n|\le\max(|x_1|,\dots,|x_N|,|a|+1)$ для всех $n$`]],
["1-й замечательный предел",[R`Сравниваем площади: $\triangle OAB\lt$ сектор $\lt\triangle OAC$`,R`$\frac12\sin x\lt\frac12x\lt\frac12\operatorname{tg}x$`,R`Делим: $\cos x\lt\frac{\sin x}x\lt1$`,R`$\cos x\to1$, по теореме о промежуточной функции предел $=1$`]]];


/* ===== ДОПОЛНЕНИЯ: полное покрытие темы ===== */
function addX(g,idp,rows,pre){rows.forEach((r,i)=>CARDS.push({id:idp+i,g,f:r[0],b:r[1],pre:pre||''}))}
addX('thm','t2_',[
["Локальная ограниченность функции, имеющей предел",R`$\lim f=a$ (конечный) ⇒ $f$ ограничена в некоторой проколотой окрестности точки`],
["Предел произведения",R`$\lim f=a$, $\lim g=b$ ⇒ $\lim fg=ab$`],
["Предел сложной функции",R`$g\to u_0$ ($g\ne u_0$), $f(u)\to A$ при $u\to u_0$ ⇒ $\lim f(g(x))=A$`],
["Связь функции, предела и б.м.",R`$\lim f=a\iff f=a+\varphi$, где $\varphi$ — б.м.`],
["Произведение б.м. на ограниченную",R`б.м. $\times$ ограниченная = б.м.`],
["Связь б.б. и б.м.",R`$f\to\infty\Rightarrow\frac1f\to0$; $\alpha\to0,\ \alpha\ne0\Rightarrow\frac1\alpha\to\infty$`],
["Замена на эквивалентные под знаком предела",R`$\alpha\sim\alpha_1$, $\beta\sim\beta_1$ ⇒ $\lim\frac\alpha\beta=\lim\frac{\alpha_1}{\beta_1}$`],
["Условие эквивалентности б.м.",R`$\alpha\sim\beta\iff\alpha-\beta=o(\alpha)$, т.е. $\alpha=\beta+o(\beta)$`],
["Сумма б.м. разных порядков",R`Сумма эквивалентна слагаемому наименьшего порядка малости`],
["Непрерывность суммы, произведения, частного",R`$f,g$ непрерывны в $x_0$ ⇒ $f\pm g$, $fg$, $\frac fg$ ($g(x_0)\ne0$) непрерывны в $x_0$`],
["Непрерывность сложной функции",R`$g$ непрерывна в $x_0$, $f$ непрерывна в $g(x_0)$ ⇒ $f\circ g$ непрерывна в $x_0$`],
["Сохранение знака непрерывной функции",R`$f$ непрерывна в $x_0$, $f(x_0)\gt0$ ⇒ $f\gt0$ в окрестности $x_0$`],
["Непрерывность элементарных функций",R`Все элементарные функции непрерывны на области определения`],
["Теорема Больцано–Коши о промежуточном значении",R`$f\in C[a,b]$ принимает все значения между $f(a)$ и $f(b)$`],
["Критерий дифференцируемости",R`$f$ дифференцируема в $x_0\iff\exists f'(x_0)$ (конечная); $\Delta y=f'(x_0)\Delta x+o(\Delta x)$`],
["Инвариантность формы 1-го дифференциала",R`$dy=f'(u)\,du$ и для независимой $u$, и для $u=g(x)$`],
["Сравнение роста функций при $x\\to+\\infty$",R`$\ln x\ll x^\alpha\ll a^x$ ($\alpha\gt0$, $a\gt1$)`],
["Формула Тейлора с остатком Пеано",R`$f(x)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+o\big((x-x_0)^n\big)$`],
["Условие неубывания",R`$f$ дифф. на $I$: не убывает $\iff f'\ge0$ на $I$`],
["Условие невозрастания",R`$f$ дифф. на $I$: не возрастает $\iff f'\le0$ на $I$`],
["Достаточное условие возрастания",R`$f'\gt0$ на $I$ ⇒ $f$ возрастает на $I$`],
["Достаточное условие убывания",R`$f'\lt0$ на $I$ ⇒ $f$ убывает на $I$`]]);

/* ---- ещё пределы (по Тейлору/Лопиталю) ---- */
const LIM2=[
[R`$\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^3}$`,R`$\frac16$`,[R`$\frac13$`,R`$0$`,R`$\frac12$`],R`$\sin x=x-\frac{x^3}6+o(x^3)$.`],
[R`$\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$`,R`$\frac12$`,[R`$1$`,R`$0$`,R`$\frac16$`],R`$e^x=1+x+\frac{x^2}2+o(x^2)$.`],
[R`$\displaystyle\lim_{x\to0}\frac{\operatorname{tg}x-x}{x^3}$`,R`$\frac13$`,[R`$\frac16$`,R`$\frac12$`,R`$0$`],R`$\operatorname{tg}x=x+\frac{x^3}3+o(x^3)$.`],
[R`$\displaystyle\lim_{x\to0}\frac{\operatorname{arctg}x-x}{x^3}$`,R`$-\frac13$`,[R`$\frac13$`,R`$-\frac16$`,R`$0$`],R`$\operatorname{arctg}x=x-\frac{x^3}3+o(x^3)$.`],
[R`$\displaystyle\lim_{x\to0}\frac{\sin x-x\cos x}{x^3}$`,R`$\frac13$`,[R`$\frac16$`,R`$\frac12$`,R`$-\frac13$`],R`$x-\frac{x^3}6-x+\frac{x^3}2=\frac{x^3}3$.`],
[R`$\displaystyle\lim_{x\to0}\frac{e^x-e^{-x}-2x}{x^3}$`,R`$\frac13$`,[R`$\frac16$`,R`$\frac23$`,R`$0$`],R`$e^x-e^{-x}=2x+\frac{x^3}3+\dots$`],
[R`$\displaystyle\lim_{x\to0}\frac{\cos x-1+\frac{x^2}2}{x^4}$`,R`$\frac1{24}$`,[R`$\frac1{12}$`,R`$\frac12$`,R`$0$`],R`$\cos x=1-\frac{x^2}2+\frac{x^4}{24}-\dots$`],
[R`$\displaystyle\lim_{x\to0}\frac{1-\cos x}{x\sin x}$`,R`$\frac12$`,[R`$1$`,R`$0$`,R`$2$`],R`$1-\cos x\sim\frac{x^2}2$, $x\sin x\sim x^2$.`],
[R`$\displaystyle\lim_{x\to0}\frac{\sin 5x}{\sin 2x}$`,R`$\frac52$`,[R`$\frac25$`,R`$10$`,R`$1$`],R`Эквивалентные: $\frac{5x}{2x}$.`],
[R`$\displaystyle\lim_{x\to\infty}\left(1+\frac3x\right)^{2x}$`,R`$e^6$`,[R`$e^{3/2}$`,R`$e^5$`,R`$e^{2/3}$`],R`$\left(1+\frac3x\right)^{x/3\cdot6}\to e^6$.`],
[R`$\displaystyle\lim_{x\to0}(1+\sin x)^{1/x}$`,R`$e$`,[R`$1$`,R`$0$`,R`$e^{-1}$`],R`$(1+\sin x)^{1/\sin x\cdot\sin x/x}\to e^1$.`],
[R`$\displaystyle\lim_{x\to+\infty}\frac{\ln x}{\sqrt x}$`,R`$0$`,[R`$1$`,R`$+\infty$`,R`$\frac12$`],R`Степенная растёт быстрее логарифма (Лопиталь).`],
[R`$\displaystyle\lim_{x\to+\infty}\frac{x^{10}}{e^x}$`,R`$0$`,[R`$+\infty$`,R`$1$`,R`$10$`],R`Показательная быстрее степенной.`],
[R`$\displaystyle\lim_{x\to0+}x\ln x$`,R`$0$`,[R`$-\infty$`,R`$1$`,R`$-1$`],R`$\frac{\ln x}{1/x}$ — Лопиталь: $\frac{1/x}{-1/x^2}=-x\to0$.`],
[R`$\displaystyle\lim_{x\to0}\frac{\sqrt{1+x}-1}{x}$`,R`$\frac12$`,[R`$1$`,R`$2$`,R`$0$`],R`$\sqrt{1+x}-1\sim\frac x2$.`]];

/* ---- ещё производные ---- */
const DT2=[
[R`$y=x^x$`,R`$x^x(\ln x+1)$`,[R`$x\cdot x^{x-1}$`,R`$x^x\ln x$`,R`$x^x(\ln x-1)$`],R`Логарифмическое: $\ln y=x\ln x$, $\frac{y'}y=\ln x+1$.`],
[R`$y=x^{\sin x}$`,R`$x^{\sin x}\left(\cos x\ln x+\dfrac{\sin x}x\right)$`,[R`$\sin x\cdot x^{\sin x-1}$`,R`$x^{\sin x}\cos x\ln x$`,R`$x^{\sin x}\left(\cos x\ln x-\dfrac{\sin x}x\right)$`],R`$\ln y=\sin x\ln x$.`],
[R`$y=\operatorname{arcsin}2x$`,R`$\dfrac2{\sqrt{1-4x^2}}$`,[R`$\dfrac1{\sqrt{1-4x^2}}$`,R`$\dfrac2{\sqrt{1-2x^2}}$`,R`$\dfrac{2}{1+4x^2}$`],R`$(\arcsin u)'=\frac{u'}{\sqrt{1-u^2}}$.`],
[R`$y=x\operatorname{arctg}x-\tfrac12\ln(1+x^2)$`,R`$\operatorname{arctg}x$`,[R`$\dfrac{x}{1+x^2}$`,R`$\operatorname{arctg}x+\dfrac{x}{1+x^2}$`,R`$\dfrac1{1+x^2}$`],R`$\operatorname{arctg}x+\frac x{1+x^2}-\frac x{1+x^2}$.`],
[R`$y=\ln\operatorname{tg}\dfrac x2$`,R`$\dfrac1{\sin x}$`,[R`$\dfrac1{\cos x}$`,R`$\dfrac{1}{\operatorname{tg}\frac x2}$`,R`$\operatorname{ctg}x$`],R`$\frac{1}{\operatorname{tg}(x/2)}\cdot\frac1{2\cos^2(x/2)}=\frac1{2\sin\frac x2\cos\frac x2}$.`],
[R`$y=e^x\sin x$`,R`$e^x(\sin x+\cos x)$`,[R`$e^x\cos x$`,R`$e^x(\sin x-\cos x)$`,R`$e^x\sin x\cos x$`],R`$(uv)'=u'v+uv'$.`],
[R`$y=\dfrac{\ln x}{x}$`,R`$\dfrac{1-\ln x}{x^2}$`,[R`$\dfrac{1+\ln x}{x^2}$`,R`$\dfrac{\ln x-1}{x^2}$`,R`$\dfrac1{x^2}$`],R`$\frac{\frac1x\cdot x-\ln x}{x^2}$.`],
[R`Обратная: $y=x+e^x$. Найти $x'_y$`,R`$\dfrac1{1+e^x}$`,[R`$1+e^x$`,R`$\dfrac1{1+e^{y}}$`,R`$\dfrac{1}{e^x}$`],R`$x'_y=\frac1{y'_x}$.`],
[R`$y=\sqrt[3]{x^2}$`,R`$\dfrac2{3\sqrt[3]x}$`,[R`$\dfrac32\sqrt[3]{x}$`,R`$\dfrac2{3\sqrt[3]{x^2}}$`,R`$\dfrac{2}{3}x^{2/3}$`],R`$(x^{2/3})'=\frac23x^{-1/3}$.`],
[R`$y=\ln\left(x+\sqrt{x^2+1}\right)$`,R`$\dfrac1{\sqrt{x^2+1}}$`,[R`$\dfrac1{x+\sqrt{x^2+1}}$`,R`$\dfrac{x}{\sqrt{x^2+1}}$`,R`$\dfrac{2x}{\sqrt{x^2+1}}$`],R`$\frac{1+\frac x{\sqrt{x^2+1}}}{x+\sqrt{x^2+1}}=\frac1{\sqrt{x^2+1}}$.`]];

/* ---- разрывы ---- */
const DISC=[
[R`$f=\dfrac{x^2-9}{x-3}$, $x=3$`,R`Устранимый`,[R`2 рода`,R`Скачок`,R`Нет разрыва`],R`$f=x+3\to6$ при $x\to3$, значение не определено.`],
[R`$f=\dfrac1{x-2}$, $x=2$`,R`2 рода`,[R`Устранимый`,R`Скачок`,R`Нет разрыва`],R`$f\to\mp\infty$ слева/справа.`],
[R`$f=\dfrac{|x|}{x}$, $x=0$`,R`Скачок (1 рода)`,[R`Устранимый`,R`2 рода`,R`Нет разрыва`],R`Слева $-1$, справа $+1$.`],
[R`$f=e^{1/x}$, $x=0$`,R`2 рода`,[R`Устранимый`,R`Скачок`,R`Нет разрыва`],R`Справа $+\infty$, слева $0$.`],
[R`$f=\dfrac{\sin x}{x}$, $x=0$`,R`Устранимый`,[R`2 рода`,R`Скачок`,R`Нет разрыва`],R`$\lim=1$, а $f(0)$ не определено.`],
[R`$f=\operatorname{arctg}\dfrac1x$, $x=0$`,R`Скачок, величина $\pi$`,[R`Устранимый`,R`2 рода`,R`Скачок, величина $\frac\pi2$`],R`Слева $-\frac\pi2$, справа $\frac\pi2$, скачок $=\pi$.`],
[R`$f=2^{1/(x-1)}$ при $x\to1+0$`,R`$+\infty$`,[R`$0$`,R`$1$`,R`$2$`],R`Показатель $\to+\infty$.`],
[R`$f=2^{1/(x-1)}$ при $x\to1-0$`,R`$0$`,[R`$+\infty$`,R`$1$`,R`$-\infty$`],R`Показатель $\to-\infty$.`],
[R`$f=\dfrac{\ln(1+x)}{x}$, $x=0$`,R`Устранимый (предел 1)`,[R`2 рода`,R`Скачок`,R`Предел 0`],R`$\ln(1+x)\sim x$.`],
[R`$f=\operatorname{sgn}x$ в точке $x=0$: разрыв`,R`1 рода, скачок 2`,[R`Устранимый`,R`2 рода`,R`Нет разрыва`],R`Слева $-1$, справа $1$.`],
[R`Классификация: оба односторонних предела конечны и различны`,R`1 рода, скачок`,[R`Устранимый`,R`2 рода`,R`Непрерывна`],R`Устранимый — пределы равны; 2 рода — хотя бы один бесконечен/не существует.`],
[R`$f=\dfrac{x}{x^2-4}$: вертикальные асимптоты`,R`$x=\pm2$`,[R`$x=0$`,R`$x=2$ только`,R`$x=\pm4$`],R`Знаменатель $=0$, числитель $\ne0$.`]];

/* ---- исследования для экзамена ---- */
const FUN=[
[R`$y=e^{x-x^3/3}$`,R`<p>$D=\mathbb R$, $y\gt0$, $y(0)=1$. Асимптота $y=0$ при $x\to+\infty$; при $-\infty$ $y\to+\infty$, наклонной нет.</p><p>$y'=(1-x^2)e^{\cdots}$: min $x=-1$ ($e^{-2/3}$), max $x=1$ ($e^{2/3}$).</p><p>$y''=(x^4-2x^2-2x+1)e^{\cdots}$: перегибы $x\approx0{,}37$ и $1{,}68$.</p>`],
[R`$y=x^3+3x^2-4$`,R`<p>$y=(x+2)^2(x-1)$, нули $-2$ (касание), $1$. Асимптот нет.</p><p>$y'=3x(x+2)$: max $(-2;0)$, min $(0;-4)$. $y''=6x+6$: перегиб $(-1;-2)$.</p>`],
[R`$y=x^2e^{1-x}$`,R`<p>$y\ge0$, нуль $x=0$. $y=0$ — асимптота при $+\infty$.</p><p>$y'=x(2-x)e^{1-x}$: min $(0;0)$, max $(2;\frac4e)$. $y''=(x^2-4x+2)e^{1-x}$: перегибы $x=2\pm\sqrt2$.</p>`],
[R`$y=x+\operatorname{arcctg}5x$`,R`<p>Асимптоты: $y=x$ ($+\infty$), $y=x+\pi$ ($-\infty$).</p><p>$y'=\frac{25x^2-4}{1+25x^2}$: max $x=-\frac25$, min $x=\frac25$. $y''=\frac{250x}{(1+25x^2)^2}$: перегиб $(0;\frac\pi2)$.</p>`],
[R`$y=\dfrac x{(2x+2)^2}$`,R`<p>$x\ne-1$; вертикальная $x=-1$ ($y\to-\infty$ с обеих сторон), горизонтальная $y=0$.</p><p>$y'=\frac{1-x}{4(x+1)^3}$: max $(1;\frac1{16})$. $y''=\frac{x-2}{2(x+1)^4}$: перегиб $(2;\frac1{18})$.</p>`],
[R`$y=(x^2-1)e^{1-x^2}$`,R`<p>Чётная; нули $\pm1$; $y=0$ — асимптота.</p><p>$y'=2x(2-x^2)e^{1-x^2}$: min $(0;-e)$, max $(\pm\sqrt2;\frac1e)$. $y''=2(2x^4-7x^2+2)e^{1-x^2}$: 4 перегиба.</p>`],
[R`$y=x\,e^{1-x^2}$`,R`<p>Нечётная; $y=0$ — асимптота.</p><p>$y'=(1-2x^2)e^{1-x^2}$: max $x=\frac1{\sqrt2}$, min $x=-\frac1{\sqrt2}$. $y''=2x(2x^2-3)e^{1-x^2}$: перегибы $0,\pm\sqrt{3/2}$.</p>`],
[R`$y=\dfrac{x^3-4x}{x^2+2x+1}$`,R`<p>Вертикальная $x=-1$ ($+\infty$ с обеих сторон); наклонная $y=x-2$.</p><p>$y'=\frac{x^3+3x^2+4x-4}{(x+1)^3}$: min $x\approx0{,}63$. $y''=\frac{2(8-x)}{(x+1)^4}$: перегиб $x=8$.</p>`],
[R`$y=x^3\ln x$`,R`<p>$D=(0,+\infty)$; $\lim_{0+}y=0$, асимптот нет.</p><p>$y'=x^2(3\ln x+1)$: min $x=e^{-1/3}$. $y''=x(6\ln x+5)$: перегиб $x=e^{-5/6}$.</p>`],
[R`$y=\dfrac x3-\operatorname{arcctg}3x$`,R`<p>Наклонные: $y=\frac x3$ ($+\infty$), $y=\frac x3-\pi$ ($-\infty$).</p><p>$y'=\frac13+\frac3{1+9x^2}\gt0$ — возрастает. $y''=-\frac{54x}{(1+9x^2)^2}$: перегиб $(0;-\frac\pi2)$.</p>`],
[R`$y=\dfrac{4x^2-4}{x^2+3}$`,R`<p>Чётная, горизонтальная $y=4$. Нули $\pm1$.</p><p>$y'=\frac{32x}{(x^2+3)^2}$: min $(0;-\frac43)$. $y''=\frac{96(1-x^2)}{(x^2+3)^3}$: перегибы $\pm1$.</p>`],
[R`$y=e^{-x^2+x+1}$`,R`<p>$y\gt0$, асимптота $y=0$ (обе стороны).</p><p>$y'=(1-2x)e^{\cdots}$: max $x=\frac12$. $y''=(4x^2-4x-1)e^{\cdots}$: перегибы $x=\frac{1\pm\sqrt2}2$.</p>`],
[R`$y=x^2e^{-x}$`,R`<p>$y\ge0$, $y=0$ при $+\infty$.</p><p>$y'=x(2-x)e^{-x}$: min $(0;0)$, max $(2;4e^{-2})$. $y''=(x^2-4x+2)e^{-x}$: перегибы $2\pm\sqrt2$.</p>`],
[R`$y=\dfrac{x^2}{x-1}$`,R`<p>Вертикальная $x=1$; наклонная $y=x+1$ ($\frac{x^2}{x-1}=x+1+\frac1{x-1}$).</p><p>$y'=\frac{x(x-2)}{(x-1)^2}$: max $(0;0)$, min $(2;4)$. $y''=\frac2{(x-1)^3}$ — перегибов нет.</p>`]];

/* ---- доказательства (ещё) ---- */
PR.push(
["Локальная ограниченность функции, имеющей предел",[R`Пусть $\lim f=a$; берём $\varepsilon=1$`,R`Найдётся $\delta$: при $0\lt|x-x_0|\lt\delta$ $|f(x)-a|\lt1$`,R`$|f|\le|f-a|+|a|\lt1+|a|$`,R`Значит $f$ ограничена в проколотой окрестности`]],
["Сохранение знака предела",[R`Пусть $\lim f=a\gt0$; берём $\varepsilon=\frac a2$`,R`Найдётся $\delta$: $|f(x)-a|\lt\frac a2$`,R`Тогда $f(x)\gt a-\frac a2=\frac a2$`,R`Итак, $f\gt0$ в проколотой окрестности`]],
["Предельный переход в неравенстве",[R`От противного: пусть $a\lt b$`,R`Берём $\varepsilon=\frac{b-a}2$`,R`Тогда вблизи $x_0$: $f\lt a+\varepsilon=b-\varepsilon\lt g$`,R`Это противоречит условию $f\ge g$`]],
["Теорема о промежуточной функции",[R`Для $\varepsilon$ находим $\delta$, общую для $f$ и $g$`,R`$a-\varepsilon\lt f(x)$ и $g(x)\lt a+\varepsilon$`,R`$a-\varepsilon\lt f\le h\le g\lt a+\varepsilon$`,R`То есть $|h-a|\lt\varepsilon$, $\lim h=a$`]],
["Предел произведения",[R`Пишем $f=a+\alpha$, $g=b+\beta$, $\alpha,\beta\to0$`,R`$fg-ab=a\beta+b\alpha+\alpha\beta$`,R`Каждое слагаемое — б.м., их сумма — б.м.`,R`Значит $fg\to ab$`]],
["Связь функции, предела и б.м.",[R`(⇒) Положим $\varphi=f-a$`,R`Из определения предела $|\varphi|\lt\varepsilon$, т.е. $\varphi\to0$`,R`(⇐) Если $f-a=\varphi\to0$, то $|f-a|\lt\varepsilon$ вблизи $x_0$`,R`Это и есть $\lim f=a$`]],
["Произведение б.м. на ограниченную",[R`Пусть $|f|\le M$ в окрестности $x_0$`,R`Для $\varepsilon$ берём $\delta$: $|\alpha|\lt\frac\varepsilon M$`,R`$|\alpha f|\lt M\cdot\frac\varepsilon M=\varepsilon$`]],
["Связь б.б. и б.м.",[R`Пусть $f\to\infty$; для $\varepsilon$ берём $E=\frac1\varepsilon$`,R`Найдётся $\delta$: $|f|\gt E$`,R`Тогда $\left|\frac1f\right|\lt\varepsilon$, т.е. $\frac1f\to0$`]],
["Замена на эквивалентные под знаком предела",[R`Пишем $\frac\alpha\beta=\frac\alpha{\alpha_1}\cdot\frac{\alpha_1}{\beta_1}\cdot\frac{\beta_1}\beta$`,R`Первый и третий множители $\to1$`,R`Средний имеет предел`,R`По теореме о произведении $\lim\frac\alpha\beta=\lim\frac{\alpha_1}{\beta_1}$`]],
["$\\alpha\\sim\\beta\\iff\\alpha-\\beta=o(\\alpha)$",[R`(⇒) $\frac{\alpha-\beta}\alpha=1-\frac\beta\alpha\to0$`,R`Значит $\alpha-\beta=o(\alpha)$`,R`(⇐) $\frac\beta\alpha=1-\frac{\alpha-\beta}\alpha\to1$`,R`То есть $\alpha\sim\beta$`]],
["Сумма б.м. разных порядков",[R`Пусть $\alpha_1$ — наименьшего порядка: $\alpha_k=o(\alpha_1)$`,R`$\frac{\alpha_1+\dots+\alpha_n}{\alpha_1}=1+\frac{\alpha_2}{\alpha_1}+\dots$`,R`Все дроби, кроме первой, $\to0$`,R`Значит сумма $\sim\alpha_1$`]],
["Непрерывность сложной функции",[R`Для $\varepsilon$ берём $\sigma$ из непрерывности $f$ в $u_0$`,R`Для $\sigma$ берём $\delta$ из непрерывности $g$ в $x_0$`,R`$|x-x_0|\lt\delta\Rightarrow|g(x)-u_0|\lt\sigma$`,R`Тогда $|f(g(x))-f(g(x_0))|\lt\varepsilon$`]],
["Непрерывность $\\sin x$",[R`$|\sin(x_0+\Delta x)-\sin x_0|=2\left|\sin\frac{\Delta x}2\cos\left(x_0+\frac{\Delta x}2\right)\right|$`,R`$|\cos|\le1$ и $|\sin t|\le|t|$`,R`Получаем оценку $\le|\Delta x|$`,R`Поэтому $\Delta y\to0$ при $\Delta x\to0$`]],
["Наклонная асимптота",[R`(⇒) $f-kx-b=\alpha(x)\to0$`,R`$\frac fx=k+\frac bx+\frac\alpha x\to k$`,R`$b=\lim(f-kx)$`,R`(⇐) Из существования $k,b$: $f-kx-b\to0$ — расстояние до прямой стремится к 0`]],
["Дифференцируемость ⇔ существование производной",[R`(⇒) $\frac{\Delta y}{\Delta x}=A+\frac{o(\Delta x)}{\Delta x}\to A$`,R`Значит $f'(x_0)=A$`,R`(⇐) $\frac{\Delta y}{\Delta x}=f'(x_0)+\alpha$, $\alpha\to0$`,R`$\Delta y=f'(x_0)\Delta x+o(\Delta x)$`]],
["Производная частного",[R`$\Delta\frac uv=\frac{u+\Delta u}{v+\Delta v}-\frac uv$`,R`$=\frac{\Delta u\,v-u\,\Delta v}{v(v+\Delta v)}$`,R`Делим на $\Delta x$ и $\Delta x\to0$`,R`$\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$`]],
["Производная сложной функции",[R`$\Delta y=f'(u_0)\Delta u+\alpha\Delta u$, $\alpha\to0$`,R`Делим на $\Delta x$`,R`При $\Delta x\to0$: $\Delta u\to0$, $\alpha\to0$`,R`$y'_x=f'(u_0)g'(x_0)$`]],
["Производная обратной функции",[R`$\frac{\Delta x}{\Delta y}=\frac1{\Delta y/\Delta x}$`,R`При $\Delta y\to0$ также $\Delta x\to0$ (непрерывность обратной)`,R`$\frac{\Delta y}{\Delta x}\to f'(x_0)\ne0$`,R`$g'(y_0)=\frac1{f'(x_0)}$`]],
["Инвариантность формы 1-го дифференциала",[R`Если $u$ независима: $dy=f'(u)du$ по определению`,R`Если $u=g(x)$: $dy=y'_xdx=f'(u)g'(x)dx$`,R`Но $du=g'(x)dx$`,R`Значит $dy=f'(u)du$ и в этом случае`]],
["Условие неубывания",[R`(⇒) При $\Delta x\gt0$ $\Delta y\ge0$`,R`$\frac{\Delta y}{\Delta x}\ge0$, в пределе $f'\ge0$`,R`(⇐) $x_1\lt x_2$: по Лагранжу $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$`,R`Правая часть $\ge0$, значит $f$ не убывает`]],
["Достаточное условие возрастания",[R`Пусть $x_1\lt x_2$`,R`По Лагранжу $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$`,R`$f'(c)\gt0$ и $x_2-x_1\gt0$`,R`Значит $f(x_2)\gt f(x_1)$ — функция возрастает`]],
["1-й признак экстремума (максимум)",[R`Пусть $f'\gt0$ слева и $f'\lt0$ справа от $x_0$`,R`Слева $f$ возрастает: $f(x)\lt f(x_0)$`,R`Справа $f$ убывает: $f(x)\lt f(x_0)$`,R`Значит $x_0$ — строгий максимум`]],
["Достаточное условие выпуклости",[R`Тейлор–Лагранж: $f(x)=f(x_0)+f'(x_0)(x-x_0)+\frac{f''(c)}2(x-x_0)^2$`,R`При $f''\gt0$ последнее слагаемое $\gt0$`,R`$f(x)\gt f(x_0)+f'(x_0)(x-x_0)$`,R`График выше касательной — выпуклость вниз`]],
["Необходимое условие перегиба",[R`В точке перегиба $f''$ меняет знак`,R`Значит $f'$ имеет в $x_0$ локальный экстремум`,R`По теореме Ферма для $f'$: $(f')'(x_0)=0$`,R`То есть $f''(x_0)=0$`]],
["Рост $\\ln x$ и $x^\\alpha$",[R`Берём $\frac{\ln x}{x^\alpha}$ — неопределённость $\frac\infty\infty$`,R`Лопиталь: $\frac{1/x}{\alpha x^{\alpha-1}}$`,R`$=\frac1{\alpha x^\alpha}$`,R`При $x\to+\infty$ это $\to0$, значит $\ln x\ll x^\alpha$`]],
["Формула Тейлора в форме Пеано",[R`$R_n=f-T_n$, $R_n^{(k)}(x_0)=0$ при $k\le n$`,R`Лопиталь $n-1$ раз к $\frac{R_n}{(x-x_0)^n}$`,R`Получаем $\frac{R_n^{(n-1)}(x)}{n!(x-x_0)}$`,R`Это $\to\frac{R_n^{(n)}(x_0)}{n!}=0$, т.е. $R_n=o((x-x_0)^n)$`]],
["Формула Тейлора в форме Лагранжа",[R`Берём $\varphi(t)=f(x)-\sum\frac{f^{(k)}(t)}{k!}(x-t)^k$ и $\psi(t)=(x-t)^{n+1}$`,R`$\varphi(x)=\psi(x)=0$, $\varphi'(t)=-\frac{f^{(n+1)}(t)}{n!}(x-t)^n$`,R`Применяем теорему Коши на $[x_0,x]$`,R`Получаем $R_n=\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$`]]
);

/* ===== ГЕНЕРАТОРЫ (любые числа) ===== */
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function fr(n,d){if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;if(d===1)return String(n);return(n<0?'-':'')+'\\frac{'+Math.abs(n)+'}{'+d+'}'}
const T=s=>'$'+s+'$';
const cf=c=>c===1?'':String(c);
function lineEq(k,m){return 'y='+cf(k)+'x'+(m>0?'+'+m:m<0?String(m):'')}
function gen(fn,sol){return{id:'g_'+fn.name,make(){const r=fn();const ans=r.a;const seen=new Set([ans]);const wr=[];
  for(const w of [...r.w,'0','1','-1','\\infty','-\\infty','2','\\frac12']){if(!seen.has(w)){seen.add(w);wr.push(w)}if(wr.length>=3)break}
  const opts=shuf([ans,...wr.slice(0,3)].map(T));
  return{t:'mc',q:r.q,opts,ai:opts.indexOf(T(ans)),ex:'Правильно: '+T(ans)+'<br>'+(r.e||''),sol:r.e||''}}}}
const trg=['\\sin','\\operatorname{tg}','\\arcsin','\\operatorname{arctg}'];
function gl1(){let p=ri(2,7),q=ri(2,7);while(p===q)q=ri(2,7);const f=pick(trg),g=pick(trg);
  return{q:T(`\\lim_{x\\to0}\\dfrac{${f}\\,${p}x}{${g}\\,${q}x}`),a:fr(p,q),w:[fr(q,p),String(p*q),fr(p,q*q)],e:'Эквивалентные: числитель $\\sim '+p+'x$, знаменатель $\\sim '+q+'x$.'}}
function gl2(){let p=ri(2,7),q=ri(2,7);while(p===q)q=ri(2,7);
  return{q:T(`\\lim_{x\\to0}\\dfrac{e^{${p}x}-1}{\\ln(1+${q}x)}`),a:fr(p,q),w:[fr(q,p),String(p-q),fr(p+q,2)],e:'$e^{u}-1\\sim u$, $\\ln(1+u)\\sim u$.'}}
function gl3(){const a=pick([2,3,5,7,10]);const p=ri(1,6),q=ri(2,6),g=gcd(p,q),n=p/g,d=q/g;
  const mk=(n,d)=>(d>1?`\\frac{${n===1?'':n}\\ln ${a}}{${d}}`:`${n===1?'':n}\\ln ${a}`);
  return{q:T(`\\lim_{x\\to0}\\dfrac{${a}^{${cf(p)}x}-1}{${q}x}`),a:mk(n,d),w:[mk(d,n),fr(p,q),`${p*q}\\ln ${a}`],e:`$a^u-1\\sim u\\ln a$ ⇒ $${p}x\\ln ${a}$ делим на $${q}x$.`}}
function gl4(){const p=ri(2,6),q=ri(1,5);
  return{q:T(`\\lim_{x\\to0}\\dfrac{1-\\cos ${p}x}{${cf(q)}x^2}`),a:fr(p*p,2*q),w:[fr(p,2*q),fr(p*p,q),fr(1,2*q)],e:`$1-\\cos u\\sim\\frac{u^2}2$ ⇒ $\\frac{${p*p}x^2}{2}$.`}}
function gl5(){const p=ri(1,4),q=ri(2,5);
  return{q:T(`\\lim_{x\\to0}(1+${cf(p)}x)^{${q}/x}`),a:`e^{${p*q}}`,w:[`e^{${p+q}}`,`e^{${fr(q,p)}}`,`e^{${q}}`],e:`$(1+u)^{1/u}\\to e$, показатель $\\frac{${q}}{x}=\\frac{${p*q}}{${cf(p)}x}$.`}}
function gl6(){const p=ri(1,5),q=ri(2,5);
  return{q:T(`\\lim_{x\\to\\infty}\\left(1+\\dfrac{${p}}{x}\\right)^{${q}x}`),a:`e^{${p*q}}`,w:[`e^{${p+q}}`,`e^{${fr(p,q)}}`,`e^{${p}}`],e:`$\\left(1+\\frac ax\\right)^{bx}\\to e^{ab}$.`}}
function gl7(){const p=ri(1,9),q=ri(1,9);
  return{q:T(`\\lim_{x\\to+\\infty}\\left(\\sqrt{x^2+${p}x+${q}}-x\\right)`),a:fr(p,2),w:[String(p),fr(p,4),fr(p+q,2)],e:'Сопряжённое: $\\frac{px+q}{\\sqrt{\\cdots}+x}\\to\\frac p2$.'}}
function gl8(){const p=ri(1,9),q=ri(1,9);
  return{q:T(`\\lim_{x\\to-\\infty}\\left(\\sqrt{x^2+${p}x+${q}}+x\\right)`),a:fr(-p,2),w:[fr(p,2),String(-p),'+\\infty'],e:'При $x\\to-\\infty$: $\\sqrt{x^2}=-x$, знаменатель $\\approx-2x$ ⇒ предел $-\\frac p2$.'}}
function gl9(){const a=ri(2,6),b=ri(2,6);const t=ri(0,2);
  if(t===0)return{q:T(`\\lim_{x\\to\\infty}\\dfrac{${a}x^2+3x-1}{${b}x^2+5}`),a:fr(a,b),w:[fr(b,a),'0','\\infty'],e:'Равные степени: отношение старших коэффициентов.'};
  if(t===1)return{q:T(`\\lim_{x\\to\\infty}\\dfrac{${a}x+1}{${b}x^2-x}`),a:'0',w:[fr(a,b),'\\infty','1'],e:'Степень числителя меньше — предел 0.'};
  return{q:T(`\\lim_{x\\to+\\infty}\\dfrac{${a}x^3+x}{${b}x^2+1}`),a:'+\\infty',w:['0',fr(a,b),'-\\infty'],e:'Степень числителя больше — предел бесконечен.'}}
function gl10(){let a=ri(1,8),b=ri(1,8);while(a===b)b=ri(1,8);
  return{q:T(`\\lim_{x\\to${a}}\\dfrac{x^2-${a+b}x+${a*b}}{x-${a}}`),a:String(a-b),w:[String(a+b),String(b-a),String(a*b)],e:`Числитель $=(x-${a})(x-${b})$, сокращаем: $x-${b}\\to${a-b}$.`}}
function gl11(){const s=ri(2,5),a=s*s;
  return{q:T(`\\lim_{x\\to${a}}\\dfrac{\\sqrt x-${s}}{x-${a}}`),a:fr(1,2*s),w:[fr(1,s),fr(1,4*s),fr(1,2*a)],e:`$x-${a}=(\\sqrt x-${s})(\\sqrt x+${s})$, остаётся $\\frac1{2\\cdot${s}}$.`}}
function gl12(){const p=ri(2,5),q=ri(2,5);
  return{q:T(`\\lim_{x\\to0}\\dfrac{\\operatorname{tg}${p}x-\\sin ${p}x}{x^3}`),a:fr(p*p*p,2),w:[fr(p*p*p,6),fr(p*p,2),String(p*p*p)],e:'$\\operatorname{tg}u-\\sin u\\sim\\frac{u^3}2$.'}}
const GEN_LIM=[gl1,gl2,gl3,gl4,gl5,gl6,gl7,gl8,gl9,gl10,gl11,gl12];
/* производные */
function gd1(){const p=ri(2,5),q=ri(1,6),n=ri(3,7);
  return{q:T(`y=(${p}x+${q})^{${n}}`),a:`${n*p}(${p}x+${q})^{${n-1}}`,w:[`${n}(${p}x+${q})^{${n-1}}`,`${n*p}(${p}x+${q})^{${n}}`,`${p}(${p}x+${q})^{${n-1}}`],e:'Цепное правило: $n u^{n-1}u\'$.'}}
function gd2(){const p=ri(2,6);
  return{q:T(`y=e^{${p}x^2}`),a:`${2*p}x\\,e^{${p}x^2}`,w:[`${p}e^{${p}x^2}`,`${2*p}x^2e^{${p}x^2}`,`${2*p}x\\,e^{x^2}`],e:'$(e^u)\'=e^uu\'$, $u\'=2px$.'}}
function gd3(){const p=ri(2,7),q=ri(1,6);
  return{q:T(`y=\\ln(${p}x+${q})`),a:`\\dfrac{${p}}{${p}x+${q}}`,w:[`\\dfrac1{${p}x+${q}}`,`\\dfrac{${p}}{(${p}x+${q})^2}`,`${p}\\ln(${p}x+${q})`],e:'$(\\ln u)\'=\\frac{u\'}u$.'}}
function gd4(){const p=ri(2,6);
  return{q:T(`y=\\operatorname{arctg}${p}x`),a:`\\dfrac{${p}}{1+${p*p}x^2}`,w:[`\\dfrac1{1+${p*p}x^2}`,`\\dfrac{${p}}{1+${p}x^2}`,`\\dfrac{${p}}{1-${p*p}x^2}`],e:'$(\\operatorname{arctg}u)\'=\\frac{u\'}{1+u^2}$.'}}
function gd5(){const a=pick([2,3,5]),p=ri(2,5);
  return{q:T(`y=${a}^{${p}x}`),a:`${p}\\ln ${a}\\cdot${a}^{${p}x}`,w:[`\\ln ${a}\\cdot${a}^{${p}x}`,`${p}\\cdot${a}^{${p}x}`,`${p}x\\cdot${a}^{${p}x-1}`],e:'$(a^u)\'=a^u\\ln a\\cdot u\'$.'}}
function gd6(){const n=ri(2,6);
  return{q:T(`y=\\sin^{${n}}x`),a:`${n}\\sin^{${n-1}}x\\cos x`,w:[`${n}\\sin^{${n-1}}x`,`${n}\\cos^{${n-1}}x`,`\\sin^{${n}}x\\cos x`],e:'Цепное правило.'}}
function gd7(){const p=ri(2,5),q=ri(1,6);
  return{q:T(`y=\\sqrt{${p}x^2+${q}}`),a:`\\dfrac{${p}x}{\\sqrt{${p}x^2+${q}}}`,w:[`\\dfrac{${2*p}x}{\\sqrt{${p}x^2+${q}}}`,`\\dfrac1{2\\sqrt{${p}x^2+${q}}}`,`\\dfrac{${p}x}{2\\sqrt{${p}x^2+${q}}}`],e:'$\\frac{u\'}{2\\sqrt u}=\\frac{2px}{2\\sqrt u}$.'}}
function gd8(){const p=ri(2,5),t=ri(0,2);
  if(t===0)return{q:T(`y=e^{${p}x},\\ y''=?`),a:`${p*p}e^{${p}x}`,w:[`${p}e^{${p}x}`,`${p*p}xe^{${p}x}`,`e^{${p}x}`],e:'Каждое дифференцирование даёт множитель $p$.'};
  if(t===1)return{q:T(`y=\\sin ${p}x,\\ y''=?`),a:`-${p*p}\\sin ${p}x`,w:[`${p*p}\\sin ${p}x`,`-${p}\\sin ${p}x`,`-${p*p}\\cos ${p}x`],e:'$y\'=p\\cos px$, $y\'\'=-p^2\\sin px$.'};
  return{q:T(`y=x^{${p+2}},\\ y''=?`),a:`${(p+2)*(p+1)}x^{${p}}`,w:[`${p+2}x^{${p+1}}`,`${(p+2)*(p+1)}x^{${p+1}}`,`${p+1}x^{${p}}`],e:'$n(n-1)x^{n-2}$.'}}
function gd9(){const p=ri(2,5),q=ri(1,4);
  return{q:'Угловой коэффициент касательной к '+T(`y=x^3+${p}x^2`)+' при '+T(`x=${q}`),a:String(3*q*q+2*p*q),w:[String(3*q*q+p*q),String(q*q+2*p*q),String(3*q+2*p)],e:`$y'=3x^2+${2*p}x$ при $x=${q}$.`}}
function gd10(){const n=ri(2,5);
  return{q:T(`y=x^{${n}}e^x`),a:`x^{${n-1}}(${n}+x)e^x`,w:[`${n}x^{${n-1}}e^x`,`x^{${n}}e^x`,`x^{${n-1}}(${n}-x)e^x`],e:'$(uv)\'=u\'v+uv\'$.'}}
function gd11(){const p=ri(2,6);
  return{q:T(`y=\\operatorname{tg}${p}x`),a:`\\dfrac{${p}}{\\cos^2${p}x}`,w:[`\\dfrac1{\\cos^2${p}x}`,`\\dfrac{${p}}{\\sin^2${p}x}`,`-\\dfrac{${p}}{\\cos^2${p}x}`],e:'$(\\operatorname{tg}u)\'=\\frac{u\'}{\\cos^2u}$.'}}
function gd12(){const p=ri(2,7);
  return{q:T(`y=\\dfrac{x}{x+${p}}`),a:`\\dfrac{${p}}{(x+${p})^2}`,w:[`\\dfrac1{(x+${p})^2}`,`\\dfrac{${p}}{x+${p}}`,`-\\dfrac{${p}}{(x+${p})^2}`],e:'$\\frac{(x+p)-x}{(x+p)^2}$.'}}
const GEN_DER=[gd1,gd2,gd3,gd4,gd5,gd6,gd7,gd8,gd9,gd10,gd11,gd12];
/* асимптоты, экстремумы */
function gf1(){const a=ri(1,3),d=ri(1,4),b=ri(-3,5),c=ri(1,5);const m=b-a*d;if(c===d*m)return gf1();
  return{q:T(`y=\\dfrac{${cf(a)}x^2${b===0?'':(b>0?'+':'-')+cf(Math.abs(b))+'x'}+${c}}{x+${d}}`)+': наклонная асимптота',a:lineEq(a,m),w:[lineEq(a,b),lineEq(a,m+2*a*d),lineEq(1,m)],e:`Деление: $\\frac{ax^2+bx+c}{x+d}=ax+(b-ad)+\\dots$ ⇒ $${lineEq(a,m)}$. Вертикальная: $x=-${d}$.`}}
function gf2(){const p=ri(1,4);
  return{q:T(`y=x^3-${3*p*p}x`)+': точка минимума',a:`x=${p}`,w:[`x=${-p}`,'x=0',`x=${3*p}`],e:`$y'=3x^2-${3*p*p}=0$ ⇒ $x=\\pm${p}$; «−» → «+» в $x=${p}$.`}}
function gf3(){const p=ri(1,4);
  return{q:T(`y=x^2e^{-${cf(p)}x}`)+': точка максимума',a:`x=${fr(2,p)}`,w:[`x=${fr(p,2)}`,'x=0',`x=${fr(1,p)}`],e:`$y'=x(2-${cf(p)}x)e^{-${cf(p)}x}$ ⇒ $x=\\frac2{${p}}$.`}}
function gf4(){const p=ri(1,5);
  return{q:T(`y=x^3+${3*p}x^2`)+': точка перегиба',a:`x=${-p}`,w:[`x=${p}`,'x=0',`x=${-2*p}`],e:`$y''=6x+${6*p}=0$ ⇒ $x=${-p}$.`}}
function gf5(){const p=ri(2,6),q=ri(1,5);
  return{q:T(`y=\\dfrac{${p}x^2}{x^2+${q}}`)+': горизонтальная асимптота',a:`y=${p}`,w:[`y=${q}`,'y=0',`y=${p*q}`],e:'Старшие коэффициенты: $\\frac p1$.'}}
function gf6(){const p=ri(1,5);
  return{q:T(`y=\\dfrac{x^2}{x-${p}}`)+': наклонная асимптота',a:lineEq(1,p),w:[lineEq(1,-p),'y=x',lineEq(1,2*p)],e:`$\\frac{x^2}{x-${p}}=x+${p}+\\frac{${p*p}}{x-${p}}$.`}}
const GEN_FN=[gf1,gf2,gf3,gf4,gf5,gf6];
const GQ=(arr)=>arr.map(f=>gen(f));
/* ===== ФАБРИКИ ===== */
function qtext(c){return c.g==='thm'?'<b>'+c.f+'</b>: формулировка?':c.g==='def'?'Что такое '+c.f+'?':c.g==='eq'?(c.pre+c.f+' ~ ?'):(c.pre+c.f+' = ?')}
function mcFromCard(c,rev){
  const pool=CARDS.filter(x=>x.g===c.g&&x.id!==c.id);
  return {id:c.id+(rev?'r':'f'),make(){
    const ans=rev?c.f:c.b;const seen=new Set([ans]);const wr=[];
    for(const x of shuf(pool)){const v=rev?x.f:x.b;if(!seen.has(v)){seen.add(v);wr.push(v)}if(wr.length>=3)break}
    const q=rev?(`Что описывает это утверждение?<div class="quote">${c.b}</div>`):qtext(c);
    const opts=shuf([ans,...wr]);
    return {t:'mc',q,opts,ai:opts.indexOf(ans),ex:`Правильно: ${ans}`};
  }};
}
function mcManual(pre,arr){return arr.map((r,i)=>({id:pre+i,make(){const opts=shuf([r[1],...r[2]]);return{t:'mc',q:r[0],opts,ai:opts.indexOf(r[1]),ex:'Правильно: '+r[1]+'<br>'+r[3],sol:r[3]}}}))}
function ordQ(p,i){return {id:'p'+i,make(){return{t:'ord',q:'Расставьте шаги доказательства: <b>'+p[0]+'</b>',steps:p[1]}}}}
const cardQ=(g,both)=>CARDS.filter(c=>c.g===g).flatMap(c=>both?[mcFromCard(c,false),mcFromCard(c,true)]:[mcFromCard(c,false)]);
const LESS=5;
const UNITS=[
{id:'eq',n:8,name:'Эквивалентности',sub:'Главная техника пределов',g:['#34c759','#30b350'],ic:'≈',build:()=>cardQ('eq')},
{id:'der',n:8,name:'Таблица производных',sub:'Все основные формулы',g:['#0a84ff','#0066d6'],ic:'f′',build:()=>cardQ('der')},
{id:'lt',n:8,name:'Пределы: техника',sub:'Замечательные пределы, корни, неопределённости',g:['#af52de','#8e3cc2'],ic:'lim',build:()=>[...GQ(GEN_LIM),...GQ(GEN_LIM),...mcManual('m',LIM2)]},
{id:'lim',n:6,name:'Пределы из билетов',sub:'Реальные задачи',g:['#5856d6','#4543b3'],ic:'→',build:()=>mcManual('l',LIM)},
{id:'dtech',n:8,name:'Дифференцирование',sub:'Любые числа, все приёмы',g:['#ff9500','#e07f00'],ic:'d/dx',build:()=>[...GQ(GEN_DER),...GQ(GEN_DER),...mcManual('x',DT2)]},
{id:'dt',n:6,name:'Производные из билетов',sub:'Реальные задачи',g:['#ff6b35','#e0521d'],ic:'y′',build:()=>mcManual('d',DT)},
{id:'disc',n:8,name:'Разрывы и асимптоты',sub:'Классификация, наклонные, горизонтальные',g:['#ff2d55','#d91f45'],ic:'⌇',build:()=>[...mcManual('c',DISC),...GQ([gf1,gf5,gf6]),...GQ([gf1,gf5,gf6])]},
{id:'fn',n:8,name:'Экстремумы и перегибы',sub:'Исследование функций',g:['#30b0c7','#1f93a8'],ic:'∿',build:()=>[...mcManual('f',FN),...GQ([gf2,gf3,gf4]),...GQ([gf2,gf3,gf4])]},
{id:'thm',n:8,name:`Теоремы (${CARDS.filter(c=>c.g==='thm').length})`,sub:'Название ↔ формулировка',g:['#ff3b30','#d92b20'],ic:'∎',build:()=>cardQ('thm',true)},
{id:'def',n:8,name:'Определения',sub:'Термины и смысл',g:['#007aff','#0059b8'],ic:'Df',build:()=>cardQ('def',true)},
{id:'mac',n:5,name:'Ряды Маклорена',sub:'$e^x,\\sin x,\\cos x$ и другие',g:['#00c7be','#00a39c'],ic:'Σ',build:()=>cardQ('mac')},
{id:'pr',n:3,name:'Собери доказательство',sub:`По шагам, всего ${PR.length}`,g:['#ffcc00','#e0b100'],ic:'⇅',build:()=>PR.map(ordQ)}
];
const ALLQ={};UNITS.forEach(u=>u.build().forEach(q=>ALLQ[q.id]=q));
const LIMQ=[...GQ(GEN_LIM),...mcManual('l',LIM),...mcManual('m',LIM2)];
const DERQ=[...GQ(GEN_DER),...mcManual('d',DT),...mcManual('x',DT2)];

