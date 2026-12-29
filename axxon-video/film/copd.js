// COPD: why too much oxygen can raise CO2. Uses film.js helpers; the last two scenes are the shared outro.
const outro=window.draw;
function dot(px,py,r,c,l){x.save();x.shadowColor=c;x.shadowBlur=22;x.fillStyle=c;x.beginPath();x.arc(px,py,Math.max(0,r),0,7);x.fill();x.restore();
  if(l){x.fillStyle='#04101a';x.font=`900 ${Math.round(r*.8)}px Inter`;x.textAlign='center';x.textBaseline='middle';x.fillText(l,px,py+2)}}
// a poorly aired air sac with its blood vessel; open = how wide the vessel is (0..1)
function sac(t,open,flow){x.fillStyle='#8a94a833';x.strokeStyle='#8a94a8';x.lineWidth=14;x.beginPath();x.arc(540,850,250*(1+.015*Math.sin(t*3)),0,7);x.fill();x.stroke();
  const h=lerp(36,130,open);x.fillStyle='#ff4d6730';x.fillRect(0,1240-h,W,h*2);x.strokeStyle='#ff4d67';x.lineWidth=14;for(const s of[-h,h]){x.beginPath();x.moveTo(0,1240+s);x.lineTo(W,1240+s);x.stroke()}
  for(let i=0;i<flow;i++)dot((i*W/flow+t*(80+260*open))%W,1240+(rnd(i)-.5)*h,Math.min(26,h*.55),'#ff7b8c');
  text('poorly aired air sac',850,40,{color:'#c3cbda',weight:700})}
window.draw=t=>{ if(t>=15) return outro(t);
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.save();
  if(t<3.4){bg(t,'#0d3345');cam(lerp(1,1.14,ease(t/3.4)));const s=back(seg(t,.1,.8));dot(540,1080,250*s*(1+beat(t)*.05),'#5cc8ff','O₂');
    slam(t,.4,['HOW CAN','OXYGEN','MAKE THEM WORSE?'],260,104,['#fff','#5cc8ff','#fff'])}
  else if(t<7.2){const u=t-3.4;bg(t,'#2b0f22');cam(lerp(1.18,1,out(seg(u,0,.9))));sac(t,.05,7);
    slam(t,3.55,['1. THE LUNG','PROTECTS ITSELF'],280,98,['#fff',RED]);
    text('In COPD, blood is steered away',1520,48,{a:seg(u,1,1.5),weight:800});text('from air sacs that get little air',1590,48,{a:seg(u,1,1.5),weight:800})}
  else if(t<10.8){const u=t-7.2,o=ease(seg(u,.6,2.2));bg(t,'#0b3440');cam(lerp(1,1.08,u/3.6));sac(t,o,9);
    for(let i=0;i<10;i++){const p=clamp(u*.6-i*.08);if(p>0&&p<1)dot(540+(rnd(i)-.5)*300,lerp(520,880,p),38,'#5cc8ff','O₂')}
    slam(t,7.35,['2. EXTRA OXYGEN','OPENS THE VESSEL'],270,92,['#fff','#5cc8ff']);
    text('More blood now passes a sac',1520,48,{a:seg(u,1.8,2.3),weight:800});text('that cannot clear its CO₂',1590,48,{a:seg(u,1.8,2.3),weight:800})}
  else{const u=t-10.8;bg(t,'#3a240b');cam(lerp(1,1.1,ease(seg(u,0,4.2))));sac(t,1,9);
    for(let i=0;i<14;i++){const p=clamp(u*.4-i*.05);if(p>0)dot(100+rnd(i+2)*880,lerp(1240,1050+rnd(i)*380,ease(p)),36,'#e9bd5c','CO₂')}
    slam(t,10.95,['3. CO₂ CLIMBS'],300,112,['#e9bd5c']);
    text('Haemoglobin full of O₂ also carries less CO₂',1560,42,{a:seg(u,1,1.5),weight:700});
    text('In a flare, aim for sats 88 to 92%',1680,52,{a:seg(u,2,2.5),color:TEAL,weight:900})}
  x.restore();for(const c of[3.4,7.2,10.8])flash(t,c);
  const v=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.68);v.addColorStop(0,'#0000');v.addColorStop(1,'#000b');x.fillStyle=v;x.fillRect(0,0,W,H);
};
