// node render.js out.mp4   |   node render.js --stills dir     (needs voice.mp3 and script.json)
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path'),os=require('os');
const here=f=>path.join(__dirname,f),S=JSON.parse(fs.readFileSync(here(process.env.STORY+'.json'))),FPS=24;
const pcm=execFileSync('ffmpeg',['-v','error','-i',here(process.env.STORY+'.mp3'),'-f','s16le','-ac','1','-ar','24000','-'],{maxBuffer:1<<28});
const mouth=[];for(let i=0;i+2000<=pcm.length;i+=2000){let s=0;for(let j=0;j<2000;j+=2)s+=(pcm.readInt16LE(i+j)/32768)**2;mouth.push(Math.max(0,Math.min(1,(Math.sqrt(s/1000)-.012)/.13)))}
(async()=>{const b=await chromium.launch({args:["--allow-file-access-from-files","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]}),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
  await p.goto('file://'+here('series.html'));await p.evaluate(async([S,mouth,id])=>{window.TL={lines:S.lines,mouth,dur:S.dur};await load(id)},[S,mouth,process.env.STORY]);
  const grab=t=>p.evaluate(t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.94).split(',')[1]},t).then(s=>Buffer.from(s,'base64'));
  if(process.argv[2]==='--stills'){let i=0;for(const l of S.lines)fs.writeFileSync(path.join(process.argv[3],`s${String(i++).padStart(2,'0')}.jpg`),await grab(l.a+(l.b-l.a)*.85));return b.close()}
  const mus=path.join(os.tmpdir(),'series-music.wav');execFileSync('python3',[here('../three/music2.py'),mus,String(S.dur),...S.lines.map(l=>String(l.a))]);
  const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-i','-','-i',here(process.env.STORY+'.mp3'),'-i',mus,'-filter_complex',
    `[1:a]apad,atrim=0:${S.dur},asplit[v][k];[2:a]volume=.75[m];[m][k]sidechaincompress=threshold=.02:ratio=3:release=300[d];[v][d]amix=inputs=2:normalize=0,loudnorm=I=-15:TP=-1.5[a]`,
    '-map','0:v','-map','[a]','-c:v','libx264','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-ar','48000','-t',String(S.dur),'-movflags','+faststart',process.argv[2]],{stdio:['pipe','inherit','inherit']});
  const done=new Promise((ok,no)=>f.on('close',c=>c?no(new Error('ffmpeg '+c)):ok()));
  for(let i=0;i<S.dur*FPS;i++){if(!f.stdin.write(await grab(i/FPS)))await new Promise(r=>f.stdin.once('drain',r))}
  f.stdin.end();await done;await b.close();console.log(process.argv[2])})();
