'use strict';
// Only explicit transactions. A balance change alone is not proof of a sale.
const books=[
 [
  [['Таймер для клуба',200],['Таймер','Программа']],
  [['Жеребьёвка для турнира',null],['Программа жеребьёвки','Разработка']],
  [['Доработка программы',null],['Автоматическая жеребьёвка','Обновление']]
 ],
 [
  [['Футбольные ворота',-100],['Взносы по 10 ₽ с игрока',null],['Деревянные ворота','Покупка']],
  [['Турнир в клубе',null]],
  [['Взносы 12 игроков × 15 ₽',180],['Аренда спортзала',-60]]
 ],
 [
  [['Продажа ворот Сане',100],['Обрезки со стройки','Материал']],
  [['Первая пара хоккейных ворот',80],['Хоккейные ворота','Изделие']],
  [['Заказ на две пары ворот',null],['Деревянный шаблон','Инструмент']]
 ],
 [
  [['Три системных блока','Вместо денег'],['Один рабочий ПК','Сборка']],
  [['Ремонт джойстиков',100]],
  [['Продажа ПК дяде Коле',1500],['Собранный компьютер','Продан']]
 ],
 [
  [['Первый прокат',null],['Костыли владельца','Для проката']],
  [['Прокат пары костылей',30]],
  [['Помощь в травмпункте',null]]
 ],
 [
  [['Продажа опроса газете',null],['Опрос о выборах','Материал']],
  [['Договорённость с газетой','Публикация']],
  [['Первая полоса','Публикация']]
 ]
];
[
 [['Копии таймера в клубе','Без оплаты автору'],['Компьютер за 1 000 ₽','Не куплен']],
 [['Доля Сани после оплаты зала',200],['Дворовая лига','8 команд']],
 [['Прибыль от продажи ворот соседнему двору',300]],
 [['Вывоз списанной техники',500],['Аренда «Газели»',-400],['Списанные системники','8 штук'],['Собрано из деталей','3 рабочих ПК'],['Заказ на 4 500 ₽','Покупатель отказался']],
 [['Две пары подержанных костылей',-70],['Костыли для проката','Ещё 2 пары']],
 [['Обращение в управу','60 подписей'],['Собрание жителей','Приглашение']]
].forEach((rows,i)=>books[i].push(rows));
const signedRub=n=>n===0?'0 ₽':(n>0?'+':'−')+money(Math.abs(n));
function heroLinks(o){
 const stat=content.querySelector('.stat');
 stat.insertAdjacentHTML('afterend','<button id="openBook" class="go primary">'+icon('chart')+'Баланс, сделки и имущество</button>');
 $('#openBook').onclick=()=>ledger(o.id);
}
function standings(){
 const sorted=people.slice().sort((a,b)=>b.money-a.money);
 const total=sorted.reduce((n,p)=>n+p.money,0);
 show('<div class="kicker">После '+(current+1)+'-й серии</div><h1 id="caption">Общий зачёт</h1>'+
 '<div class="summary"><div class="sub">У шестерых вместе</div><div class="big">'+money(total)+'</div>'+
 '<div class="share">'+sorted.map(p=>'<i title="'+p.name+'" style="background:'+p.color+';flex:'+p.money+'"></i>').join('')+'</div></div>'+
 '<button class="go primary" id="compare">'+icon('chart')+'Сравнить героев</button><h2>Рейтинг по балансу</h2>'+
 sorted.map(o=>row(o,1+sorted.findIndex(j=>j.money===o.money))).join('')+'<p class="sub">Нажми на героя, чтобы открыть историю его сделок.</p>');
 $('#compare').onclick=()=>comparison(sorted[0].id,sorted[1].id);
 content.querySelectorAll('.row').forEach(b=>b.onclick=()=>ledger(all[+b.dataset.id].id));
}
function graph(ids){
 const chapters=series.slice(0,current+1),peak=Math.max(...chapters.flatMap(s=>ids.map(i=>s.cash[i])));
 const unit=peak>1000?500:peak>250?100:peak>120?50:20,top=Math.ceil(peak/unit)*unit;
 const xx=j=>current?50+244*j/current:172,yy=n=>126-n/top*108;
 const lines=ids.map((i,h)=>{
  const d=chapters.map((s,j)=>[xx(j),yy(s.cash[i])]);
  return '<g stroke="'+people[i].color+'" stroke-width="3" stroke-linejoin="round"><polyline points="'+d.join(' ')+'" fill="none" '+(h?'stroke-dasharray="6 4"':'')+'/>'+
    d.map(([a,b])=>'<circle cx="'+a+'" cy="'+b+'" r="'+(h?3:5)+'" fill="#23222e"/>').join('')+'</g>';
 }).join('');
 return '<div class="plot"><svg viewBox="0 0 316 156" role="img" aria-label="Баланс в рублях после каждой серии">'+
 [0,top/2,top].map(n=>'<path stroke="#ffffff25" d="M43 '+yy(n)+'H306"/><text x="36" text-anchor="end" y="'+(yy(n)+4)+'">'+n+'</text>').join('')+
 chapters.map((s,j)=>'<text x="'+xx(j)+'" y="147" text-anchor="middle">0'+(j+1)+'</text>').join('')+lines+'</svg>'+
 '<table><thead><tr><th>Серия</th>'+ids.map(i=>'<th style="color:'+people[i].color+'">'+people[i].name+'</th>').join('')+'</tr></thead><tbody>'+
 chapters.map((s,j)=>'<tr><td>0'+(j+1)+'</td>'+ids.map(i=>'<td>'+money(s.cash[i])+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function ledger(i){
 const o=people[i],history=books[i].slice(0,current+1);
 const entry=([name,v])=>'<div class="entry"><span>'+name+'</span><b class="'+(typeof v!=='number'?'muted':v>0?'plus':'minus')+'">'+
  (v===null?'Сумма неизвестна':typeof v==='number'?signedRub(v):v)+'</b></div>';
 const items=history.flatMap((rows,n)=>rows.filter(a=>typeof a[1]==='string').map(([name,val])=>entry([name,'0'+(n+1)+' · '+val])));
 show('<div style="--c:'+o.color+'"><button class="return" id="scores">'+icon('back')+'Общий зачёт</button>'+
 '<div class="mini">'+face(o)+'<div><h1 id="caption">'+o.name+'</h1><strong class="balance">'+money(o.money)+'</strong></div></div>'+
 '<div class="sub">Баланс после '+(current+1)+'-й серии'+(current?' · '+signedRub(o.money-series[current-1].cash[i])+' за серию':'')+'</div>'+
 graph([i])+'<button class="go primary" id="compare">'+icon('chart')+'Сравнить с другим героем</button>'+
 '<h2>Доходы и расходы</h2>'+history.map((rows,n)=>{
 const cash=rows.filter(a=>typeof a[1]!=='string');
 return '<div class="chapter">0'+(n+1)+' · '+series[n].title+'</div>'+(cash.length?cash.map(entry).join(''):'<div class="sub">Сделки не указаны</div>');
 }).reverse().join('')+
 '<p class="sub">В тетради есть итоговые суммы, но записаны не все операции. Поэтому итог может отличаться от суммы сделок.</p>'+
 '<h2>Имущество и результаты работы</h2>'+items.join('')+'<button class="go" data-id="'+o.index+'">Карточка героя</button></div>');
 $('#scores').onclick=standings;
 $('#compare').onclick=()=>comparison(i,people.filter(p=>p!==o).sort((a,b)=>b.money-a.money)[0].id);
}
function comparison(a,b){
 function pick(i){
  return '<div class="choice" style="--c:'+people[i].color+'">'+face(people[i])+'<select aria-label="'+(i===a?'Первый':'Второй')+' герой">'+
  people.map(p=>'<option value="'+p.id+'" '+(p.id===i?'selected':'')+'>'+p.name+'</option>').join('')+'</select><strong>'+money(people[i].money)+'</strong></div>';
 }
 const diff=people[a].money-people[b].money;
 show('<button class="return" id="scores">'+icon('back')+'Общий зачёт</button><h1 id="caption">Сравнение</h1><div class="sub">Баланс после '+(current+1)+'-й серии</div>'+
 '<div class="pair">'+pick(a,b)+pick(b,a)+'</div><div class="difference">'+(diff?people[diff>0?a:b].name+' впереди на '+money(Math.abs(diff)):'Суммы равны')+'</div>'+
 graph([a,b])+'<h2>Дела за серию</h2>'+[a,b].map(i=>'<button class="case" data-book="'+i+'"><b style="color:'+people[i].color+'">'+people[i].name+'</b><span>'+people[i].ach[current]+'</span></button>').join(''));
 $('#scores').onclick=standings;
 content.querySelectorAll('select').forEach((s,k)=>s.onchange=()=>{
  const val=+s.value;
  if(k)comparison(val===a?b:a,val);else comparison(val,val===b?a:b);
  content.querySelectorAll('select')[k].focus({preventScroll:true});
 });
 content.querySelectorAll('[data-book]').forEach(s=>s.onclick=()=>ledger(+s.dataset.book));
}
