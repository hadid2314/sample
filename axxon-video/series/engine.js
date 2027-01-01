// Shared 3D story engine: characters, sets, props, captions.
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
const lin=c=>new THREE.Color(c).convertSRGBToLinear();
// ---------------- characters ----------------
function person(p,c){const g=grp(p),sk=new THREE.MeshStandardMaterial({color:lin(c.skin||'#d39468'),roughness:.62}),lip=new THREE.MeshStandardMaterial({color:lin('#8a2f45'),roughness:.5});
  const torso=grp(g,0,1.55,0);pill(torso,.56,.65,c.shirt,0,.12,0);const belly=ball(torso,.5,c.shirt,0,-.12,.12);
  const head=grp(torso,0,1.55,0);ball(head,.74,sk,0,0,0,[1,1.05,.95]);for(const d of[-1,1])ball(head,.15,sk,d*.74,0,0,[.6,1,1]);
  const hc=c.hairColor||'#33202c';if(c.hair=='bald'){for(const d of[-1,1])ball(head,.32,hc,d*.6,.3,-.12,[.7,1,1]);ball(head,.45,hc,0,.3,-.5,[1.25,.9,.8])}else{ball(head,.79,hc,0,.14,-.16,[1.04,.98,.96]);if(c.hair=='bun')ball(head,.34,hc,0,.88,-.2);if(c.hair=='long')for(const d of[-1,1])pill(head,.22,.75,hc,d*.72,-.35,-.25);if(c.hair=='spiky')for(let i=0;i<7;i++){const a=(i-3)*.34;mesh(new THREE.ConeGeometry(.18,.5,12),hc,head,Math.sin(a)*.66,Math.cos(a)*.76,.1).rotation.z=-a}if(c.hair=='curly')for(let i=0;i<22;i++){const a=i*2.4;ball(head,.24,hc,Math.cos(a)*.66*(.5+rnd(i)*.5),.45+rnd(i+1)*.4,Math.sin(a)*.5-.2)}}
  const eyes=[eye(head,-.27,.1,.62,.19),eye(head,.27,.1,.62,.19)],bags=[-1,1].map(d=>ball(head,.2,sk,d*.27,.05,.64,[1.15,1,.75]));
  const brows=[-1,1].map(d=>pill(head,.05,.24,c.brow||hc,d*.28,.42,.74,Math.PI/2));ball(head,.13,sk,0,-.12,.74);
  if(c.tache)for(const d of[-1,1])pill(head,.08,.22,hc,d*.15,-.27,.72,Math.PI/2+d*.28);if(c.glasses)for(const d of[-1,1])mesh(new THREE.TorusGeometry(.24,.03,10,32),'#2a2230',head,d*.27,.1,.82);
  const lips=mesh(new THREE.TorusGeometry(.16,.05,12,28),lip,head,0,-.43,.68),mouth=ball(head,.15,'#3d0f1c',0,-.43,.65,[1,.3,.4]);
  const arms=[-1,1].map(d=>{const a=grp(torso,d*.58,.45,0);pill(a,.16,.6,c.shirt,d*.08,-.4,0,d*.2);ball(a,.19,sk,d*.18,-.92,0);return a});
  const legs=[-1,1].map(d=>{const l=grp(g,d*.27,1.05,0);pill(l,.21,.62,c.pants,0,-.45,0);const ankle=ball(l,.2,sk,0,-.86,0),shoe=ball(l,.23,'#3a2530',0,-.98,.14,[1,.6,1.5]);return{l,ankle}});
  g.scale.setScalar(c.scale||1);return{g,torso,belly,head,eyes,bags,brows,mouth,lips,arms,legs,sk,skin:lin(c.skin||'#d39468'),scale:c.scale||1}}
function pose(P,t,{talk=0,mood='calm',tint=null,k=1,eyes=0,lips=0,belly=0,ankles=0,look=[0,0],walk=0,armsUp=0,clutch=0}={}){const fear=mood=='fear',pain=mood=='pain',sleep=mood=='sleep',happy=mood=='happy',smug=mood=='smug',blink=(t+P.scale*3)%3.3<.13;
  P.eyes.forEach(e=>{e.g.scale.set(fear?1.2:1,blink||sleep?.1:eyes?mix(1,.16,eyes):smug?.65:fear?1.2:1,1);e.pu.position.set(look[0]*.06,look[1]*.06,e.r*(fear?.9:.68));e.pu.scale.setScalar(fear?.7:1)});
  P.bags.forEach(b=>{b.visible=eyes>.05;b.scale.set(1.15*eyes,eyes*.9,.8*eyes+.2)});
  P.brows.forEach((b,i)=>{const d=i?1:-1;b.rotation.z=Math.PI/2+(fear||pain?d*.36:smug&&i?-.25:0);b.position.y=.42+(fear?.1:happy?.06:0)});
  P.mouth.scale.set(happy&&talk<.1?1.5:1,Math.max(fear?.8:happy?.45:.18,.18+talk*1.2),.4);P.lips.scale.set(1+lips*.7,Math.max(.3,.3+talk*.9+(fear?.4:0))+lips*.9,1+lips);
  P.sk.color.copy(P.skin);if(tint)P.sk.color.lerp(lin({blue:'#6f7fc0',red:'#e0584a',grey:'#9a948e',pale:'#f1d9c6'}[tint]),k*.75);
  P.belly.scale.setScalar(.55+belly*.75);P.legs.forEach((L,i)=>{L.ankle.scale.setScalar(1+ankles*1.1);L.l.rotation.x=walk?Math.sin(t*8+i*3.14)*.45:0});
  P.torso.scale.setScalar(1+Math.sin(t*(fear?11:2.2))*(fear?.035:.01));P.torso.position.y=1.55+(walk?Math.abs(Math.sin(t*8))*.08:0);
  P.arms.forEach((a,i)=>{const d=i?1:-1;a.rotation.set(walk?Math.sin(t*8+i*3.14)*.5:0,0,d*armsUp*2.4);if(clutch&&i==0){a.rotation.set(-1.5,0,1.1)}});
  P.head.rotation.set(Math.sin(t*1.7)*.03,Math.sin(t*.9)*.08,Math.sin(t*1.3)*.035+talk*.03*Math.sin(t*11))}
// ---------------- sets ----------------
function homeSet(c){const s=world(c.sky||'#2a2350'),o={s};cube(s,40,.2,30,c.floor||'#6b4a55',0,-.1,0);cube(s,40,20,.2,c.wall||'#433a78',0,10,-4);cyl(s,3,3,.06,c.rug||'#b34a5c',0,.03,.6);
  const w=grp(s,-2.5,5.4,-3.85);cube(w,2.2,2.2,.06,'#d9c9b0',0,0,0);cube(w,1.95,1.95,.08,M(c.out||'#131a44',{emissive:lin(c.out||'#131a44').multiplyScalar(.5)}),0,0,.01);ball(w,.3,M('#fff3c4',{emissive:0xffeeaa,emissiveIntensity:.8}),.42,.42,.05,[1,1,.2]);cube(w,.09,2,.1,'#d9c9b0',0,0,.05);cube(w,2,.09,.1,'#d9c9b0',0,0,.05);
  const l=grp(s,3,0,-2.6);cyl(l,.06,.06,3.4,'#c9b08a',0,1.7,0);cyl(l,.38,.7,.75,M('#ffc66b',{emissive:lin('#d97a20'),emissiveIntensity:.7}),0,3.6,0);o.lamp=new THREE.PointLight(0xffa640,1.1,11);o.lamp.position.set(2.8,3.4,-1.6);s.add(o.lamp);
  o.red=new THREE.PointLight(0xff2040,0,14);o.red.position.set(-1,2,3);s.add(o.red);return o}
function partySet(){const o=homeSet({sky:'#ffd9b0',wall:'#d9738a',floor:'#8a6248',rug:'#f2c26b',out:'#6fb8ff'}),s=o.s;for(let i=0;i<16;i++){const x=(rnd(i)-.5)*9,y=5.6+rnd(i+1)*3;ball(s,.42,M(['#ff4d6d','#ffd23f','#38c8ff','#7be08a'][i%4],{roughness:.25}),x,y,-3.2-rnd(i+2)*.5,[1,1.2,1]);cube(s,.02,1.4,.02,'#fff',x,y-1.2,-3.2)}for(let i=0;i<14;i++)mesh(new THREE.ConeGeometry(.22,.4,3),['#ffd23f','#38c8ff','#fff'][i%3],s,(i-6.5)*.55,4.6-Math.sin(i/13*3.14)*.35,-3.6).rotation.z=Math.PI;return o}
// ---------------- props: each returns a group ----------------
const PROPS={
  table:g=>{cyl(g,1,1,.12,'#f4ead8',0,1.35,0);cyl(g,.12,.3,1.3,'#b8894f',0,.68,0);cyl(g,.55,.55,.06,'#fff',0,1.45,0)},
  satay:g=>{for(let i=0;i<3;i++){const x=(i-1)*.25;cyl(g,.025,.025,1,'#e6c58a',x,0,0);for(let j=0;j<3;j++)ball(g,.13,'#b56a24',x,j*.22-.05,0)}},
  nut:g=>{ball(g,.28,'#d9a560',0,0,0);ball(g,.22,'#d9a560',.05,.34,0);eye(g,-.1,.07,.24,.09);eye(g,.1,.07,.24,.09);for(const d of[-1,1])pill(g,.025,.15,'#3a1a08',d*.11,.21,.33,Math.PI/2+d*.5)},
  pen:g=>{pill(g,.16,.9,'#ffd23f',0,0,0);cyl(g,.17,.17,.22,'#2a6fd8',0,.62,0);cyl(g,.12,.12,.2,'#ff7a1f',0,-.66,0);cube(g,.24,.4,.02,'#fff',0,.05,.17)},
  phone:g=>{soft(g,.55,1,.12,.06,'#1c1a28',0,0,0);cube(g,.45,.82,.02,M('#3ee08a',{emissive:lin('#1a8a4a')}),0,0,.08)},
  glass:g=>{mesh(new THREE.CylinderGeometry(.22,.18,.65,24,1,true),M('#dff4ff',{transparent:true,opacity:.45,side:THREE.DoubleSide,roughness:.1}),g,0,0,0);cyl(g,.19,.16,.4,M('#38a8ff',{roughness:.1}),0,-.1,0)},
  glasses:g=>{for(let i=0;i<9;i++){const h=grp(g,(i%5-2)*.55+(i>4?.27:0),i>4?.75:0,i>4?-.3:0);PROPS.glass(h)}},
  pillow:g=>{soft(g,1.9,.42,1.2,.2,'#f6efe2',0,0,0)},
  bed:g=>{soft(g,4.4,.9,2.4,.3,'#5b4a86',0,.45,0);soft(g,4.4,2.2,.4,.18,'#7a4f3a',0,1.4,-1.35)},
  cake:g=>{cyl(g,.75,.75,.55,'#ff9fb8',0,0,0);cyl(g,.77,.77,.14,'#fff3e0',0,.3,0);g.userData.fl=[-1,0,1].map(i=>{cyl(g,.04,.04,.4,'#38c8ff',i*.35,.56,0);return ball(g,.08,M('#ffb020',{emissive:lin('#ff8a00'),emissiveIntensity:1.5}),i*.35,.86,0,[1,1.8,1])})},
  banana:g=>{const m=mesh(new THREE.TorusGeometry(.38,.11,14,24,2.1),'#ffd631',g,0,0,0);m.rotation.z=-2.6;ball(g,.07,'#5a3a10',Math.cos(-2.6)*.38,Math.sin(-2.6)*.38,0)},
  bananas:g=>{for(let i=0;i<5;i++){const h=grp(g,(i-2)*.38,Math.abs(i-2)*-.05,(i%2)*.15);h.rotation.z=(i-2)*.18;PROPS.banana(h)}},
  blender:g=>{cyl(g,.4,.48,.45,'#444052',0,0,0);mesh(new THREE.CylinderGeometry(.42,.32,.9,24,1,true),M('#dff4ff',{transparent:true,opacity:.4,side:THREE.DoubleSide}),g,0,.68,0);cyl(g,.36,.3,.62,'#ffe27a',0,.55,0)},
  sock:g=>{pill(g,.28,.7,'#fff',0,.2,0);pill(g,.24,.4,'#fff',.22,-.32,0,Math.PI/2);for(let i=0;i<3;i++)mesh(new THREE.TorusGeometry(.29,.035,8,28),'#c0392b',g,0,.42-i*.14,0).rotation.x=Math.PI/2},
  loo:g=>{cyl(g,.6,.4,.8,'#f7f7fb',0,.4,0);soft(g,1.2,1.1,.4,.15,'#f7f7fb',0,1.25,-.55);cyl(g,.52,.52,.08,M('#ffe27a',{roughness:.15}),0,.8,0);g.userData.foam=[...Array(28)].map((_,i)=>ball(g,.08+rnd(i)*.13,M('#ffffff',{roughness:.1}),(rnd(i+1)-.5)*.75,.9+rnd(i+2)*.3,(rnd(i+3)-.5)*.6))},
  key:g=>{mesh(new THREE.TorusGeometry(.38,.12,14,32),M('#ffd23f',{metalness:.5,roughness:.3}),g,0,.65,0);cube(g,.18,1.1,.16,M('#ffd23f',{metalness:.5,roughness:.3}),0,-.18,0);for(const y of[-.6,-.35])cube(g,.3,.13,.16,'#ffd23f',.2,y,0);eye(g,-.14,.68,.14,.1);eye(g,.14,.68,.14,.1)},
  lock:g=>{soft(g,2.4,3,1.4,.6,'#c98ad8',0,0,0);cyl(g,.25,.25,.1,'#2a1030',0,.15,.72).rotation.x=Math.PI/2;cube(g,.2,.55,.1,'#2a1030',0,-.18,.72);eye(g,-.5,.85,.72,.24);eye(g,.5,.85,.72,.24)},
  sugar:g=>{soft(g,.5,.5,.5,.08,M('#ffffff',{roughness:.2}),0,0,0);eye(g,-.1,.05,.24,.08);eye(g,.1,.05,.24,.08)},
  heart:g=>{const m=M('#d81f3c',{roughness:.3});for(const d of[-1,1]){ball(g,.75,m,d*.55,.45,0);pill(g,.6,.9,m,d*.28,-.15,0,-d*.72)}eye(g,-.35,.45,.72,.2);eye(g,.35,.45,.72,.2);pill(g,.06,.35,'#3d0f1c',0,-.05,.78,Math.PI/2)},
  lungs:g=>{const m=M('#ff8fa8',{roughness:.4});for(const d of[-1,1])ball(g,1,m,d*.98,0,0,[.85,1.5,.6]);cyl(g,.18,.18,1.3,'#ffd9e2',0,1.75,0)},
  balloons:g=>{g.userData.b=[...Array(26)].map((_,i)=>ball(g,.42,M('#ff8fa8',{roughness:.25,transparent:true,opacity:.92}),(i%5-2)*.8+((i/5|0)%2)*.4,(i/5|0)*.72-1.6,(rnd(i)-.5)*.6))},
  sieve:g=>{for(let i=-6;i<=6;i++){cube(g,.08,.08,2.6,'#e9a23b',i*.5,0,0)}for(let i=-2;i<=2;i++)cube(g,6.2,.08,.08,'#e9a23b',0,0,i*.6);mesh(new THREE.TorusGeometry(3.2,.18,12,48),'#c47a1f',g,0,0,0).rotation.x=Math.PI/2},
  pill1:g=>{pill(g,.28,.45,'#ff4d6d',0,0,0);ball(g,.285,'#fff',0,.22,0)},
  inhaler:g=>{soft(g,.5,.9,.42,.12,'#2a7fd8',0,0,0);soft(g,.5,.38,.7,.1,'#2a7fd8',0,-.4,.25);cyl(g,.18,.18,.6,'#c9ccd8',0,.6,0)},
  cig:g=>{cyl(g,.09,.09,1.1,'#fff',0,0,0).rotation.z=Math.PI/2;cyl(g,.095,.095,.35,'#d88a3a',-.5,0,0).rotation.z=Math.PI/2;for(const a of[.6,-.6])cube(g,1.5,.16,.08,'#ff2a45',0,0,.2).rotation.z=a},
  drop:g=>{ball(g,.3,M('#38a8ff',{roughness:.1}),0,0,0);mesh(new THREE.ConeGeometry(.24,.42,20),M('#38a8ff',{roughness:.1}),g,0,.36,0)},
  spark:g=>{for(let i=0;i<5;i++)cube(g,.14,.5,.06,M('#ffe94a',{emissive:lin('#ffcc00'),emissiveIntensity:1.2}),(i%2?.15:-.15),i*.4-.8,0).rotation.z=i%2?.7:-.7},
};
// flowing particles inside a vessel: kind = 'block' extra balls mixed in
function tubeSet(){const s=world('#1d0a1a',0xff9a8a,0x200510,.65,.7),o={s};mesh(new THREE.CylinderGeometry(1.7,1.7,16,48,1,true),M('#c4566a',{side:THREE.BackSide,roughness:.4}),s,0,0,0).receiveShadow=false;for(let i=0;i<16;i++)mesh(new THREE.TorusGeometry(1.68,.06,8,48),'#a33a52',s,0,-7.5+i,0).rotation.x=Math.PI/2;
  o.cells=[...Array(60)].map(()=>ball(s,.23,M('#e32640',{roughness:.3}),0,0,0,[1,.45,1]));const mk=(col,r)=>[...Array(34)].map(()=>{const g=grp(s);ball(g,r,M(col,{roughness:.25,emissive:lin(col).multiplyScalar(.25)}),0,0,0);eye(g,-r*.35,r*.15,r*.9,r*.25);eye(g,r*.35,r*.15,r*.9,r*.25);return g});o.k=mk('#8f5bd8',.27);o.acid=mk('#8ad13f',.25);
  const l=new THREE.PointLight(0xffb0a0,1,12);l.position.set(0,2,3);s.add(l);return o}
function flow(o,t,{speed=2,k=0,acid=0}={}){o.cells.forEach((c,i)=>{c.position.set((rnd(i+2)-.5)*2.3,6-((rnd(i)*12+t*speed*(.7+rnd(i+4)*.6))%12),(rnd(i+3)-.5)*1.8);c.rotation.set(t*2+i,i,t+i)});
  for(const[list,n]of[[o.k,k],[o.acid,acid]])list.forEach((g,i)=>{g.visible=i<n*34;g.position.set((rnd(i+11)-.5)*2.4,6-((rnd(i+9)*12+t*speed*.6)%12),(rnd(i+12)-.5)*1.4+.4);g.rotation.z=Math.sin(t*3+i)*.3})}
// ---------------- plain studio set for explanations ----------------
function studio(bg,ground){const s=world(bg,0xffffff,0x554466,.7,.85);cube(s,60,.2,60,ground,0,-3.6,0);return{s}}
