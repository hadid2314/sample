// AXXON 2D cartoon: thick boiling outlines, flat colour, two characters. Every frame is a function of t.
// TL = {dur, lines:[{who,text,a,b}], mouth:[0..1 per 24fps frame]} is injected before drawing.
const W=1080,H=1920,X=document.getElementById('c').getContext('2d'),INK='#1b1422',TEAL='#36d6c8',GOLD='#e8bd5a',RED='#ff4d67',SKIN='#c98d64';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),seg=(t,a,b)=>cl((t-a)/(b-a)),ez=v=>v*v*(3-2*v),mix=(a,b,k)=>a+(b-a)*k,back=v=>1+2.7*(v-1)**3+1.7*(v-1)**2;
let BOIL=0,T=0;
const noise=(i)=>{const s=Math.sin(i*127.1+BOIL*311.7)*43758.5453;return s-Math.floor(s)-.5};
// ---- shapes: everything is a polyline in screen space, wobbled, so the line weight never scales ----
function shape(pts,{fill=null,line=7,stroke=INK,close=true,amp=3.4}={}){const m=X.getTransform(),S=pts.map(([x,y])=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]),out=[];
  const n=S.length,last=close?n:n-1;let k=0;for(let i=0;i<last;i++){const [x0,y0]=S[i],[x1,y1]=S[(i+1)%n],d=Math.hypot(x1-x0,y1-y0),st=Math.max(1,Math.round(d/16)),nx=d?-(y1-y0)/d:0,ny=d?(x1-x0)/d:0;
    for(let j=0;j<st;j++){const f=j/st,w=noise(k++)*amp;out.push([x0+(x1-x0)*f+nx*w,y0+(y1-y0)*f+ny*w])}}
  if(!close)out.push(S[n-1]);X.save();X.setTransform(1,0,0,1,0,0);X.beginPath();out.forEach(([x,y],i)=>i?X.lineTo(x,y):X.moveTo(x,y));if(close)X.closePath();
  if(fill){X.fillStyle=fill;X.fill()}if(line){X.lineWidth=line;X.strokeStyle=stroke;X.lineJoin=X.lineCap='round';X.stroke()}X.restore()}
const ell=(cx,cy,rx,ry,o)=>shape([...Array(40)].map((_,i)=>[cx+Math.cos(i/40*6.2832)*rx,cy+Math.sin(i/40*6.2832)*ry]),o);
const poly=(p,o)=>shape(p,o),box=(x,y,w,h,o,r=24)=>{const p=[];for(const[cx,cy,a0]of[[x+w-r,y+r,-1.571],[x+w-r,y+h-r,0],[x+r,y+h-r,1.571],[x+r,y+r,3.1416]])for(let i=0;i<=5;i++){const a=a0+i/5*1.571;p.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}shape(p,o)};
const curve=(a,b,c,o)=>shape([...Array(21)].map((_,i)=>{const u=i/20,v=1-u;return[v*v*a[0]+2*v*u*b[0]+u*u*c[0],v*v*a[1]+2*v*u*b[1]+u*u*c[1]]}),{close:false,...o});
function at(x,y,s,fn){X.save();X.translate(x,y);X.scale(s,s);fn();X.restore()}
function txt(s,x,y,size,{c='#fff',ol=INK,w=800,rot=0,k=1}={}){X.save();X.translate(x,y);X.rotate(rot);X.scale(k,k);X.font=`${w} ${size}px Inter`;const m=X.measureText(s).width;if(m>980)X.scale(980/m,980/m);
  X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=size*.22;X.strokeStyle=ol;X.strokeText(s,0,0);X.fillStyle=c;X.fillText(s,0,0);X.restore()}
const slam=(s,y,size,start,o={})=>{const p=seg(T,start,start+.4);if(p>0)txt(s,540,y,size,{...o,k:mix(1.6,1,back(p))})};
const band=(cols)=>cols.forEach(([y,c])=>{X.fillStyle=c;X.fillRect(0,y,W,H-y)});
const blink=(seed)=>((T+seed)%3.1)<.12;
function eye(x,y,r,{lid=0,look=[0,0],shut=false}={}){if(shut)return curve([x-r,y],[x,y+r*.4],[x+r,y],{line:7});ell(x,y,r,r*1.08,{fill:'#fff',line:6});ell(x+look[0]*r*.4,y+look[1]*r*.4,r*.22,r*.22,{fill:INK,line:0,amp:1});
  if(lid>0)poly([[x-r,y-r*1.1],[x+r,y-r*1.1],[x+r,y-r+2*r*lid],[x-r,y-r+2*r*lid]],{fill:SKIN,line:6})}
function mouth(x,y,w,open,{smile=0}={}){if(open<.08)return curve([x-w/2,y-smile*10],[x,y+smile*26],[x+w/2,y-smile*10],{line:7});const h=10+open*48;
  shape([...Array(28)].map((_,i)=>{const a=i/28*6.2832;return[x+Math.cos(a)*w/2*(1-open*.25),y+Math.sin(a)*(Math.sin(a)>0?h:h*.35)]}),{fill:'#5a1226',line:6});ell(x,y+h*.6,w*.22,h*.22,{fill:'#ff7a8a',line:0})}
// ---- the student ----
function sam(x,y,s,{talk=0,lid=.45,look=[0,0],happy=false,arm=0}={}){at(x,y+Math.sin(T*2.1)*5,s,()=>{
  poly([[-200,420],[-150,120],[-60,80],[60,80],[150,120],[200,420]],{fill:'#7a4fd0'});poly([[70,95],[150,120],[200,420],[110,420]],{fill:'#5b36a6',line:0});
  curve([-40,110],[-50,190],[-45,230],{line:6,stroke:'#f3e9ff'});curve([40,110],[50,190],[45,230],{line:6,stroke:'#f3e9ff'});
  poly([[-45,40],[45,40],[45,100],[0,125],[-45,100]],{fill:SKIN});ell(0,-70,150,155,{fill:SKIN});
  poly([[-170,-60],[-190,-170],[-130,-150],[-120,-250],[-50,-205],[0,-270],[50,-212],[130,-245],[128,-165],[190,-160],[165,-60],[140,-140],[60,-130],[20,-165],[-30,-125],[-110,-135],[-140,-90]],{fill:'#3a2418'});
  const sh=blink(1.3);eye(-58,-68,46,{lid:happy?0:lid,look,shut:sh});eye(58,-68,46,{lid:happy?0:lid,look,shut:sh});
  for(const d of[-58,58])ell(d,-68,60,60,{line:8,amp:2});curve([2,-75],[0,-85],[-2,-75],{line:8});
  curve([-110,-140-(happy?20:0)],[-60,-158],[-20,-135],{line:10});curve([20,-135],[60,-158],[110,-140-(happy?20:0)],{line:10});
  curve([0,-30],[18,0],[-2,6],{line:5});mouth(0,45,90,talk,{smile:happy?1:-.25});
  if(!happy){curve([-95,-5],[-60,8],[-30,-3],{line:4});curve([30,-3],[60,8],[95,-5],{line:4})}
  if(arm){curve([150,180],[260,120],[250,-40-arm*60],{line:46,amp:2});curve([150,180],[260,120],[250,-40-arm*60],{line:30,stroke:'#7a4fd0',amp:2});ell(250,-62-arm*60,30,34,{fill:SKIN})}})}
// ---- Axxon ----
function axxon(x,y,s,{talk=0,point=0,look=[0,0],cheer=false}={}){at(x,y+Math.sin(T*2.6+1)*6,s,()=>{const f=Math.sin(T*3)*22;
  poly([[-130,80],[-250,300],[-300-f,520],[-150,470],[0,530],[150,470],[300+f,520],[250,300],[130,80]],{fill:'#27314e'});poly([[-190,300],[-230-f,480],[-140,440],[-110,200]],{fill:GOLD,line:0});poly([[190,300],[230+f,480],[140,440],[110,200]],{fill:GOLD,line:0});
  poly([[-165,120],[-70,75],[70,75],[165,120],[185,240],[120,250],[112,470],[-112,470],[-120,250],[-185,240]],{fill:'#237a6f'});poly([[60,90],[165,120],[185,240],[120,250],[112,470],[60,470]],{fill:'#1a5f57',line:0});
  poly([[-60,78],[0,160],[60,78]],{fill:'#27314e'});curve([-62,90],[-110,210],[-75,260],{line:12,stroke:'#0f3f3a'});ell(-74,282,30,30,{fill:GOLD});curve([62,90],[118,190],[80,245],{line:12,stroke:'#0f3f3a'});
  const arm=(d,hx,hy)=>{curve([d*150,140],[d*270,250],[hx,hy],{line:62,amp:2});curve([d*150,140],[d*270,250],[hx,hy],{line:46,stroke:SKIN,amp:2});curve([d*150,140],[d*190,168],[d*208,196],{line:52,stroke:'#237a6f',amp:1});ell(hx,hy,34,36,{fill:SKIN})};
  arm(-1,cheer?-270:-135,cheer?-60:360);arm(1,mix(cheer?270:135,300,point),mix(cheer?-60:360,40,point));
  ell(0,-72,142,165,{fill:'#27314e'});curve([-70,-228],[0,-160],[70,-228],{line:6,stroke:'#46557e'});
  poly([[-112,-125],[0,-105],[112,-125],[106,-52],[0,-66],[-106,-52]],{fill:SKIN,line:6});
  const sh=blink(.4);eye(-68,-90,27,{look,shut:sh});eye(68,-90,27,{look,shut:sh});
  curve([-105,-130],[-55,-142],[-20,-112],{line:11});curve([20,-112],[55,-142],[105,-130],{line:11});
  for(const d of[-1,1])poly([[d*-112,-192],[d*-88,-208],[d*106,52],[d*84,70]],{fill:TEAL,line:6,amp:2});
  ell(0,-44,22,22,{fill:TEAL});ell(0,-44,7,7,{fill:INK,line:0});ell(0,-140,13,13,{fill:GOLD,line:5});ell(0,-2,12,12,{fill:GOLD,line:5});
  if(talk>.06)ell(0,38,34,4+talk*22,{fill:'#0b0f1c',line:5});else curve([-30,36],[0,46],[30,36],{line:6})})}
// ---- scenery ----
function room(){band([[0,'#2b2a5e'],[700,'#35336d'],[1330,'#6b4a3a']]);poly([[0,1330],[W,1330]],{close:false,line:9});
  box(90,300,330,360,{fill:'#15173a',line:10});ell(300,400,46,46,{fill:'#fff3c4'});for(const[a,b]of[[150,380],[180,560],[360,580],[220,470]])ell(a,b,6,6,{fill:'#fff',line:0});poly([[255,300],[255,660]],{close:false,line:10});
  ell(860,420,90,90,{fill:'#fff6e6',line:10});curve([860,420],[860,390],[860,355],{line:10});curve([860,420],[878,405],[892,392],{line:12})}
function desk(){box(60,1260,960,80,{fill:'#a9683f',line:9});box(110,1340,60,300,{fill:'#8a5233'});box(910,1340,60,300,{fill:'#8a5233'});
  poly([[300,1262],[325,1150],[540,1175],[755,1150],[780,1262]],{fill:'#f6f1e4'});curve([540,1175],[540,1220],[540,1262],{line:6});for(let i=0;i<3;i++){curve([360,1185+i*26],[440,1182+i*26],[510,1195+i*26],{line:4});curve([575,1195+i*26],[650,1182+i*26],[725,1185+i*26],{line:4})}
  curve([900,1260],[950,1080],[860,1040],{line:14});poly([[800,1010],[905,1000],[930,1110],[780,1115]],{fill:'#ff8a3d'})}
const flat=(c,c2)=>{band([[0,c],[1380,c2]]);poly([[0,1380],[W,1380]],{close:false,line:9})};
function lung(cx,cy,s){at(cx,cy,s,()=>{poly([[-25,-380],[25,-380],[25,-170],[-25,-170]],{fill:'#cfe9ee'});for(const d of[-1,1]){shape([[40,-230],[150,-240],[260,-130],[310,40],[290,230],[190,250],[90,190],[40,170]].map(([a,b])=>[d*a,b]),{fill:'#ff9fb2'});curve([0,-180],[d*60,-100],[d*150,-70],{line:18,stroke:'#cfe9ee'});curve([d*80,-90],[d*90,0],[d*140,60],{line:12,stroke:'#cfe9ee'})}})}
const ball=(x,y,r,c,l=5)=>ell(x,y,r,r,{fill:c,line:l,amp:1.4});
const rnd=i=>{const s=Math.sin(i*91.7+17.3)*9631.17;return s-Math.floor(s)};
function vessel(cy,half){box(-40,cy-half,W+80,half*2,{fill:'#7d1f3a',line:10},10)}
// ---- one scene per line ----
const SC=[
 (u,m)=>{room();sam(540,900,1.15,{talk:m,lid:.55,look:[0,.9]});desk();slam('1:00 AM',180,90,T-u+.1,{c:GOLD});slam('Page read: 4 times',1420,60,T-u+2.2);},
 (u,m)=>{flat('#0f4b52','#0b3239');const p=back(seg(u,0,.5));for(let i=0;i<14;i++){const a=i/14*6.28+u*.5;poly([[740,760],[740+Math.cos(a)*900,760+Math.sin(a)*900],[740+Math.cos(a+.2)*900,760+Math.sin(a+.2)*900]],{fill:'#14636b',line:0})}
   axxon(720,900,1.15*p,{talk:m,point:ez(seg(u,3.2,3.7)),look:[-1,0]});sam(230,1220,.75,{lid:0,look:[1,-.4]});slam('AXXON',270,190,T-u+.3,{c:TEAL,rot:-.05});},
 (u,m)=>{flat('#6d8fc4','#4d6c9e');sam(250,1200,.85,{talk:m,lid:.2,look:[.6,-1]});for(const[a,b,r]of[[400,1010,22],[450,940,34]])ell(a,b,r,r,{fill:'#fff'});box(110,220,860,660,{fill:'#fff',line:10},90);
   box(190,650,700,80,{fill:'#9fd0cf'});box(190,560,90,170,{fill:'#6fa8a7'});ell(330,590,75,75,{fill:SKIN});eye(310,575,16,{look:[1,0]});eye(355,575,16,{look:[1,0]});ell(335,628,16,10+Math.abs(Math.sin(u*7))*14,{fill:'#5a1226'});
   poly([[390,585],[840,600],[840,660],[390,660]],{fill:'#cfe4ff'});box(690,575,90,60,{fill:'#fff'},14);curve([700,590],[735,605],[770,590],{line:5,stroke:RED});
   txt('Day 9 after a knee operation',540,300,50,{c:INK,ol:'#fff'});slam('Suddenly breathless',390,62,T-u+1.6,{c:RED,ol:'#fff'});slam('Chest sounds CLEAR?',470,62,T-u+3.4,{c:'#0f7f74',ol:'#fff'});},
 (u,m)=>{flat('#f2c9a0','#d9a87c');box(250,330,580,940,{fill:SKIN,line:11},200);box(440,300,200,1000,{fill:'#6a86d6',line:10},90);
   for(let i=0;i<24;i++){const py=380+((rnd(i)*840+u*mix(160,14,seg(u,.3,2.4)))%840);ball(490+rnd(i+5)*100,Math.min(py,900+rnd(i+9)*40),19,RED)}
   const g=back(seg(u,2.4,3.1));if(g>0)at(540,985,g,()=>{for(const[a,b,r]of[[0,0,62],[-40,30,48],[42,26,50],[5,55,46]])ball(a,b,r,'#7a0f24',7)});
   axxon(910,1180,.5,{talk:m,point:1,look:[-1,-1]});slam('1. Lying still',200,90,T-u+.1);slam('Blood pools in the leg',1340,56,T-u+1.6,{c:GOLD});slam('A CLOT forms',1420,70,T-u+2.9,{c:RED});},
 (u,m)=>{flat('#332a66','#241d4b');ell(540,390,100,115,{fill:'#6c62b8'});poly([[380,530],[700,530],[770,900],[690,1000],[660,860],[650,1050],[690,1500],[580,1500],[540,1120],[500,1500],[390,1500],[430,1050],[420,860],[390,1000],[310,900]],{fill:'#6c62b8'});
   lung(540,740,.42);ell(520,780,40,46,{fill:RED});curve([455,1380],[500,1000],[520,780],{line:16,stroke:'#ff8fa0'});curve([520,780],[600,700],[615,720],{line:16,stroke:'#ff8fa0'});
   const P=[[455,1380],[490,1080],[520,780],[565,730],[615,720]],k=cl(seg(u,.6,4.2))*(P.length-1),i=Math.min(P.length-2,k|0),f=k-i;ball(mix(P[i][0],P[i+1][0],f),mix(P[i][1],P[i+1][1],f),34,'#7a0f24',8);
   axxon(915,1160,.5,{talk:m,point:1,look:[-1,-1]});slam('2. It breaks off',200,90,T-u+.1);slam('Leg  →  Heart  →  Lung',1410,62,T-u+1.4,{c:TEAL});},
 (u,m)=>{flat('#12576b','#0d3f4e');lung(540,880,1.25);for(let i=0;i<34;i++){const p=(rnd(i)+u*.45)%1,d=i%2?1:-1;ball(540+d*ez(p)*(60+rnd(i+3)*240),420+p*620,14,'#dffaff',3)}
   poly([[640,860],[905,950],[850,1170]],{fill:'#8b8fa8'});ball(648,865,30,'#7a0f24',7);
   slam('3. Air still goes in',200,86,T-u+.1,{c:TEAL});slam('So you hear nothing odd',300,58,T-u+1.8);slam('No blood here to collect oxygen',1390,54,T-u+4,{c:RED});axxon(135,1230,.36,{talk:m,look:[1,-1]});},
 (u,m)=>{flat('#4b1533','#330d23');txt('blocked artery',540,450,44);vessel(590,105);for(let i=0;i<7;i++)ball(90+rnd(i)*500,590+(rnd(i+3)-.5)*140,25,RED);for(const[a,b,r]of[[700,570,60],[750,620,55],[720,640,45]])ball(a,b,r,'#3f0714',8);
   txt('the rest of the lung',540,850,44);vessel(1000,mix(105,125,seg(u,0,2)));for(let i=0;i<64;i++){const px=(rnd(i)*W+u*330)%W;ball(px,1000+(rnd(i+7)-.5)*180,21,px>520&&u>1.5?'#7b6bff':RED)}
   const sats=Math.round(mix(98,91,ez(seg(u,2.5,5))));box(330,1220,420,200,{fill:'#10202b',line:10});txt(sats+'%',540,1315,120,{c:sats<94?RED:TEAL});txt('oxygen saturation',540,1455,40);
   slam('4. Blood crowds elsewhere',200,74,T-u+.1);slam('Too much blood, not enough air',300,52,T-u+2,{c:GOLD});axxon(935,1240,.4,{talk:m,look:[-1,-1]});},
 (u,m)=>{flat('#f6c453','#d99a2b');const p=back(seg(u,0,.35));ell(540,380,130*p,130*p,{fill:'#fff6b0',line:10});box(495,495,90,70,{fill:'#9aa0b5'});for(let i=0;i<10;i++){const a=i/10*6.28;curve([540+Math.cos(a)*170,380+Math.sin(a)*170],[540+Math.cos(a)*200,380+Math.sin(a)*200],[540+Math.cos(a)*235,380+Math.sin(a)*235],{line:12})}
   sam(540,1120,1.35,{talk:m,happy:true,lid:0,arm:ez(seg(u,0,.4))});slam('Air: yes.  Blood: no.',170,74,T-u+1.8);},
 (u,m)=>{flat('#0f4b52','#0b3239');axxon(540,940,1.55,{talk:m,look:[0,0]});slam('Now you don’t have to',230,76,T-u+.1);slam('MEMORISE IT',340,110,T-u+1,{c:GOLD});},
 (u,m)=>{flat('#1c2c55','#131f3d');box(210,150,660,1240,{fill:'#0b1420',line:14},70);box(440,175,200,34,{fill:INK,line:0},16);txt('AXXON',540,280,76,{c:TEAL});
   ['What normally happens?','What goes wrong?','Why these symptoms?','What do we do?'].forEach((s,i)=>{const p=back(seg(u,.3+i*.45,.65+i*.45));if(p>0)at(540,430+i*140,p,()=>{box(-290,-55,580,110,{fill:'#17324a',line:6},26);txt(s,0,0,38)})});
   const q=back(seg(u,2.6,3));if(q>0)at(540,1150,q,()=>{box(-290,-150,580,300,{fill:'#fff',line:8},30);txt('Question 1',0,-95,40,{c:'#0f7f74',ol:'#fff'});for(let i=0;i<3;i++)box(-250,-45+i*62,500,46,{fill:i==1?'#b9f2c8':'#e8edf2',line:5},14)});
   slam('FREE. No account needed.',1455,64,T-u+3.8,{c:GOLD});axxon(955,1160,.34,{talk:m,point:1,look:[-1,-1]});},
 (u,m)=>{flat('#0f4b52','#0b3239');axxon(700,760,1.05,{talk:m,cheer:true});sam(250,860,.8,{happy:true,lid:0,arm:1});slam('KNOW THE WHAT.',230,88,T-u);slam('MASTER THE WHY.',340,88,T-u+.4,{c:TEAL});
   const p=back(seg(u,.3,.7));at(540,1450,p,()=>{box(-450,-85,900,170,{fill:TEAL,line:11},80);txt('study.axxonhero.com',0,0,68,{c:INK,ol:TEAL})});txt('UKMLA and finals revision',540,1610,48);txt('Education only, not medical advice',540,1690,32,{c:'#b9d6da'});}];
function caption(L){const who=L.who,words=L.text.split(' '),rows=[''];X.font='800 50px Inter';for(const w of words){const n=(rows[rows.length-1]+' '+w).trim();if(X.measureText(n).width>900&&rows[rows.length-1])rows.push(w);else rows[rows.length-1]=n}
  const y0=1830-(rows.length-1)*66;box(W/2-90,y0-125,180,66,{fill:who=='Axxon'?TEAL:'#a98bff',line:6},30);txt(who,W/2,y0-91,36,{c:INK,ol:who=='Axxon'?TEAL:'#a98bff'});rows.forEach((r,i)=>txt(r,W/2,y0+i*66,50))}
window.draw=(t)=>{const TL=window.TL;T=Math.floor(t*12)/12;BOIL=Math.floor(t*12)%3;X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,W,H);
  let i=0;TL.lines.forEach((l,k)=>{if(t>=l.a-.25)i=k});const L=TL.lines[i],u=Math.max(0,T-(i?L.a-.25:0)),m=TL.mouth[Math.floor(T*24)]||0;
  X.save();const z=1+.025*seg(t,L.a,L.b+.6);X.translate(W/2,H/2);X.scale(z,z);X.translate(-W/2,-H/2);SC[i](u,m);X.restore();
  if(i<TL.lines.length-1&&t<L.b+.5&&t>L.a-.05)caption(L);
  const w=t-(L.a-.25);if(i&&w<.16){X.fillStyle=`rgba(255,255,255,${.8*(1-w/.16)})`;X.fillRect(0,0,W,H)}};
