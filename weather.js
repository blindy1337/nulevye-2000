'use strict';
// Daylight follows a January day in Moscow. The weather belongs to the fictional district.
function moscowCycle(date){
 const time=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(date);
 const [h,m]=time.split(':').map(Number),t=h+m/60;
 const night=Math.max(0,Math.min(1,(9.5-t)/1.5),Math.min(1,(t-16)/1.5));
 return {time,night,phase:t<6||t>=22?'Ночь':t<10?'Утро':t<16?'День':'Вечер'};
}
function lighting(){
 const lights=document.createElement('div');
 lights.id='nightLights';lights.setAttribute('aria-hidden','true');
 let html='';
 for(const [a,b,len,side=0] of [[52,354,210],[319,354,192],[698,318,210],[1258,342,195],[226,623,164],[1142,635,195],[269,828,313],[739,734,310],[1155,842,165],[1358,853,148],[273,968,211],[665,918,233],[68,426,250,1],[166,580,266,1],[396,370,227,1],[510,477,145,1],[974,320,150,1],[1200,285,230,1],[1517,353,230,1],[1065,453,254,1]]){
  for(let i=8;i<len;i+=15){
   const d=(a*7+b+i*17)%19;if(d>10)continue;
   html+='<i class="window" style="left:'+(a+(side?0:i))+'px;top:'+(b+(side?i:0))+'px;opacity:'+(0.45+d*.05)+';rotate:'+(side?'-90':'0')+'deg"></i>';
  }
 }
 for(const [a,b] of [[670,459],[877,458],[690,585],[866,585],[120,935],[260,521],[306,909],[768,932],[1347,506],[339,254],[621,240],[1054,210],[1107,282],[627,615],[628,776],[638,970],[1109,739],[1299,226],[408,875],[870,242],[40,396],[995,159],[1354,134],[1284,957],[1155,888],[1407,948],[133,628]]){
  html+='<i class="lantern" style="left:'+a+'px;top:'+b+'px"></i>';
 }
 for(const [a,b,j] of [[847,1150,1],[959,1183,1],[1210,1140,2],[1311,1140,2],[1452,1140,2],[1272,1171,2]]){
  html+='<i class="lantern block'+j+'" style="left:'+a+'px;top:'+b+'px"></i>';
 }
 lights.innerHTML=html;$('#finds').before(lights);
}
function initAtmosphere(){
 lighting();
 const sky=$('#sky'),ctx=sky.getContext('2d'),body=document.body,store='nulevye.weather.2';
 let preference='auto',actual='',cycle,last=0,frame=0,effects=null;
 const titles={auto:'Смена погоды',snow:'Снегопад',fog:'Туман',wet:'Оттепель',off:'Без эффектов'};
 try{const s=localStorage.getItem(store);if(Object.hasOwn(titles,s))preference=s}catch{}
 const flakes=Array.from({length:225},()=>({x:Math.random(),y:Math.random(),z:.35+Math.random()*.95}));
 function weatherFrame(ms){
  frame=0;
  if(document.hidden||!['snow','wet'].includes(actual))return;
  const wet=actual==='wet';
  if(ms-last>40||!last||reduced){
   last=ms;const w=sky.width,h=sky.height;
   ctx.clearRect(0,0,w,h);
   const count=Math.min(225,Math.floor(w*h/5300)+26);
   ctx.lineCap='round';
   for(let i=0;i<count;i++){
    const f=flakes[i],s=f.z,t=ms*.001,px=(f.x*w+t*s*(wet?26:12)+12*Math.sin(t+i)+w)%w,py=(f.y*h+t*s*(wet?180:31))%h;
    ctx.beginPath();
    if(wet){ctx.strokeStyle='rgba(224,232,250,'+(.17*s)+')';ctx.moveTo(px,py);ctx.lineTo(px+s,py+6*s);ctx.stroke()}
    else{ctx.fillStyle='rgba(255,253,246,'+(.64*s)+')';ctx.arc(px,py,1.65*s,0,Math.PI*2);ctx.fill()}
   }
  }
  if(!reduced)frame=requestAnimationFrame(weatherFrame);
 }
 function resetSky(){
  cancelAnimationFrame(frame);
  const q=Math.min(1,1750/Math.max(W,H));sky.width=Math.floor(W*q);sky.height=Math.floor(H*q);
  last=0;weatherFrame(performance.now());
 }
 function update(){
  cycle=moscowCycle(new Date());
  const type=preference==='auto'?['snow','fog','wet'][Math.floor(Date.now()/180000)%3]:preference;
  if(type!==actual){actual=type;body.dataset.weather=type;resetSky()}
  body.style.setProperty('--night',cycle.night);
  $('#msk').textContent=cycle.time;
  $('#weatherIcon').innerHTML=icon(actual==='off'?cycle.night>.55?'moon':'sun':actual);
  $('#air').title=cycle.time+' МСК · '+cycle.phase+' · '+titles[actual]+' · Настроить звук';
  if($('#forecast'))$('#forecast').textContent=cycle.time+' МСК · '+cycle.phase+' · '+titles[actual];
 }
 function soundState(){
  if(!$('#ambience'))return;
  $('#ambience').setAttribute('aria-pressed',String(!!effects));
  $('#soundText').textContent=effects?'Включён':'Выключен';
 }
 function showAir(){
  show('<div class="kicker">Москва · январь 2000</div><h1 id="caption">Атмосфера</h1><div id="forecast"></div>'+
  '<p class="sub">За окном московское время. К вечеру в домах зажигается свет.</p><h2>Погода в районе</h2>'+
  '<div class="conditions">'+Object.keys(titles).map(s=>'<button aria-pressed="'+(s===preference)+'" data-sky="'+s+'">'+icon(s==='auto'?'aim':s==='off'?'x':s)+titles[s]+'</button>').join('')+'</div>'+
  '<p class="sub">В режиме смены погоды снег, туман и оттепель чередуются каждые три минуты.</p>'+
  '<button class="go" id="ambience">'+icon('speaker')+'Звук улицы <b id="soundText"></b></button><p class="sub">Слышны ветер, шаги и гул поездов у метро. Приблизь карту, чтобы расслышать детали.</p>');
  update();soundState();
  content.querySelectorAll('[data-sky]').forEach(b=>b.onclick=()=>{
   preference=b.dataset.sky;
   try{localStorage.setItem(store,preference)}catch{}
   content.querySelectorAll('[data-sky]').forEach(v=>v.setAttribute('aria-pressed',v===b));update();
  });
  $('#ambience').onclick=async()=>{
   const btn=$('#ambience');btn.disabled=true;
   try{
    if(effects){effects.stop();effects=null}
    else effects=await streetAudio(()=>actual);
   }catch{hint('Браузер не разрешил звук');effects=null}
   btn.disabled=false;soundState();
  };
 }
 $('#air').onclick=showAir;
 window.addEventListener('resize',resetSky);
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden){update();resetSky()}
  effects?.visibility();
 });
 update();setInterval(update,10000);
}
// Procedural street sounds. No recording, microphone or external audio sources.
async function streetAudio(weather){
 const ac=new (window.AudioContext||window.webkitAudioContext)();
 try{await ac.resume()}catch(e){ac.close();throw e}
 const noise=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),samples=noise.getChannelData(0);
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
 const out=ac.createGain();out.gain.value=.44;out.connect(ac.destination);
 function band(freq,q,vol){
  const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),amp=ac.createGain();
  src.buffer=noise;src.loop=true;filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=q;
  amp.gain.value=vol;src.connect(filter).connect(amp).connect(out);src.start(0,Math.random()*3);
  return {filter,amp:amp.gain};
 }
 const wind=band(420,1.2,.14),rail=band(105,.85,0),shoes=band(900,1,0),rustle=band(3900,.6,0),wheels=band(1280,8,0);
 let pace=0;
 const timer=setInterval(()=>{
  if(ac.state!=='running')return;
  const t=ac.currentTime,wet=weather()==='wet',street=weather()!=='off';
  const dist=Math.hypot((W/2-x)/k-126,(H/2-y)/k-921),near=Math.max(0,1-dist/610);
  const train=near*(.14+.86*Math.max(0,Math.cos(t*.38))**2),inside=panel.classList.contains('roomView')&&!panel.hidden;
  out.gain.setTargetAtTime(inside?.12:.44,t,.18);
  wind.filter.frequency.setTargetAtTime(360+100*Math.sin(t*.47)+65*Math.sin(t*1.4),t,.36);
  wind.amp.setTargetAtTime(street?.18+.045*Math.sin(t*.77):.08,t,.35);
  rail.amp.setTargetAtTime(train*1.05,t,.2);wheels.amp.setTargetAtTime(train*.086,t,.15);
  rail.filter.frequency.setTargetAtTime(123+27*Math.sin(t*.38),t,.28);
  rustle.amp.setTargetAtTime(wet?.024:.002,t,.1);
  if(pace++%17<10){
   shoes.filter.frequency.setValueAtTime(500+Math.random()*490,t);
   shoes.amp.setValueAtTime(.0001,t);
   shoes.amp.exponentialRampToValueAtTime((pace%2?.15:.12)*clamp(k/base,.6,2),t+.023);
   shoes.amp.exponentialRampToValueAtTime(.0001,t+.28);
  }
 },490);
 return {visibility:()=>document.hidden?ac.suspend():ac.resume(),stop(){clearInterval(timer);ac.close()}};
}
