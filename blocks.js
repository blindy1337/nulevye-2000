'use strict';
// A continuation past the southern avenue, built on the same map grid.
const south=[
 {name:'Заточка коньков',x:818,y:1147,icon:'tool',desc:'За проспектом открылась маленькая будка. У входа сохнут чехлы, из окна летят искры. Отсюда до катка один квартал.',since:1},
 {name:'Рынок радиодеталей',x:1310,y:1150,icon:'pc',desc:'Здесь торгуют платами и проводами. Продавцы проверяют детали на месте, прямо за прилавком.',since:2}
].map(o=>({...o,extra:true,south:true,group:'Места'}));
all.push(...south);
function districtHeight(){return current?1230:1024}
const notes=[
 [[7,'Ворота из обрезков','Саня собрал четыре двора на футбольном поле.'],[6,'Первый таймер','Сеня написал программу для клуба.'],[4,'Три системника','Петя собрал один рабочий компьютер.']],
 [[7,'Теперь здесь лёд','Футбольное поле превратилось в каток.'],[3,'Заказ в гараже','Владик сделал хоккейные ворота.'],[6,'Турнир в клубе','Саня перенёс сюда игру. Петя починил джойстики.'],[14,'За проспектом','Открылась заточка коньков. Вымышленное место.']],
 [[2,'Кубок двора','Саня провёл турнир в спортзале.'],[11,'Первая полоса','Вышла газета с фотографией Миши.'],[3,'Новые заказы','У Владика появился шаблон для ворот.'],[5,'После сделки','Петя вернулся за старыми системниками.'],[15,'Рынок радиодеталей','Открылся второй квартал за проспектом. Вымышленное место.']]
];
notes.push([
 [16,'Пятнадцатая попытка','Пете заплатили за вывоз восьми системников. После поездки на «Газели» осталось 100 ₽.'],
 [3,'Цена для друзей','Саня отказался от ворот за 300 ₽. Владик нашёл покупателя в соседнем дворе.'],
 [2,'Восемь команд','Саня отдаёт физруку половину выручки за школьный зал.'],
 [17,'60 подписей','Мишу пригласили на собрание жителей.'],
 [13,'Оттепель','Лёша закупил ещё две пары костылей как раз перед потеплением.'],
 [6,'Копии таймера','Владелец клуба продаёт программу дешевле Сени.'],
 [12,'Звонок после ссоры','Дядя Коля отказался от трёх компьютеров. «Сень… А тебе компьютер ещё нужен?»']
]);
function districtChanges(){
 const points=[...locations.slice(0,14),...south,...locations.slice(14)];
 show('<div class="kicker">Как меняется район</div><h1 id="caption">'+series[current].title+'</h1>'+
 '<div class="timeline">'+series.map((s,i)=>'<button aria-pressed="'+(i===current)+'" data-episode="'+i+'">Серия 0'+(i+1)+'</button>').join('')+'</div>'+
 notes[current].map(([idx,label,detail])=>'<button class="event" data-id="'+points[idx].index+'"><i>'+icon(points[idx].icon)+'</i><span><b>'+label+'</b>'+detail+'</span><strong>›</strong></button>').join('')+
 '<button id="visit" class="go primary">'+icon('door')+'Заглянуть в квартиру друзей</button>');
 $('#visit').onclick=()=>enterRoom(locations[12]);
 content.querySelectorAll('[data-episode]').forEach(b=>b.onclick=()=>{
  updateEpisode(+b.dataset.episode,false);layer=0;buttons.forEach((v,i)=>v.setAttribute('aria-pressed',i===0));
  cameraBefore=frame();fit();districtChanges();
 });
}
function southBlock(n){
 if(!n)return '';
 function building(a,b,w,h,accent,name){
  let strips='',snow='';
  for(let i=0;i<w-8;i+=9)strips+='<path d="M'+i+' 0v'+h+'" stroke="#27213355" stroke-width=".9"/>';
  for(let i=0;i<w-8;i+=17)snow+='<ellipse cx="'+(4+i)+'" cy="'+(i%9)+'" rx="'+(5+i%7)+'" ry="4" fill="#e7dfe393" stroke="none"/>';
  return '<g transform="translate('+a+' '+b+')" stroke="#2b2230" stroke-width="1.8">'+
  '<rect x="5" y="9" width="'+w+'" height="'+h+'" fill="#22162db0" rx="2"/><rect width="'+w+'" height="'+(h+7)+'" fill="#60515a"/>'+
  '<rect width="'+w+'" height="'+h+'" fill="'+accent+'"/>'+strips+snow+
  '<rect x="5" y="'+(h-4)+'" width="'+(w-10)+'" height="13" fill="#413b44"/><text x="'+(w/2)+'" y="'+(h+5)+'" fill="#ffe6ae" stroke="none" font-size="8" font-weight="800" text-anchor="middle">'+name+'</text>'+
  '<rect x="'+(w*.7)+'" y="12" width="12" height="11" fill="#998789"/><path d="M'+(w*.7)+' 16h12"/><path d="M3 2h'+(w-6)+'" stroke="#f1ede885"/></g>';
 }
 const trees=(arr)=>arr.map(([a,b])=>'<use href="#birch" x="'+a+'" y="'+b+'"/>').join('');
 const bazaar=n>=2?'<rect x="1130" y="1060" width="382" height="177" rx="14" fill="url(#paving)"/>'+
 building(1155,1086,76,42,'#6c5b5c','КАБЕЛЬ')+building(1253,1086,111,42,'#566377','РАДИОДЕТАЛИ')+building(1381,1086,85,42,'#6e6357','РЕМОНТ')+
 building(1185,1173,102,49,'#5e6763','РАДИО')+building(1321,1173,109,49,'#865f58','КОМИССИЯ')+
 trees([[1156,1181],[1486,1167],[1441,1224],[1127,1076]])+
 '<path d="M1135 1157h345" stroke="#51404744" stroke-width="6" stroke-dasharray="3 7"/>':'';
 return '<svg viewBox="0 1024 1536 250" width="1536" height="250" xmlns="http://www.w3.org/2000/svg">'+
 '<defs><pattern id="paving" width="22" height="12" patternUnits="userSpaceOnUse"><rect width="22" height="12" fill="#938384"/><path d="M0 0H22M6 0V6M0 6H22M17 6V12" stroke="#56475166" stroke-width=".75"/></pattern>'+
 '<g id="birch"><circle r="24" fill="#34243355"/><path d="M-20-11l9 3L0 0l9 8 10-2M-9 23L0 0l10-18 11-6M-8-22L0 0l-16 10-9 1M7-13L6-26M12 22L0 0l22-10" stroke="#3a282a" stroke-width="3" fill="none"/>'+
 Array.from({length:17},(_,i)=>'<ellipse cx="'+Math.cos(i*2.4)*(10+i%5*4)+'" cy="'+Math.sin(i*2.4)*(11+i%3*7)+'" rx="6" ry="4" stroke="#503b4144" fill="#d6ced4b0"/>').join('')+'</g></defs>'+
 '<rect x="684" y="1062" width="370" height="183" rx="19" fill="#897571"/><path d="M745 1058v120q0 23 26 23h264M847 1201v-47" stroke="#544649a0" stroke-width="33" fill="none"/>'+
 '<path d="M745 1058v120q0 23 26 23h264" stroke="#ada0a055" stroke-dasharray="4 8" stroke-width="22" fill="none"/>'+
 building(771,1091,100,54,'#686776','ЗАТОЧКА')+building(932,1101,94,77,'#746a73','БОКС 07')+
 trees([[703,1117],[717,1176],[899,1106],[904,1164],[1029,1083],[867,1224]])+bazaar+
 (n===3?'<rect x="101" y="1062" width="532" height="176" rx="18" fill="url(#paving)"/><path d="M377 1040V1242M377 1183H192M377 1161H568" stroke="#584a4c" stroke-width="34" fill="none"/><path d="M377 1040V1242" stroke="#c4b3a8" stroke-dasharray="13 11" fill="none"/>'+
 building(173,1076,145,64,'#655869','УПРАВА')+building(427,1076,156,55,'#687684','СТАРЫЕ ОФИСЫ')+
 '<g transform="translate(461 1155) rotate(-7)" stroke="#33263a" stroke-width="1.6"><rect x="0" y="0" width="48" height="24" rx="2" fill="#afbbc4"/><rect x="48" y="1" width="23" height="22" rx="4" fill="#fff4d6"/><rect x="54" y="4" width="7" height="16" rx="1" fill="#494159"/><path d="M4 5h39M4 19h39" stroke="#e3e7e7"/><path d="M-16 3h11v9h-11zM-13 14h11v9h-11z" fill="#c18e53"/></g>'+
 trees([[127,1119],[132,1197],[326,1202],[419,1207],[604,1153],[596,1207]]) : '')+'</svg>';
}
function storySigns(n){
 const signs=[[199,496,95,n===0?'КЛУБ':n===1?'ТУРНИР':'FIFA 2000','#44536b']];
 if(n>0)signs.push([922,170,75,'ВОРОТА','#794833']);
 if(n>1)signs.push([699,896,105,'НАШ РАЙОН','#565165'],[507,149,90,'КУБОК ДВОРА','#685342']);
 if(n===3){signs[0][3]='ТАЙМЕР';signs[3][3]='8 КОМАНД';signs.push([1168,621,104,'ПРОКАТ','#42565b'])}
 const bill=signs.map(([a,b,w,s,c])=>'<g transform="translate('+a+' '+b+')"><rect x="1" y="3" width="'+w+'" height="15" fill="#19142277"/><rect width="'+w+'" height="15" rx="2" fill="'+c+'" stroke="#241823" stroke-width="1.6"/><path d="M2 1h'+(w-4)+'" stroke="#ffefde77"/><text x="'+w/2+'" y="11" text-anchor="middle" fill="#ffe6b1" letter-spacing="1" font-weight="900" font-size="9">'+s+'</text></g>').join('');
 return '<svg width="1536" height="1024">'+bill+(n===2?'<g stroke="#35252c" stroke-width="1.5" fill="#928480"><rect x="1433" y="167" width="12" height="18"/><rect x="1447" y="170" width="12" height="18"/><path d="M1436 171h6m8 3h6m-20 1h6m8 3h6"/></g>':'')+'</svg>';
}
const houseStories=homes.map(o=>o.desc);
function refreshDistrict(n){
 document.body.dataset.chapter=n;
 if(!$('#south')){
  $('#life').insertAdjacentHTML('beforebegin','<div id="south" aria-hidden="true"></div><div id="signs" aria-hidden="true"></div>');
  $('#changes').onclick=districtChanges;
 }
 south.forEach(o=>o.available=n>=o.since);
 $('#south').innerHTML=southBlock(n);$('#signs').innerHTML=storySigns(n);
 $('#ground').alt='Московский район зимой 2000 года. В центре '+(n?'каток':'футбольное поле')+', слева внизу метро.';
 const early={3:'Из кухонных окон видно футбольное поле.',5:'У батареи сушатся варежки и несколько пар валенок.',10:'Из окон видно футбольное поле. Счёт пишут мелом.'};
 homes.forEach((h,i)=>{
  h.desc=(i===9&&n<2)?'У метро продают свежий номер районной газеты.':!n&&early[i]||houseStories[i];
 });
 if(!n)locations[8].desc='У входа в травмпункт Лёша нашёл первого клиента для проката.';
 if(n<2)locations[11].desc=n?'Миша договорился о публикации с фотографией.':'Редакция купила у Миши результаты опроса.';
}
