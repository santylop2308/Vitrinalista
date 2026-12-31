// Uso: node render.js [id ...]        genera videos/<id>.mp4 y videos/portadas/<id>.jpg
//      node render.js --hoja [id ...] genera una hoja de cuadros para revisar
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
const FPS=30,ANTES=.12,DUR={filo:.42,bandas:.6,abre:.7,pixel:.44}, // segundos
 D=__dirname,args=process.argv.slice(2),hoja=args[0]==='--hoja';if(hoja)args.shift();
const TMP=process.env.TMPDIR_REELS||path.join(D,'.tmp');fs.mkdirSync(TMP,{recursive:true});fs.mkdirSync(D+'/videos/portadas',{recursive:true});
(async()=>{
 const br=await chromium.launch();
 const nueva=async id=>{const p=await br.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});p.on('pageerror',e=>{console.error(id,e.message);process.exitCode=1});await p.goto('file://'+D+'/reel.html');const m=await p.evaluate(i=>cargar(i),id);return{p,m}};
 const p0=await br.newPage();await p0.goto('file://'+D+'/reel.html');const ids=args.length?args:await p0.evaluate(()=>REELS.map(r=>r.id));
 for(const id of ids){
  if(hoja){const{p,m}=await nueva(id);const n=18,dir=path.join(TMP,'h');fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir);
   for(let i=0;i<n;i++){await p.evaluate(t=>V.render(t),(i+.45)*m.total/n);await p.screenshot({path:`${dir}/${String(i).padStart(2,'0')}.jpg`,type:'jpeg',quality:85})}
   execFileSync('ffmpeg',['-y','-v','error','-i',`${dir}/%02d.jpg`,'-vf','scale=300:-1,tile=9x2:padding=6','-frames:v','1',path.join(TMP,id+'.jpg')]);await p.close();console.log(id,m.total.toFixed(1)+' s');continue}
  const W=4,pg=await Promise.all(Array.from({length:W},()=>nueva(id))),m=pg[0].m,N=Math.round(m.total*FPS);
  fs.writeFileSync(path.join(TMP,id+'.json'),JSON.stringify(m));
  execFileSync(process.env.PYTHON||'python3',[D+'/musica.py',path.join(TMP,id+'.json'),path.join(TMP,id+'.wav'),String(parseInt(id))]);
  const co=spawn(process.env.PYTHON||'python3',[D+'/componer.py',path.join(TMP,id+'.wav'),String(FPS),`${D}/videos/${id}.mp4`],{stdio:['pipe','inherit','inherit']});
  const fin=new Promise(r=>co.on('close',r));
  const cuadro=async(p,i)=>{const t=i/FPS,k=m.cuts.findIndex(c=>t>c.t-ANTES&&t<c.t-ANTES+DUR[c.tr]),foto=async x=>{await p.evaluate(t=>V.render(t),x);return p.screenshot({type:'jpeg',quality:95})};
   if(k<0){const a=await foto(t);return[{n:[a.length]},a]}
   const c=m.cuts[k],a=await foto(Math.min(t,c.t-1e-3)),b=await foto(Math.max(t,c.t+1e-6));return[{n:[a.length,b.length],tr:c.tr,u:(t-c.t+ANTES)/DUR[c.tr],i:k},a,b]};
  for(let i=0;i<N;i+=W){const fr=await Promise.all(pg.map(({p},k)=>i+k<N?cuadro(p,i+k):null));for(const f of fr)if(f)for(const x of[JSON.stringify(f[0])+'\n',...f.slice(1)])if(!co.stdin.write(x))await new Promise(r=>co.stdin.once('drain',r))}
  co.stdin.end();if(await fin){console.error(id,'falló la composición');process.exit(1)}
  await pg[0].p.evaluate(()=>V.render(2.4));await pg[0].p.screenshot({path:`${D}/videos/portadas/${id}.jpg`,type:'jpeg',quality:92});
  await Promise.all(pg.map(x=>x.p.close()));console.log(id,m.total.toFixed(1)+' s listo');
 }
 await br.close();
})();
