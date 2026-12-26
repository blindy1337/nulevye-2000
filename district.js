const series=[
 {title:'Первый миллион',cash:[180,140,100,20,50,120],places:[6,7,0,4,8,10],route:[
 [12,'Шестеро друзей собирались встретить 2027 год. За окном оказалось первое января 2000-го. Кто из них первым заработает миллион?'],
 [0,'Владик забрал обрезки со стройки, сколотил пару футбольных ворот и продал Сане за сотню.'],
 [7,'Саня собрал команды из четырёх дворов. Каждый игрок принёс по десятке.'],
 [10,'Миша опросил прохожих перед выборами. Вместо политических прогнозов одна бабушка попросила написать про гололёд.'],
 [8,'Лёша познакомил двоих. Один уже снял гипс, второму нужны костыли. Так появился прокат.'],
 [4,'Петя согласился на оплату тремя сломанными системниками. К ночи один компьютер уже работал.'],
 [6,'Сеня ждал подсказку нейросети, пока не понял, что перед ним обычный «Блокнот». Пришлось написать таймер самому.'],
 [12,'За первую неделю у Сени 180 ₽. Но кто-то уже предлагает миллион за оставшиеся страницы тетрадки…']
 ]},
 {title:'Куда делось поле?',cash:[230,220,180,120,80,120],places:[6,7,3,4,8,11],route:[
 [7,'Саня зашёл домой за мячом, а поле уже заливают под каток. На турнир записались шестнадцать человек.'],
 [3,'Владик хотел сколотить скамейки. Вместо этого получил заказ на хоккейные ворота за 80 ₽.'],
 [6,'Турнир переехал в компьютерный клуб. Петя починил джойстики, Сеня написал программу жеребьёвки.'],
 [8,'Последнюю пару костылей забрали за 30 ₽. Через час попросили ещё две. Каток только открылся.'],
 [11,'Миша пригласил знакомого из газеты и договорился о заметке с собственной фотографией.'],
 [12,'Дядя Коля разгромил Саню со счётом 8:0, а вечером позвонил Пете узнать цену компьютера.']
 ]},
 {title:'Первая сделка',cash:[380,340,340,1620,130,120],places:[6,7,3,4,8,11],route:[
 [12,'Дядя Коля пришёл за компьютером. Впервые за всё время Петя получил от одной сделки сразу 1 500 ₽.'],
 [5,'В тот же вечер Петя вернулся туда, где нашёл старые системники. Из одного уже получилось собрать рабочий компьютер.'],
 [11,'На первой полосе «Нашего района» появилась фотография Миши. В газете организатором турнира назвали именно его.'],
 [2,'Саня собрал 12 игроков, взял по 15 ₽ и отдал 60 ₽ за спортзал. У него осталось 120 ₽.'],
 [3,'Заказали ещё две пары ворот. Чтобы не измерять всё заново, Владик вырезал деревянный шаблон.'],
 [8,'Лёша помог разобрать коробки и выучил почти все кости руки.'],
 [6,'Сеня доработал программу для турниров. Теперь жеребьёвка проходит автоматически.'],
 [12,'Вечером друзья открыли тетрадку. С 1 620 ₽ Петя вышел на первое место, опередив Сеню на 1 240 ₽.']
 ]}
];
series.push({title:'Списано',cash:[380,540,640,1720,60,120],places:[6,2,3,14,13,15],route:[
 [14,'Зрители отправили Петю в старые офисы. За три дня ему отказали четырнадцать раз. В пятнадцатом офисе как раз паковали коробки.'],
 [14,'«Да я тебе пятьсот заплачу!» Петя забрал восемь системников, отдал 400 ₽ за «Газель» и остался в плюсе на сотню.'],
 [3,'Владик предложил Сане разборные ворота за 300 ₽. «Мы вообще-то друзья!» — «Поэтому триста. Остальным четыреста». Ворота купил соседний двор.'],
 [2,'В лиге Сани теперь восемь команд. Физрук пустил их в школьный спортзал за половину выручки. Сане досталось 200 ₽.'],
 [15,'Миша собрал 60 подписей за восстановление площадки. В управе ему впервые пожали руку и пригласили на собрание жителей.'],
 [13,'Лёша купил две пары подержанных костылей. Наутро потекли сосульки. Никогда ещё он так не ждал гололёда.'],
 [6,'Сеня узнал, что в клубе продают копии его программы. Для новой версии ему нужен свой компьютер.'],
 [12,'Петя запросил тысячу. «Ты их бесплатно получил!» — «А собирал их кто?» Сеня хлопнул дверью.'],
 [12,'В субботу Петя собрал три рабочих компьютера. Он уже рассчитывал на 4 500 ₽, но дядя Коля купил их в другом месте.'],
 [6,'Через пять минут у Сени зазвонил телефон. «Сень… А тебе компьютер ещё нужен?»']
]});
const weekPlaces={
 2:'В лиге восемь команд. Саня договорился с физруком о тренировках в школьном спортзале за половину выручки.',
 3:'Владик отмерил доски рулеткой и сделал разборные ворота. Саня отказался их покупать, и Владик продал их соседнему двору.',
 6:'Владелец клуба продаёт копии таймера дешевле автора. Сеня хочет сделать новую версию и просит у Пети компьютер.',
 7:'Началась оттепель. Миша собрал 60 подписей за восстановление площадки и отнёс их в управу.',
 8:'У входа тает снег. Лёша только что купил для проката две пары костылей.',
 12:'Дядя Коля нашёл компьютеры дешевле. Три собранных системника остались у Пети. Через пять минут он набрал номер Сени.',
 13:'Лёша вложил 70 ₽ в две пары подержанных костылей. На следующий день ударила оттепель. На руках осталось 60 ₽.'
};
const initialLocations=locations.map(o=>({...o})),achievements=people.map(o=>o.ach),positions=people.map(o=>[o.x,o.y]);
let current=series.length-1,mode='',step=0;
const objects=[
 ['Тетрадка','Ищи у квартиры, где друзья проводят подсчёт.',413,856,'#496891','M4 2H20V22H4Z','M7 2V22M10 7H17M10 10H17'],
 ['Футбольный мяч','Осмотри скамейки рядом с полем.',824,639,'#fdf4dc','M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12','M12 7L17 11L15 16H9L7 11Z M12 7V2M17 11L21 9M7 11L3 9M9 16L6 20M15 16L18 20'],
 ['Газета','Проверь киоск возле входа в метро.',224,963,'#f5dcc0','M2 4H20V20H2Z','M5 8H17M5 11H10V16H5ZM13 12H17M13 15H17'],
 ['Джойстик','Поищи у входа в компьютерный клуб.',281,533,'#818ba6','M4 7Q6 4 12 7Q18 4 20 7L23 18Q21 22 15 16H9Q3 22 1 18Z','M7 9V15M4 12H10M16 13H17M19 10H20'],
 ['Костыли','Ищи справа от входа в травмпункт, на дорожке под красным крестом.',1399,533,'#e8ba76','M2 2H11L9 12L7 15V22H5V15L3 12ZM13 2H22L21 12L19 15V22H17V15L15 12Z','M4 8H9M15 8H21'],
 ['Рулетка','Проверь гараж с верстаком Владика.',953,177,'#ffc250','M2 5Q10 0 17 6V18H2ZM17 15H23V18H17Z','M13 11A4 4 0 1 1 5 11A4 4 0 1 1 13 11']
];
const got=new Set();
try{JSON.parse(localStorage.getItem('nulevye.items.v1')||'[]').forEach(i=>{if(objects[i])got.add(i)})}catch{}
function landscape(){
 const border=$('#neighbours');
 border.style.setProperty('--district','url("'+$('#ground').src+'")');
 for(let i=-1;i<=1;i++)for(let j=-2;j<=2;j++)if(i||j){
  const a=document.createElement('div');a.className='quarter';
  a.style.cssText='left:'+i*100+'%;top:'+j*100+'%;transform:scale('+(i?-1:1)+','+(j%2?-1:1)+')';
  border.append(a)
 }
 const box=$('#life');
 function element(cls,px,py,delay,color){
  const e=document.createElement('span');e.className=cls;e.style.cssText='left:'+px+'px;top:'+py+'px;animation-delay:-'+delay+'s;--tone:'+color;box.append(e)
 }
 for(let j=0;j<6;j++)element('vapor',976,117,j*1.15,'white');


 const turf=document.createElement('div');turf.id='field';
 turf.innerHTML='<svg viewBox="0 0 256 104" xmlns="http://www.w3.org/2000/svg"><g stroke="#e3dfc9" stroke-width="2" fill="none"><rect x="8" y="6" width="240" height="92"/><path d="M128 6V98M8 26H48V78H8M248 26H208V78H248"/><circle cx="128" cy="52" r="21"/></g><g fill="#d4c3af" stroke="#583c2b" stroke-width="2"><path d="M1 38H9V66H1Z M247 38H255V66H247Z"/></g></svg>';box.append(turf);
 startStreets(box);
}
function updateEpisode(n,move=true){
 current=n;const s=series[n];let field=$('#field');field.hidden=n!==0;
 locations.forEach((o,i)=>{Object.assign(o,initialLocations[i]);o.available=i>=14?n>=3:(i!==5&&i!==2)||n>=2;if(n<2&&i===3)o.available=n===1;
 if(n===3){if(weekPlaces[i])o.desc=weekPlaces[i];if(i===12)o.ids=[3,0];if(i===7)o.ids=[5,1,2,4];}
 if(n===0&&i===7)o.name='Футбольное поле';
 if(n<2){
  if(i===12)o.desc='За этим столом шестеро друзей встретили 2000 год. Здесь они сверяют заработки и хранят тетрадь.';
  if(i===8||i===13)o.desc=n===0?'Лёша познакомил двух прохожих и открыл прокат костылей.':'С открытием катка Лёше понадобились ещё две пары костылей.';
  if(i===11)o.desc=n===0?'Миша продал газете опрос о выборах.':'Миша пригласил журналиста на турнир и договорился о публикации.';
  if(i===6)o.desc=n===0?'Сеня написал для клуба таймер и продал его за 200 ₽.':'Саня перенёс сюда турнир. Петя починил джойстики, а Сеня помог с жеребьёвкой.';
  if(i===3)o.desc='Владик получил первый заказ на хоккейные ворота.';
  if(i===7)o.desc=n===0?'Саня купил у Владика ворота за 100 ₽ и собрал четыре двора на футбольный турнир.':'Поле залили водой. Саня уехал в компьютерный клуб, а Владик взял заказ на хоккейные ворота.';
  if(i===4)o.desc='Петя взял три старых системника и собрал из них один рабочий компьютер.';
 }
 o.b.querySelector('.pop').textContent=o.name;o.b.setAttribute('aria-label',o.name)
 });
 people.forEach((o,i)=>{o.money=s.cash[i];o.ach=achievements[i].slice(0,n+1);o.place=locations[s.places[i]].name;[o.x,o.y]=positions[i]});
 if(n===0){Object.assign(people[2],{x:198,y:191});Object.assign(people[5],{x:213,y:900})}
 if(n===1){Object.assign(people[3],{x:330,y:540,place:locations[6].name});Object.assign(people[1],{x:180,y:555,place:locations[6].name})}
 if(n>=2)Object.assign(people[1],{x:586,y:154,place:locations[2].name});
 if(n===3){Object.assign(people[3],{x:539,y:1153});Object.assign(people[5],{x:296,y:1166});Object.assign(people[4],{x:1190,y:566});}
 $('#ep').innerHTML='Серия 0'+(n+1)+' <span>⌄</span>';
 $('#episodes').children&&Array.from($('#episodes').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 $('#episodes').hidden=true;$('#ep').setAttribute('aria-expanded','false');
 refreshDistrict(n);
 if(move){selectLayer(0);hint('0'+(n+1)+' · '+s.title)}
}
function initStory(){
 landscape();
 $('#walk').innerHTML=icon('map')+'<span>Прогулка</span>';
 $('#look').innerHTML=icon('search')+'<span>Находки</span><b id="count"></b>';
 for(let [i,s] of series.entries()){
 let b=document.createElement('button');b.innerHTML='<b>0'+(i+1)+'</b>'+s.title;b.onclick=()=>updateEpisode(i);$('#episodes').append(b)
 }
 $('#ep').onclick=()=>{$('#episodes').hidden=!$('#episodes').hidden;$('#ep').setAttribute('aria-expanded',!$('#episodes').hidden)};
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('#episodes,#ep')){$('#episodes').hidden=true;$('#ep').setAttribute('aria-expanded','false')}});
 $('#walk').onclick=()=>{startMode('tour');tourStop(0)};
 $('#look').onclick=()=>{startMode('hunt');huntUI()};
 $('#count').textContent=got.size+'/6';
 objects.forEach(([name,clue,a,b,fill,shape,lines],i)=>{
 let el=document.createElement('button');el.className='treasure';el.style.cssText='left:'+a+'px;top:'+b+'px';el.setAttribute('aria-label',name);
 el.innerHTML='<svg viewBox="0 0 24 24" stroke="#221d2a" stroke-width="1.65" stroke-linejoin="round"><path fill="'+fill+'" d="'+shape+'"/><path fill="none" d="'+lines+'"/></svg>';
 el.hidden=got.has(i);el.onclick=()=>{if(moved)return;got.add(i);el.hidden=true;
 try{localStorage.setItem('nulevye.items.v1',JSON.stringify([...got]))}catch{}
 $('#count').textContent=got.size+'/6';huntUI('Найдено · '+name);
 };$('#finds').append(el)
 });
 updateEpisode(series.length-1,false)
}
function startMode(which){
 mode=which;document.body.dataset.mode=mode;$('#tour').hidden=mode!=='tour';$('#hunt').hidden=mode!=='hunt';
 $('#markers').inert=true;$('#ui').inert=true;
 if(mode==='hunt'){fit();$('#zoom').inert=false}
}
function leave(){
 mode='';delete document.body.dataset.mode;$('#tour').hidden=$('#hunt').hidden=true;$('#markers').inert=false;$('#ui').inert=false;$('#ui').append($('#zoom'));selectLayer(0)
}
function tourStop(n){
 let route=series[current].route;if(n>=route.length){leave();$('#score').click();return}
 step=n;const [index,desc]=route[n],o=locations[index];
 const box=$('#tour');box.innerHTML='<button id="exitTour" aria-label="Закрыть прогулку">'+icon('x')+'</button><div class="kicker">Серия 0'+(current+1)+' · '+(step+1)+' из '+route.length+'</div><h2>'+o.name+'</h2><p>'+desc+'</p><div class="travel"><button id="prev" '+(n?'':'disabled')+'>Назад</button><div class="segments">'+route.map((_,i)=>'<i class="'+(i<=n?'lit':'')+'"></i>').join('')+'</div><button id="next">'+(n===route.length-1?'К зачёту':'Дальше')+'</button></div>';
 $('#exitTour').onclick=leave;$('#prev').onclick=()=>tourStop(step-1);$('#next').onclick=()=>tourStop(step+1);
 const v=Math.max(base*1.9,Math.min(2.5,W/435)),left=small?W*.5:(W+box.offsetWidth)*.5;
 go({x:left-v*o.x,y:(small?(H-box.offsetHeight)*.5:H*.5)-v*o.y,k:v},840,true);
 const dot=$('#guide')||document.createElement('div');dot.id='guide';dot.style.cssText='left:'+o.x+'px;top:'+o.y+'px';world.append(dot);
}
function huntUI(found=''){
 const n=got.size,i=objects.findIndex((_,j)=>!got.has(j)),box=$('#hunt');
 document.body.append($('#zoom'));
 box.innerHTML='<button id="exitHunt" aria-label="Закрыть поиск">'+icon('x')+'</button><div class="kicker">'+(found||'Находки · '+n+' из 6')+'</div><h2>'+(n===6?'Все 6 предметов найдены!':'Найди предметы · '+n+'/6')+'</h2><div class="collection">'+objects.map(([name],j)=>'<span title="'+name+'" class="'+(got.has(j)?'done':'')+'">'+(got.has(j)?$('#finds').children[j].innerHTML:'?')+'</span>').join('')+'</div><p id="clue">'+(n===6?'Коллекция собрана.':n?'Осталось найти ещё '+(6-n)+'.':'Приближай карту и нажимай на предметы.')+'</p><button class="go" id="clueButton">'+(n===6?'Сыграть снова':'Подсказка')+'</button>';
 $('#exitHunt').onclick=leave;
 $('#clueButton').onclick=()=>{
 if(n===6){got.clear();try{localStorage.removeItem('nulevye.items.v1')}catch{};Array.from($('#finds').children).forEach(c=>c.hidden=false);$('#count').textContent='0/6';huntUI();return}
 const [name,clue,u,v]=objects[i];$('#clue').textContent=name+'. '+clue;
 const q=base*1.75;go({x:(small?W/2:W*.58)-u*q,y:(small?(H-box.offsetHeight)/2:H*.47)-v*q,k:q},670,true)
 }
}
