// "The Biscuit" — a 3D cartoon. Every frame is a function of t. TL = {dur, lines, mouth}.
const W=1080,H=1920,out=document.getElementById('c').getContext('2d'),V=(x,y,z)=>new THREE.Vector3(x,y,z),TAU=Math.PI*2;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),seg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k,ez=v=>v*v*(3-2*v),back=v=>v<=0?0:1+2.7*(v-1)**3+1.7*(v-1)**2,rnd=i=>{const s=Math.sin(i*91.7+17.3)*9631.17;return s-Math.floor(s)};
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;
const cam=new THREE.PerspectiveCamera(36,W/H,.1,200);
const PUPIL=new THREE.MeshBasicMaterial({color:0x0c0610,toneMapped:false,fog:false});const mats={};const M=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]||(mats[k]=new THREE.MeshStandardMaterial({color:new THREE.Color(c).convertSRGBToLinear(),roughness:.62,...o}))};
function mesh(g,m,p,x=0,y=0,z=0){const o=new THREE.Mesh(g,typeof m=='string'?M(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
const ball=(p,r,m,x,y,z,s)=>{const o=mesh(new THREE.SphereGeometry(r,40,28),m,p,x,y,z);if(s)o.scale.set(...s);return o};
const pill=(p,r,len,m,x,y,z,rz=0,rx=0)=>{const o=mesh(new THREE.CapsuleGeometry(r,len,10,28),m,p,x,y,z);o.rotation.set(rx,0,rz);return o};
const cyl=(p,rt,rb,h,m,x,y,z)=>mesh(new THREE.CylinderGeometry(rt,rb,h,40),m,p,x,y,z);
const cube=(p,w,h,d,m,x,y,z)=>mesh(new THREE.BoxGeometry(w,h,d),m,p,x,y,z);
const grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
// soft rounded box: a box whose corners are pulled onto a radius
function soft(p,w,h,d,r,m,x,y,z){const g=new THREE.BoxGeometry(w,h,d,16,16,16),a=g.attributes.position,v=V(),c=V(),h2=V(w/2-r,h/2-r,d/2-r);for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);c.copy(v).clamp(h2.clone().negate(),h2);v.sub(c).normalize().multiplyScalar(r).add(c);a.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return mesh(g,m,p,x,y,z)}
function world(bg,sky=0x8c9cff,gnd=0x2a1a30,hi=.55,sun=1){const s=new THREE.Scene();s.background=new THREE.Color(bg).convertSRGBToLinear();s.fog=new THREE.Fog(s.background,16,45);
  s.userData.h=new THREE.HemisphereLight(sky,gnd,hi);s.add(s.userData.h);const d=new THREE.DirectionalLight(0xfff0dd,sun);d.position.set(4,9,7);d.castShadow=true;d.shadow.mapSize.set(1024,1024);d.shadow.radius=5;d.shadow.bias=-.0008;Object.assign(d.shadow.camera,{left:-9,right:9,top:9,bottom:-9});s.add(d);s.userData.d=d;return s}
// an eye that can blink, widen and look around
function eye(p,x,y,z,r){const g=grp(p,x,y,z);ball(g,r,M('#ffffff',{roughness:.25}),0,0,0);const pu=ball(g,r*.48,PUPIL,0,0,r*.68);ball(g,r*.13,M('#ffffff',{emissive:0xffffff}),r*.2,r*.22,r*1.12);return{g,pu,r}}
// ---- Dad ----
function makeDad(p){const g=grp(p),skin='#d39468',pj='#4f86a6';const torso=grp(g,0,1.25,0);pill(torso,.72,.75,pj,0,.2,0);ball(torso,.16,'#e8d9b5',0,.55,.68,[1,1,.4]);ball(torso,.16,'#e8d9b5',0,.15,.72,[1,1,.4]);
  const head=grp(torso,0,1.75,0);ball(head,.8,skin,0,0,0,[1,1.05,.95]);for(const d of[-1,1]){ball(head,.17,skin,d*.8,0,0,[.6,1,1]);ball(head,.34,'#b9b4c2',d*.66,.34,-.12,[.7,1,1])}ball(head,.5,'#b9b4c2',0,.35,-.52,[1.25,.9,.8]);
  const eyes=[eye(head,-.28,.14,.66,.2),eye(head,.28,.14,.66,.2)],brows=[-1,1].map(d=>pill(head,.055,.26,'#8a8493',d*.29,.46,.78,Math.PI/2));
  ball(head,.17,'#c98159',0,-.08,.83);for(const d of[-1,1])pill(head,.09,.24,'#8a8493',d*.17,-.27,.76,Math.PI/2+d*.28);const mouth=ball(head,.2,'#451020',0,-.46,.7,[1,.15,.45]);
  const arms=[-1,1].map(d=>{const a=grp(torso,d*.74,.6,0);pill(a,.2,.6,pj,d*.1,-.42,0,d*.22);ball(a,.22,skin,d*.22,-.98,.05);return a});
  const legs=[-1,1].map(d=>{const l=grp(g,d*.36,.82,.1),th=pill(l,.28,.75,'#3f4e7c',0,-.05,.55,0,Math.PI/2),sh=grp(l,0,-.05,1.05),calf=pill(sh,.25,.55,'#d39468',0,-.42,0),foot=ball(sh,.27,'#c65a4a',0,-.88,.14,[1,.7,1.45]);return{l,calf,foot,sh}});
  return{g,torso,head,eyes,brows,mouth,arms,legs}}
function pose(D,t,{talk=0,mood='smug',look=[0,0],stand=0,swell=0,gasp=0}={}){const blink=(t+.7)%3.3<.13;const fear=mood=='fear',pain=mood=='pain';
  D.eyes.forEach(e=>{e.g.scale.set(fear?1.22:1,blink||mood=='sleep'?.1:mood=='smug'?.68:fear?1.22:1,1);e.pu.position.x=look[0]*.07;e.pu.position.y=look[1]*.07;e.pu.scale.setScalar(fear?.7:1);e.pu.position.z=e.r*(fear?.9:.68)});
  D.brows.forEach((b,i)=>{const d=i?1:-1;b.rotation.z=Math.PI/2+(fear||pain?d*.38:mood=='smug'&&i?-.25:0);b.position.y=.46+(fear?.12:mood=='smug'&&i?.08:0)});
  D.mouth.scale.set(1-talk*.25+(fear?.1:0),Math.max(fear?.7:.14,.14+talk*1.1),.45);
  D.torso.scale.setScalar(1+Math.sin(t*(gasp?10:2.2))*(gasp?.045:.012));D.head.rotation.set(Math.sin(t*1.7)*.03-gasp*.1,Math.sin(t*.9)*.08,Math.sin(t*1.3)*.03+talk*.03*Math.sin(t*11));
  D.g.position.y=stand*.55;D.legs.forEach((L,i)=>{L.l.rotation.x=mix(0,1.45,stand);L.l.position.y=mix(.82,.9,stand);L.sh.rotation.x=mix(0,-1.45,stand);const s=i==1?swell:0;L.calf.scale.set(1+s*.85,1+s*.08,1+s*.85);L.calf.material=s>.3?M('#e0655a'):M('#d39468')})}
// ---- the daughter ----
function makeMaya(p){const g=grp(p),skin='#d99c70';pill(g,.55,.8,'#f0a23c',0,1.05,0);const head=grp(g,0,2.62,0);ball(head,.72,skin,0,0,0);ball(head,.78,'#33202c',0,.12,-.14,[1.04,1,.96]);ball(head,.38,'#33202c',.62,.5,-.35);
  const eyes=[eye(head,-.25,.05,.6,.19),eye(head,.25,.05,.6,.19)];ball(head,.09,'#c98159',0,-.18,.72);const mouth=ball(head,.15,'#451020',0,-.4,.62,[1,.2,.5]);for(const d of[-1,1]){pill(g,.16,.75,'#f0a23c',d*.66,1.15,0,d*.25);pill(g,.22,.55,'#44506e',d*.28,.22,0)}return{g,head,eyes,mouth}}
const maya=(m,t,talk,fear)=>{m.eyes.forEach(e=>{e.g.scale.set(fear?1.2:1,(t+2)%3.7<.13?.1:fear?1.25:.9,1);e.pu.position.z=e.r*(fear?.9:.68);e.pu.scale.setScalar(fear?.7:1)});m.mouth.scale.set(1,.15+talk*1.2+(fear?.35:0),.5);m.head.rotation.z=Math.sin(t*1.5)*.05;m.g.position.y=Math.abs(Math.sin(t*(fear?11:2)))*(fear?.08:.03)};
// ---- Gerald the remote, and the biscuit ----
function makeGerald(p){const g=grp(p);soft(g,.34,.95,.18,.08,'#2a2833',0,0,0);const e=[eye(g,-.08,.28,.1,.09),eye(g,.08,.28,.1,.09)];for(let i=0;i<6;i++)ball(g,.04,['#ff4d5e','#ffd23f','#38c8ff'][i%3],(i%3-1)*.09,-.03-(i/3|0)*.14,.1);pill(g,.015,.08,'#f4c2c2',0,.13,.11,Math.PI/2);return g}
function makeBiscuit(p){const g=grp(p);cyl(g,.27,.27,.09,'#d79a4a',0,0,0).rotation.x=Math.PI/2;for(let i=0;i<7;i++)ball(g,.04,'#4a2412',Math.cos(i*2.4)*.17*rnd(i+2),Math.sin(i*2.4)*.17*rnd(i+2),.055);return g}
// ================= worlds =================
const room=world('#2a2350'),RM={};(()=>{const s=room;cube(s,40,.2,30,'#6b4a55',0,-.1,0);cube(s,40,20,.2,'#433a78',0,10,-3.4);cyl(s,3.2,3.2,.06,'#b34a5c',0,.03,1);
  const sofa=grp(s,0,0,-.7);soft(sofa,5.4,.85,2,.35,'#2f7d77',0,.5,0);soft(sofa,5.4,1.9,.65,.3,'#2a6f6a',0,1.5,-.95);for(const d of[-1,1])soft(sofa,.75,1.45,2.1,.33,'#256561',d*2.85,.75,0);for(const d of[-1,1])soft(sofa,1.1,.9,.3,.14,'#e7a83c',d*1.85,1.35,-.5).rotation.z=d*.18;
  const win=grp(s,-2.6,4.9,-3.25);cube(win,2.3,2.3,.06,'#d9c9b0',0,0,0);cube(win,2.05,2.05,.08,M('#131a44',{emissive:0x0a1030}),0,0,.01);ball(win,.32,M('#fff3c4',{emissive:0xffeeaa,emissiveIntensity:.9}),.45,.45,.05,[1,1,.2]);cube(win,.09,2.1,.1,'#d9c9b0',0,0,.05);cube(win,2.1,.09,.1,'#d9c9b0',0,0,.05);
  const lamp=grp(s,3.3,0,-1.9);cyl(lamp,.06,.06,3.2,'#c9b08a',0,1.6,0);cyl(lamp,.4,.75,.8,M('#ffc66b',{emissive:0xd97a20,emissiveIntensity:.8}),0,3.4,0);RM.lamp=new THREE.PointLight(0xffa640,1.6,11);RM.lamp.position.set(3,3.2,-1);s.add(RM.lamp);
  RM.tv=new THREE.PointLight(0x5fa8ff,.8,9);RM.tv.position.set(-1,1.6,4);s.add(RM.tv);RM.red=new THREE.PointLight(0xff1030,0,14);RM.red.position.set(0,1,3);s.add(RM.red);
  RM.clock=grp(s,2.3,5.3,-3.2);cyl(RM.clock,.72,.72,.15,'#f4ead8',0,0,0).rotation.x=Math.PI/2;RM.hh=grp(RM.clock,0,0,.12);cube(RM.hh,.08,.36,.04,'#22162e',0,.18,0);RM.mh=grp(RM.clock,0,0,.14);cube(RM.mh,.05,.56,.04,'#22162e',0,.28,0);
  RM.dad=makeDad(s);RM.maya=makeMaya(s);RM.gerald=makeGerald(s);RM.biscuit=makeBiscuit(s);RM.crumbs=grp(s);for(let i=0;i<40;i++)ball(RM.crumbs,.04+rnd(i)*.03,'#d79a4a',(rnd(i+1)-.5)*4.6,.95,rnd(i+2)*.9-.4)})();
// ---- inside the leg ----
const legw=world('#1d0a1a',0xff9a8a,0x200510,.6,.7),LG={};(()=>{const s=legw;const tube=mesh(new THREE.CylinderGeometry(1.5,1.5,14,48,1,true),M('#c4566a',{side:THREE.BackSide,roughness:.4}),s,0,0,0);tube.receiveShadow=false;
  for(let i=0;i<14;i++)mesh(new THREE.TorusGeometry(1.48,.06,8,48),'#a33a52',s,0,-6.5+i,0).rotation.x=Math.PI/2;LG.cells=[...Array(70)].map((_,i)=>{const c=ball(s,.23,M('#e32640',{roughness:.3}),0,0,0,[1,.45,1]);return c});
  LG.lump=grp(s);for(let i=0;i<16;i++){const a=i*2.4;ball(LG.lump,.34+rnd(i)*.24,M('#5c0716',{roughness:.35}),Math.cos(a)*rnd(i+1)*.72,(rnd(i+2)-.5)*.75,Math.sin(a)*rnd(i+3)*.6)}
  LG.l=new THREE.PointLight(0xffb0a0,1.1,12);LG.l.position.set(0,2,3);s.add(LG.l)})();
function flow(t,speed,pile){LG.cells.forEach((c,i)=>{let y=6-((rnd(i)*12+t*speed*(.7+rnd(i+4)*.6))%12);const x=(rnd(i+2)-.5)*2,z=(rnd(i+3)-.5)*1.6;if(pile&&i<30){y=-1.1+rnd(i+6)*pile*1.3+Math.sin(t*3+i)*.04}c.position.set(x,y,z);c.rotation.set(t*2+i,i,t+i)})}
// ---- the road to the lungs ----
const road=world('#8fd4ff',0xffffff,0x77aa66,.75,.9),RD={};(()=>{const s=road;cube(s,60,.3,60,'#79c267',0,-.25,0);cube(s,3.4,.1,40,'#4a4458',0,0,-6);for(let i=0;i<20;i++)cube(s,.14,.02,.9,'#ffe27a',0,.07,9-i*1.8);
  for(let i=0;i<22;i++){const d=i%2?1:-1,x=d*(3+rnd(i)*4),z=8-i*1.2;cyl(s,.14,.18,1,'#7a4a2a',x,.5,z);ball(s,.6+rnd(i+3)*.4,'#3f9a55',x,1.4,z)}
  const lu=grp(s,0,0,-12);for(const d of[-1,1]){ball(lu,2,'#ff8fa8',d*1.9,3.2,0,[.85,1.45,.7])}cyl(lu,.35,.35,2.6,'#ffd9e2',0,6.4,0);RD.lungs=lu;
  RD.air=[...Array(16)].map((_,i)=>{const g=grp(s);ball(g,.33,M('#eafcff',{roughness:.1,emissive:0x2a6a88}),0,0,0);const e=[eye(g,-.11,.05,.27,.07),eye(g,.11,.05,.27,.07)];return g});
  RD.cars=[...Array(9)].map((_,i)=>{const g=grp(s);ball(g,.52,M('#e32640',{roughness:.3}),0,.62,0,[1,.6,1.15]);for(const d of[-1,1]){eye(g,d*.17,.92,-.38,.13).g.rotation.y=Math.PI;cyl(g,.18,.18,.14,'#221822',d*.46,.2,.28).rotation.z=Math.PI/2;cyl(g,.18,.18,.14,'#221822',d*.46,.2,-.28).rotation.z=Math.PI/2}return g});
  RD.lump=grp(s,0,.9,-5);for(let i=0;i<14;i++){const a=i*2.4;ball(RD.lump,.55+rnd(i)*.35,'#5c0716',Math.cos(a)*rnd(i+1)*1.2,rnd(i+2)*.7,Math.sin(a)*rnd(i+3)*.5)}
  for(const d of[-1,1]){eye(RD.lump,d*.42,.75,.85,.3);pill(RD.lump,.08,.5,'#1a0208',d*.43,1.17,1,Math.PI/2+d*.45)}pill(RD.lump,.09,.55,'#f7e9e0',0,.12,1.12,Math.PI/2)})();
// ================= shots =================
const look=(x,y,z,tx,ty,tz)=>{cam.position.set(x,y,z);cam.lookAt(tx,ty,tz)};
function setRoom(t,{night=0,red=0,dad={},dadX=0,mayaOn=0,mayaTalk=0,fear=0,biscuit=0,gerald=1,clock=[3,0],crumbs=1}={}){const s=room,D=RM.dad;s.userData.h.intensity=mix(.6,.22,night)*(1-red*.3);s.userData.d.intensity=mix(.95,.3,night);const fl=night>.5&&red<.5?(Math.sin(t*31)*Math.sin(t*13)>.6?.15:1):1;RM.lamp.intensity=1.6*fl*(1-red*.7);RM.tv.intensity=.5+.4*rnd(Math.floor(t*6))*(1-night*.5);RM.red.intensity=red*(1.6+Math.sin(t*9)*.9);
  D.g.position.set(dadX,0,-.55);pose(D,t,dad);D.g.position.z=-.55+(dad.stand||0)*1.7;RM.maya.g.visible=!!mayaOn;RM.maya.g.position.x=mayaOn>1?-.8:-1.9;RM.maya.g.position.z=1.3;RM.maya.g.rotation.y=mayaOn>1?0:.35;maya(RM.maya,t,mayaTalk,fear);
  RM.biscuit.visible=!!biscuit;if(biscuit){RM.biscuit.position.set(dadX+1.35,biscuit>1?2.05+D.g.position.y:1.6,D.g.position.z+.9)}RM.gerald.visible=gerald>0;RM.gerald.position.set(1.55,1.55+Math.sin(t*2)*.02,.25);RM.gerald.rotation.z=-.18;RM.crumbs.visible=!!crumbs;
  RM.hh.rotation.z=-clock[0]/12*TAU;RM.mh.rotation.z=-clock[1]/60*TAU;return s}
const SH=[
 // 0 hook: dark room, creeping push-in on sleeping dad; something glows in his leg
 (u,m,t)=>{const s=setRoom(t,{night:1,dad:{mood:u>2.6?'fear':'sleep',swell:u>2.4?.5+Math.max(0,Math.sin(u*14))*.4:0},gerald:0,red:seg(u,2.6,2.8)*.8});const k=ez(seg(u,0,4.5));look(mix(-2,.3,k),mix(3.6,2.3,k),mix(13,8.4,k),.1,1.9,0);return s},
 (u,m,t)=>{const s=setRoom(t,{dad:{mood:'smug',look:[-.6,0]},mayaOn:1,mayaTalk:m,crumbs:0,gerald:0});look(0,3.2,12.6,-.4,2,0);return s},
 (u,m,t)=>{const s=setRoom(t,{dad:{talk:m,mood:'smug'},crumbs:0});look(0,2.9,mix(7.2,6.4,ez(seg(u,0,2))),0,2.65,0);return s},
 (u,m,t)=>{const s=setRoom(t,{dad:{mood:'smug',look:[.9,-.5]}});RM.dad.g.position.y=-.28*ez(seg(u,0,2.5));const k=back(seg(u,2.6,3.1));if(u>2.6)look(mix(0,1.5,k),mix(3,2,k),mix(9.5,3.4,k),mix(0,1.5,k),mix(1.8,1.6,k),0);else look(0,3.4,9.5,0,1.9,0);return s},
 (u,m,t)=>{const s=setRoom(t,{dad:{talk:m,mood:'smug',look:[.8,-.6]}});look(1.2,2.7,6.4,.75,2.3,0);return s},
 (u,m,t)=>{const s=setRoom(t,{dad:{mood:'smug',swell:ez(seg(u,.8,2.2))}});const k=back(seg(u,1.2,1.7));look(mix(.5,.9,k),mix(3,1.6,k),mix(10,5.2,k),mix(0,.4,k),mix(1.8,.75,k),.3);return s},
 (u,m,t)=>{const s=setRoom(t,{dad:{talk:m,mood:'smug',swell:1,look:[0,.4]}});look(0,3,9.2,0,1.75,0);return s},
 // 7 three a.m.: he stands up for the biscuit
 (u,m,t)=>{const st=ez(seg(u,2.4,3.6)),s=setRoom(t,{night:1,dad:{mood:'smug',swell:1,stand:st,look:[.8,0]},biscuit:1,gerald:0,clock:[3,0]});if(u<1.6)look(2.3,5.2,mix(5,3.8,u/1.6),2.3,5.3,-3);else look(0,3.4,11,.2,2.3,0);return s},
 // 8 something lets go
 (u,m,t)=>{const brk=ez(seg(u,1.5,2.4));flow(t,mix(.4,3,brk),1-brk);LG.lump.position.set(Math.sin(t*40)*.06*(1-brk),mix(-1.4,7,brk*brk),0);LG.lump.scale.setScalar(1+.06*Math.sin(t*8));look(Math.sin(t*.7)*.5,mix(1,.2,ez(seg(u,0,1.5))),mix(6.5,4.6,ez(seg(u,0,1.5))),0,-.6+brk*1.6,0);return legw},
 (u,m,t)=>{const s=setRoom(t,{night:1,red:1,dad:{talk:m,mood:'fear',stand:1,swell:1,gasp:1},biscuit:2,gerald:0,crumbs:0});RM.dad.arms[0].rotation.z=.9;RM.dad.arms[0].rotation.x=-1.2;const k=ez(seg(u,0,6));look(Math.sin(t*23)*.05,3.5+Math.sin(t*29)*.05,mix(10,7,k),0,3.25,1);return s},
 (u,m,t)=>{const blue=ez(seg(u,2,4)),s=setRoom(t,{night:.7,red:.8,dad:{mood:'fear',stand:1,swell:1,gasp:1},mayaOn:1,mayaTalk:m,fear:1,biscuit:2,gerald:0,crumbs:0});RM.dad.mouth.material=blue>.5?M('#2b3f9a'):M('#451020');if(u>4.6)look(.9,3.4,8.6,.75,2.9,1);else look(0,3.6,13,-.4,2.4,0);return s},
 // 11 what happened: blood that sits still goes lumpy
 (u,m,t)=>{const still=ez(seg(u,1.2,3.5));flow(t,mix(3.5,.15,still),still);LG.lump.position.set(0,-1.4,0);LG.lump.scale.setScalar(back(seg(u,4,4.8))||0);look(0,1.5,mix(9,7,ez(seg(u,0,6))),0,-.4,0);return legw},
 (u,m,t)=>{drive(t,0);const k=ez(seg(u,.6,5));RD.lump.position.z=mix(9,-4,k);RD.lump.position.y=.9+Math.abs(Math.sin(u*7))*.5*(1-seg(u,4.6,5.2));if(u<5)look(3.5,5,RD.lump.position.z+11,0,1.2,RD.lump.position.z-3);else look(0,7,9,0,2.8,-10);return road},
 // 13 parked across the road: cars queue, air waits
 (u,m,t)=>{drive(t,1,u);RD.lump.position.set(0,.9+Math.sin(t*3)*.04,-5);const k=ez(seg(u,2,6));look(mix(5,3.2,k),mix(6,7.5,k),mix(7,6,k),0,1.6,-6);return road},
 (u,m,t)=>{drive(t,0);const shrink=ez(seg(u,2.2,3.6));RD.lump.position.set(0,.9,-5);RD.lump.scale.setScalar(1-shrink*.62);look(0,5.5,8,0,1.8,-6);return road},
 (u,m,t)=>{const s=setRoom(t,{dad:{talk:m,mood:'smug',stand:1},crumbs:0});const a=RM.dad;a.g.position.x=Math.sin(t*2.2)*1.3;a.g.position.y+=Math.abs(Math.sin(t*8))*.12;a.arms.forEach((x,i)=>x.rotation.x=Math.sin(t*8+i*3.14)*.8);a.legs.forEach((L,i)=>L.l.rotation.x=1.45+Math.sin(t*8+i*3.14)*.35);RM.gerald.position.set(a.g.position.x+1.15,2.2+Math.abs(Math.sin(t*8))*.12,a.g.position.z+.4);look(0,3.5,11.5,0,2.4,0);return s},
 (u,m,t)=>{const s=setRoom(t,{night:.4,dad:{mood:'sleep'},mayaOn:2,mayaTalk:m,gerald:1});RM.maya.g.position.z=1.7;look(0,3.4,mix(10,8.2,ez(seg(u,0,3))),0,2.4,1);return s}];
function drive(t,blocked,u=0){RD.lump.scale.setScalar(1);RD.cars.forEach((c,i)=>{if(blocked){const stop=-2.9+i*1.5;c.position.set((i%2?-.75:.75),Math.abs(Math.sin(t*9+i))*.07,Math.max(stop,12-u*5+i*2.2))}else c.position.set(i%2?-.75:.75,Math.abs(Math.sin(t*9+i))*.07,10-((t*3+i*2.4)%21))});
  RD.air.forEach((a,i)=>a.position.set((i%4-1.5)*1.15,1.1+(i/4|0)*.75+Math.sin(t*2+i)*.2,-7.6-(i%3)*.5))}
// ================= text =================
function txt(s,x,y,size,c='#fff',max=980){out.save();out.font=`${size}px Bang`;const w=out.measureText(s).width;out.translate(x,y);if(w>max)out.scale(max/w,max/w);out.textAlign='center';out.textBaseline='middle';out.lineJoin='round';out.lineWidth=size*.2;out.strokeStyle='#120a18';out.strokeText(s,0,0);out.fillStyle=c;out.fillText(s,0,0);out.restore()}
const pop=(s,y,size,u,at,c,rot=-.04)=>{const p=back(seg(u,at,at+.28));if(p<=0)return;out.save();out.translate(540,y);out.rotate(rot);out.scale(p,p);txt(s,0,0,size,c);out.restore()};
function caption(L,t){const words=L.text.split(' '),chunks=[];let c=[];for(const w of words){c.push(w);if(c.length>=3||/[.?!…,]$/.test(w)){chunks.push(c);c=[]}}if(c.length)chunks.length&&c.length==1?chunks[chunks.length-1].push(c[0]):chunks.push(c);
  const len=w=>w.length+2+(/[.?!…]$/.test(w)?5:0),total=words.reduce((s,w)=>s+len(w),0),pos=seg(t,L.a,L.b)*total;let acc=0,ci=0,wi=0;outer:for(ci=0;ci<chunks.length;ci++)for(wi=0;wi<chunks[ci].length;wi++){acc+=len(chunks[ci][wi]);if(acc>=pos)break outer}if(ci>=chunks.length){ci=chunks.length-1;wi=chunks[ci].length-1}
  const row=chunks[ci];out.font='100px Bang';const gap=34,ws=row.map(w=>out.measureText(w.toUpperCase()).width),full=ws.reduce((a,b)=>a+b,0)+gap*(row.length-1),k=Math.min(1,980/full);let x=540-full*k/2;
  row.forEach((w,i)=>{txt(w.toUpperCase(),x+ws[i]*k/2,1480,(i==wi?108:100)*k,i==wi?(L.who=='Dad'?'#5fe0ff':'#ffd23f'):'#fff',2000);x+=(ws[i]+gap)*k})}
const TEXT=[u=>{pop('DAY 9',230,150,u,2.6,'#ff3b52')},u=>pop('NEW KNEE!',260,130,u,.2,'#5fe0ff'),0,u=>{pop('DAY 6',230,140,u,.1,'#ffd23f');pop('MEET GERALD',380,100,u,2.8,'#fff')},0,u=>pop('DAY 9',230,150,u,.1,'#ff3b52'),0,u=>{pop('3:00 AM',250,160,u,.1,'#ff3b52')},u=>pop('POP!',330,300,u,1.5,'#ff3b52'),u=>{pop('STAB',300,150,u,3.2,'#ff3b52',-.1)},0,
 u=>{pop('LUMP',300,190,u,4,'#ff3b52')},u=>{pop('NEXT STOP: LUNGS',270,110,u,2,'#fff')},u=>{pop('AIR: WAITING',260,110,u,1,'#0fa6d8');pop('BLOOD: STUCK',390,110,u,3.5,'#ff3b52')},u=>{pop('999',300,300,u,0,'#ff3b52')},u=>pop('EVERY. HOUR.',260,130,u,1,'#ffd23f'),u=>{pop('SEND THIS TO THEM  ↓',280,100,u,.8,'#ffd23f')}];
window.draw=t=>{const TL=window.TL;let i=0;TL.lines.forEach((l,k)=>{if(t>=l.a-.12)i=k});const L=TL.lines[i],start=i?L.a-.12:0,u=t-start,m=TL.mouth[Math.floor(Math.floor(t*12)*2)]||0;
  cam.fov=36;cam.updateProjectionMatrix();RM.dad.arms.forEach(a=>a.rotation.set(0,0,0));RM.dad.mouth.material=M('#451020');const scene=SH[i](u,m,t);cam.position.x+=Math.sin(t*.8)*.08;cam.position.y+=Math.cos(t*.6)*.05;R.render(scene,cam);
  out.setTransform(1,0,0,1,0,0);const p=1+Math.max(0,1-u/.22)*.07;out.save();out.translate(540,960);out.scale(p,p);out.translate(-540,-960);out.drawImage(R.domElement,0,0,W,H);out.restore();
  const g=out.createRadialGradient(540,900,500,540,960,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,i>=7&&i<=10?'rgba(20,0,8,.8)':'rgba(10,4,20,.5)');out.fillStyle=g;out.fillRect(0,0,W,H);
  if(TEXT[i])TEXT[i](u);if(t<L.b+.4)caption(L,t);if(i==8&&u<1.56&&u>1.5){out.fillStyle='#fff';out.fillRect(0,0,W,H)}};
window.load=async()=>{await document.fonts.load('40px Bang')};
