// node render.js <out.mp4> [t1,t2,..]   With times: preview stills into pk/. Fast camera moves are drawn up to 9 times per frame and averaged (motion blur).
const {chromium}=require('playwright'),fs=require('fs'),{execFileSync}=require('child_process');const[out,ts]=process.argv.slice(2),W=4,F=30,D=__dirname;
async function page(){const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+D+'/index.html');await p.waitForFunction(()=>window.OK);return[b,p]}
(async()=>{if(ts){fs.mkdirSync(D+'/pk',{recursive:true});const[b,p]=await page();for(const t of ts.split(',')){await p.evaluate(t=>render(t),+t);await p.screenshot({path:`${D}/pk/${t.padStart(6,'0')}.jpg`,type:'jpeg',quality:85})}return b.close()}
 fs.rmSync(D+'/fr',{recursive:true,force:true});fs.mkdirSync(D+'/fr');const s0=await page(),N=Math.round(await s0[1].evaluate(()=>DUR)*F);await s0[0].close();let nx=0;
 await Promise.all([...Array(W)].map(async()=>{const[b,p]=await page();while(nx<N){const i=nx++,t=i/F,sp=await p.evaluate(([a,b])=>Math.abs(cam(a)-cam(b)),[t,t+1/F]),m=sp>.04?9:sp>.012?5:1;
  for(let j=0;j<m;j++){await p.evaluate(t=>render(t),t+j*.7/F/m);await p.screenshot({path:`${D}/fr/${String(i).padStart(4,'0')}_${j}.jpg`,type:'jpeg',quality:94})}}await b.close()}));
 execFileSync('python3',[D+'/blend.py',out],{stdio:'inherit'})})();
