// "Story No. 1: The Passenger" — flat 2D night story, narrated by a villain that is never named.
const W=1080,H=1920,X=document.getElementById('c').getContext('2d'),TAU=Math.PI*2,INK='#0a0710',RED='#ff2a45',BLOOD='#8e0f28',BONE='#f3e9d8',TEAL='#2fd9c4',AMBER='#ffb454';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),seg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k,ez=v=>v*v*(3-2*v),back=v=>v<=0?0:1+2.7*(v-1)**3+1.7*(v-1)**2,rnd=i=>{const s=Math.sin(i*91.7+17.3)*9631.17;return s-Math.floor(s)};
let T=0;const IMG={};window.load=async()=>{for(const n of['hero','think','peek'])await new Promise((ok,no)=>{const i=new Image();i.onload=ok;i.onerror=no;i.src=n+'.png';IMG[n]=i});await document.fonts.load('40px Bang');await document.fonts.load('40px Comic')};
const fill=(c,l=0,s=INK)=>{if(c){X.fillStyle=c;X.fill()}if(l){X.lineWidth=l;X.strokeStyle=s;X.lineJoin=X.lineCap='round';X.stroke()}};
const poly=(p,c,l,s,open)=>{X.beginPath();p.forEach(([x,y],i)=>i?X.lineTo(x,y):X.moveTo(x,y));if(!open)X.closePath();fill(c,l,s)};
const ell=(x,y,rx,ry,c,l,s)=>{X.beginPath();X.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,TAU);fill(c,l,s)};
const box=(x,y,w,h,c,l,r=0,s)=>{X.beginPath();X.roundRect(x,y,w,h,r);fill(c,l,s)};
const curve=(a,b,c,l,s=INK)=>{X.beginPath();X.moveTo(...a);X.quadraticCurveTo(...b,...c);X.lineWidth=l;X.strokeStyle=s;X.lineCap='round';X.stroke()};
const at=(x,y,s,fn,r=0)=>{if(s<=0)return;X.save();X.translate(x,y);X.rotate(r);X.scale(s,s);fn();X.restore()};
const bg=c=>{X.fillStyle=c;X.fillRect(-100,-100,W+200,H+200)};
function glow(x,y,r,c,a=1){const g=X.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');X.globalAlpha=a;X.fillStyle=g;X.fillRect(x-r,y-r,2*r,2*r);X.globalAlpha=1}
function txt(s,x,y,size,c=BONE,{ol=INK,max=980,font='Bang',a=1}={}){X.save();X.globalAlpha=a;X.font=`${size}px ${font}`;const m=X.measureText(s).width;X.translate(x,y);if(m>max)X.scale(max/m,max/m);X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';if(ol){X.lineWidth=size*.2;X.strokeStyle=ol;X.strokeText(s,0,0)}X.fillStyle=c;X.fillText(s,0,0);X.restore()}
// ---- the villain ----
function clot(x,y,r,{talk=0,grin=1,open=1,look=0}={}){at(x,y,1,()=>{glow(0,0,r*2.6,'rgba(255,30,60,.55)');X.beginPath();for(let i=0;i<=60;i++){const a=i/60*TAU,k=1+.11*Math.sin(a*5+T*3)+.07*Math.sin(a*9-T*5);X.lineTo(Math.cos(a)*r*k,Math.sin(a)*r*k)}X.closePath();fill(BLOOD,r*.06);
  for(const[a,b,s]of[[-.55,.5,.28],[.6,.45,.22],[.05,-.65,.2]])ell(a*r,b*r,s*r,s*r,'#6d0a1f');
  for(const d of[-1,1]){poly([[d*r*.62,-r*.42],[d*r*.08,-r*.16],[d*r*.2,-r*.16+r*.2*open],[d*r*.55,-r*.16+r*.14*open]],'#fff3c4');ell(d*r*.32+look*r*.05,-r*.14+r*.05*open,r*.05,r*.07*open,INK);curve([d*r*.7,-r*.55],[d*r*.4,-r*.42],[d*r*.05,-r*.2],r*.09)}
  const h=r*(.1+talk*.3)*grin;poly([[-r*.5,r*.22],[-r*.2,r*.3],[r*.2,r*.3],[r*.5,r*.22],[r*.3,r*.3+h],[0,r*.36+h],[-r*.3,r*.3+h]],INK);for(let i=-3;i<=3;i++)poly([[i*r*.11-r*.045,r*.29],[i*r*.11+r*.045,r*.29],[i*r*.11,r*.29+r*.1]],BONE)})}
// ---- people ----
function person(x,y,s,{who='dad',talk=0,mood='calm',skin='#c98a63'}={}){const grey=mood=='grey';const sk=grey?'#a99c9a':skin,dad=who=='dad';at(x,y+Math.sin(T*(mood=='calm'?2:7))*(mood=='calm'?4:6),s,()=>{
  if(!dad)poly([[-170,-150],[-210,200],[-90,230],[0,-100],[90,230],[210,200],[170,-150],[90,-250],[-90,-250]],'#241421');
  poly([[-215,470],[-165,130],[-65,85],[65,85],[165,130],[215,470]],dad?'#3f6a78':'#c9803c');poly([[60,95],[165,130],[215,470],[110,470]],'rgba(0,0,0,.25)');poly([[-46,40],[46,40],[46,105],[0,130],[-46,105]],sk);
  poly([[-140,-120],[-148,0],[-88,90],[0,118],[88,90],[148,0],[140,-120],[85,-205],[-85,-205]],sk);ell(-150,-50,26,40,sk);ell(150,-50,26,40,sk);poly([[20,-205],[85,-205],[140,-120],[148,0],[88,90],[10,116],[70,0],[75,-110]],'rgba(0,0,0,.18)');
  if(dad){poly([[-150,-90],[-172,-170],[-100,-235],[0,-250],[100,-235],[172,-170],[150,-90],[128,-160],[60,-195],[-60,-195],[-128,-160]],'#8d8791')}else poly([[-150,-40],[-165,-180],[-80,-265],[60,-260],[160,-180],[150,-40],[110,-150],[20,-200],[-70,-130]],'#241421');
  const pain=mood=='grey'||mood=='pain',scared=mood=='scared'||pain;
  for(const d of[-58,58]){if(mood=='pain'){curve([d-32,-62],[d,-40],[d+32,-62],9)}else{ell(d,-58,34,scared?40:26,'#fff');ell(d,-55,scared?9:13,scared?9:13,INK)}curve([d-40,scared?-100-(d<0?-14:14)*0:-102],[d,-120],[d+40,scared?-100:-102],12);if(scared)curve([d*.35,-128],[d,-112],[d*1.6,-96],11)}
  curve([2,-40],[20,-5],[-4,4],6);if(dad){curve([-70,30],[-20,2],[0,22],17,'#6e6772');curve([0,22],[20,2],[70,30],17,'#6e6772')}
  if(talk>.12){ell(0,62,30+talk*12,8+talk*34,'#3a0b18');}else curve([-34,62],[0,mood=='calm'?74:46],[34,62],8);
  if(pain||mood=='scared')for(let i=0;i<4;i++){const p=(T*.7+i*.27)%1;ell((i%2?1:-1)*(95+i*9),-160+p*150,8,13,'#bfe8ff')}})}
// ---- set pieces ----
function bedroom(){bg('#0d0b1f');box(690,230,300,380,'#1c2352',14,4);ell(900,320,55,55,'#eef0d8');ell(878,305,48,48,'#1c2352');poly([[840,230],[840,610]],0,14,INK,true);poly([[690,420],[990,420]],0,14,INK,true);
  box(90,300,260,120,INK,0,16);txt(T<20?'3:07':'3:09',220,362,96,RED,{ol:null});glow(220,360,230,'rgba(255,40,60,.25)');glow(120,900,620,'rgba(255,170,70,.2)',.8+.2*Math.sin(T*23)*Math.sin(T*7))}
function bed(y){box(40,y,1000,120,'#3a2b52',10,30);box(40,y+100,1000,500,'#241a38',10,20)}
function leg(cx,swell){poly([[cx-130,250],[cx+130,250],[cx+150,560],[cx+95,760],[cx+105+swell*110,940],[cx+60+swell*70,1150],[cx+45,1420],[cx-55,1420],[cx-75-swell*40,1150],[cx-115-swell*60,940],[cx-100,760],[cx-150,560]],'#b9775a',13);
  glow(cx+20,980,260+swell*180,'rgba(255,40,40,.6)',swell);box(cx-135,660,270,150,'#e8e2d4',9,30);for(let i=0;i<4;i++)poly([[cx-120,690+i*32],[cx+120,690+i*32]],0,4,'#b9b2a2',true);
  X.beginPath();X.moveTo(cx,270);X.bezierCurveTo(cx+40,600,cx-30,900,cx,1400);X.lineWidth=70;X.strokeStyle='#3a4a8c';X.stroke();X.lineWidth=46;X.strokeStyle='#5f78c9';X.stroke()}
const heart=(x,y,s,c=RED)=>at(x,y,s,()=>{X.beginPath();X.moveTo(0,130);X.bezierCurveTo(-250,-40,-150,-230,0,-100);X.bezierCurveTo(150,-230,250,-40,0,130);fill(c,14)});
function lungs(x,y,s,dark=0){at(x,y,s,()=>{box(-24,-390,48,230,'#caa7b4',9,16);for(const d of[-1,1]){X.beginPath();X.moveTo(d*38,-225);X.bezierCurveTo(d*250,-300,d*350,60,d*300,240);X.bezierCurveTo(d*200,290,d*120,170,d*40,170);X.closePath();fill('#c96a80',11);curve([0,-180],[d*60,-100],[d*150,-70],14,'#caa7b4');curve([d*80,-95],[d*90,0],[d*140,70],10,'#caa7b4')}
  if(dark>0){X.globalAlpha=dark*.85;poly([[110,-10],[305,40],[290,235],[200,250]],'#1a1224');X.globalAlpha=1}})}
function axxon(name,cx,bottom,h,inn=1){const i=IMG[name],w=h*i.width/i.height;glow(cx,bottom-h*.65,h*.6,'rgba(47,217,196,.45)',inn);X.save();X.globalAlpha=inn;X.translate(cx,bottom);X.scale(1+Math.sin(T*2.2)*.006,1+Math.sin(T*2.2)*.006);X.drawImage(i,-w/2,-h,w,h);X.restore()}
const eyes=(x,y,s,o)=>{for(const d of[-1,1])at(x+d*70*s,y,s,()=>{glow(0,0,90,'rgba(255,40,60,.8)',o);poly([[-d*45,14*o],[d*48,-16*o],[d*30,18*o]],'#ffd9a0')})};
// ---- one scene per line. u = seconds since the scene began, m = mouth level, d = scene length ----
const SC=[
 (u,m)=>{bedroom();bed(1240);person(360,1080,.82,{mood:'pain',skin:'#b07a58'});box(40,1250,1000,200,'#3a2b52',10,40);const o=ez(seg(u,.3,1.6));eyes(760,1000,1.5,o)},
 (u,m)=>{bg('#130a18');leg(540,ez(seg(u,1,5))*.4);const n=Math.round(seg(u,3,5.6)*22);for(let i=0;i<n;i++)ell(520+rnd(i)*40,1130-rnd(i+3)*190*seg(u,3,6),20,14,BLOOD,5);const g=back(seg(u,5,5.6));if(g)clot(540,1110,58*g,{talk:m,open:seg(u,5.4,5.9)});txt('DAY 9 • NEW KNEE',540,170,80,AMBER)},
 (u,m)=>{bedroom();person(540,900,1.3,{talk:m,mood:'calm'});bed(1380)},
 (u,m)=>{bg('#130a18');leg(540,.45+.55*ez(seg(u,0,3)));clot(545,1040,80+ez(seg(u,.4,3.5))*110,{talk:m,look:Math.sin(T*2)})},
 (u,m)=>{bg('#180b14');const up=ez(seg(u,.2,1.2)),sq=Math.max(0,Math.sin(seg(u,1.4,2.8)*Math.PI));at(540,0,1,()=>{X.translate(-540,-up*60);leg(540,1-sq*.5)});const br=seg(u,2.8,3.3);clot(545+br*30,1000-ez(br)*330,150,{talk:m});if(br>0){speedlines(545,700);txt('SNAP',540,330,260*back(br),RED)}},
 (u,m)=>{bg('#220814');for(let i=0;i<14;i++){const p=(i/14+u*.5)%1;ell(540,960,80+p*p*900,(80+p*p*900)*1.5,0,30+p*70,`rgba(255,${40+p*40},80,${.5*p})`)}const h=seg(u,1.6,2.4),b=seg(u,3.3,3.9);
   if(u<2.4){heart(540,760,1.2+h*2.4*0+Math.sin(T*9)*.05);clot(540,mix(1600,820,ez(seg(u,0,2))),110,{talk:m})}else if(u<3.9){heart(540,960,2.2+Math.max(0,Math.sin((u-2.4)*8))*.5);clot(540,960,120,{talk:m});txt('ONE BEAT',540,400,190,BONE)}else{lungs(540,1000,1.35,ez(seg(u,4.3,5.6)));const k=back(seg(u,3.9,4.4));clot(700,1040,90*k,{talk:m})}},
 (u,m)=>{bedroom();const z=1+u*.02;at(540,960,z,()=>{X.translate(-540,-960);person(540+Math.sin(T*40)*7,920,1.35,{talk:m,mood:'pain'})});bed(1420);const p=(T*1.4)%1;if(p<.25){ell(700,1180,40+p*420,40+p*420,0,14,`rgba(255,42,69,${1-p*4})`)}},
 (u,m)=>{bg('#0d0b1f');glow(300,700,600,'rgba(255,170,70,.25)');person(330,1100,.95,{mood:'grey'});person(770,1000,1.05,{who:'maya',talk:m,mood:'scared',skin:'#c98a63'});const bpm=Math.round(mix(112,138,seg(u,0,4)));box(240,180,600,320,'#03140f',14,24);txt(String(bpm),420,300,190,RED,{ol:null});txt('BPM',680,340,70,RED,{ol:null});
   X.beginPath();for(let x=270;x<810;x+=6){const p=((x+T*520)%150)/150,y=440-(p>.4&&p<.46?90:p>.46&&p<.52?-30:0);x==270?X.moveTo(x,y):X.lineTo(x,y)}X.lineWidth=8;X.strokeStyle=TEAL;X.stroke()},
 (u,m)=>{bg('#04131a');rim();axxon('peek',560,1780,1500,ez(seg(u,0,.8)));const p=seg(u,1.4,1.7);if(p)txt('CLEAR.',540,260,230*back(p),BONE)},
 (u,m)=>{bg('#0d0b1f');glow(540,700,700,'rgba(255,42,69,.22)');at(540,880,1.55+u*.06,()=>person(0,0,1,{who:'maya',talk:m,mood:'scared'}))},
 (u,m)=>{bg('#04131a');lungs(540,760,1.25,ez(seg(u,3,4)));for(let i=0;i<26;i++){const p=(rnd(i)+u*.5)%1,d=i%2?1:-1;ell(540+d*p*(60+rnd(i+3)*220),330+p*620,13,13,'#dffaff')}
   box(-20,1130,1120,130,'#5a0d20',10);for(let i=0;i<16;i++){const x=Math.min((i*90+u*260)%1300-150,430-(i%5)*34);ell(x,1195+(rnd(i)-.5)*60,34,26,RED,6)}const k=back(seg(u,2.4,3));clot(540,1195,96*k,{grin:.6});if(u>3.2)txt('AIR ✓   BLOOD ✗',540,200,110,BONE);axxon('think',900,1820,520,ez(seg(u,0,.5)))},
 (u,m)=>{bg('#04131a');rim();axxon('hero',540,1900,1150,1);[['DON’T WALK HIM',0,RED],['RING 999',1.4,RED],['OXYGEN',3,TEAL],['A SCAN',4,TEAL],['STOP IT GROWING',5.1,TEAL]].forEach(([s,a,c],i)=>{const p=back(seg(u,a,a+.3));if(p)at(540,190+i*135,p,()=>{box(-380,-58,760,116,c,9,20);txt(s,0,6,80,BONE)},i%2?.02:-.02)})},
 (u,m,d)=>{bg('#050308');const o=ez(seg(u,0,.7));clot(540,900,250+u*40,{talk:m,open:o})},
 (u,m)=>{bg('#04131a');rim();axxon('hero',540,1560,1060,ez(seg(u,0,.5)));txt('WHAT WAS IT?',540,230,160*back(seg(u,.2,.6))||1,BONE);const p=back(seg(u,1.4,1.8));if(p)at(540,1630,p,()=>{box(-430,-64,860,128,RED,10,64);txt('SAY ITS NAME ↓',0,6,92,BONE)});txt('study.axxonhero.com',540,1765,56,TEAL,{font:'Comic',a:seg(u,2,2.6)});txt('Education only, not medical advice',540,1840,30,BONE,{font:'Comic',a:.8})}];
function rim(){for(let i=0;i<16;i++){const a=i/16*TAU+T*.08;X.beginPath();X.moveTo(540,800);X.arc(540,800,1500,a,a+.16);X.closePath();fill('rgba(47,217,196,.06)')}}
function speedlines(cx,cy){for(let i=0;i<50;i++){const a=rnd(i+(T*12|0))*TAU,r=330+rnd(i+5)*200;poly([[cx+Math.cos(a)*r,cy+Math.sin(a)*r],[cx+Math.cos(a-.014)*1700,cy+Math.sin(a-.014)*1700],[cx+Math.cos(a+.014)*1700,cy+Math.sin(a+.014)*1700]],'rgba(255,230,230,.5)')}}
// ---- captions: 3–4 big words at a time, the spoken one lit ----
function caption(L,t){const words=L.text.split(' '),chunks=[];let c=[];for(const w of words){c.push(w);if(c.length>=4||/[.?!…]$/.test(w)){chunks.push(c);c=[]}}if(c.length)chunks.push(c);
  const len=w=>w.length+2+(/[.?!…]$/.test(w)?5:0),total=words.reduce((s,w)=>s+len(w),0);let pos=seg(t,L.a,L.b)*total,acc=0,ci=0,wi=0;
  outer:for(ci=0;ci<chunks.length;ci++)for(wi=0;wi<chunks[ci].length;wi++){acc+=len(chunks[ci][wi]);if(acc>=pos)break outer}if(ci>=chunks.length){ci=chunks.length-1;wi=chunks[ci].length-1}
  const row=chunks[ci],villain=L.who=='Clot';X.font='96px Bang';const full=X.measureText(row.join(' ')).width+(row.length-1)*X.measureText(' ').width*.9,k=Math.min(1,960/full);let x=540-full*k/2;const y=L.y||1500;
  row.forEach((w,i)=>{const ww=X.measureText(w).width*k,sp=X.measureText(' ').width*k*1.9;X.font='96px Bang';const jit=villain?(rnd(i+(T*12|0))-.5)*7:0;txt(w.toUpperCase(),x+ww/2,y+jit,(i==wi?108:96)*k,i==wi?(villain?RED:AMBER):BONE,{max:2000});X.font='96px Bang';x+=ww+sp})}
const CAPY=[1600,1560,1620,1600,1600,1620,1610,1620,1620,1500,1520,1060,1450,0];
window.draw=t=>{const TL=window.TL;T=t;let i=0;TL.lines.forEach((l,k)=>{if(t>=l.a-.15)i=k});const L=TL.lines[i],start=i?L.a-.15:0,u=t-start,m=TL.mouth[Math.floor(Math.floor(t*12)*2)]||0,next=TL.lines[i+1];
  X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;bg('#000');
  // camera: slow push, a punch on every cut, shaking on the violent beats
  const punch=Math.max(0,1-u/.25),shake=([4,6,7].includes(i)?9:0)+punch*22,z=1.02+u*.008+punch*.08;
  X.save();X.translate(540+(rnd(t*61|0)-.5)*shake,960+(rnd(t*67|0)-.5)*shake);X.scale(z,z);X.translate(-540,-960);SC[i](u,m,(next?next.a:TL.dur)-start);X.restore();
  const v=X.createRadialGradient(540,900,420,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,`rgba(0,0,0,${.8+.12*Math.sin(t*6)*(i>3&&i<10)})`);X.fillStyle=v;X.fillRect(0,0,W,H);
  for(let k=0;k<700;k++){X.fillStyle=`rgba(255,255,255,${rnd(k)*.07})`;X.fillRect(rnd(k+(t*12|0)*13)*W,rnd(k*3+(t*12|0)*7)*H,3,3)}
  if(i<TL.lines.length-1&&t<L.b+.45)caption({...L,y:CAPY[i]},t);
  if(i==0){txt('STORY No. 1',540,110,80,RED,{a:seg(t,0,.4)});txt('DON’T WAKE HIM',540,205,116,BONE)}
  if(u<.1&&i){X.fillStyle=i==5||i==4?'rgba(255,42,69,.85)':'rgba(0,0,0,.9)';X.fillRect(0,0,W,H)}
  if(next){const f=seg(t,next.a-.28,next.a-.16);if(i==11){X.fillStyle=`rgba(0,0,0,${f})`;X.fillRect(0,0,W,H)}}};
