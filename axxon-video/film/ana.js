// Anaphylaxis. Hook is on screen at t=0.
const outro=window.draw;
function dot(px,py,r,c){x.save();x.shadowColor=c;x.shadowBlur=22;x.fillStyle=c;x.beginPath();x.arc(px,py,Math.max(0,r),0,7);x.fill();x.restore()}
function mast(cx,cy,burst){x.save();x.shadowColor='#b06cff';x.shadowBlur=45;x.fillStyle='#4a2378';x.beginPath();x.arc(cx,cy,230,0,7);x.fill();x.restore();
  for(let i=0;i<46;i++){const a=rnd(i)*6.283,r=Math.sqrt(rnd(i+1))*180+burst*(250+rnd(i+2)*330);dot(cx+Math.cos(a)*r,cy+Math.sin(a)*r,26,GOLD)}}
function tube(cy,half,c){x.fillStyle=c+'33';x.fillRect(0,cy-half,W,half*2);x.strokeStyle=c;x.lineWidth=14;for(const d of[-half,half]){x.beginPath();x.moveTo(0,cy+d);x.lineTo(W,cy+d);x.stroke()}}
window.draw=t=>{ if(t>=15) return outro(t);
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.save();
  if(t<3.4){bg(t,'#3a0f2a');cam(lerp(1,1.1,ease(t/3.4)));mast(540,1090,.04*beat(t));
    text('ONE BITE.',260,120);text('THROAT CLOSING.',390,108,{color:RED,scale:1+beat(t)*.06});text('WHAT FIRST?',520,120);
    text('Anaphylaxis',1650,60,{color:GOLD})}
  else if(t<7.2){const u=t-3.4;bg(t,'#2a1440');mast(540,1080,ease(seg(u,.5,1.8)));
    slam(t,3.45,['1. MAST CELLS','BURST OPEN'],270,104,['#fff',GOLD]);
    text('Histamine floods the body',1700,54,{a:seg(u,1.4,1.9),weight:800})}
  else if(t<10.8){const u=t-7.2,k=ease(seg(u,.4,2));bg(t,'#2b0f16');tube(800,lerp(60,170,k),RED);tube(1330,lerp(150,35,k),TEAL);
    for(let i=0;i<50;i++){const px=(rnd(i)*W+t*200)%W;dot(px,800+(rnd(i+7)-.5)*lerp(80,520,k),12,RED)}
    text('BLOOD VESSEL',580,36,{color:RED,weight:800});text('AIRWAY',1470,36,{color:TEAL,weight:800});
    slam(t,7.3,['2. VESSELS LEAK,','AIRWAYS TIGHTEN'],270,92,['#fff',RED]);
    text('Blood pressure drops',1080,48,{a:seg(u,1.2,1.7),weight:800});text('Wheeze and stridor',1600,48,{a:seg(u,1.6,2.1),weight:800})}
  else{const u=t-10.8,k=ease(seg(u,.6,2.4));bg(t,'#0b3440');tube(850,lerp(170,70,k),RED);tube(1250,lerp(35,140,k),TEAL);
    text('BLOOD VESSEL',640,36,{color:RED,weight:800});text('AIRWAY',1450,36,{color:TEAL,weight:800});
    slam(t,10.9,['3. ADRENALINE','IN THE MUSCLE'],270,104,['#fff',TEAL]);
    text('Outer thigh. Adults: 500 micrograms',1580,48,{a:seg(u,1,1.5),color:GOLD,weight:800});text('Antihistamines are not first',1680,46,{a:seg(u,1.8,2.3),weight:700})}
  x.restore();for(const c of[3.4,7.2,10.8])flash(t,c);
  const v=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.68);v.addColorStop(0,'#0000');v.addColorStop(1,'#000b');x.fillStyle=v;x.fillRect(0,0,W,H);
};
