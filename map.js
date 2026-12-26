'use strict';
const $=s=>document.querySelector(s),stage=$('#stage'),world=$('#world'),markers=$('#markers'),panel=$('#panel'),content=$('#content'),veil=$('#veil'),intro=$('#cinema');
const icons={
 district:'M2 21h20M4 21V8h6v13m0-17h9v17M7 12v1m0 3v1m6-9h3m-3 4h3m-3 4h3',
 door:'M3 21h18M5 21V3h14v18M5 3l10 3v15m-3-8v1',
 chart:'M3 3v18h18M6 15l5-6 4 3 6-8',
 back:'M20 12H4m6-6-6 6 6 6',
 speaker:'M3 9v6h5l5 4V5L8 9H3m13 0q3 3 0 6m3-9q6 6 0 12',
 snow:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l3-1V6m10 12v-3l3-1M4 14l3 1v3m10-12v3l3 1',
 fog:'M3 6h18M6 10h13M2 14h13m3 0h4M5 18h15',
 wet:'M5 14a4.5 4.5 0 0 1 1-9 6 6 0 0 1 11 2 4 4 0 0 1 2 8M9 13l-2 5m7-5-3 8m7-4-1 3',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
 sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 search:'M20 20l-4.5-4.5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
 cup:'M7 3h10v6a5 5 0 0 1-10 0Z M7 5H3v2q0 5 5 5m9-7h4v2q0 5-5 5m-4 2v5m-4 2h8m-6-1h4',
 aim:'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0 M12 1v5m0 12v5M1 12h5m12 0h5 M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',x:'M6 6l12 12M18 6 6 18',
 map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15m6-12v15',
 people:'M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-2q0-4 8-4t8 4v2M18 5q5 3 0 6m2 4q3 1 3 5',
 house:'M2 11l10-9 10 9M5 9v12h5v-7h4v7h5V9',
 pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 store:'M4 11v10h16V11 M2 9l3-6h14l3 6q0 5-5 2-3 3-5 0-3 3-5 0-5 3-5-2ZM9 21v-6h5v6 M8 8l1-5m7 5-1-5',
 key:'M21 8a6 6 0 0 1-8 6l-7 7H3v-4l6-6A6.25 6.25 0 1 1 21 8M16 7l.5.5',
 crane:'M3 6h18L8 2 3 6ZM7 6v15m4-15v15m-6 0h8m5-15v7q3 3-1 4l-1-1M7 8l4 4-4 4 4 4',
 school:'M2 9l10-5 10 5-10 5ZM6 12v5q6 4 12 0v-5M22 9v7',
 pc:'M3 3h18v13H3ZM8 21h8m-4-5v5',tool:'M13 7a5 5 0 0 0-1 5l-8 6a2 2 0 1 0 3 3l7-8a6 6 0 0 0 7-7l-4 4-3-3 4-4a6 6 0 0 0-5 4Z',
 ice:'M3 4l7 14h10q2 0 1 3H9L2 7m14 6 5-9m-18 16h2',
 box:'M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M8 4l9 5',
 bin:'M3 6h18M5 6l1 15h12l1-15M9 6V3h6v3M10 10v7m4-7v7',
 med:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',metro:'M2 19h5m10 0h5M4 19 7 5l5 10 5-10 3 14',
 paper:'M5 4h16v16H4q-2 0-2-2V8h3ZM5 8v10M9 8h8m-8 4h8m-8 4h5',
 ball:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 7l5 4-2 5H9l-2-5ZM12 7V2m5 9 5-2M7 11 2 9m13 7 3 4m-9-4-3 4',
 check:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M8 12l3 3 6-6'
};
function icon(k){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)));
const groups=['Весь район','Герои','Места','Конкуренты','Аренда','Дома'], money=n=>n.toLocaleString('ru-RU')+' ₽',face=o=>'<span class="face" style="--c:'+o.color+'"><img alt="" draggable="false" src="'+o.id+'.png"></span>';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
// The letterforms are paths so that the show's title also works offline on phones.
document.querySelectorAll('.brand').forEach((el,i)=>{
 const letters="M1 2H9V16H16V2H24V40H16V24H9V40H1Z M27 2H36L40 18L44 2H53L43 33Q41 40 33 40H29V32H32Q37 32 36 29Z M55 2H77V40H69V10H63L62 29Q62 41 51 40V32Q55 32 55 27Z M82 2H102V10H90V17H100V24H90V32H102V40H82Z M106 2H120Q129 2 129 11V14Q129 19 125 20Q130 21 130 27V31Q130 40 121 40H106Z M114 9V17H118Q121 17 121 14V12Q121 9 118 9Z M114 24V33H119Q122 33 122 30V27Q122 24 119 24Z M135 2H143V16H148Q158 16 158 26V30Q158 40 148 40H135Z M143 23V33H147Q150 33 150 30V26Q150 23 147 23Z M161 2H169V40H161Z M174 2H194V10H182V17H192V24H182V32H194V40H174Z";
 el.innerHTML='<svg viewBox="-4 -3 204 53" role="img" aria-label="Нулевые"><defs><linearGradient id="gold'+i+'" x2="0" y2="1"><stop stop-color="#fffadc"/><stop offset=".55" stop-color="#ffd488"/><stop offset="1" stop-color="#ff915d"/></linearGradient></defs><g fill-rule="evenodd" stroke="#191628" stroke-linejoin="round"><path d="'+letters+'" transform="translate(0,5)" stroke-width="6" fill="#151422"/><path d="'+letters+'" transform="translate(0,4)" fill="#d94b32"/><path d="'+letters+'" fill="url(#gold'+i+')" stroke-width="2.2"/></g></svg>'
});
for(const [cx,cy] of [[670,459],[877,458],[690,585],[866,585]]){
 let light=document.createElement('i');light.className='light';light.style.cssText='left:'+cx+'px;top:'+cy+'px;animation-delay:-'+cx%5+'s';$('#life').append(light)
}
for(const [cx,cy] of [[317,122],[1294,63],[1061,791],[147,715],[828,267],[1192,370],[431,951],[671,259],[1124,1004],[984,54],[706,657],[191,512],[520,714],[98,212],[1525,595],[627,1014]]) {
 let drop=document.createElement('i');drop.className='ripple';drop.style.cssText='left:'+cx+'px;top:'+cy+'px;animation-delay:-'+(cx%65)/10+'s';$('#life').append(drop)
}
let W,H,k=1,x=0,y=0,base,small,layer=0,raf,hideHint,focusBefore,cameraBefore,flight=false,fade,interval;
const buttons=groups.map((v,i)=>{
 let b=document.createElement('button');b.innerHTML=icon(['map','people','pin','store','key','house'][i])+'<span>'+v+'</span>';b.onclick=()=>selectLayer(i);b.setAttribute('aria-pressed',i===0);$('#filters').append(b);return b
});
function hint(s){clearTimeout(hideHint);$('#hint').textContent=s;$('#hint').classList.add('on');hideHint=setTimeout(()=>$('#hint').classList.remove('on'),2800)}
const designated=[0,1,9,12], initial=all.filter(o=>o.group==='Герои'||designated.includes(locations.indexOf(o))||[0,2,5,6,7].includes(extras.indexOf(o)));
all.forEach((o,i)=>{
 o.index=i;
 const b=document.createElement('button'),hero=o.id!=null;
 b.className='pin '+(hero?'hero':'spot');
 b.setAttribute('aria-label',o.name+(o.group==='Аренда'?' · Сдаётся':''));
 b.style.setProperty('--c',o.color||'#fff');
 b.innerHTML=hero?face(o)+'<span class="tag">'+o.name+'</span>':'<span class="'+(o.icon==='key'?'sign':'node '+o.icon)+'">'+icon(o.icon)+(o.icon==='key'?'Сдаётся':'')+'</span><span class="pop">'+o.name+'</span>';
 b.onclick=()=>{if(!moved)openCard(o)};
 o.b=b;markers.append(b);
});
function size(){
 W=stage.clientWidth;H=stage.clientHeight;small=W<741;
 base=Math.max(W/1536,H/1024);
 if(W/H>1.84) base=Math.max(H/930,W/1750);
}
function frame(){let q=base;return {k:q,x:W*.5-768*q,y:H*.5-515*q}}
function bound(c){
 let padX= Math.max(0,(W-1536*c.k)/2),padY=Math.max(0,(H-1024*c.k)/2);
 const rim=Math.min(200,W*.17);
 c.x=padX>.1?padX:clamp(c.x,W-1536*c.k-rim,rim);
 c.y=clamp(c.y,Math.min(padY,H-districtHeight()*c.k-H*.18),Math.max(padY,H*.18));return c
}
function assign(c){x=c.x;y=c.y;k=c.k;paint()}
function go(c,ms=550,unbounded=false){
 cancelAnimationFrame(raf);if(!unbounded)c=bound(c);let a=x,b=y,z=k,t=performance.now();
 if(!ms||reduced){assign(c);return}
 function run(now){let f=clamp((now-t)/ms,0,1);let e=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;assign({x:a+(c.x-a)*e,y:b+(c.y-b)*e,k:z+(c.k-z)*e});if(f<1)raf=requestAnimationFrame(run)}
 raf=requestAnimationFrame(run)
}
function paint(){
 world.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+k+')';
 const detail=k/base>1.28,seen=[],allVisible=layer===0;
 for(const o of all){
 let b=o.b,hero=o.id!=null,px=x+k*o.x,py=y+k*o.y;
 let visible=o.available!==false&&(allVisible?(initial.includes(o)||o.south||detail&&o.group!=='Дома'):o.group===groups[layer])&&px>-50&&px<W+50&&py>-50&&py<H+90;
 if(visible&&!hero&&allVisible&&k<base*.62)visible=false; if(visible&&!hero&&allVisible){
   if(seen.some(p=>Math.abs(p[0]-px)<(o.icon==='key'?73:49)&&Math.abs(p[1]-py)<(p[2]?65:39)))visible=false;
 }
 if(!visible){if(!b.hidden)b.hidden=true;continue}
 let sy=py;
 if(!small&&!hero&&py>=0&&py<26)sy=32;
 if(hero&&py>-8&&py<188&&Math.abs(px-W*.5)<246)sy=Math.max(sy,small?211:181);
 const upperRight=px>W-(small?145:305),upperLeft=px<(small?176:248);
 if(hero){
   sy=Math.max(sy,py+22);
   if(py>-8&&py<H+30){
    const mini=H<=550&&!small;
    sy=clamp(sy,mini?143:(upperRight||upperLeft)?(small?210:192):small?205:112,H-(small?86:102));
    for(const [u,v,isHero] of seen){
     if(!isHero||Math.abs(u-px)>74||Math.abs(sy-36-v)>79)continue;
     const below=v+36+(mini?77:89);
     if(below<=H-72)sy=below;
     else if(v-53>156)sy=v-53;
     else px+=px>W/2?-77:77;
    }
   }
 }
 if(!hero&&(upperRight||upperLeft)&&py<(small?94:115)&&py>0)sy=small?100:129;
 if(!hero&&py>H-92&&py<H+10&&Math.abs(px-W/2)<Math.min(W/2,385))sy=H-115;
 if(!hero&&o.icon==='key')sy-=8;if(!hero&&sy>0&&sy<(small?152:100)&&(small||Math.abs(px-W*.5)<230))sy=small?158:109;
 seen.push([px,hero?sy-36:sy,hero]);
 const show=(!allVisible&&!hero&&o.icon!=='key'&&px>99&&px<W-99&&py>106&&py<H-62&&!seen.slice(0,-1).some(p=>Math.abs(px-p[0])<163&&Math.abs(sy-p[1])<69));
 b.classList.toggle('show',show);
 b.hidden=false;
 b.style.transform='translate3d('+px.toFixed(1)+'px,'+sy.toFixed(1)+'px,0) translate(-50%,'+(hero?'-100%':'-50%')+')';
 }
 $('#minus').disabled=k<=minZoom()+.001;$('#plus').disabled=k>=base*3.6-.001;
}
function fit(q=1){go(frame(),q?620:0)}
function minZoom(){return Math.min(base*.74,W/1536)}
function zoom(r,px=W/2,py=H/2,ms=250){
 let v=clamp(k*r,minZoom(),base*3.6);go({k:v,x:px-(px-x)*v/k,y:py-(py-y)*v/k},ms)
}
function selectLayer(i){
 layer=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));paint();
 if(!i){fit();return}
 if(small){
  const list=all.filter(o=>o.available!==false&&o.group===groups[i]);listPanel(groups[i],list);return
 }
 const targets=all.filter(o=>o.available!==false&&o.group===groups[i]),a=targets.map(o=>o.x),b=targets.map(o=>o.y),left=Math.min(...a),right=Math.max(...a),top=Math.min(...b),bottom=Math.max(...b);
 const q=clamp(Math.min((W-128)/(right-left),(H-215)/(bottom-top)),base*.74,base*1.22);
 go({x:W/2-(left+right)*q/2,y:H/2+13-(top+bottom)*q/2,k:q})
}
$('#plus').onclick=()=>zoom(1.3);$('#minus').onclick=()=>zoom(1/1.3);$('#home').onclick=()=>selectLayer(0);
let moved=false,startX,startY,distance,last,points=new Map(),lastTap=0;
function center(){let a=Array.from(points.values());return a.length===1?a[0]:{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}}
function spread(){let a=Array.from(points.values());return a.length<2?0:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}
stage.addEventListener('pointerdown',e=>{
 if(e.button!==0||mode==='tour')return;cancelAnimationFrame(raf);
 if(!points.size){moved=false;startX=e.clientX;startY=e.clientY}
 points.set(e.pointerId,{x:e.clientX,y:e.clientY});last=center();distance=spread();
 if(points.size>1)moved=true;
 if(!e.target.closest('button'))stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove',e=>{
 if(!points.has(e.pointerId))return;
 if(!moved&&Math.hypot(startX-e.clientX,startY-e.clientY)<4)return;
 moved=true;stage.classList.add('drag');stage.setPointerCapture(e.pointerId);
 points.set(e.pointerId,{x:e.clientX,y:e.clientY});
 const c=center(),nd=spread(),v=distance>0?clamp(k*nd/distance,minZoom(),base*3.6):k;
 assign(bound({x:c.x-(last.x-x)*v/k,y:c.y-(last.y-y)*v/k,k:v}));distance=nd;last=c;
});
function up(e){
 if(!points.has(e.pointerId))return;points.delete(e.pointerId);
 if(points.size){last=center();distance=spread();return}
 stage.classList.remove('drag');
 if(e.type==='pointerup'&&!moved&&!e.target.closest('button')){
 let u=(e.clientX-x)/k,v=(e.clientY-y)/k;
 const near=(layer?all.filter(o=>o.group===groups[layer]):[...locations,...extras,...homes,...south]).filter(o=>o.available!==false&&Math.abs(o.x-u)<(o.group==='Дома'?71:45)&&Math.abs(o.y-v)<40).sort((a,b)=>Math.hypot(a.x-u,a.y-v)-Math.hypot(b.x-u,b.y-v))[0];
 if(!mode&&near&&near.available!==false)openCard(near);else if(Date.now()-lastTap<350)zoom(1.6,e.clientX,e.clientY);lastTap=Date.now();
 }
 setTimeout(()=>moved=false,50)
}
window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
stage.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-clamp(e.deltaY,-140,140)*.00175),e.clientX,e.clientY,0)},{passive:false});
function show(html,c=null){
 panel.classList.remove('wide','roomView');
 if(panel.hidden){focusBefore=document.activeElement;cameraBefore={x,y,k};panel.hidden=false;veil.hidden=false;stage.inert=true;$('#ui').inert=true}
 content.innerHTML=html;panel.scrollTop=0;
 content.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>openCard(all[+b.dataset.id]));
 $('#close').focus({preventScroll:true});
 if(c){const v=clamp(k,base*1.52,base*2.4);go({k:v,x:Math.min(35,(small?W/2:(W-panel.offsetWidth)/2)-v*c.x),y:clamp((small?Math.max(107,(H-panel.offsetHeight)*.5+13):H*.5)-v*c.y,(small?H-panel.offsetHeight:H)-districtHeight()*v-30,32)},530,true)}
}
function closePanel(stay=false){if(panel.hidden)return;panel.hidden=true;veil.hidden=true;stage.inert=false;$('#ui').inert=false;if(!stay&&cameraBefore)go(cameraBefore);if(focusBefore)focusBefore.focus({preventScroll:true})}
$('#close').onclick=veil.onclick=()=>closePanel();
function row(o,rank=''){return '<button class="row" data-id="'+o.index+'">'+(rank?'<span class="rank">'+rank+'</span>':'')+(o.color?face(o):icon(o.icon))+'<span>'+o.name+(rank?'':'<small>'+(o.job||o.group)+'</small>')+'</span>'+(o.color?'<span class="end">'+money(o.money)+'</span>':'')+'</button>'}
function openCard(o){
 let html='<div style="--c:'+(o.color||'#ffca70')+'"><div class="kicker">'+(o.color?('После '+(current+1)+'-й серии'):o.group+(o.south?' · Вымышленное место':o.extra?' · Прототип':''))+'</div>';
 if(o.color){
  let pl=locations.find(p=>p.name===o.place);
  html+='<div class="mini">'+face(o)+'<div><h1 id="caption">'+o.name+'</h1><p>'+o.job+'</p></div></div><div class="stat"><div class="sub">Общий баланс</div><div class="big">'+money(o.money)+'</div></div><h2>Достижения</h2><ul>'+o.ach.map(v=>'<li>'+icon('check')+v+'</li>').join('')+'</ul><h2>На карте</h2>'+row(pl);
 }else{
  html+='<h1 id="caption">'+o.name+'</h1>'+(o.job?'<div class="sub">'+o.job+'</div>':'')+'<p>'+o.desc+'</p>';
  if(roomFor(o))html+='<button id="enter" class="go primary">'+icon('door')+'Войти внутрь</button>';
  if(o.price)html+='<div class="stat"><div class="sub">'+o.rate+'</div><div class="big">'+o.price+'</div><div class="sub">Условная цена для прототипа</div></div>';
  if(o.ids?.length)html+='<h2>'+(o.group==='Конкуренты'?'С кем конкурирует':'Герои')+'</h2>'+o.ids.map(i=>row(people[i])).join('');
 }
 show(html+'<button class="go" id="locate">'+icon('aim')+'Показать на карте</button></div>',o);
 if(o.color)heroLinks(o);
 if($('#enter'))$('#enter').onclick=()=>enterRoom(o);
 $('#locate').onclick=()=>{
   closePanel(true);layer=groups.indexOf(o.group);buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===layer));
   let v=Math.max(k,base*1.6);go({x:W/2-o.x*v,y:H/2-o.y*v,k:v});
   o.b.animate([{filter:'brightness(1)'},{filter:'brightness(1.65)'},{filter:'brightness(1)'}],{duration:800,iterations:2})
 }
}
function listPanel(name,list){show('<div class="kicker">Карта района</div><h1 id="caption">'+name+'</h1><div id="matches">'+list.map(o=>row(o)).join('')+'</div><button class="go" id="backmap">'+icon('map')+'К карте</button>');$('#backmap').onclick=()=>closePanel()}
$('#score').onclick=standings;
$('#search').onclick=()=>{
 show('<div class="kicker">Москва · 2000</div><h1 id="caption">Поиск по району</h1><input id="query" type="search" placeholder="Герой, место или магазин" aria-label="Поиск по району"><div id="matches"></div>');
 let q=$('#query'),norm=v=>v.toLowerCase().replaceAll('ё','е');
 q.oninput=()=>{let a=all.filter(o=>o.available!==false&&norm([o.name,o.job,o.group,o.place,o.desc,o.icon==='key'?'сдаётся':''].join(' ')).includes(norm(q.value.trim())));$('#matches').innerHTML=a.length?a.map(o=>row(o)).join(''):'<p>Совпадений нет. Попробуйте другое название.</p>';$('#matches').querySelectorAll('button').forEach(b=>b.onclick=()=>openCard(all[+b.dataset.id]))};
 q.oninput();q.focus()
};
function endFly(){
 if(!flight)return;flight=false;clearTimeout(interval);document.body.classList.remove('flight');intro.style.opacity='0';intro.style.pointerEvents='none';stage.inert=false;$('#ui').inert=false;go(frame(),460);
 fade=setTimeout(()=>{intro.hidden=true},560)
}
function fly(){
 if(reduced){fit(0);return}
 clearTimeout(fade);flight=true;stage.inert=true;$('#ui').inert=true;intro.hidden=false;intro.style.pointerEvents='auto';intro.style.opacity='1';document.body.classList.add('flight');$('#skip').focus({preventScroll:true});
 let v=base*2.38;assign({x:W/2-529*v,y:H/2-712*v,k:v});
 const start=performance.now(),f=frame(),a=x,b=y;
 function glide(now){if(!flight)return;let t=clamp((now-start)/3060,0,1),e=1-(1-t)**2.4;
 assign({x:a+(f.x-a)*e-Math.sin(t*Math.PI)*W*.075,y:b+(f.y-b)*e,k:v+(base-v)*e});if(t<1)raf=requestAnimationFrame(glide)}
 raf=requestAnimationFrame(glide);interval=setTimeout(endFly,2640)
}
intro.onclick=endFly;$('#logo').onclick=fly;
document.addEventListener('keydown',e=>{
 if(mode){if(e.key==='Escape')leave();else if(mode==='tour'){if(e.key==='ArrowRight')tourStop(step+1);if(e.key==='ArrowLeft'&&step)tourStop(step-1)}return}
 if(flight){if(['Escape',' ','Enter'].includes(e.key))endFly();return}
 if(!panel.hidden){
 if(e.key==='Escape')closePanel();
 if(e.key==='Tab'){
 const items=panel.querySelectorAll('button:not(:disabled),input,select'),first=items[0],last=items[items.length-1];
 if(e.shiftKey&&document.activeElement===first){last.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===last){first.focus();e.preventDefault()}
 }return}
 const d={ArrowUp:[0,92],ArrowDown:[0,-92],ArrowRight:[-92,0],ArrowLeft:[92,0]}[e.key];
 if(d){e.preventDefault();go({x:x+d[0],y:y+d[1],k},170)}
 if(e.key==='+'||e.key==='=')zoom(1.3);if(e.key==='-')zoom(.77);if(e.key==='0')fit();if(e.key==='/'){e.preventDefault();$('#search').click()}
});
window.addEventListener('resize',()=>{if(!panel.hidden&&document.activeElement===$('#query')&&W===stage.clientWidth)return;size();if(flight)endFly();if(mode==='tour'){tourStop(step);return}fit(0);if(!panel.hidden)cameraBefore=frame()});
initStory();size();fit(0);initAtmosphere();if($('#ground').complete)fly();else $('#ground').onload=fly;
