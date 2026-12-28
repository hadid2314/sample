// Usage: node make.js <topic-slug> [outDir]   e.g. node make.js heart-failure out
// Records study.axxonhero.com on a phone screen and writes a 1080x1920 vertical video.
const {chromium}=require('playwright');
const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const slug=process.argv[2]||'heart-failure', out=process.argv[3]||'out', SITE='https://study.axxonhero.com', FPS=30;
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
(async()=>{
  const frames=fs.mkdtempSync(path.join(os.tmpdir(),'axxon-'));let n=0;
  const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:390,height:693},deviceScaleFactor:1080/390,isMobile:true,hasTouch:true});
  const go=async u=>{const r=await p.goto(SITE+u,{waitUntil:'networkidle'});if(!r.ok())throw new Error(`${u}: HTTP ${r.status()}`);
    await p.waitForTimeout(u==='/'?6000:2500);
    // hide the fixed bottom toolbar so it does not sit under the app's own buttons
    await p.evaluate(()=>document.querySelectorAll('body *').forEach(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();
      if(s.position==='fixed'&&r.top>innerHeight/2)e.style.display='none'}));};
  const caption=(text,sub='')=>p.evaluate(([text,sub])=>{let d=document.getElementById('cap');
    if(!d){d=document.createElement('div');d.id='cap';document.body.appendChild(d)}
    d.style.cssText='position:fixed;left:22px;right:44px;top:480px;z-index:2147483647;text-align:center;font-family:inherit;pointer-events:none';
    d.innerHTML='';for(const [t,c] of [[text,'font-size:27px;font-weight:800;background:#fff;color:#04101a'],[sub,'font-size:18px;font-weight:700;background:#36d6c8;color:#04101a']]){
      if(!t)continue;const s=document.createElement('div');s.textContent=t;
      s.style.cssText=c+';display:inline-block;padding:9px 14px;border-radius:12px;margin-top:8px;line-height:1.2;box-shadow:0 6px 24px #000a';d.appendChild(s);d.appendChild(document.createElement('br'))}},[text,sub]);
  const shoot=async(sec,step)=>{const total=Math.round(sec*FPS);for(let i=0;i<total;i++){if(step)await step(i/(total-1));
    await p.screenshot({path:path.join(frames,String(n++).padStart(5,'0')+'.jpg'),quality:92,type:'jpeg'})}};
  const scroll=(from,to)=>t=>p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),from+(to-from)*ease(t));
  await go(`/topics/${slug}`);
  const title=(await p.locator('h1').first().innerText()).trim();
  // the breadcrumb names the body system, so the speed case can match the topic
  const system=await p.evaluate(()=>document.querySelector('a[href^="/systems/"]')?.textContent.trim());
  await caption(`Do you actually know WHY ${title.toLowerCase()} happens?`);
  await shoot(2.5);
  await caption('The short version first','then the exam detail');
  await shoot(5,scroll(0,1300));
  await p.evaluate(()=>document.getElementById('tab-mechanism').click());await p.waitForTimeout(1500);
  await p.evaluate(()=>scrollTo(0,0));
  await caption('Then the mechanism, step by step','so the symptoms make sense');
  for(let i=0;i<4;i++){
    await shoot(1.25);
    await p.evaluate(()=>[...document.querySelectorAll('button')].find(e=>e.textContent.trim()==='Next step')?.click());
    await p.waitForTimeout(700);
  }

  await go('/speed');
  await p.locator('select').first().selectOption({label:system}).catch(()=>console.warn('speed case: all systems'));await p.waitForTimeout(1500);
  await p.evaluate(()=>scrollTo(0,0));
  await caption('Can you name it from 2 symptoms?','comment your answer 👇');
  await shoot(4);

  await go('/');
  await caption('Free UKMLA + finals revision','study.axxonhero.com');
  await shoot(3.5);
  await b.close();

  fs.mkdirSync(out,{recursive:true});const file=path.join(out,`axxon-${slug}.mp4`);
  execFileSync('ffmpeg',['-v','error','-y','-framerate',String(FPS),'-i',path.join(frames,'%05d.jpg'),'-f','lavfi','-i','anullsrc=r=44100:cl=stereo',
    '-vf','scale=1080:1920,setsar=1,format=yuv420p','-c:v','libx264','-crf','20','-c:a','aac','-shortest','-movflags','+faststart',file]);
  fs.writeFileSync(file.replace('.mp4','.txt'),`Do you know WHY ${title.toLowerCase()} happens? Free UKMLA and finals revision at study.axxonhero.com (link in bio). For learning, not medical advice.\n\n#ukmla #medstudentuk #medicalfinals #pathophysiology #medschool\n`);
  fs.rmSync(frames,{recursive:true,force:true});console.log(file);
})().catch(e=>{console.error(e.message);process.exit(1)});
