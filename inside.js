'use strict';
// Each room is a small illustrated stage. Props are placed on the same 600 × 340 grid as the focus points.
function roomFor(o){
 if(o===locations[14])return 'office';
 if(o===locations[15])return 'council';
 if(o.south)return o===south[0]?'skates':'parts';
 if(homes.includes(o))return 'home';
 if(extras.includes(o))return ['parts','sports','club','health','press','empty','empty','garage','empty'][extras.indexOf(o)];
 return [null,'class','gym','garage','stock',null,'club',null,'health','metro','kiosk','press','kitchen','health'][locations.indexOf(o)];
}
function studio(o){
 const kind=roomFor(o),idx=locations.indexOf(o),n=current,items=[];
 const family=kind==='home'||kind==='kitchen';
 const ink='#312531',cream='#ebd6ab',oak='#a36b49',steel='#5b6571',pine='#475d56',rust='#a8503e',paper='#f4e2bf';
 const palette={club:['#605a73','#343146'],garage:['#8d8074','#504c4e'],health:['#c4c7ad','#648a80'],class:['#cdba93','#7e8169'],stock:['#888079','#655c59'],press:['#b19e87','#806456'],metro:['#b6b4ab','#4b655e'],parts:['#939194','#424358'],gym:['#c2b28e','#627880'],empty:['#b4a690','#836e64'],sports:['#bea584','#586574']};
 const [wall,baseboard]=palette[kind]||['#c5a17e','#826452'];
 const tag=(a,b,s)=>'<g transform="translate('+a+' '+b+')">'+s+'</g>';
 const r=(x,y,w,h,c,s=ink,rad=1,l=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rad+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+l+'"/>';
 const path=(d,c='none',s=ink,l=2)=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+l+'"/>';
 const dot=(x,y,z,c,s=ink,l=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+z+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+l+'"/>';
 const txt=(x,y,s,c=ink,z=12)=>'<text x="'+x+'" y="'+y+'" font-family="Arial,sans-serif" font-size="'+z+'" font-weight="800" text-anchor="middle" fill="'+c+'">'+s+'</text>';
 const rep=(num,draw)=>Array.from({length:num},(_,i)=>draw(i)).join('');
 const target=(x,y,name,detail)=>items.push([x,y,name,detail]);
 const slot=homes.includes(o)?homes.indexOf(o):0;
 const sky=Number(document.body.style.getPropertyValue('--night'))>.5;
 const pane=tag(0,0,r(-4,-4,133,151,'#49343977','none')+r(0,0,124,143,'#d3b38f')+r(6,6,112,129,sky?'#353953':'#aabdc8')+
 rep(4,j=>tag(7+j*28,46+j%3*15,r(0,0,27,86-j%3*15,['#716e7a','#84828a','#696673'][j%3],'none')+r(-1,-2,29,4,'#eee4d9','none')+
 rep(8,i=>r(3+i%2*13,5+Math.floor(i/2)*14,7,8,(j+i)%3===0?'#f8ce8a':'#4b5062','none'))))+
 rep(21,j=>dot(12+j*47%98,10+j*23%94,1+j%2,'#fff9','none'))+
 path('M11 93L74 7H89L11 110M55 121L115 36V49L56 133','#f3f6ff33','none')+
 r(55,4,7,133,'#c3a383')+r(4,33,116,6,'#c3a383')+r(-7,141,138,7,'#e0c49b')+
 rep(10,j=>r(9+j*11,164,10,52,'#b6a58a','#4e403c',4,1.3)));
 const clock=tag(525,58,dot(3,4,23,'#2d223744','none')+dot(0,0,23,oak)+dot(0,0,19,cream)+rep(12,i=>dot(Math.sin(i*Math.PI/6)*15,Math.cos(i*Math.PI/6)*15,1,ink,'none'))+path('M-9-6L0 0L10-8')+dot(0,0,1,rust));
 const lamp=tag(kind==='office'||kind==='council'||(kind==='gym'&&n===3)?155:0,0,path('M301 0V37','none',ink,4)+dot(301,52,10,'#fff1bd')+path('M262 53Q271 28 301 32Q331 28 340 53Z',family?rust:pine)+path('M271 48Q280 34 299 36','none','#fff1bf66',3));
 const desk=(x,w,top=215,c=oak)=>tag(x,top,r(5,6,w-10,23,'#794632')+r(6,7,12,288-top,c)+r(w-19,7,12,288-top,c)+r(0,0,w,11,c)+path('M2 2h'+(w-4),'none','#f8cc8f',1.7)+r(w-94,13,70,48,c)+r(w-89,17,60,17,'#80523d')+r(w-89,38,60,18,'#80523d')+path('M'+(w-67)+' 24h15m-15 22h15','none',cream,2));
 const box=(x,y,w=68,h=49)=>tag(x,y,r(0,0,w,h,'#b18b61')+r(w*.44,0,10,h,'#d6b78b','none')+r(5,11,19,14,paper,'none')+path('M8 15h12m-12 4h8M3 3h'+(w-5),'none','#5b4338',1.2));
 const tower=tag(0,0,r(0,0,34,75,'#bbac95')+r(3,4,28,17,'#d6c7b0')+path('M7 10h20M7 16h20M5 27h20M7 54h18m-18 4h18m-18 4h18','none',ink,1.5)+dot(24,39,4,'#696a63')+dot(9,39,2,'#8ef898','none'));
 const monitor=(x,y,label)=>tag(x,y,r(20,-10,53,10,'#ab998a')+r(2,-79,90,72,'#cbbda7',ink,6)+r(9,-72,75,54,'#72685d',ink,5)+r(13,-68,67,46,'#243c52',ink,5)+path('M16-65L76-65L18-25Z','#90c5df22','none')+
 rep(9,j=>r(15,-64+5*j,63,1,'#aaddff10','none'))+txt(46,-42,label,'#83efc2',10)+dot(79,-12,2,'#e59b46','none')+path('M-2-2h83l6 8H-7Z','#d4c7b2')+path('M0 2H80','none',steel,2));
 const mug=(x,y,c)=>tag(x,y,dot(21,-13,7,'none',ink,4)+r(0,-24,21,24,c,ink,4)+r(2,-23,17,3,'#654631','none')+path('M10-31q-7-6 0-13t0-12','none','#fff6dd77',2));
 const poster=(x,y,name,color=rust)=>tag(x,y,r(4,5,74,85,'#30243255','none')+r(0,0,74,85,paper,'#46343c',1,1)+r(4,4,66,47,color,'none')+dot(37,26,16,'#eabe7e','none')+path('M5 47L30 18L47 37L54 29L70 47Z',steel,'none')+txt(37,66,name,ink,10)+path('M9 74H65M9 78H48','none','#977762',1));
 const shelf=(x,y)=>tag(x,y,r(0,0,124,176,'#624637')+rep(4,j=>tag(0,j*42,rep(12,i=>r(5+9.5*i,8+i*3%8,9,32-i*3%8,[rust,pine,steel,cream,oak][(j*3+i)%5],ink,0,1))+r(2,39,120,5,oak))));
 const ball=(x,y)=>tag(x,y,dot(0,0,21,cream)+path('M0-8L8-2L5 7H-5L-8-2Z',ink)+path('M0-8V-19M8-2L19-8M5 7L12 16M-5 7L-12 16M-8-2L-19-8')+rep(5,j=>dot(Math.sin(j*1.257)*18,-Math.cos(j*1.257)*18,3,ink)));
 const chair=(x,c)=>tag(x,210,path('M-18 39L-25 100M18 39L24 100','none',ink,6)+r(-28,39,58,12,c,ink,6)+r(-22,14,6,28,oak)+r(17,14,6,28,oak)+r(-30,-6,61,34,c,ink,8)+path('M-24 0h43','none','#fff2cc66'));
 const gate=tag(0,0,r(0,0,103,98,'#453b40')+r(5,5,93,87,'#928783')+rep(8,i=>path('M6 '+(8+i*11)+'h91M'+(8+i*12)+' 6v85','none','#514953',1))+path('M0 100V0H103V100','none','#cea071',6));
 const newspaper=tag(0,0,r(0,0,88,103,paper)+txt(44,15,'НАШ РАЙОН',ink,11)+path('M6 21H82')+
 (n===2?'<image href="5.png" x="6" y="27" width="43" height="48"/>':r(6,27,43,47,'#817d7e','none'))+
 rep(10,j=>path('M54 '+(29+j*5)+'h27','none',steel,1.4))+rep(4,j=>path('M7 '+(78+j*5)+'h74','none',steel,1.4)));
 const counter=(color=oak)=>r(32,202,536,90,color)+r(26,194,548,12,'#bd9067')+r(45,214,510,67,'#38334266')+rep(5,j=>r(55+j*101,221,89,53,'#51485555','#ebdbb846'));
 let art=r(0,0,600,340,wall,'none')+rep(32,i=>path('M'+i*19+' 0v250','none','#31263314',1.2))+
 r(0,147,600,106,baseboard,'none')+r(0,144,600,6,'#53434977','none')+r(0,245,600,9,'#47393c')+r(0,254,600,90,kind==='gym'?'#bb8653':'#845b4c','none')+
 rep(20,j=>path('M'+(j*32)+' 254L'+(j*43-105)+' 340','none','#32233277',1.5))+
 rep(4,j=>path('M0 '+(261+j*22)+'H600','none','#432f3866',1.5))+
 path('M32 269H551L597 311H4Z','#221c2a55','none');
 if(kind!=='metro')art+=tag(36,20,pane)+clock;
 if(kind==='office'){
  art+=shelf(449,89)+desk(111,326,201,steel)+r(204,28,192,40,pine)+txt(300,54,'ПЕРЕЕЗЖАЕМ!',paper,19)+
   rep(8,i=>tag(123+39*i,126,tower))+box(67,236,106,68)+box(427,229,113,71)+box(461,180,79,50)+
   tag(243,88,r(0,0,147,28,paper)+txt(73,19,'НА СПИСАНИЕ',rust,14));
  target(197,91,'Восемь системников','После четырнадцати отказов Петя нашёл фирму, которая переезжала. Восемь списанных системников отдали даром.');
  target(484,256,'Переезд','За вывоз заплатили 500 ₽. На «Газель» ушло 400 ₽. Петя заработал 100 ₽ и увёз технику.');
 }else if(kind==='council'){
  art+=shelf(443,95)+desk(87,371,225)+chair(482,oak)+mug(395,224,paper)+
   r(172,22,239,41,'#363755')+txt(291,50,'УПРАВА РАЙОНА','#ffd891',19)+
   tag(180,83,r(4,5,120,135,'#6d443e')+r(0,0,120,135,paper)+txt(60,22,'60 ПОДПИСЕЙ',rust,13)+
   rep(8,i=>path('M12 '+(35+i*12)+'h53l5 -4 3 7 6 -6 2 5 8 -5h12','none','#465774',1.5)))+
   tag(320,140,r(0,0,112,78,cream)+r(5,5,102,68,'none',oak)+txt(56,29,'СОБРАНИЕ',rust,13)+txt(56,46,'ЖИТЕЛЕЙ',ink,11)+dot(56,61,5,rust));
  target(175,177,'Подписные листы','За восстановление дворовой площадки расписались 60 человек.');
  target(376,103,'Приглашение','Мишу впервые пригласили на собрание жителей района. Денег за эту неделю он не заработал.');
 }else if(family){
  const fabric=[rust,'#5d7767','#795265','#6d7891'][slot%4];
  art+=r(192,25,253,132,fabric)+r(200,33,237,116,'none','#e7bf87',1,3)+r(209,42,219,98,'none','#e7bf87')+
  rep(5,i=>tag(235+i*42,89,path('M-21 0L0-36L21 0L0 36Z',i%2?oak:pine,cream)+path('M-11 0L0-18L11 0L0 18Z',rust,cream)))+
  r(466,111,109,152,'#683f34')+r(474,118,93,72,'#a4aaa080')+rep(3,j=>mug(481+32*j,182,cream))+r(474,199,93,56,oak)+dot(523,229,3,cream)+
  r(82,187,263,74,fabric,ink,16)+r(82,228,263,33,'#653c43',ink,9)+desk(157,308,224)+
  path('M161 224H460L469 249L453 246H173L152 249Z','#dfc59f')+rep(14,i=>path('M'+(172+i*21)+' 226v18','none','#ac5a4d88',4))+
  mug(202,222,'#f1e1b9')+mug(385,222,steel)+
  tag(254,199,path('M0 0H90L98 24H-9Z','#faf0d0')+path('M44 2V23M4 5H36M4 10H34M2 15H37M52 6H84M51 12H86M51 17H77','none',steel,1.4))+
  chair(119,oak)+chair(483,oak);
  target(300,n===3&&idx===12?161:213,'Общая тетрадь',idx===12||slot===4?'Сумма балансов после серии — '+money(people.reduce((s,p)=>s+p.money,0))+'. За этим столом друзья сверяют записи.':o.desc);
  if(n===3&&idx===12){
   art+=rep(3,i=>tag(22+i*39,208,tower))+tag(397,186,r(0,2,66,36,rust,ink,7)+dot(33,19,13,cream)+dot(33,19,6,ink)+path('M0 6Q28 -19 66 6','none',ink,14)+path('M0 6Q28 -19 66 6','none','#e44639',10)+path('M63 8q27 3 14 38t9 17','none',ink,3));
   target(430,138,'Красный телефон','Дядя Коля купил компьютеры дешевле. Через пять минут Петя позвонил Сене. «Сень… А тебе компьютер ещё нужен?»');
  }else target(91,85,'За окном',o.desc);
 }else if(kind==='club'||kind==='parts'){
  const alt=kind==='parts',label=alt?'TEST OK':idx===6?['00:59:59','FIFA 2000','ТУРНИР','TIMER.EXE'][n]:'МОДЕМ';
  art+=poster(192,30,alt?'РАДИО':'ИГРЫ')+poster(374,31,'2000',steel)+desk(32,536,210,steel);
  for(let j=0;j<3;j++)art+=tag(54+174*j,135,tower)+monitor(96+174*j,210,j?alt?'BIOS':'DOS':label);
  art+=alt?box(387,242,123,59)+box(42,239):chair(133,'#425163')+chair(310,'#674658')+chair(482,'#47515d');
  target(182,125,alt?'Тестовый стенд':'Экран у входа',idx===6?['На экране осталось чуть меньше часа. Таймер написал Сеня.','Здесь прошёл турнир Сани. Петя починил джойстики.','Сеня автоматизировал жеребьёвку. Теперь участники видят пары на экране.','Таймер Сени начали копировать. Один из владельцев клуба продаёт его дешевле самого автора.'][n]:o.desc);
  target(422,180,'Системный блок',o.price?o.rate+' — '+o.price+'. Цена для прототипа.':'На передней панели дисковод для дискет и кнопка перезагрузки.');
 }else if(kind==='garage'||kind==='stock'||kind==='skates'){
  art+=poster(195,32,'ИНСТРУМЕНТ',pine)+r(334,33,121,103,'#896045')+rep(4,i=>tag(352+28*i,48,r(0,0,5,70,cream)+r(-7,2,21,12,steel)))+
  desk(105,358,209)+box(461,224,100,68)+box(476,167,78,57);
  if(kind==='stock')art+=rep(3,i=>tag(134+70*i,134,tower))+box(26,228,95,68)+box(41,179);
  else art+=tag(31,197,gate)+path('M202 188H417V207H202Z',oak)+path('M235 193H358L399 203H246Z',cream)+r(312,250,155,13,oak);
  target(226,186,kind==='stock'?'Системники':'Верстак',o.desc);
  target(511,237,'Ящики',kind==='stock'?'На складе сортируют списанную технику. Рабочие части идут на сборку.':'В коробках лежат крепёж и обрезки дерева.');
 }else if(kind==='class'||kind==='gym'){
  art+=r(185,35,267,116,oak)+r(191,41,255,104,pine)+txt(318,95,kind==='gym'?'КУБОК ДВОРА':'ЯНВАРЬ  2000',cream,22)+path('M234 111H400','none',cream,1);
  if(kind==='gym')art+=tag(59,159,gate)+tag(431,159,gate)+path('M300 255V340M227 296Q300 253 373 296Q300 339 227 296','none',cream,3)+ball(307,266);
  else art+=desk(40,232)+desk(328,231)+chair(159,oak)+chair(441,oak)+mug(80,215,cream);
  if(kind==='gym'&&n===3)art+=r(206,53,225,74,pine)+txt(318,82,'ДВОРОВАЯ ЛИГА',cream,16)+txt(318,111,'8 КОМАНД',cream,21);
  target(kind==='gym'&&n===3?195:318,90,'Доска',o.desc);target(110,212,kind==='gym'?'Ворота':'Парта',kind==='gym'?(n===3?'В лиге теперь восемь команд. После расчёта с физруком Саня заработал 200 ₽.':'За аренду зала Саня заплатил 60 ₽.'):'На парте под стеклом лежит расписание уроков.');
 }else if(kind==='health'){
  art+=r(371,87,152,173,cream)+r(379,94,136,106,'#81908b')+rep(3,j=>tag(384,103+31*j,rep(7,i=>r(i*18,0,13,21,[paper,cream,rust][(i+j)%3]))+r(-4,20,135,6,cream)))+
  r(208,46,68,66,paper)+path('M242 57v44m-22-22h44','none',rust,15)+desk(42,249,221,pine)+
  rep(2,i=>tag(325+i*36,140,path('M-13 0L-9 71L0 94L10 71L13 0M0 94v58M-10 49H10','none',ink,6)+path('M-13 0L-9 71L0 94L10 71L13 0M0 94v58M-10 49H10','none',cream,3)+r(-18,-4,36,9,oak)));
  target(340,184,'Пара костылей',o.price?o.rate+' — '+o.price+'. Цена для прототипа.':o.desc);
  target(440,121,'Шкаф',n===2&&idx===8?'Лёша помог разложить коробки и запомнил названия костей руки.':'На полках разложены бинты и перевязочные пакеты.');
 }else if(kind==='press'||kind==='kiosk'){
  art+=shelf(433,93)+tag(196,36,newspaper)+poster(334,48,'ЯНВАРЬ',steel);
  if(kind==='press')art+=desk(61,406,220)+monitor(153,220,'ТЕКСТ')+mug(382,220,paper)+chair(121,pine)+box(481,250);
  else art+=counter()+rep(5,j=>tag(69+100*j,217,'<g transform="scale(.61)">'+newspaper+'</g>'));
  target(239,89,'Первый разворот',idx===11?o.desc:'Газеты, районные объявления и программа передач на неделю.');
  target(495,154,'Подшивки',o.price?o.rate+' — '+o.price+'. Цена для прототипа.':'Старые номера хранятся по месяцам.');
 }else if(kind==='sports'){
  art+=shelf(362,31)+poster(194,26,'СПОРТ',pine)+counter()+rep(6,i=>ball(80+i*85,172))+path('M458 52l58 212h44m-126-212l58 212h44','none',cream,7);
  target(167,167,'Спорттовары',o.desc);target(493,212,'Прокат',o.rate+' — '+o.price+'. Цена для прототипа.');
 }else if(kind==='metro'){
  art+=rep(16,i=>path('M'+(i*40)+' 0V247M0 '+(i*20)+'H600','none','#64585955',1))+
  r(165,57,270,192,'#282633')+path('M235 167H365L434 249H166Z',steel)+rep(10,i=>path('M'+(231-i*7)+' '+(171+i*8)+'h'+(138+i*14),'none','#b6af9f',4))+
  r(204,22,192,30,pine)+txt(300,43,'К ПОЕЗДАМ',paper,16)+poster(47,70,'МОСКВА')+rep(4,i=>tag(70+146*i,193,r(0,0,28,102,steel)+dot(14,14,7,i===2?'#86e99a':rust)+path('M27 25l28 19','none',cream,5)));
  target(300,127,'Эскалатор','Включи звук улицы и приблизь карту к метро, чтобы услышать поезд.');
  target(87,213,'Вестибюль',o.desc);
 }else{
  art+=r(339,49,104,203,oak)+r(350,59,81,112,steel)+dot(429,184,5,cream)+r(206,84,82,41,paper)+txt(247,109,'СДАЁТСЯ',rust,13)+box(470,241)+box(43,239);
  target(247,105,'Объявление',o.job+'. '+o.rate+' — '+o.price+'. Цена для прототипа.');target(398,134,'Помещение',o.desc);
 }
 const svg='<svg viewBox="0 0 600 340" role="img" aria-label="Интерьер. '+o.name+'"><defs><radialGradient id="bulb"><stop stop-color="#ffe4a6" stop-opacity=".43"/><stop offset="1" stop-color="#ffc966" stop-opacity="0"/></radialGradient><radialGradient id="corners"><stop offset=".58" stop-color="#281928" stop-opacity="0"/><stop offset="1" stop-color="#211629" stop-opacity=".42"/></radialGradient><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" stitchTiles="stitch"/></filter></defs><g stroke-linejoin="round" stroke-linecap="round">'+art+(kind==='metro'?'':lamp)+'</g><rect width="600" height="340" fill="url(#corners)"/><ellipse cx="301" cy="63" rx="190" ry="210" fill="url(#bulb)"/><rect width="600" height="340" filter="url(#grain)" opacity=".105" style="mix-blend-mode:overlay"/></svg>';
 return {svg,items};
}
function enterRoom(o){
 const {svg,items}=studio(o);
 show('<button class="return" id="exitRoom">'+icon('back')+'К месту</button><div class="kicker">Интерьер · серия 0'+(current+1)+'</div><h1 id="caption">'+o.name+'</h1>'+
 '<div class="scene">'+svg+items.map(([x,y,name],i)=>'<button style="left:'+x/6+'%;top:'+y/3.4+'%" aria-label="'+name+'" data-item="'+i+'"><i>'+(i+1)+'</i></button>').join('')+
 '</div><div class="objects">'+items.map(([x,y,name],i)=>'<button data-item="'+i+'">'+(i+1)+'. '+name+'</button>').join('')+'</div><p id="inspect" aria-live="polite"></p><div class="sub">Художественная реконструкция для карты</div>');
 panel.classList.add('roomView');
 $('#exitRoom').onclick=()=>openCard(o);
 const links=content.querySelectorAll('[data-item]');
 function choose(j){
  links.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.item===j));
  $('#inspect').textContent=items[j][3];
 }
 links.forEach(b=>b.onclick=()=>choose(+b.dataset.item));choose(0);
}
