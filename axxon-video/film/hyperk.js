// Hyperkalaemia. Uses film.js helpers; the last two scenes are the shared outro.
// The hook is fully on screen at t=0 so nobody swipes past a blank frame.
const outro=window.draw;
function dot(px,py,r,c,l){x.save();x.shadowColor=c;x.shadowBlur=22;x.fillStyle=c;x.beginPath();x.arc(px,py,Math.max(0,r),0,7);x.fill();x.restore();
  if(l){x.fillStyle='#04101a';x.font=`900 ${Math.round(r*.9)}px Inter`;x.textAlign='center';x.textBaseline='middle';x.fillText(l,px,py+2)}}
// scrolling ECG; k = 0 normal, 1 severe (tall T, no P, broad QRS)
function ecg(t,cy,k,color){const g=(u,m,w,h)=>h*Math.exp(-Math.pow((u-m)/w,2));x.save();x.strokeStyle=color;x.lineWidth=12;x.lineJoin='round';x.shadowColor=color;x.shadowBlur=30;x.beginPath();
  for(let px=0;px<=W;px+=4){const u=(((px+t*330)%520)+520)%520/520;const w=lerp(.012,.04,k);
    const y=g(u,.16,.03,34*(1-k))-g(u,.33-w,w*.8,30)+g(u,.34,w,250-90*k)-g(u,.34+w*1.6,w,60)+g(u,.62,lerp(.06,.04,k),lerp(60,230,k));
    px?x.lineTo(px,cy-y):x.moveTo(px,cy-y)}x.stroke();x.restore()}
function cellwall(cy){x.fillStyle='#1d5a6655';x.fillRect(0,cy,W,520);x.strokeStyle=TEAL;x.lineWidth=16;x.beginPath();x.moveTo(0,cy);x.lineTo(W,cy);x.stroke()}
window.draw=t=>{ if(t>=15) return outro(t);
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.save();
  if(t<3.4){bg(t,'#3a0f1f');cam(lerp(1,1.12,ease(t/3.4)));ecg(t,1150,1,RED);
    ['CAN A BLOOD TEST','STOP','A HEART?'].forEach((l,i)=>text(l,270+i*122,i==1?150:104,{color:i==1?RED:'#fff',scale:1+(i==1?beat(t)*.08:0)}));
    text('High potassium',1600,56,{color:GOLD})}
  else if(t<7.2){const u=t-3.4;bg(t,'#2b210b');cellwall(1100);
    for(let i=0;i<30;i++)dot((rnd(i)*W+Math.sin(t*2+i)*30),lerp(560,1040,rnd(i+9))-clamp(1-u*1.2+rnd(i)*.4)*600,30,GOLD,'K⁺');
    slam(t,3.45,['1. POTASSIUM BUILDS UP','OUTSIDE THE CELL'],270,84,['#fff',GOLD]);
    text('The cell sits closer to firing',1760,46,{a:seg(u,1.4,1.9),weight:800})}
  else if(t<10.8){const u=t-7.2;bg(t,'#2b0f22');cellwall(1100);const shut=ease(seg(u,.5,1.6));
    for(const cx of[230,540,850]){x.fillStyle='#06121d';x.fillRect(cx-60,1085,120,30);x.fillStyle=RED;x.fillRect(cx-70,1070,lerp(14,70,shut),60);x.fillRect(cx+70-lerp(14,70,shut),1070,lerp(14,70,shut),60);
      for(let i=0;i<4;i++)dot(cx+(rnd(i+cx)-.5)*130,900+i*48+Math.sin(t*4+i)*8,24,'#5cc8ff','Na')}
    slam(t,7.3,['2. SODIUM CHANNELS','GET STUCK SHUT'],270,92,['#fff',RED]);
    text('The signal through the heart slows',1760,46,{a:seg(u,1.4,1.9),weight:800})}
  else{const u=t-10.8,fix=ease(seg(u,.8,2.6));bg(t,'#0b3440');ecg(t,1100,lerp(1,.3,fix),fix>.5?TEAL:RED);
    slam(t,10.9,['3. CALCIUM GLUCONATE','PROTECTS THE HEART'],270,86,['#fff',TEAL]);
    text('It does NOT lower potassium',1560,56,{a:seg(u,1.8,2.3),color:GOLD});text('You still have to shift it and remove it',1660,42,{a:seg(u,2.4,2.9),weight:700})}
  x.restore();for(const c of[3.4,7.2,10.8])flash(t,c);
  const v=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.68);v.addColorStop(0,'#0000');v.addColorStop(1,'#000b');x.fillStyle=v;x.fillRect(0,0,W,H);
};
