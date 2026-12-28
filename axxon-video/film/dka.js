// DKA and potassium. Uses the helpers in film.js; the last two scenes are the shared outro.
const outro=window.draw;
function ball(px,py,r,color,label){x.save();x.shadowColor=color;x.shadowBlur=25;x.fillStyle=color;x.beginPath();x.arc(px,py,Math.max(0,r),0,7);x.fill();x.restore();
  if(label){x.fillStyle='#04101a';x.font=`900 ${r}px Inter`;x.textAlign='center';x.textBaseline='middle';x.fillText(label,px,py+2)}}
function cell(t,cy,r,open){x.save();x.translate(W/2,cy);x.beginPath();for(let a=0;a<=6.3;a+=.1){const rr=r*(1+.025*Math.sin(a*5+t*2));a?x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):x.moveTo(rr,0)}x.closePath();
  const g=x.createRadialGradient(0,0,40,0,0,r);g.addColorStop(0,'#1d5a66');g.addColorStop(1,'#0c2c38');x.fillStyle=g;x.shadowColor=TEAL;x.shadowBlur=50;x.fill();x.lineWidth=14;x.strokeStyle=open?TEAL:'#ff4d67';x.stroke();x.restore()}
window.draw=t=>{ if(t>=15) return outro(t);
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.save();
  if(t<3.4){bg(t,'#3a2a0b');cam(lerp(1,1.15,ease(t/3.4)));const s=back(seg(t,.1,.8));ball(W/2,1050,250*s*(1+beat(t)*.06),GOLD,'K⁺');
    slam(t,.4,['POTASSIUM IS','NORMAL.','SO WHY ADD MORE?'],250,100,['#fff',GOLD,'#fff'])}
  else if(t<7.2){const u=t-3.4;bg(t,'#2b0f22');cam(lerp(1.2,1,out(seg(u,0,.9))));cell(t,1080,330,false);
    for(let i=0;i<26;i++){const a=i/26*6.283+t*.25,rr=420+40*Math.sin(t*3+i);ball(W/2+Math.cos(a)*rr,1080+Math.sin(a)*rr,26,'#f4f7ff')}
    text('🔒',1080,150,{a:seg(u,.6,1)});slam(t,3.55,['1. NO INSULIN','SUGAR IS LOCKED OUT'],280,96,['#fff',RED]);
    text('The body burns fat → ketones → acid blood',1650,46,{a:seg(u,1.6,2.1),weight:700})}
  else if(t<10.8){const u=t-7.2;bg(t,'#2b210b');cam(lerp(1,1.08,u/3.6));cell(t,880,300,false);
    for(let i=0;i<18;i++){const p=clamp(u*.55-i*.07),a=i*2.4,sx=W/2+Math.cos(a)*170*rnd(i),sy=880+Math.sin(a)*170*rnd(i+4),ex=W/2+(rnd(i+8)-.5)*760,ey=1300+rnd(i+2)*450;
      ball(lerp(sx,ex,ease(p)),lerp(sy,ey,p*p),34,GOLD,'K⁺')}
    slam(t,7.35,['2. POTASSIUM LEAKS OUT','AND IS LOST IN URINE'],270,84,['#fff',GOLD]);
    text('Blood level looks normal. The body is short.',1780,44,{a:seg(u,1.6,2.1),weight:700})}
  else{const u=t-10.8;bg(t,'#0b3440');cam(lerp(1,1.12,ease(seg(u,0,4.2))));cell(t,930,320,true);
    for(let i=0;i<16;i++){const p=ease(clamp(u*.5-i*.06)),a=i/16*6.283;
      ball(W/2+Math.cos(a)*lerp(520,70+rnd(i)*160,p),930+Math.sin(a)*lerp(520,70+rnd(i)*160,p),34,GOLD,'K⁺')}
    slam(t,10.95,['3. INSULIN DRIVES IT','INTO CELLS'],270,92,['#fff',TEAL]);
    const lvl=1-.62*ease(seg(u,.5,2.8));x.fillStyle='#ffffff22';x.beginPath();x.roundRect(140,1400,800,60,30);x.fill();
    x.fillStyle=lvl<.55?RED:GOLD;x.beginPath();x.roundRect(140,1400,800*lvl,60,30);x.fill();
    text('Blood potassium falls',1520,48,{weight:800});
    text('Level 3.5 to 5.5: add 40 mmol per litre of fluid',1660,42,{a:seg(u,2.4,2.9),color:TEAL,weight:800})}
  x.restore();for(const c of [3.4,7.2,10.8])flash(t,c);
  const v=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.68);v.addColorStop(0,'#0000');v.addColorStop(1,'#000b');x.fillStyle=v;x.fillRect(0,0,W,H);
};
