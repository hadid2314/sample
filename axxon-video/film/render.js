// Usage: node render.js out.mp4        (node render.js --stills dir  for check frames)
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path'),os=require('os');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']}),p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
  await p.goto('file://'+path.join(__dirname,'film.html'));await p.evaluate(()=>load());if(process.env.FILM)await p.addScriptTag({path:path.join(__dirname,process.env.FILM+'.js')});
  const grab=t=>p.evaluate(t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.94).split(',')[1]},t).then(s=>Buffer.from(s,'base64'));
  if(process.argv[2]==='--stills'){let i=0;for(const t of [1.8,5.8,9.6,14,17,21])fs.writeFileSync(path.join(process.argv[3],`s${i++}.jpg`),await grab(t));return b.close()}
  const wav=path.join(os.tmpdir(),'axxon-score.wav');execFileSync('python3',[path.join(__dirname,'sound.py'),wav]);
  const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-i',wav,'-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',process.argv[2]],{stdio:['pipe','inherit','inherit']});
  const done=new Promise((ok,no)=>f.on('close',c=>c?no(new Error('ffmpeg '+c)):ok()));
  for(let i=0;i<22*30;i++){if(!f.stdin.write(await grab(i/30)))await new Promise(r=>f.stdin.once('drain',r))}
  f.stdin.end();await done;await b.close();console.log(process.argv[2])})();
