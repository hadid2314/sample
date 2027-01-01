// Each story: cast, then one shot per line of dialogue. cam = [x,y,z, tx,ty,tz] (optionally a second to glide to).
const wide=[0,3.4,13,0,2.4,0],mid=[0,3.4,10,0,2.7,0],face=(x,y=3.2,d=6.2)=>[x,y,d,x,y-.1,0];
const Y=3.1;
const STORIES={
peanut:{title:'THE SAUCE',cast:{N:{skin:'#c98a63',shirt:'#8a4fd0',pants:'#33324a',hair:'long'},O:{skin:'#e0a87c',shirt:'#2f7d77',pants:'#2b2b44',hair:'spiky',hairColor:'#5a3418'}},sets:{home:'party',studio:['#5a1230','#8a2a48']},shots:[
 {who:{N:[-1.6,0,{mood:'fear'}],O:[1,0,{mood:'happy'}]},p:[['table',0,0,1.4],['satay',0,2.1,1.6]],cam:[[0,3.4,14,0,2.4,0],[.5,3,9,.4,2.4,0]],pop:[['THE SAUCE',250,170,'#ffd23f',0]]},
 {who:{O:[0,0,{mood:'happy'}]},p:[['satay',1.3,2.2,.6,1.4]],cam:[mid,face(.3,3.1,7.5)]},
 {p:[['nut',0,2.6,0,3.2]],set:'studio',cam:[[0,3,11,0,2.6,0],[0,2.8,7,0,2.7,0]],pop:[['SURPRISE.',330,190,'#ff3b52',.4]]},
 {who:{O:[0,0,{mood:'fear',lips:.9,look:[0,-1]}]},cam:[face(0,3.1,7),face(0,2.9,4.6)],red:.4},
 {who:{O:[0,0,{mood:'fear',lips:1,tint:'red',eyes:.35,clutch:1}],N:[-2,.8,{mood:'fear'}]},cam:[wide,mid],red:.9,pop:[['SQUEAK',330,200,'#ff3b52',1.2]],fall:'O'},
 {who:{N:[0,0,{mood:'smug'}]},p:[['pill1',1.4,2.6,.8,1.4]],cam:[mid],pop:[['NOPE.',320,240,'#ff3b52',2]]},
 {p:[['pen',0,2.4,0,2.8]],set:'studio',spin:'pen',cam:[[0,3,10,0,2.4,0],[0,2.6,8,0,2.4,0]],pop:[['ADRENALINE',260,170,'#ffd23f',.2],['OUTER THIGH',420,110,'#fff',1.6]]},
 {who:{N:[-1,0,{mood:'fear'}]},p:[['phone',1,2.6,.8,1.6]],cam:[mid],red:.5,pop:[['999',300,300,'#ff3b52',.2],['LIE HIM DOWN',480,110,'#fff',1.6],['2ND PEN AT 5 MINS',600,90,'#ffd23f',3]]},
 {set:'studio',p:[['nut',0,2.4,0,2.4],['spark',-2.6,3,0,1.2],['spark',2.6,3,0,1.2],['spark',-1.8,.4,0,1],['spark',1.8,.4,0,1]],cam:[[0,3,12,0,2.2,0],[0,3,9.5,0,2.2,0]],red:1,pop:[['ALL ALARMS!',300,180,'#ff3b52',2]]},
 {set:'studio',p:[['lungs',0,2.2,0,1.2],['pen',1.9,.2,1.6,1.2]],cam:[[0,3,11,0,2.4,0],[0,2.8,9.5,0,2.4,0]],pop:[['PIPES: FLOPPY',260,110,'#ff3b52',.2],['AIRWAYS: SHUT',390,110,'#ff3b52',1.6],['PEN: FIGHTS BOTH',1220,100,'#7be08a',3.6]]},
 {who:{O:[0,0,{mood:'smug',lips:.25}]},p:[['satay',1.3,2.2,.6,1.2]],cam:[face(0,3.1,7.5)]},
 {who:{N:[-.9,0,{mood:'happy'}],O:[1,-.4,{mood:'smug'}]},cam:[mid,[0,3.3,9,0,2.7,0]],pop:[['SEND IT TO THEM ↓',280,120,'#ffd23f',.5]]}]},
sugar:{title:'STILL THIRSTY',cast:{N:{skin:'#c98a63',shirt:'#d0527a',pants:'#33324a',hair:'bun'},O:{skin:'#c98a63',shirt:'#3a6fd0',pants:'#2b2b44',hair:'curly',scale:.92}},sets:{home:{},studio:['#123a5a','#1f5a7a']},shots:[
 {who:{O:[0,0,{mood:'fear'}]},p:[['glasses',0,.5,1.8,1],['glass',.9,2.3,.8,1.5]],cam:[[0,3.4,14,0,2,0],[0,3,9,0,2.2,0]],pop:[['GLASS No. 10',250,160,'#38c8ff',.6]]},
 {who:{O:[0,0,{mood:'smug'}]},p:[['glass',1,2.3,.8,1.5]],cam:[face(0,3,7.5)],pop:[['SAHARA',330,190,'#ffd23f',1]]},
 {who:{O:[0,0,{mood:'pain',tint:'pale',k:.6}],N:[-2,0,{mood:'happy'}]},cam:[wide,mid],night:.6,pop:[['ALL. NIGHT.',270,160,'#38c8ff',.3]]},
 {who:{O:[0,0,{mood:'sleep',tint:'grey'}],N:[-1.9,.8,{mood:'fear'}]},cam:[mid,[0,3,8,-.3,2.6,0]],night:.8,red:.7,breathe:'O',pop:[['PEAR DROPS',270,160,'#ff3b52',.4],['DEEP... BREATHS...',430,100,'#fff',2.4]]},
 {who:{N:[-1,0,{mood:'fear'}]},p:[['phone',1,2.6,.8,1.6]],cam:[face(0,3,9)],red:.8,pop:[['999',320,320,'#ff3b52',0]]},
 {set:'studio',p:[['lock',0,1.6,0,1.1],['key',-2.4,1.6,1.2,1.4],['sugar',2.2,0,1,1.4],['sugar',2.7,1.1,.6,1],['sugar',1.7,-1.1,1.4,1.1]],vanish:['key',3],cam:[[0,3,13,0,1.8,0],[0,2.6,11,0,1.8,0]],pop:[['KEY = INSULIN',270,140,'#ffd23f',2],['KEY: GONE',430,140,'#ff3b52',3.8]]},
 {set:'studio',p:[['sugar',-1.6,3,0,2.2],['sugar',1.4,2,.5,2.6],['sugar',.2,4.4,-1,1.8],['lock',0,-1.6,-.5,.7]],float:1,cam:[[0,3,12,0,2.2,0]],pop:[['FULL OF SUGAR',270,140,'#fff',.2],['...STARVING',430,160,'#ff3b52',1.4]]},
 {set:'tube',flow:{acid:1,speed:2},cam:[[0,1.5,9,0,0,0],[.6,0,7,0,0,0]],pop:[['ACID',320,260,'#8ad13f',1.6],['BIG BREATHS = BLOWING IT OUT',1230,80,'#fff',3.4]]},
 {who:{O:[0,0,{mood:'happy'}],N:[-1.9,0,{mood:'happy'}]},p:[['drop',2,3.4,.5,1.4],['key',1.9,1.8,.8,.9]],cam:[wide,mid],pop:[['FLUIDS + INSULIN',270,130,'#7be08a',.4]]},
 {who:{O:[0,0,{mood:'happy',look:[1,0]}]},p:[['glass',1,2.3,.8,1.5]],cam:[face(0,3,7.5)]},
 {who:{N:[0,0,{mood:'calm'}]},cam:[mid,[0,3.3,8.5,0,2.8,0]],pop:[['THIRSTY',230,130,'#38c8ff',.1],['WEEING',370,130,'#ffd23f',1],['LOSING WEIGHT',510,130,'#ff3b52',1.8],['GET CHECKED TODAY',1230,100,'#fff',3]]}]},
pillows:{title:'THE PILLOW TOWER',cast:{N:{skin:'#d39468',shirt:'#f0a23c',pants:'#33324a',hair:'long'},O:{skin:'#d39468',shirt:'#4f86a6',pants:'#3f4e7c',hair:'bald',hairColor:'#b9b4c2',tache:1}},sets:{home:{},studio:['#3a1a5a','#5a2f7a']},shots:[
 {who:{O:[0,0,{mood:'sleep'}]},p:[['bed',0,0,-.7,1]],stack:[2,6],cam:[[0,3.6,14,0,2.6,0],[0,3.4,10,0,2.8,0]],night:.6,pop:[['WEEK 1... 2... 3...',250,130,'#ffd23f',.5]]},
 {who:{O:[0,0,{mood:'smug'}]},p:[['bed',0,0,-.7,1]],stack:[5,5],cam:[face(0,3,8)]},
 {who:{O:[0,0,{mood:'sleep'}]},p:[['bed',0,0,-.7,1]],stack:[9,9],cam:[[0,4,15,0,3,0],[0,3.6,13,0,3,0]],night:.5,pop:[['WEEK 4',260,190,'#ff3b52',.2]]},
 {who:{O:[0,0,{mood:'fear',tint:'blue',k:.7,clutch:1}]},cam:[[0,3.4,10,0,2.8,0],[0,3.2,5.6,0,3,0]],night:.85,red:.9,pop:[['2:00 AM',260,180,'#ff3b52',.2]]},
 {who:{O:[0,0,{mood:'fear',tint:'blue',armsUp:.5}],N:[-2,.5,{mood:'fear'}]},cam:[mid],night:.6,red:.8,pop:[['AIR!',340,300,'#fff',1.2]]},
 {p:[['sock',-.9,2.2,0,2.4],['sock',1.1,2.2,0,2.4]],set:'studio',cam:[[0,3,10,0,2.2,0],[0,2.6,8,0,2.4,0]],pop:[['TRENCHES.',320,190,'#ffd23f',1.6]]},
 {set:'studio',p:[['heart',0,2.4,0,1.5]],beat:.9,cam:[[0,3,11,0,2.4,0],[0,2.8,9,0,2.4,0]],pop:[['TIRED PUMP',310,180,'#ff3b52',1]]},
 {set:'studio',p:[['lungs',0,3,0,1],['heart',0,-.5,1,.8]],water:1,beat:.9,cam:[[0,3,12,0,2,0],[0,3,11,0,2,0]],pop:[['SLOW PUMP = BACKED UP',250,100,'#fff',.2],['STANDING: ANKLES',380,100,'#38c8ff',2],['LYING FLAT: LUNGS',510,100,'#ff3b52',4.2]]},
 {who:{O:[0,0,{mood:'pain'}]},p:[['bed',0,0,-.7,1]],stack:[9,9],cam:[[0,4,14,0,3,0]],flood:1,pop:[['HEAD ABOVE WATER',260,120,'#38c8ff',.5]]},
 {who:{O:[-.8,0,{mood:'happy'}],N:[1.2,0,{mood:'happy'}]},p:[['pill1',0,4.6,.6,1.2],['heart',2.8,3.6,0,.5]],cam:[mid],pop:[['WEE IT OFF',260,150,'#38c8ff',.5],['HELP THE PUMP',400,130,'#ff3b52',1.8]]},
 {who:{O:[0,0,{mood:'pain'}]},p:[['pillow',1.9,1,.6,.6]],cam:[face(0,3,8)]},
 {who:{N:[-.9,0,{mood:'happy'}],O:[1,0,{mood:'happy'}]},cam:[mid,[0,3.3,9,0,2.7,0]],pop:[['HOW MANY PILLOWS? ↓',280,110,'#ffd23f',.4]]}]},
candles:{title:'THREE CANDLES',cast:{N:{skin:'#d39468',shirt:'#3aa06a',pants:'#33324a',hair:'spiky',hairColor:'#33202c'},O:{skin:'#e0b08c',shirt:'#a04f8a',pants:'#554a70',hair:'curly',hairColor:'#cfcbd8',glasses:1,brow:'#a9a4b4'}},sets:{home:'party',studio:['#14424a','#24606a']},shots:[
 {who:{O:[0,-.6,{mood:'fear',tint:'blue',k:.5}]},p:[['table',0,0,.8],['cake',0,1.8,.8,1]],cam:[[0,3.4,13,0,2.3,0],[0,3,8.5,0,2.4,0]],pop:[['STILL LIT.',250,180,'#ff3b52',1.6]]},
 {who:{O:[0,-.6,{mood:'smug'}]},p:[['table',0,0,.8],['cake',0,1.8,.8,1]],cam:[face(0,2.9,8)],pop:[['70 CANDLES',250,150,'#ffd23f',.8]]},
 {p:[['cake',0,1.6,0,2.6]],set:'studio',cam:[[0,4,11,0,2.4,0],[0,3.4,8,0,2.8,0]],pop:[['3.',330,380,'#ff3b52',.3]]},
 {who:{O:[0,0,{mood:'pain',tint:'grey',k:.5,walk:1}],N:[-2,0,{mood:'fear'}]},cam:[wide,mid],night:.6,pop:[['10 YEARS OF COUGH',260,120,'#fff',1]]},
 {who:{O:[0,0,{mood:'smug'}]},cam:[face(0,3,8)]},
 {set:'studio',p:[['balloons',0,2.2,0,1]],lung:'healthy',cam:[[0,3,11,0,2.2,0],[0,3,9,0,2.2,0]],pop:[['TINY BALLOONS',270,150,'#fff',.5]]},
 {set:'studio',p:[['balloons',0,2.2,0,1],['cig',2.1,5,1,1]],lung:'smoke',cam:[[0,3,11,0,2.2,0]],pop:[['AIR GETS IN',250,130,'#38c8ff',2.4],['CAN’T GET OUT',400,140,'#ff3b52',3.6]]},
 {who:{O:[-.8,0,{mood:'calm'}],N:[1.4,0,{mood:'calm'}]},p:[['inhaler',.3,3.2,1,1.2],['cig',0,5,0,1.2]],cam:[mid],pop:[['STOP SMOKING',300,160,'#7be08a',2.4]]},
 {who:{O:[0,0,{mood:'fear'}]},cam:[face(0,3,6.5)]},
 {who:{O:[0,0,{mood:'happy',armsUp:.7}],N:[-2,0,{mood:'happy'}]},cam:[wide,mid],pop:[['ANY AGE.',260,180,'#7be08a',.2],['SEND IT TO THEM ↓',420,100,'#ffd23f',2]]}]},
bananas:{title:'FIVE BANANAS',cast:{N:{skin:'#b97a52',shirt:'#d0a030',pants:'#33324a',hair:'bun'},O:{skin:'#b97a52',shirt:'#c0503a',pants:'#2b2b44',hair:'bald',hairColor:'#241a1a',tache:1}},sets:{home:{sky:'#ffd9b0',wall:'#3f7a8a',out:'#6fb8ff'},studio:['#4a3408','#6a4a14']},shots:[
 {who:{O:[0,-.5,{mood:'happy'}]},p:[['table',0,0,.9],['blender',0,1.75,.9,1],['bananas',0,4.6,0,1.2]],cam:[[0,3.6,14,0,2.6,0],[0,3.2,10,0,2.8,0]],pop:[['SMOOTHIE OF DOOM',250,130,'#ffd23f',.4]]},
 {who:{O:[0,0,{mood:'smug',armsUp:.6}]},p:[['bananas',0,5,0,1]],cam:[mid],pop:[['×5 A DAY',260,190,'#ffd23f',.3]]},
 {who:{N:[0,0,{mood:'smug'}]},cam:[face(0,3,8)],pop:[['KIDNEYS: OFF DUTY',280,120,'#ff3b52',.8]]},
 {who:{O:[0,0,{mood:'fear',tint:'grey',k:.6,clutch:1}]},p:[['heart',2,4.2,0,.6]],beat:3,wobble:'O',cam:[wide,mid],night:.6,red:.8,pop:[['JELLY LEGS',270,160,'#fff',.4],['BA-DUM...TSS?',430,130,'#ff3b52',2]]},
 {who:{O:[0,0,{mood:'fear'}]},cam:[face(0,3,7),face(0,3,5)],night:.5,red:.7},
 {who:{N:[-1,0,{mood:'fear'}]},p:[['phone',1,2.6,.8,1.6]],cam:[face(0,3,9)],red:.9,pop:[['999',320,320,'#ff3b52',1.2]]},
 {set:'tube',flow:{k:1,speed:1.6},cam:[[0,1.5,9,0,0,0],[.5,0,7,0,0,0]],pop:[['POTASSIUM',300,180,'#c89bff',.3],['NOWHERE TO GO',1230,110,'#fff',3.6]]},
 {set:'studio',p:[['heart',0,2.2,0,1.4],['spark',-2.5,3.4,0,1.3],['spark',2.5,1.2,0,1.3]],beat:4,jitter:1,cam:[[0,3,11,0,2.3,0],[0,2.8,9,0,2.3,0]],red:.8,pop:[['SPARKS SCRAMBLED',290,130,'#ff3b52',1.8]]},
 {who:{O:[0,0,{mood:'calm'}],N:[-1.9,0,{mood:'calm'}]},p:[['heart',2,3.8,0,.6]],beat:1.2,cam:[wide,mid],pop:[['1. SHIELD THE HEART',240,100,'#7be08a',.2],['2. HIDE IT',370,100,'#fff',1.4],['3. GET IT OUT',500,100,'#ffd23f',2.6]]},
 {who:{O:[0,0,{mood:'happy',look:[1,0]}]},cam:[face(0,3,7.5)],pop:[['🥑',330,260,'#fff',.4]]},
 {who:{N:[-.9,0,{mood:'smug'}],O:[1,0,{mood:'calm'}]},cam:[mid,[0,3.3,9,0,2.7,0]],pop:[['ALSO NO.',240,180,'#ff3b52',0],['ASK FIRST',390,120,'#fff',1.4],['SEND IT ↓',520,120,'#ffd23f',3]]}]},
bubbles:{title:'BUBBLE BATH',cast:{N:{skin:'#d99c70',shirt:'#3a6fd0',pants:'#33324a',hair:'long',hairColor:'#5a3418'},O:{skin:'#d99c70',shirt:'#e8553a',pants:'#2f7d77',hair:'spiky',hairColor:'#5a3418',scale:.72}},sets:{home:{sky:'#ffe2c0',wall:'#5a86b0',out:'#6fb8ff'},studio:['#4a2a10','#6a3f18']},shots:[
 {who:{O:[0,.6,{mood:'calm',eyes:.9}]},cam:[[0,3,12,0,2.2,0],[0,2.5,5.6,0,2.4,0]],pop:[['WHAT HAPPENED?!',260,130,'#ff3b52',1.4]]},
 {who:{O:[-.3,.6,{mood:'fear',eyes:.85}],N:[1.6,0,{mood:'fear'}]},cam:[mid]},
 {who:{O:[0,.6,{mood:'calm',eyes:.6,belly:1,ankles:1}],N:[-1.9,0,{mood:'calm'}]},cam:[[0,3,11,0,2,0],[0,2,8,0,1.5,0]],pop:[['HAY FEVER?',260,150,'#fff',0],['SOCK DENTS',420,130,'#ffd23f',2.4],['ROUND TUMMY',560,130,'#ffd23f',3.8]]},
 {who:{N:[0,0,{mood:'fear',look:[-1,0]}]},cam:[face(0,3,7.5)]},
 {p:[['loo',0,0,0,2]],set:'studio',foam:1,cam:[[0,5,11,0,1.4,0],[0,4.6,7.5,0,1.8,0]],pop:[['FOAM!',330,300,'#fff',1]]},
 {p:[['loo',0,0,0,2]],set:'studio',foam:1,cam:[[0,4.4,8,0,1.8,0],[0,3.6,6,0,1.8,0]],pop:[['THE CLUE',300,190,'#ff3b52',.2]]},
 {set:'studio',p:[['sieve',0,1.8,0,1]],leak:1,cam:[[0,5,12,0,1.6,0],[0,4,10,0,1.4,0]],pop:[['KIDNEY = SIEVE',270,140,'#fff',.4],['LEAKING PROTEIN',420,120,'#ff3b52',3.8]]},
 {who:{O:[0,0,{mood:'calm',eyes:.9,belly:1,ankles:1}]},p:[['drop',-1.8,4,.3,1],['drop',1.8,3.4,.3,1.2],['drop',-1.6,1.4,.5,.9],['drop',1.6,.9,.5,.9]],float:1,cam:[mid],pop:[['PROTEIN = WATER SPONGE',260,100,'#fff',.2],['EYES • TUMMY • LEGS',1230,110,'#38c8ff',4.4]]},
 {who:{O:[0,.4,{mood:'happy',eyes:.15}],N:[-1.9,0,{mood:'happy'}]},p:[['pill1',1.7,3,.5,1.3]],cam:[wide,mid],pop:[['WEE TEST + MEDICINE',270,110,'#7be08a',.3]]},
 {who:{O:[0,.6,{mood:'happy'}]},cam:[face(0,2.6,6.5)]},
 {who:{N:[-.9,0,{mood:'calm'}],O:[1,.6,{mood:'happy'}]},cam:[mid,[0,3.1,9,0,2.4,0]],pop:[['PUFFY EYES',230,130,'#ff3b52',0],['FROTHY WEE',370,130,'#ffd23f',1.2],['TEST IT. SEND THIS ↓',520,100,'#fff',3]]}]}};
// ---------------- runtime ----------------
let ST,SETS={},CHARS={},PR={},BEAT=0;
function buildSet(kind){const d=ST.sets[kind];return kind=='home'?(d=='party'?partySet():homeSet(d)):kind=='tube'?tubeSet():studio(...d)}
window.load=async id=>{await document.fonts.load('40px Bang');ST=STORIES[id];SETS.home=buildSet('home');SETS.studio=buildSet('studio');SETS.tube=buildSet('tube');
  for(const k in ST.cast)CHARS[k]=person(SETS.home.s,ST.cast[k]);ST.shots.forEach((sh,i)=>{PR[i]=(sh.p||[]).map(([n,x,y,z,s])=>{const g=grp(SETS[sh.set||'home'].s);PROPS[n](g);return{n,g,x,y,z,s:s||1}})
    ;if(sh.stack){PR[i].pil=[...Array(sh.stack[1])].map(()=>{const g=grp(SETS.home.s);PROPS.pillow(g);return g})}
    if(sh.water||sh.flood){const w=mesh(new THREE.BoxGeometry(16,1,6),M('#2a8fe0',{transparent:true,opacity:.55,roughness:.05}),SETS[sh.set||'home'].s,0,0,0);w.castShadow=false;PR[i].water=w}
    if(sh.leak){PR[i].leak=[...Array(40)].map((_,k)=>{const big=k%4==0,g=grp(SETS.studio.s);ball(g,big?.38:.16,big?'#ffd23f':'#38a8ff',0,0,0);if(big){eye(g,-.13,.05,.34,.09);eye(g,.13,.05,.34,.09)}return{g,big}})}})};
window.draw=t=>{const TL=window.TL;let i=0;TL.lines.forEach((l,k)=>{if(t>=l.a-.12)i=k});const L=TL.lines[i],start=i?L.a-.12:0,u=t-start,len=(TL.lines[i+1]?TL.lines[i+1].a:TL.dur)-start,m=TL.mouth[Math.floor(Math.floor(t*12)*2)]||0;
  const sh=ST.shots[i],kind=sh.set||'home',set=SETS[kind],s=set.s;
  for(const k in PR){PR[k].forEach(o=>o.g.visible=+k==i);if(PR[k].pil)PR[k].pil.forEach(g=>g.visible=false);if(PR[k].water)PR[k].water.visible=false;if(PR[k].leak)PR[k].leak.forEach(o=>o.g.visible=false)}
  for(const k in CHARS){const C=CHARS[k],w=sh.who&&sh.who[k];C.g.visible=!!w&&kind=='home';if(!w)continue;const[x,z,o]=w;C.g.position.set(x,0,z);C.g.rotation.set(0,-x*.1,0);pose(C,t,{...o,talk:L.who==k?m:0});
    if(sh.fall==k){const f=ez(seg(u,3.2,4.4));C.g.rotation.z=-f*1.45;C.g.position.x+=f*.2;C.g.position.y=f*.5}if(sh.wobble==k)C.g.rotation.z=Math.sin(t*5)*.12;if(sh.breathe==k)C.torso.scale.setScalar(1+Math.sin(t*3.2)*.09)}
  if(kind=='home'){const nt=sh.night||0,red=sh.red||0;s.userData.h.intensity=mix(.62,.22,nt)*(1-red*.25);s.userData.d.intensity=mix(.9,.3,nt);set.lamp.intensity=1.1*(nt>.5&&Math.sin(t*31)*Math.sin(t*13)>.6?.2:1);set.red.intensity=red*(1.3+Math.sin(t*9)*.7)}
  else if(kind=='studio'){s.userData.h.intensity=.7*(1-(sh.red||0)*.3*(.5+.5*Math.sin(t*9)))}
  if(sh.flow)flow(set,t,sh.flow);
  PR[i].forEach((o,k)=>{const g=o.g;let sc=o.s*(back(seg(u,.05+k*.08,.4+k*.08))||.001),y=o.y+Math.sin(t*2+k)*(sh.float?.28:.04),x=o.x;
    if(o.n=='heart'&&sh.beat)sc*=1+Math.pow(Math.max(0,Math.sin(t*sh.beat*3.5+(sh.jitter?Math.sin(t*11)*2:0))),4)*.18;if(o.n=='spark')g.visible=Math.sin(t*17+k*3)>-.3;if(sh.spin==o.n)g.rotation.y=t*2.4;else if(o.n=='pen'||o.n=='nut'||o.n=='key')g.rotation.z=Math.sin(t*2)*.18;
    if(sh.vanish&&sh.vanish[0]==o.n){const f=ez(seg(u,sh.vanish[1],sh.vanish[1]+.8));x-=f*5;g.rotation.z=f*7}
    g.position.set(x+(sh.jitter?(rnd(t*30|0)-.5)*.15:0),y,o.z);g.scale.setScalar(sc);
    if(o.n=='balloons'){g.userData.b.forEach((b,j)=>{const smoke=sh.lung=='smoke'?ez(seg(u,.4,3)):0,dead=j%3==0,breath=1+Math.sin(t*2.6+j*.1)*(sh.lung=='smoke'&&!dead?.03:.14);b.scale.setScalar(breath*(dead?mix(1,.35,smoke):1+smoke*.3));b.material=smoke>.4?M(dead?'#5a4a52':'#c98f9c',{roughness:.5}):M('#ff8fa8',{roughness:.25,transparent:true,opacity:.92})})}
    if(o.n=='cake')g.userData.fl.forEach((f,j)=>f.scale.set(1,1.8+Math.sin(t*14+j*2)*.35,1));
    if(o.n=='loo')g.userData.foam.forEach((b,j)=>{b.visible=!!sh.foam;b.scale.setScalar(back(seg(u,.3+j*.05,.7+j*.05))||.001)})});
  if(sh.stack){const n=Math.round(mix(sh.stack[0],sh.stack[1],seg(u,.5,len-.6)));PR[i].pil.forEach((g,j)=>{g.visible=j<n;g.position.set(Math.sin(j*2.1)*.14,1.05+j*.36,-1.15);g.rotation.z=Math.sin(j*1.7)*.05});const C=CHARS.O;C.g.position.set(0,Math.min(n,8)*.11,-.35)}
  if(sh.water){const w=PR[i].water,h=mix(.3,4.6,ez(seg(u,1,5.2)));w.visible=true;w.scale.y=h;w.position.set(0,-3.5+h/2,-1)}
  if(sh.flood){const w=PR[i].water,h=mix(.5,3.6,ez(seg(u,0,len)));w.visible=true;w.scale.y=h;w.position.set(0,h/2,.4)}
  if(sh.leak)PR[i].leak.forEach((o,k)=>{o.g.visible=true;const p=(rnd(k)+t*(o.big?.22:.4))%1,leak=ez(seg(u,3.4,4.4));let y=6-p*10;if(o.big&&leak<1&&y<2.3)y=mix(2.3+Math.abs(Math.sin(t*4+k))*.3,y,leak);o.g.position.set((rnd(k+3)-.5)*5,y,(rnd(k+5)-.5)*2)});
  let c=sh.cam[0];if(sh.cam[1]){const k=ez(seg(u,0,len));c=c.map((v,j)=>mix(v,sh.cam[1][j],k))}const shake=(sh.red||0)*.06;
  cam.position.set(c[0]+Math.sin(t*.8)*.08+(rnd(t*61|0)-.5)*shake,c[1]+Math.cos(t*.6)*.05+(rnd(t*67|0)-.5)*shake,c[2]);cam.lookAt(c[3],c[4],c[5]);R.render(s,cam);
  out.setTransform(1,0,0,1,0,0);const p=1+Math.max(0,1-u/.22)*.07;out.save();out.translate(540,960);out.scale(p,p);out.translate(-540,-960);out.drawImage(R.domElement,0,0,W,H);out.restore();
  const v=out.createRadialGradient(540,900,500,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,sh.red?'rgba(40,0,8,.75)':'rgba(10,4,20,.45)');out.fillStyle=v;out.fillRect(0,0,W,H);
  (sh.pop||[]).forEach(([s,y,size,col,at],k)=>pop(s,y,size,u,at,col,k%2?.03:-.04));if(t<L.b+.4)caption(L,t)};
// ---------------- text ----------------
function txt(s,x,y,size,c='#fff',max=980){out.save();out.font=`${size}px Bang`;const w=out.measureText(s).width;out.translate(x,y);if(w>max)out.scale(max/w,max/w);out.textAlign='center';out.textBaseline='middle';out.lineJoin='round';out.lineWidth=size*.2;out.strokeStyle='#120a18';out.strokeText(s,0,0);out.fillStyle=c;out.fillText(s,0,0);out.restore()}
const pop=(s,y,size,u,at,c,rot)=>{const p=back(seg(u,at,at+.28));if(p<=0)return;out.save();out.translate(540,y);out.rotate(rot);out.scale(p,p);txt(s,0,0,size,c);out.restore()};
function caption(L,t){const words=L.text.split(' '),chunks=[];let c=[];for(const w of words){c.push(w);if(c.length>=3||/[.?!…,]$/.test(w)){chunks.push(c);c=[]}}if(c.length)chunks.length&&c.length==1?chunks[chunks.length-1].push(c[0]):chunks.push(c);
  const len=w=>w.length+2+(/[.?!…]$/.test(w)?5:0),total=words.reduce((s,w)=>s+len(w),0),pos=seg(t,L.a,L.b)*total;let acc=0,ci=0,wi=0;outer:for(ci=0;ci<chunks.length;ci++)for(wi=0;wi<chunks[ci].length;wi++){acc+=len(chunks[ci][wi]);if(acc>=pos)break outer}if(ci>=chunks.length){ci=chunks.length-1;wi=chunks[ci].length-1}
  const row=chunks[ci];out.font='100px Bang';const gap=34,ws=row.map(w=>out.measureText(w.toUpperCase()).width),full=ws.reduce((a,b)=>a+b,0)+gap*(row.length-1),k=Math.min(1,980/full);let x=540-full*k/2;
  row.forEach((w,j)=>{txt(w.toUpperCase(),x+ws[j]*k/2,1480,(j==wi?108:100)*k,j==wi?(L.who=='O'?'#5fe0ff':'#ffd23f'):'#fff',2000);x+=(ws[j]+gap)*k})}
