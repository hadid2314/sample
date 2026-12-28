// Cinematic AXXON short: heart failure. Every frame is a pure function of t (seconds).
const W=1080,H=1920,C=document.getElementById('c'),x=C.getContext('2d');
const TEAL='#36d6c8',GOLD='#e8bd5a',RED='#ff4d67',BLUE='#3aa8ff';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const seg=(t,a,b)=>clamp((t-a)/(b-a)),ease=v=>v*v*(3-2*v),out=v=>1-Math.pow(1-v,3);
const back=v=>1+2.7*Math.pow(v-1,3)+1.7*Math.pow(v-1,2);
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const img={};
window.load=async()=>{for(const n of ['hero','think','yes','peek']){img[n]=new Image();img[n].src=n+'.png';await img[n].decode()}await document.fonts.load('900 80px Inter')};
// heartbeat: two thumps a beat
const beat=t=>{const p=(t%0.92)/0.92;return Math.exp(-Math.pow((p-.08)*16,2))+.6*Math.exp(-Math.pow((p-.28)*16,2))};

function bg(t,hue){const g=x.createRadialGradient(W/2,H*.45,50,W/2,H*.45,H*.75);g.addColorStop(0,hue);g.addColorStop(.55,'#06121d');g.addColorStop(1,'#010408');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.globalCompositeOperation='lighter';
  for(let i=0;i<140;i++){const z=rnd(i)*.9+.1,px=(rnd(i+1)*W+Math.sin(t*.4+i)*40*z),py=((rnd(i+2)*H-t*90*z)%H+H)%H;
    x.globalAlpha=.08+.3*z*(.6+.4*Math.sin(t*3+i));x.fillStyle=i%7?TEAL:GOLD;x.beginPath();x.arc(px,py,1+5*z*z,0,7);x.fill()}x.restore()}

function text(s,y,size,{color='#fff',a=1,scale=1,glow=null,weight=900,max=960}={}){if(a<=0)return;x.save();x.globalAlpha=a;x.translate(W/2,y);x.scale(scale,scale);
  x.textAlign='center';x.textBaseline='middle';x.font=`${weight} ${size}px Inter`;const w=x.measureText(s).width;if(w>max){x.font=`${weight} ${size*max/w}px Inter`}
  x.shadowColor=glow||'#000';x.shadowBlur=glow?45:24;x.fillStyle=color;x.fillText(s,0,0);x.restore()}
// words slam in one line at a time
function slam(t,at,lines,y,size,colors=[]){lines.forEach((l,i)=>{const p=seg(t,at+i*.22,at+i*.22+.35);if(p>0)text(l,y+i*size*1.16,size,{a:Math.min(1,p*2),scale:lerp(1.7,1,back(p)),color:colors[i]||'#fff'})})}

function heartPath(){x.beginPath();x.moveTo(0,150);x.bezierCurveTo(-60,100,-210,10,-200,-90);x.bezierCurveTo(-190,-190,-50,-200,0,-95);x.bezierCurveTo(50,-200,190,-190,200,-90);x.bezierCurveTo(210,10,60,100,0,150);x.closePath()}
function heart(cx,cy,s,t,{color=RED,weak=0}={}){const b=beat(t)*(1-weak*.75);x.save();x.translate(cx,cy);x.scale(s*(1+b*.1+weak*.12),s*(1+b*.1));
  x.shadowColor=color;x.shadowBlur=50+90*b;const g=x.createRadialGradient(-60,-80,20,0,0,240);g.addColorStop(0,weak>.5?'#b86a8a':'#ff8a9b');g.addColorStop(.6,weak>.5?'#6d2f55':color);g.addColorStop(1,'#3a0716');
  heartPath();x.fillStyle=g;x.fill();x.shadowBlur=0;x.lineWidth=5;x.strokeStyle='#ffc2cc88';x.stroke();
  x.save();x.clip();x.globalAlpha=.35;x.strokeStyle='#ffd0d8';x.lineWidth=7;x.lineCap='round';
  for(const [a,b1,c,d,e,f] of [[0,-95,-20,0,-90,70],[0,-95,30,-10,100,40],[-20,-20,-90,-40,-140,-90],[20,0,80,-70,150,-100]]){x.beginPath();x.moveTo(a,b1);x.quadraticCurveTo(c,d,e,f);x.stroke()}
  x.restore();x.restore()}

function ecg(t,y,a,color=TEAL){x.save();x.globalAlpha=a;x.strokeStyle=color;x.lineWidth=7;x.shadowColor=color;x.shadowBlur=28;x.beginPath();
  const head=(t*620)%(W+300);for(let px=0;px<=Math.min(W,head);px+=4){const p=(px%360)/360;
    const v=-18*Math.exp(-Math.pow((p-.25)*18,2))+-170*Math.exp(-Math.pow((p-.46)*55,2))+60*Math.exp(-Math.pow((p-.5)*55,2))-35*Math.exp(-Math.pow((p-.72)*13,2));
    px?x.lineTo(px,y+v):x.moveTo(px,y+v)}x.stroke();x.restore()}

function lungPath(side){x.beginPath();x.moveTo(side*40,-230);x.bezierCurveTo(side*170,-260,side*300,-40,side*310,200);x.bezierCurveTo(side*315,290,side*180,260,side*70,215);x.bezierCurveTo(side*35,190,side*35,-180,side*40,-230);x.closePath()}
function lungs(cx,cy,s,t,fill){const br=1+Math.sin(t*(3+fill*5))*.025*(1-fill*.4);x.save();x.translate(cx,cy);x.scale(s*br,s*br);
  x.strokeStyle='#bfefff';x.lineWidth=22;x.lineCap='round';x.beginPath();x.moveTo(0,-360);x.lineTo(0,-190);x.moveTo(0,-200);x.lineTo(-90,-110);x.moveTo(0,-200);x.lineTo(90,-110);x.stroke();
  for(const side of [-1,1]){x.save();lungPath(side);x.fillStyle='#15506acc';x.shadowColor=TEAL;x.shadowBlur=40;x.fill();x.shadowBlur=0;x.clip();
    const top=280-fill*380;x.beginPath();x.moveTo(-340,340);for(let px=-340;px<=340;px+=10)x.lineTo(px,top+Math.sin(px*.03+t*5)*14);x.lineTo(340,340);x.closePath();
    const g=x.createLinearGradient(0,top,0,300);g.addColorStop(0,'#6fd0ffee');g.addColorStop(1,'#1763c9ee');x.fillStyle=g;x.fill();
    for(let i=0;i<22;i++){const ph=(t*(.3+rnd(i)*.4)+rnd(i+5))%1,py=lerp(300,top+20,ph);if(fill>.15){x.fillStyle='#ffffff55';x.beginPath();x.arc(side*(60+rnd(i+9)*220),py,4+rnd(i+3)*9,0,7);x.fill()}}
    x.restore();lungPath(side);x.lineWidth=6;x.strokeStyle='#8fe9ff';x.stroke()}x.restore()}

// red cells travelling along a curve
function flow(t,p0,p1,p2,speed,color,pile=0){const q=u=>[0,1].map(k=>(1-u)*(1-u)*p0[k]+2*(1-u)*u*p1[k]+u*u*p2[k]);
  x.save();x.strokeStyle=color+'44';x.lineWidth=54;x.lineCap='round';x.beginPath();x.moveTo(...p0);x.quadraticCurveTo(...p1,...p2);x.stroke();
  x.shadowColor=color;x.shadowBlur=22;x.fillStyle=color;for(let i=0;i<16;i++){let u=(i/16+t*speed)%1;if(pile)u=Math.pow(u,1-pile*.65);const [a,b]=q(u);x.beginPath();x.ellipse(a+Math.sin(i*9)*9,b,13,10,i,0,7);x.fill()}x.restore()}

function art(n,cx,bottom,h,a=1){const i=img[n],w=h*i.width/i.height;x.save();x.globalAlpha=a;x.shadowColor=TEAL;x.shadowBlur=60;x.drawImage(i,cx-w/2,bottom-h,w,h);x.restore()}
function fadeFoot(){const g=x.createLinearGradient(0,H-620,0,H);g.addColorStop(0,'#01040800');g.addColorStop(1,'#010408');x.fillStyle=g;x.fillRect(0,H-620,W,620)}
function flash(t,at){const p=1-seg(t,at,at+.3);if(t>=at&&p>0){x.fillStyle=`rgba(190,255,248,${p*.85})`;x.fillRect(0,0,W,H)}}
function cam(z,dx=0,dy=0){x.translate(W/2+dx,H/2+dy);x.scale(z,z);x.translate(-W/2,-H/2)}

window.DUR=22;
window.draw=t=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.save();
  if(t<3.4){bg(t,'#3a0b1c');cam(lerp(1,1.18,ease(t/3.4)));ecg(t,1420,seg(t,0,.3));
    heart(W/2,930,lerp(.2,1.25,back(seg(t,.1,.9))),t);
    slam(t,.45,['WHY CAN’T THEY','BREATHE','LYING FLAT?'],270,104,['#fff',TEAL,'#fff'])}
  else if(t<7.2){const u=t-3.4;bg(t,'#2b0f2c');cam(lerp(1.3,1,out(seg(u,0,.9))));
    heart(W/2,900,1.35,t,{weak:ease(seg(u,.8,2.2))});ecg(t,1430,.5,RED);
    slam(t,3.55,['1. THE PUMP','WEAKENS'],300,108,['#fff',RED])}
  else if(t<10.8){const u=t-7.2;bg(t,'#0b2440');cam(lerp(1,1.1,u/3.6),lerp(30,-30,u/3.6));
    flow(t,[760,760],[980,1120],[640,1230],.34,RED,ease(seg(u,.5,2.5)));
    lungs(W/2,760,.95,t,.08*seg(u,1.6,3.6));heart(600,1280,.8,t,{weak:1});
    slam(t,7.35,['2. BLOOD','BACKS UP'],240,108,['#fff',RED])}
  else if(t<15){const u=t-10.8;bg(t,'#08304a');const f=ease(seg(u,.3,3.2));cam(lerp(1,1.28,ease(seg(u,0,4.2))),0,lerp(0,40,u/4.2));
    lungs(W/2,1000,1.25,t,.08+.62*f);x.setTransform(1,0,0,1,0,0);
    slam(t,10.95,['3. FLUID FLOODS','THE LUNGS'],240,108,['#fff',BLUE]);
    const p=seg(u,2,2.5);text('Lie flat → more blood returns to the chest',1600,46,{a:p,weight:700});
    text('so they stack up pillows.',1668,46,{a:seg(u,2.5,3),color:GOLD,weight:800})}
  else if(t<18.4){const u=t-15;bg(t,'#0c3c3a');cam(lerp(1.14,1,out(seg(u,0,1.2))));
    for(let i=0;i<5;i++){const r=((u*.6+i/5)%1);x.strokeStyle=`rgba(54,214,200,${.5*(1-r)})`;x.lineWidth=5;x.beginPath();x.arc(W/2,1100,200+r*800,0,7);x.stroke()}
    art('think',W/2,1920+lerp(900,0,out(seg(u,0,.7))),1080);fadeFoot();
    slam(t,15.25,['DON’T MEMORISE.','UNDERSTAND.'],300,100,['#fff',TEAL]);
    text('Every condition, one step at a time',1640,50,{a:seg(u,1,1.5),weight:700})}
  else{const u=t-18.4;bg(t,'#0d3440');cam(lerp(1,1.07,u/3.6));
    art('hero',W/2,1420+lerp(120,0,out(seg(u,0,.8))),900,seg(u,0,.35));
    slam(t,18.5,['KNOW THE WHAT.','MASTER THE WHY.'],250,92,['#fff',TEAL]);
    const p=back(seg(u,.8,1.3));if(u>.8){x.save();x.translate(W/2,1525);x.scale(p,p);x.fillStyle=TEAL;x.shadowColor=TEAL;x.shadowBlur=40;x.beginPath();x.roundRect(-430,-62,860,124,62);x.fill();x.restore();
      text('study.axxonhero.com',1527,62,{color:'#04101a',scale:p,glow:'transparent'})}
    text('Free UKMLA + finals revision',1660,46,{a:seg(u,1.3,1.8),weight:700});
    text('Education only, not medical advice',1730,30,{a:seg(u,1.3,1.8)*.7,weight:500})}
  x.restore();
  for(const c of [3.4,7.2,10.8,15,18.4])flash(t,c);
  const v=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.68);v.addColorStop(0,'#0000');v.addColorStop(1,'#000b');x.fillStyle=v;x.fillRect(0,0,W,H);
};
