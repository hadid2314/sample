// Nephrotic syndrome oedema. Uses film.js helpers; the last two scenes are the shared outro.
const outro=window.draw;
function dot(px,py,r,c){x.save();x.shadowColor=c;x.shadowBlur=22;x.fillStyle=c;x.beginPath();x.arc(px,py,Math.max(0,r),0,7);x.fill();x.restore()}
function filt(y,gap){x.strokeStyle='#38d6c8';x.lineWidth=26;x.lineCap='round';x.setLineDash([120,gap]);x.beginPath();x.moveTo(90,y);x.lineTo(990,y);x.stroke();x.setLineDash([])}
function vessel(y){x.fillStyle='#ff4d6722';x.fillRect(0,y-170,W,340);x.strokeStyle='#ff4d67';x.lineWidth=14;for(const d of[-170,170]){x.beginPath();x.moveTo(0,y+d);x.lineTo(W,y+d);x.stroke()}}
window.draw=t=>{ if(t>=15) return outro(t);
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.save();
  if(t<3.4){bg(t,'#102a44');cam(lerp(1,1.14,ease(t/3.4)));const s=back(seg(t,.1,.8));text('👁️  👁️',1100,200*s*(1+beat(t)*.05),{});
    slam(t,.4,['WHY DOES A','KIDNEY PROBLEM','PUFF UP THE FACE?'],260,92,['#fff','#e9bd5c','#fff'])}
  else if(t<7.2){const u=t-3.4;bg(t,'#10303a');cam(lerp(1.2,1,out(seg(u,0,.9))));filt(1050,lerp(30,110,ease(seg(u,.6,1.8))));
    for(let i=0;i<22;i++){const p=(u*.45+rnd(i))%1;dot(120+rnd(i+3)*840,lerp(650,1650,p),24+rnd(i+1)*10,'#e9bd5c')}
    slam(t,3.55,['1. THE FILTER','STARTS TO LEAK'],270,100,['#fff','#38d6c8']);text('Protein escapes into the urine. Frothy urine.',1760,44,{a:seg(u,1.6,2.1),weight:700})}
  else if(t<10.8){const u=t-7.2;bg(t,'#2b210b');cam(lerp(1,1.08,u/3.6));vessel(1050);const n=Math.round(lerp(26,6,ease(seg(u,.3,2.4))));
    for(let i=0;i<n;i++)dot(((rnd(i)*W+t*120)%W),920+rnd(i+5)*260,34,'#e9bd5c');
    slam(t,7.35,['2. BLOOD ALBUMIN','FALLS'],270,100,['#fff','#e9bd5c']);text('Albumin helps hold water inside the vessels',1620,46,{a:seg(u,1.2,1.7),weight:700})}
  else{const u=t-10.8;bg(t,'#0b3440');cam(lerp(1,1.12,ease(seg(u,0,4.2))));vessel(960);
    for(let i=0;i<60;i++){const p=ease(clamp(u*.55-rnd(i)*.7)),up=i%2?1:-1;dot(rnd(i+2)*W,960+rnd(i+7)*150*up+p*(230+rnd(i+9)*220)*up,13+rnd(i)*8,'#5cc8ff')}
    slam(t,10.95,['3. WATER SLIPS','INTO THE TISSUES'],270,94,['#fff','#5cc8ff']);
    text('Puffy eyes on waking. Swollen ankles.',1620,48,{a:seg(u,1.4,1.9),weight:800});text('Loose tissue round the eyes fills overnight',1710,40,{a:seg(u,2,2.5),color:'#38d6c8',weight:700})}
  x.restore();for(const c of[3.4,7.2,10.8])flash(t,c);
  const v=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.68);v.addColorStop(0,'#0000');v.addColorStop(1,'#000b');x.fillStyle=v;x.fillRect(0,0,W,H);
};
