// AXXON comic book: flat colour, black ink, Ben-Day dots, panels, speech bubbles. Every frame is a function of t.
const W=1080,H=1920,X=document.getElementById('c').getContext('2d'),INK='#141018',PAPER='#fff6e2',TEAL='#1fc7b6',YEL='#ffd23f',RED='#ff3b52',BLUE='#3f7cff',PUR='#8a56d8',SKIN='#d99a6c',TAU=Math.PI*2;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),seg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k,back=v=>v<=0?0:1+2.7*(v-1)**3+1.7*(v-1)**2,rnd=i=>{const s=Math.sin(i*91.7+17.3)*9631.17;return s-Math.floor(s)};
let T=0;const IMG={};window.load=async()=>{await Promise.all(['hero','think','yes','peek'].map(n=>new Promise((ok,no)=>{const i=new Image();i.onload=ok;i.onerror=no;i.src=n+'.png';IMG[n]=i})));await document.fonts.load('40px Bang');await document.fonts.load('40px Comic')};
function ink(fill,line=8){if(fill){X.fillStyle=fill;X.fill()}if(line){X.lineWidth=line;X.strokeStyle=INK;X.lineJoin=X.lineCap='round';X.stroke()}}
const poly=(p,f,l,open)=>{X.beginPath();p.forEach(([x,y],i)=>i?X.lineTo(x,y):X.moveTo(x,y));if(!open)X.closePath();ink(f,l)};
const ell=(x,y,rx,ry,f,l)=>{X.beginPath();X.ellipse(x,y,rx,ry,0,0,TAU);ink(f,l)};
const box=(x,y,w,h,f,l,r=0)=>{X.beginPath();X.roundRect(x,y,w,h,r);ink(f,l)};
const curve=(a,b,c,l=8,s=INK)=>{X.beginPath();X.moveTo(...a);X.quadraticCurveTo(...b,...c);X.lineWidth=l;X.strokeStyle=s;X.lineCap='round';X.stroke()};
function at(x,y,s,fn,rot=0){if(s<=0)return;X.save();X.translate(x,y);X.rotate(rot);X.scale(s,s);fn();X.restore()}
function txt(s,x,y,size,{c=INK,ol=null,font='Bang',max=940,lw=.2}={}){X.save();X.font=`${size}px ${font}`;const m=X.measureText(s).width;X.translate(x,y);if(m>max)X.scale(max/m,max/m);X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';
  if(ol){X.lineWidth=size*lw;X.strokeStyle=ol;X.strokeText(s,0,0)}X.fillStyle=c;X.fillText(s,0,0);X.restore()}
// dots that grow towards one side, like printed shading
function dots(x,y,w,h,col,step=30,max=9,dir=1){X.fillStyle=col;for(let j=0,py=y;py<y+h+step;j++,py+=step*.866)for(let px=x+(j%2)*step/2;px<x+w+step;px+=step){const k=dir>0?(py-y)/h:1-(py-y)/h,r=max*cl(k);if(r>.7){X.beginPath();X.arc(px,py,r,0,TAU);X.fill()}}}
function rays(cx,cy,col,n=24,spin=.15){X.fillStyle=col;for(let i=0;i<n;i++){const a=i/n*TAU+T*spin;X.beginPath();X.moveTo(cx,cy);X.lineTo(cx+Math.cos(a)*2400,cy+Math.sin(a)*2400);X.lineTo(cx+Math.cos(a+TAU/n/2)*2400,cy+Math.sin(a+TAU/n/2)*2400);X.fill()}}
function speed(cx,cy,r0,col=INK){X.fillStyle=col;for(let i=0;i<60;i++){const a=rnd(i+Math.floor(T*8)%3*97)*TAU,r=r0+rnd(i+5)*180;X.beginPath();X.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);X.lineTo(cx+Math.cos(a-.012)*1800,cy+Math.sin(a-.012)*1800);X.lineTo(cx+Math.cos(a+.012)*1800,cy+Math.sin(a+.012)*1800);X.fill()}}
const burst=(x,y,rx,ry,f,n=16)=>poly([...Array(n*2)].map((_,i)=>{const a=i/(n*2)*TAU,k=i%2?.72:1+rnd(i)*.18;return[x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k]}),f,8);
function sfx(s,x,y,size,start,{c=YEL,bg=RED,rot=-.12,bw=1}={}){const p=seg(T,start,start+.3);if(p<=0)return;at(x,y,back(p),()=>{X.font=`${size}px Bang`;const w=X.measureText(s).width;if(bg)burst(0,0,(w*.62+40)*bw,size*.95,bg);txt(s,0,6,size,{c,ol:INK,lw:.16})},rot)}
function note(s,x,y,size,start,{f=YEL,c=INK,rot=-.02}={}){const p=seg(T,start,start+.25);if(p<=0)return;at(x,y,back(p),()=>{X.font=`${size}px Bang`;const w=Math.min(900,X.measureText(s).width)+60;X.fillStyle=INK;X.fillRect(-w/2+12,-size*.72+12,w,size*1.44);box(-w/2,-size*.72,w,size*1.44,f,7);txt(s,0,4,size,{c,max:w-50})},rot)}
function panel(x,y,w,h,bg,fn,{p=1,rot=0}={}){if(p<=0)return;X.save();X.translate(x+w/2,y+h/2);X.rotate(rot);X.scale(p,p);X.translate(-x-w/2,-y-h/2);X.fillStyle=INK;X.fillRect(x+16,y+16,w,h);X.fillStyle=bg;X.fillRect(x,y,w,h);X.save();X.beginPath();X.rect(x,y,w,h);X.clip();fn();X.restore();X.lineWidth=12;X.strokeStyle=INK;X.strokeRect(x,y,w,h);X.restore()}
// ---- Axxon: the existing comic artwork ----
function ax(name,cx,bottom,h,{talk=0,flip=false,inn=1,rot=0}={}){const i=IMG[name],w=h*i.width/i.height,s=1+Math.sin(T*2.4)*.006+talk*.018;X.save();X.translate(cx+(1-inn)*700,bottom);X.rotate(rot+talk*Math.sin(T*9)*.008);X.scale(flip?-s:s,s);
  X.shadowColor=PAPER;for(const[dx,dy]of[[9,0],[-9,0],[0,-9]]){X.shadowOffsetX=dx;X.shadowOffsetY=dy;X.drawImage(i,-w/2,-h,w,h)}X.shadowColor='transparent';X.drawImage(i,-w/2,-h,w,h);X.restore()}
function badge(talk,cx=875,cy=1585,r=150){const p=back(seg(T,BEAT+.2,BEAT+.5));at(cx,cy,p,()=>{ell(12,12,r,r,INK,0);ell(0,0,r,r,YEL,0);X.save();X.beginPath();X.arc(0,0,r,0,TAU);X.clip();dots(-r,-r,2*r,2*r,'#f59e2c',22,7);ax('think',0,r*1.75,r*3,{talk});X.restore();ell(0,0,r,r,null,10)})}
// ---- Sam ----
function sam(x,y,s,{talk=0,mood='tired',arm=0}={}){at(x,y+Math.sin(T*2)*4,s,()=>{
  poly([[-210,470],[-160,130],[-65,85],[65,85],[160,130],[210,470]],PUR);poly([[80,100],[160,130],[210,470],[120,470]],'#6a3fb0',0);curve([-42,115],[-52,200],[-46,240],7,PAPER);curve([42,115],[52,200],[46,240],7,PAPER);
  poly([[-46,40],[46,40],[46,100],[0,128],[-46,100]],SKIN);poly([[-150,-110],[-155,20],[-90,90],[0,115],[90,90],[155,20],[150,-110],[90,-200],[-90,-200]],SKIN,9);
  ell(-158,-55,28,42,SKIN);ell(158,-55,28,42,SKIN);
  poly([[-175,-50],[-200,-170],[-135,-155],[-125,-265],[-45,-215],[10,-285],[55,-220],[145,-250],[130,-170],[200,-165],[170,-50],[145,-130],[60,-135],[20,-175],[-35,-125],[-115,-140],[-145,-90]],'#3b2416',9);
  const blink=(T+1.3)%3.1<.12;for(const d of[-62,62]){if(blink){curve([d-40,-62],[d,-50],[d+40,-62])}else{ell(d,-62,42,mood=='tired'?30:48,'#fff',8);ell(d+(mood=='tired'?0:d<0?6:-6),-58,13,13,INK,0);ell(d+5,-64,4,4,'#fff',0)}
    if(mood=='tired'){curve([d-42,-80],[d,-100],[d+42,-80],14);curve([d-35,-15],[d,-2],[d+35,-15],5)}}
  const by=mood=='wow'?-165:-140;curve([-112,by],[-62,by-22],[-20,mood=='tired'?by+5:by],13);curve([20,mood=='tired'?by+5:by],[62,by-22],[112,by],13);curve([4,-35],[22,-5],[-4,2],6);
  if(talk>.12){X.beginPath();X.ellipse(0,45,38+talk*10,10+talk*36,0,0,TAU);ink('#5a1226',8);ell(0,45+talk*24,22,8+talk*8,'#ff6f85',0)}else if(mood=='happy'){poly([[-55,30],[55,30],[30,75],[-30,75]],'#fff',8)}else curve([-40,50],[0,mood=='wow'?30:40],[40,50],9);
  if(arm){curve([150,190],[280,130],[262,-30],58);curve([150,190],[280,130],[262,-30],42,PUR);ell(262,-60,34,38,SKIN,8);box(246,-150,30,80,SKIN,8,15)}})}
function lung(cx,cy,s){at(cx,cy,s,()=>{box(-24,-390,48,230,'#cdeff5',9,16);for(const d of[-1,1]){X.beginPath();X.moveTo(d*38,-225);X.bezierCurveTo(d*250,-300,d*350,60,d*300,240);X.bezierCurveTo(d*200,290,d*120,170,d*40,170);X.closePath();ink('#ff93a8',11);
  curve([0,-180],[d*60,-100],[d*150,-70],26);curve([0,-180],[d*60,-100],[d*150,-70],13,'#cdeff5');curve([d*80,-95],[d*90,0],[d*140,70],21);curve([d*80,-95],[d*90,0],[d*140,70],9,'#cdeff5')}})}
const pipe=(cy,half,f)=>{box(-20,cy-half,W+40,half*2,f,11)};
let BEAT=0;
// ---- one comic page per line of dialogue. Panel area: x 40..1040, y 520..1780 ----
const full=(bg,fn,u)=>panel(40,520,1000,1250,bg,fn,{p:mix(.9,1,back(seg(u,0,.28)))});
const SC=[
 (u,m)=>{full('#3a3485',()=>{dots(40,520,1000,1250,'#2a2568',32,12);box(100,640,300,340,'#151238',11);ell(300,730,48,48,'#fff0a8',7);for(const[a,b]of[[150,700],[180,900],[340,920]])ell(a,b,7,7,'#fff',0);poly([[250,640],[250,980]],0,11,1);
   ell(880,740,95,95,'#fff',11);curve([880,740],[880,700],[880,675],13);curve([880,740],[900,725],[918,712],15);sam(540,1230,1.2,{talk:m,mood:'tired'});box(40,1500,1000,80,'#b8733f',11);box(40,1580,1000,200,'#8d5330',11);
   poly([[300,1500],[330,1400],[540,1425],[750,1400],[780,1500]],'#fff',10);poly([[540,1425],[540,1500]],0,7,1);for(let i=0;i<3;i++){curve([360,1432+i*22],[440,1428+i*22],[505,1445+i*22],5);curve([575,1445+i*22],[650,1428+i*22],[720,1432+i*22],5)}},u);
   note('1:00 AM',215,560,70,.1);note('PAGE READ: 4 TIMES',540,1690,62,2.4,{f:'#fff',rot:.02});sfx('SIGH...',850,1120,80,4.6,{c:'#fff',bg:null,rot:.15})},
 (u,m)=>{full(TEAL,()=>{rays(760,1000,'#12a89a');dots(40,520,1000,1250,'#0e8c81',30,11);ax('peek',700,1840,1230,{talk:m,inn:back(seg(u,0,.45))});sam(190,1540,.62,{mood:'wow'});},u);
   sfx('WHOOSH!',230,640,100,BEAT+.1);sfx('AXXON!',280,860,130,BEAT+2.6,{c:'#fff',bg:TEAL,rot:-.08})},
 (u,m)=>{panel(40,520,1000,720,'#bfe3ff',()=>{dots(40,520,1000,720,'#8cc4f2',30,10);box(110,1010,860,90,'#6fb8b0',10,20);box(110,880,110,260,'#3f8f88',10,16);ell(300,900,100,100,SKIN,10);for(const d of[-34,34]){ell(300+d,885,24,28,'#fff',7);ell(300+d,888,8,8,INK,0)}ell(300,948,22,14+Math.abs(Math.sin(u*7))*18,'#5a1226',7);
     poly([[385,930],[930,950],[930,1015],[385,1015]],'#fff',10);for(let i=0;i<3;i++)curve([190-i*20,800+i*45],[165-i*20,820+i*45],[190-i*20,850+i*45],8);},{p:back(seg(u,0,.3)),rot:-.008});
   panel(40,1270,480,500,'#ffb3c0',()=>{dots(40,1270,480,500,'#ff8a9e',28,10);sam(280,1610,.72,{talk:m,mood:'wow'})},{p:back(seg(u,.5,.8))});
   panel(550,1270,490,500,YEL,()=>{rays(795,1520,'#ffbf1f');lung(795,1560,.62);txt('?',795,1420,170,{c:RED,ol:INK})},{p:back(seg(u,5,5.3))});
   note('DAY 9 AFTER A KNEE OPERATION',540,575,52,BEAT+1);sfx('GASP!',770,750,110,BEAT+2.4);sfx('CHEST: CLEAR!',795,1700,56,BEAT+5.4,{c:'#fff',bg:null,rot:-.05})},
 (u,m)=>{full('#ffd9a8',()=>{dots(40,520,1000,1250,'#ffb866',32,12);box(250,600,580,1300,SKIN,12,220);box(420,560,240,1260,'#7d9cf0',11,80);
     for(let i=0;i<24;i++){const py=600+((rnd(i)*800+u*mix(190,14,seg(u,.3,2.6)))%800);ell(485+rnd(i+5)*110,Math.min(py,1300+rnd(i+9)*60),24,18,RED,6)}
     at(540,1390,back(seg(u,3,3.5)),()=>{for(const[a,b,r]of[[0,0,80],[-48,40,60],[52,34,62],[6,70,58]])ell(a,b,r,r,'#8c0f27',9);for(const d of[-30,30]){ell(d,-6,15,18,'#fff',6);ell(d,-2,6,6,INK,0)}curve([-55,-40],[-30,-30],[-10,-22],10);curve([55,-40],[30,-30],[10,-22],10);curve([-25,35],[0,18],[25,35],8)})},u);
   note('1. LYING STILL',300,580,72,BEAT+.2);note('BLOOD POOLS',840,900,50,BEAT+2,{f:'#fff',rot:.08});sfx('CLOT!',230,1420,130,BEAT+3.2);badge(m)},
 (u,m)=>{full('#5b3fa0',()=>{rays(540,1000,'#4e348e',30,.05);dots(40,520,1000,1250,'#3f2a78',30,11);ell(540,690,105,118,'#cbb8ff',11);poly([[380,830],[700,830],[790,1240],[700,1340],[665,1160],[660,1330],[700,1800],[580,1800],[540,1420],[500,1800],[380,1800],[420,1330],[415,1160],[380,1340],[290,1240]],'#cbb8ff',11);
     lung(540,1080,.45);ell(515,1125,46,52,RED,9);const P=[[455,1690],[485,1390],[515,1125],[570,1065],[625,1055]];curve(P[0],[500,1330],P[2],22,RED);curve(P[2],[600,1040],P[4],22,RED);
     const k=seg(u,.7,4.4)*(P.length-1),i=Math.min(P.length-2,k|0),f=k-i,px=mix(P[i][0],P[i+1][0],f),py=mix(P[i][1],P[i+1][1],f);if(k<4){for(let j=1;j<4;j++)curve([px-40+j*30,py+50+j*8],[px-40+j*30,py+90],[px-40+j*30,py+130],7,'#fff')}ell(px,py,40,36,'#8c0f27',9)},u);
   note('2. IT BREAKS OFF',330,580,72,BEAT+.2);sfx('SNAP!',215,1560,110,BEAT+.6);note('LEG',200,1300,52,BEAT+1.2,{f:'#fff'});note('HEART',215,1110,52,BEAT+2.2,{f:'#fff'});note('LUNG',860,1010,52,BEAT+3.4,{f:'#fff'});sfx('JAM!',850,840,110,BEAT+4.4);badge(m)},
 (u,m)=>{full('#7fe0ee',()=>{dots(40,520,1000,1250,'#55c6da',32,12);lung(540,1190,1.15);for(let i=0;i<30;i++){const p=(rnd(i)+u*.45)%1,d=i%2?1:-1;ell(540+d*p*(60+rnd(i+3)*210),760+p*600,16,16,'#fff',5)}
     poly([[640,1180],[880,1260],[830,1470]],'#8f93a8',9);ell(648,1185,34,34,'#8c0f27',9)},u);
   note('3. AIR STILL GOES IN',430,580,68,BEAT+.2);sfx('SOUNDS NORMAL',330,1540,62,BEAT+2,{c:'#fff',bg:PUR,rot:-.08,bw:.9});note('NO BLOOD HERE!',540,1695,62,BEAT+4.2,{f:RED,c:'#fff'});badge(m,880,1540,130)},
 (u,m)=>{panel(40,520,1000,330,'#f7a8b8',()=>{pipe(700,95,'#d8455f');for(let i=0;i<6;i++)ell(130+rnd(i)*440,700+(rnd(i+3)-.5)*120,28,24,RED,6);for(const[a,b,r]of[[700,680,62],[760,730,56],[710,750,46]])ell(a,b,r,r,'#8c0f27',9);note('BLOCKED ARTERY',230,560,40,BEAT,{f:'#fff'})},{p:back(seg(u,0,.3))});
   panel(40,880,1000,440,'#f7a8b8',()=>{pipe(1110,mix(110,150,seg(u,0,2)),'#d8455f');for(let i=0;i<60;i++){const px=(rnd(i)*W+u*360)%W;ell(px,1110+(rnd(i+7)-.5)*230,25,21,px>500&&u>1.5?BLUE:RED,6)}if(u>1.5){curve([60,960],[300,930],[480,960],7,'#fff')}note('THE REST OF THE LUNG',270,920,40,BEAT,{f:'#fff'})},{p:back(seg(u,.3,.6))});
   const sats=Math.round(mix(98,91,seg(u,2.5,5.5)));panel(40,1350,600,420,INK,()=>{dots(40,1350,600,420,'#2d2540',26,9);txt('OXYGEN SATURATION',340,1420,52,{c:'#fff'});txt(sats+'%',340,1610,220,{c:sats<94?RED:TEAL,ol:'#fff',lw:.07})},{p:back(seg(u,.6,.9))});
   panel(670,1350,370,420,YEL,()=>{dots(670,1350,370,420,'#f59e2c',24,8);ax('think',855,1800,480,{talk:m})},{p:back(seg(u,.9,1.2))});sfx('TOO CROWDED!',800,860,64,BEAT+2.4)},
 (u,m)=>{full(YEL,()=>{rays(540,1180,'#ffbf1f',28,.4);dots(40,520,1000,1250,'#f59e2c',32,12);sam(540,1330,1.4,{talk:m,mood:'happy',arm:1})},u);sfx('AHA!',250,660,170,BEAT+.05);note('AIR: YES   BLOOD: NO',540,1690,68,BEAT+2,{f:'#fff'})},
 (u,m)=>{full(RED,()=>{speed(540,1100,430,'#ffd9de');ax('yes',540,1790,1060,{talk:m,inn:back(seg(u,0,.35))})},u);sfx('EXACTLY!',540,650,140,BEAT+.05,{c:YEL,bg:INK,rot:-.05,bw:.85})},
 (u,m)=>{full(TEAL,()=>{dots(40,520,1000,1250,'#0e8c81',32,12);ax('hero',860,2000,1300,{talk:m});box(90,590,540,1130,INK,0,60);box(110,610,500,1090,PAPER,0,44);txt('AXXON',360,690,92,{c:TEAL,ol:INK});
     ['WHAT NORMALLY HAPPENS?','WHAT GOES WRONG?','WHY THESE SYMPTOMS?','WHAT DO WE DO?'].forEach((s,i)=>at(360,830+i*135,back(seg(u,.4+i*.45,.7+i*.45)),()=>{box(-220,-52,440,104,[YEL,'#ffb3c0','#bfe3ff','#b9f2c8'][i],7,18);txt(s,0,4,44,{max:400})}));
     at(360,1500,back(seg(u,2.6,3)),()=>{box(-220,-140,440,280,'#fff',7,18);txt('QUESTION 1',0,-90,52,{c:TEAL});for(let i=0;i<3;i++)box(-185,-40+i*55,370,40,i==1?'#7de39a':'#e6e0d2',6,10)})},u);
   sfx('FREE!',850,640,140,BEAT+4);note('NO ACCOUNT NEEDED',820,790,46,BEAT+5,{f:'#fff',rot:.05})},
 (u,m)=>{full(YEL,()=>{rays(540,1000,'#ffbf1f',30,.25);dots(40,520,1000,1250,'#f59e2c',32,12);ax('yes',660,1500,800,{talk:m});sam(220,1260,.72,{mood:'happy',arm:1});box(40,1450,1000,320,INK,0);
     at(540,1550,back(seg(u,.3,.6)),()=>{box(-450,-68,900,136,TEAL,9,30);txt('STUDY.AXXONHERO.COM',0,6,84,{c:INK,max:850})});txt('UKMLA AND FINALS REVISION',540,1665,54,{c:'#fff'});txt('Education only, not medical advice',540,1730,36,{c:'#fff',font:'Comic'})},u);}];
// ---- speech bubble: the whole line, words inked in as they are spoken ----
function bubble(L,t,tail){X.font='52px Comic';const words=L.text.split(' '),rows=[[]];for(const w of words){const r=rows[rows.length-1];if(r.length&&X.measureText([...r,w].join(' ')).width>880)rows.push([w]);else r.push(w)}
  const lh=62,h=rows.length*lh+70,y=80,p=back(seg(T,BEAT,BEAT+.25)),who=L.who=='Axxon';at(540,y+h/2,mix(.6,1,p),()=>{X.fillStyle=INK;X.beginPath();X.roundRect(-490+14,-h/2+14,980,h,70);X.fill();box(-490,-h/2,980,h,'#fff',10,70);
    const tx=tail-540;poly([[tx-55,h/2-7],[tx+45,h/2-7],[tx+(tx>0?35:-35),h/2+95]],'#fff',10);X.fillStyle='#fff';X.fillRect(tx-46,h/2-18,82,22);
    const said=Math.ceil(words.length*seg(t,L.a,mix(L.a,L.b,.9)));let n=0;X.textBaseline='middle';X.textAlign='left';rows.forEach((r,i)=>{X.font='52px Comic';let x=-X.measureText(r.join(' ')).width/2;for(const w of r){X.fillStyle=++n<=said?INK:'#c9c2b6';X.fillText(w,x,-h/2+35+lh*i+lh/2);x+=X.measureText(w+' ').width}});
    const nx=who?360:-360;box(nx-100,-h/2-42,200,68,who?TEAL:'#c7a6ff',8,14);txt(L.who.toUpperCase(),nx,-h/2-6,48)})}
const TAIL=[540,760,280,880,880,880,860,540,540,840,700];
window.draw=t=>{const TL=window.TL;T=t;let i=0;TL.lines.forEach((l,k)=>{if(t>=l.a-.25)i=k});const L=TL.lines[i];BEAT=i?L.a-.25:0;const u=t-BEAT,m=TL.mouth[Math.floor(Math.floor(t*12)*2)]||0;
  X.setTransform(1,0,0,1,0,0);X.fillStyle=PAPER;X.fillRect(0,0,W,H);dots(0,0,W,H,'#f0dcb4',34,8);
  SC[i](u,m);if(i<TL.lines.length-1)bubble(L,t,TAIL[i]);
  else{const p=back(seg(T,BEAT,BEAT+.3));at(540,260,p,()=>{txt('KNOW THE WHAT.',0,-75,140,{c:'#fff',ol:INK,lw:.16});txt('MASTER THE WHY.',0,75,140,{c:TEAL,ol:INK,lw:.16})},-.04)}
  // page turn: a black-edged colour slab sweeps across at each new line
  if(i){const w=u/.22;if(w<1){const x=mix(-200,W+200,w);poly([[x-420,-20],[x+60,-20],[x-140,H+20],[x-620,H+20]],[YEL,TEAL,RED,PUR][i%4],14)}}};
