'use strict';
// All coordinates below are on the original 1536 × 1024 map plane.
function startStreets(parent){
 const button=document.getElementById('traffic'),key='nulevye.traffic.v1',ink='#241e2c',pi=Math.PI;
 const low=matchMedia('(prefers-reduced-motion:reduce)');
 const TAU=pi*2,actors=[],cars=[],birdsEye=4;
 let enabled=false,now=3.1,elapsed=0,last=0,frameId=0,g;
 try{enabled=localStorage.getItem(key)==='on'}catch{}
 const sin=Math.sin,cos=Math.cos;
 function sprite(w,h,label){
  const canvas=document.createElement('canvas');
  canvas.className='streetSprite '+label;
  canvas.width=w*birdsEye;canvas.height=h*birdsEye;
  canvas.style.cssText='width:'+w+'px;height:'+h+'px;margin-left:'+(-w/2)+'px;margin-top:'+(-h/2)+'px';
  parent.appendChild(canvas);
  let ctx=canvas.getContext('2d');ctx.translate(canvas.width/2,canvas.height/2);ctx.scale(birdsEye,birdsEye);ctx.lineJoin='round';ctx.lineCap='round';
  return {canvas,w,h,ctx};
 }
 function pos(s,x,y,angle=0,scale=1){
  s.canvas.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) rotate('+angle.toFixed(4)+'rad) scale('+scale.toFixed(3)+')';
 }
 function paint(fill,edge,width){
   if(fill){g.fillStyle=fill;g.fill()}
   if(edge){g.lineWidth=width;g.strokeStyle=edge;g.stroke()}
 }
 function oval(x,y,w,h,c,k,b=.65,a=0){
  g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);paint(c,k,b)
 }
 function rect(x,y,w,h,r,c,k,b=.65){
  g.beginPath();g.roundRect(x,y,w,h,r);paint(c,k,b)
 }
 function poly(v,c,k,b=.68){
  g.beginPath();g.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)g.lineTo(v[i],v[i+1]);if(c)g.closePath();paint(c,k,b)
 }
 function bar(x,y,u,v,c,b=1){poly([x,y,u,v],null,c,b)}
 function grad(x,y,u,v,...c){
  let f=g.createLinearGradient(x,y,u,v);c.forEach((a,i)=>f.addColorStop(i/(c.length-1),a));return f
 }
 const wardrobe=[
 // coat, fold, hat, scarf
 ['#b74a3b','#802837','#3b3046','#f9ad44'],['#346889','#1c3455','#b63c39','#e3d098'],
 ['#467d78','#1a4449','#262537','#d79042'],['#c28943','#824c38','#6e2f47','#f5dbac'],
 ['#6b507c','#3d375f','#e8bba7','#c74e63'],['#394259','#1b2534','#694534','#8dadbe'],
 ['#aa6448','#683641','#313446','#e9ce93'],['#546e88','#233957','#dbb687','#922e36']
 ];
 function person(s,t,dx,dy,pace,skating=false){
  const [coat,fold,hat,scarf]=wardrobe[s.outfit],a=sin(t)*pace,lift=Math.abs(cos(t))*pace;
  const face=dx<0?-1:1,back=dy<-.68,side=Math.abs(dx),gait=skating?2.65:1.85;
  g=s.ctx;g.clearRect(-16,-17,32,34);
  g.save();g.scale(face,1);
  oval(0,7.8,5.8,1.52,'#22152f52');oval(-.15,7.7,3.8,.9,'#21172246');
  const stride=a*gait;
  for(let j of [-1,1]){
   const foot=j*(1.14+side*stride),z=7.35-(j===1?Math.max(0,a):Math.max(0,-a))*pace+dy*j*stride*.38;
   bar(j*1.15,2,foot,z,ink,2.25);bar(j*1.15,2,foot,z-.3,'#414157',1.0);
   rect(foot-1.14,z-1,2.5+side*.6,1.65,.5,'#382329',ink,.5);
   bar(foot-.65,z-.8,foot+.42,z-.8,'#b98c70',.35);
   if(skating)bar(foot-1.6,z+1,foot+2,z+1,'#e3f5ff',.6)
  }
  g.translate(skating?.7*pace:0,-lift*.48);
  g.rotate(skating?.14*a:.034*a);
  function arm(j){
   let endX=j*(4.05-side*a*1.7+(skating?1.3:0)),endY=1.55+dy*j*stride*.32-(skating?1:.2)*pace;
   bar(j*2.65,-2,endX,endY,ink,2.6);bar(j*2.65,-2,endX,endY,coat,1.65);
   oval(endX,endY+.4,1.02,1.08,'#3c2d35',ink,.45);
   if(s.bag&&j===1){
    bar(endX-.85,endY+2.2,endX,endY+1.2,ink,.42);bar(endX+.85,endY+2.2,endX,endY+1.2,ink,.42);
    rect(endX-1.65,endY+2.1,3.4,3.7,.35,'#d3aa74',ink,.48);
    bar(endX-1.1,endY+4,endX+1.12,endY+4,'#ae5141',.62)
   }
  }
  arm(-1);
  poly([-2.5,-3.5,2.4,-3.5,3.47,-1.7,3.28,3.36,1.5,4.05,-2.37,3.88,-3.42,3.15,-3.33,-1.1],grad(-3,-2,3,3,coat,coat,fold),ink,.85);
  for(let v of [-.2,1.6,3.1])bar(-2.65,v,2.71,v+.08,fold,.41);
  if(!back)bar(side*.8,-1.5,side*.8,3.48,'#efd8bd99',.48);
  arm(1);
  if(s.pack){
    rect(-3.63,-1.34,3.88,4.43,1.1,'#4c475e',ink,.6);
    rect(-3.27,.4,3.08,1.88,.57,'#956549',ink,.42);
    bar(-2.8,-.5,-1,-.5,'#f7c665',.6)
  }
  poly([-1.2,-2.5,-3.4,-1.22,-5.45-pace*.73,-1.53+a*.48,-5.2,-.24+a*.35,-3,.2,-.6,-1.6],scarf,ink,.46);
  oval(0,-2.74,3.38,1.28,scarf,ink,.57);
  oval(side*.72,-4.5,2.72,2.45,back?hat:'#f5af7f',ink,.62);
  if(!back){oval(1+side,-4.33,.34,.39,ink);if(side<.7)oval(-.95+side,-4.33,.34,.39,ink)}
  oval(.02,-6.42,3.12,2.72,hat,ink,.76);
  rect(-3.34,-6.27,6.6,1.55,.65,hat,ink,.48);
  bar(-2.35,-5.8,1.14,-5.8,'#ffecbf70',.42);
  if(s.outfit%3!==2)oval(0,-9,1.01,1,scarf,ink,.43);
  else{rect(-3.25,-6,1.6,3.05,.6,hat,ink,.43);rect(2,-6,1,2,.51,hat,ink,.4)}
  g.restore()
 }
 // Sample smooth, constant-distance paths, shared by tyres and footsteps.
 function track(points){
  let line=[],length=0;
  const append=(x,y)=>{const prev=line.at(-1);if(prev)length+=Math.hypot(prev.x-x,prev.y-y);line.push({x,y,d:length})};
  append(...points[0]);
  for(let i=1;i<points.length;i++){
   const [x,y]=points[i];if(i===points.length-1){append(x,y);break}
   const [ax,ay]=points[i-1],[bx,by]=points[i+1],r=Math.min(19,Math.hypot(ax-x,ay-y)*.36,Math.hypot(bx-x,by-y)*.36);
   let l=r/Math.hypot(ax-x,ay-y),m=r/Math.hypot(bx-x,by-y);
   let sx=x+(ax-x)*l,sy=y+(ay-y)*l,ex=x+(bx-x)*m,ey=y+(by-y)*m;
   for(let j=0;j<=12;j++){let u=j/12,v=1-u;append(v*v*sx+2*u*v*x+u*u*ex,v*v*sy+2*u*v*y+u*u*ey)}
  }
  return {length,sample(d){
   let i=1;while(i<line.length-1&&line[i].d<d)i++;
   const p=line[i-1],q=line[i],ratio=(d-p.d)/(q.d-p.d||1);
   return [p.x+(q.x-p.x)*ratio,p.y+(q.y-p.y)*ratio,Math.atan2(q.y-p.y,q.x-p.x)]
  }}
 }
 function walk(points,outfit,speed,phase,scale=1,bag=false,pack=false,since=0){
  const path=track(points),s=sprite(28,30,'walker');
  Object.assign(s,{outfit,bag,pack});actors.push(t=>{
   if(current<since){s.canvas.hidden=true;return}
   let duration=path.length/speed+1,cycle=2*(duration+1.7),time=(t+phase*cycle)%cycle;
   const reverse=time>cycle/2;time%=cycle/2;
   const p=Math.min(duration,time),ease=p<1?p*p/2:p>duration-1?duration-1-(duration-p)**2/2:p-.5;
   let dist=ease*speed,[x,y,angle]=path.sample(reverse?path.length-dist:dist);
   if(reverse)angle+=pi;
   const pace=Math.min(p,1,duration-p);
   if(!visible(x,y,s))return;
   person(s,dist*.65,cos(angle),sin(angle),pace);pos(s,x,y,0,scale)
  })
 }
 function visible(x,y,s){
   const on=x*k+windowOffset.x>-56&&x*k+windowOffset.x<W+56&&y*k+windowOffset.y>-56&&y*k+windowOffset.y<H+56;
   if(s.canvas.hidden===on)s.canvas.hidden=!on;
   return on
 }
 const windowOffset={x:0,y:0};
 walk([[745,1070],[744,1187],[750,1196],[848,1196],[848,1155]],3,12,.22,1,true,false,1);
 walk([[1187,1156],[1309,1154],[1435,1157]],5,11,.53,1,false,true,2);
 walk([[1405,1142],[1361,1160],[1190,1161],[1162,1143]],0,12,.07,.96,true,false,2);
 // School gates, garages, clinic, kiosk and routes around individual courtyards.
 walk([[384,153],[388,189],[371,215],[374,238]],1,12,.21,.88,false,true);
 walk([[354,234],[365,203],[366,166]],4,11,.3,.83,false,true);
 walk([[686,201],[757,210],[845,202],[933,203],[963,178]],2,12.8,.62,1.02,true);
 walk([[1171,221],[1248,222],[1341,221],[1455,226]],5,11.7,.24,1.03);
 walk([[1353,522],[1418,537],[1409,552],[1326,555]],7,10,.1,1,true);
 walk([[1252,544],[1175,564],[1126,555]],0,13,.82);
 walk([[1124,296],[1123,478],[1126,521]],2,13.5,.6,.96,false,true);
 walk([[289,534],[244,544],[186,541],[138,523],[99,493]],3,14,.08,.96,true);
 walk([[328,673],[388,667],[462,666],[504,671]],6,12,.42);
 walk([[441,666],[390,664],[343,671]],0,11,.38,.74);
 walk([[690,474],[755,474],[780,455],[840,468],[889,480]],4,11,.29);
 walk([[657,646],[728,645],[774,629],[859,647],[913,631]],1,12,.88,1,false,true);
 walk([[953,524],[937,578],[930,619],[957,642]],3,13,.45,.87);
 walk([[1059,320],[1057,394],[1056,432]],6,12,.93);
 walk([[175,889],[172,944],[165,980],[86,990]],2,15,.77);
 walk([[36,973],[65,908],[82,910]],4,10,.27,.97,true);
 walk([[700,965],[778,968],[798,942],[832,970],[899,969]],5,13,.43);
 walk([[1152,982],[1246,985],[1252,945],[1275,903]],2,10,.26,1,true);
 walk([[1357,928],[1360,977],[1420,974],[1457,963],[1462,922]],0,11,.66,.95,true);
 walk([[1412,971],[1367,987],[1290,984]],7,10,.19,.79);
 // Rink: narrow parallel loops, with a glide and push on each stride.
 const ball=sprite(12,12,'football');g=ball.ctx;oval(0,0,2.5,2.5,'#fff2d4',ink,.6);oval(.2,-.35,1.03,.95,ink);
 actors.push(t=>{
  ball.canvas.hidden=current!==0;
  if(current===0)pos(ball,771+sin(t*.85)*57,553+sin(t*1.7)*12)
 });
 for(let i=0;i<5;i++){
  const s=sprite(28,30,'skater');s.outfit=[0,1,5,3,2][i];
  actors.push(t=>{
   const ice=current!==0,phase=i*TAU/5+t*(ice?.39:.51)+.18*sin(t*.75+i*2),rx=(ice?90:73)+7*sin(t*.73+i),ry=(ice?31:26)+4*cos(t*.43+i*3);
   const px=774+rx*cos(phase),py=556+ry*sin(phase);
   if(!visible(px,py,s))return;
   const a=Math.atan2(ry*cos(phase),-rx*sin(phase));
   person(s,t*(ice?3.47:9.4)+i,cos(a),sin(a),ice?.67+.31*sin(2.1*t+i):.92,ice);
   pos(s,px,py,ice?.12*sin(phase*2):0,.91)
  })
 }
// Cars face right in the local drawing; the heading follows each lane.
 function vehicle(type,color,highlight,shadow){
  let s=sprite(114,52,'roadVehicle');g=s.ctx;
  const bus=type==='bus',van=type==='van',hatch=type==='hatch',b=bus?29:van?21:hatch?15:17,h=bus?8.5:van?8:6.55;
  const glass=grad(0,-h,0,h,'#374654','#9bb1be','#536474','#253243'),body=grad(0,-h,0,h,highlight,color,color,shadow);
  rect(-b-1,-h+1,b*2+2,h*2+1,3,'#100f224f');
  for(const side of [-1,1]){
   let u=side*(h-2);
   const glow=grad(b,0,b+25,0,'#ffeaab83','#ffdc8350','#fdd19400');
   poly([b-1,u-1,b+26,u-6,b+26,u+6,b-1,u+1],glow);
   oval(b,u,5.5,2.8,'#ffdaa043');
   oval(-b,u,3,1.8,'#ff4f4036');
   for(let axle of [-b+6,b-6])rect(axle-2.7,h*side-1,5.45,2,.8,'#201a25');
  }
  rect(-b,-h,2*b,2*h,bus?1.6:hatch?3.3:2.15,body,ink,1.02);
  rect(-b+.5,-h+.4,b*2-1,1,.4,'#fff8db73');
  for(let side of [-1,1]){
   rect(b-1.42,side*(h-2.2)-1.42,1.72,2.88,.5,'#ffeebc',ink,.33);
   rect(-b-.35,side*(h-2.2)-1.5,1.63,3,.31,'#e55439',ink,.42);
   rect(b-(bus||van?6:10),side*(h+.12)-.83,2.2,1.68,.72,shadow,ink,.5)
  }
  bar(b,-h+4,b,h-4,'#2c222c',1.05);bar(-b,-h+4,-b,h-4,'#c1b7a9',.78);
  if(bus||van){
   rect(-b+1.7,-h+1,b*2-3.5,h*2-2,1.05,glass,ink,.61);
   for(let i=-b+6;i<b-4;i+=6.25)bar(i,-h+1,i,h-1,color,1.09);
   rect(-b+2.3,-h+3,b*2-8,h*2-6,1.2,grad(0,-h,0,h,'#fff0ce',highlight,color),ink,.53);
   for(let i=-b+4;i<b-8;i+=2.15)bar(i,-h+4,i,h-4,'#62473142',.39);
   if(bus)for(let i of [-16,3,14])rect(i-2,-2,4,4,.7,'#dbcea9','#524848',.52);
   bar(b-3.75,-h+2,b-2,h-5,'#ddf6ff95',.65);
   if(van){bar(-b+2,-h+.75,b-9,-h+.75,'#d7994d',1.16);bar(-b+2,h-.75,b-9,h-.75,'#d7994d',1.16)}
  }else{
   const rear=hatch?-13:-11.4;
   poly([rear,-4.65,-6,-5.52,6,-5.43,10.6,-4.44,10.6,4.49,6,5.52,-6,5.62,rear,4.7],glass,ink,.69);
   bar(-1.5,-5.45,-1.5,5.43,ink,1.13);
   bar(8.36,-4.48,10,1.52,'#f4f6efb0',.81);
   bar(-10,-3.7,-8.75,2.1,'#d7e7ed80',.75);
   rect(hatch?-9.4:-7.2,-4.13,hatch?15.1:12.8,8.26,1.2,body,ink,.62);
   bar(hatch?-8:-6,-3.52,4,-3.52,'#fff5ddaa',.65);
   bar(11,-4.56,b-2,-4.56,highlight,.85);bar(11,4.55,b-2,4.55,shadow,.65);
   for(let j of [-1,1])bar(-b+2,j*5.98,9,j*5.98,'#f9edcb5c',.36)
  }
  s.canvas.hidden=true;return s
 }
 const east=track([[-65,268],[597,268],[638,265],[678,238],[1029,238],[1124,252],[1601,259]]);
 const west=track([[1601,245],[1133,237],[1050,223],[687,223],[655,229],[617,254],[-65,254]]);
 const north=track([[1123,1089],[1104,911],[1096,559],[1096,273],[1096,-65]]);
 const south=track([[1080,-65],[1080,322],[1083,645],[1089,895],[1100,1089]]);
 const turn=track([[642,-60],[642,199],[639,237],[619,254],[563,254],[-65,254]]);
 function trip(path,offset,speed,time,type,colors){
  let s=vehicle(type,...colors);
  cars.push(t=>{
   let d=((t-time+offset/speed+72)%36)*speed;
   if(!enabled||d>path.length){s.canvas.hidden=true;return}
   let [cx,cy,angle]=path.sample(d);
   if(!visible(cx,cy,s))return;
   pos(s,cx,cy,angle,type==='bus'?.79:.88);s.canvas.style.opacity=Math.max(0,Math.min(1,cx/25,cy/25,(1536-cx)/25,(1024-cy)/25)).toFixed(2)
  })
 }
 const cherry=['#ad473f','#ed8770','#752b35'],sand=['#d0bb8e','#fff0c7','#877053'],petrol=['#3e7373','#8fb1a8','#22454f'],sky=['#4e6e93','#a3c7db','#324566'],milk=['#cfcac1','#fff9ed','#94929a'],amber=['#d69349','#f7d692','#ac5e2c'];
 // Clock offsets in seconds at intersections. Opposite lanes stay separated.
 trip(east,715,62,0,'saloon',cherry);
 trip(east,715,59,18,'hatch',petrol);
 trip(west,513,62,1,'saloon',sand);
 trip(west,513,57,19,'bus',amber);
 trip(north,846,60,13,'hatch',sky);
 trip(north,846,60,31,'saloon',milk);
 trip(south,305,57,11.5,'van',milk);
 trip(south,305,57,29.5,'saloon',petrol);
 trip(turn,302,48,13.5,'saloon',sky);
 trip(turn,302,48,31.5,'hatch',cherry);
 function draw(){
  windowOffset.x=x;windowOffset.y=y;
  for(let a of actors)a(elapsed);
  for(let c of cars)c(now)
 }
 function tick(ms){
  frameId=0;if(document.hidden)return;
  if(!last||ms-last>31){
   const dt=last?Math.min(.08,(ms-last)/1000):0;last=ms;
   if(!low.matches)elapsed+=dt;if(enabled)now+=dt;draw()
  }
  if(!low.matches||enabled)frameId=requestAnimationFrame(tick)
 }
 function refresh(){
  if(!frameId)frameId=requestAnimationFrame(tick)
 }
 function sync(){
  button.setAttribute('aria-pressed',String(enabled));button.title=enabled?'Убрать транспорт':'Показать проезжающие машины';
  if(!enabled)for(const s of parent.querySelectorAll('.roadVehicle'))s.hidden=true;
  last=0;refresh()
 }
 button.onclick=()=>{
  enabled=!enabled;sync();
  try{localStorage.setItem(key,enabled?'on':'off')}catch{}
  hint(enabled?'Транспорт включён':'Транспорт выключен')
 };
 document.addEventListener('visibilitychange',()=>{last=0;refresh()});
 low.addEventListener('change',sync);
 const observer=new MutationObserver(()=>{if(low.matches&&!enabled){last=0;refresh()}});
 observer.observe(parent.parentNode,{attributes:true,attributeFilter:['style']});
 sync()
}

