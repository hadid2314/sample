// Pulmonary embolism. Hook is on screen at t=0.
const outro=window.draw;
function dot(px,py,r,c){x.save();x.shadowColor=c;x.shadowBlur=22;x.fillStyle=c;x.beginPath();x.arc(px,py,Math.max(0,r),0,7);x.fill();x.restore()}
function lung(cx,cy,s,c){x.save();x.translate(cx,cy);x.scale(s,s);for(const d of[-1,1]){x.beginPath();x.moveTo(d*40,-230);x.bezierCurveTo(d*330,-260,d*360,230,d*250,250);x.bezierCurveTo(d*150,270,d*60,190,d*40,170);x.closePath();x.fillStyle=c+'33';x.fill();x.strokeStyle=c;x.lineWidth=10;x.shadowColor=c;x.shadowBlur=35;x.stroke()}
  x.strokeStyle='#fff9';x.lineWidth=16;x.beginPath();x.moveTo(0,-380);x.lineTo(0,-150);x.lineTo(-90,-60);x.moveTo(0,-150);x.lineTo(90,-60);x.stroke();x.restore()}
function vessel(cy){x.fillStyle='#5a101f66';x.fillRect(0,cy-90,W,180);x.strokeStyle=RED;x.lineWidth=10;for(const d of[-90,90]){x.beginPath();x.moveTo(0,cy+d);x.lineTo(W,cy+d);x.stroke()}}
window.draw=t=>{ if(t>=15) return outro(t);
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.save();
  if(t<3.4){bg(t,'#0d2440');cam(lerp(1,1.1,ease(t/3.4)));lung(540,1050,1+.03*Math.sin(t*5),TEAL);
    text('HOW CAN THE CHEST',260,96);text('SOUND CLEAR',385,130,{color:TEAL,scale:1+beat(t)*.06});text('WHEN OXYGEN IS LOW?',505,84);
    text('Sats 91% after knee surgery',1600,54,{color:GOLD})}
  else if(t<7.2){const u=t-3.4,go=ease(seg(u,0,2.2));bg(t,'#2a0c1c');vessel(1050);
    const cx=lerp(-150,720,go);for(let i=0;i<16;i++)dot(cx+(rnd(i)-.5)*150,1050+(rnd(i+4)-.5)*120,34,'#8f1030');
    for(let i=0;i<22;i++){let px=(rnd(i)*W+t*380)%W;if(go>.9&&px>600)px=600-rnd(i+2)*200;dot(px,1050+(rnd(i+7)-.5)*140,16,RED)}
    slam(t,3.45,['1. A CLOT, USUALLY','FROM THE LEG,','BLOCKS A LUNG ARTERY'],260,82,['#fff','#fff',RED]);
    text('Blood cannot get past',1500,52,{a:seg(u,2,2.5),weight:800})}
  else if(t<10.8){const u=t-7.2;bg(t,'#0b2a3a');lung(540,1100,1,TEAL);
    for(let i=0;i<40;i++){const p=(rnd(i)+t*.6)%1,d=i%2?1:-1;dot(540+d*ease(p)*rnd(i+3)*220,720+p*550,13,'#bff6ff')}
    x.fillStyle='#8f103077';x.beginPath();x.moveTo(600,1060);x.lineTo(830,1150);x.lineTo(780,1330);x.closePath();x.fill();
    slam(t,7.3,['2. AIR STILL','GOES IN'],270,110,['#fff',TEAL]);
    text('So the chest can sound normal',1600,52,{a:seg(u,1.4,1.9),color:GOLD,weight:800})}
  else{const u=t-10.8;bg(t,'#2b0f22');vessel(880);vessel(1280);
    for(let i=0;i<8;i++)dot(720+(rnd(i)-.5)*140,880+(rnd(i+4)-.5)*120,34,'#8f1030');
    for(let i=0;i<60;i++){const px=(rnd(i)*W+t*520)%W;dot(px,1280+(rnd(i+7)-.5)*140,15,px>500?'#7a5cff':RED)}
    slam(t,10.9,['3. BLOOD CROWDS','ELSEWHERE'],270,100,['#fff',RED]);
    text('Too much blood, not enough air for it',1520,48,{a:seg(u,1,1.5),weight:800});text('Oxygen falls',1620,72,{a:seg(u,1.8,2.3),color:RED})}
  x.restore();for(const c of[3.4,7.2,10.8])flash(t,c);
  const v=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.68);v.addColorStop(0,'#0000');v.addColorStop(1,'#000b');x.fillStyle=v;x.fillRect(0,0,W,H);
};
