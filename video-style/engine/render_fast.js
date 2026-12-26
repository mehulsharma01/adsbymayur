// Same output as render.js, but four browsers share the frames. usage: node render_fast.js <abs dir> <out.mp4> [fps] [workers]
const {chromium}=require('playwright');const {spawn,execFileSync}=require('child_process');const fs=require('fs');
const [dir,out,f,w]=process.argv.slice(2);const fps=+f||30,W=+w||4;
async function part(k){const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+dir+'/index.html?render');
 await p.waitForFunction(()=>window.isReady&&window.isReady()&&window.PKG,null,{timeout:60000});
 const N=Math.round(await p.evaluate(()=>window.DUR)*fps),a=Math.floor(N*k/W),z=Math.floor(N*(k+1)/W),o=`${out}.${k}.mp4`;
 const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','17','-threads','2','-pix_fmt','yuv420p','-profile:v','high',o],{stdio:['pipe','inherit','inherit']});
 for(let i=a;i<z;i++){await p.evaluate(t=>render(t),i/fps);const x=await p.screenshot({type:'jpeg',quality:95});if(!ff.stdin.write(x))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();return o}
(async()=>{const o=await Promise.all([...Array(W).keys()].map(part));fs.writeFileSync(out+'.txt',o.map(x=>`file '${x}'`).join('\n'));
 execFileSync('ffmpeg',['-y','-v','error','-f','concat','-safe','0','-i',out+'.txt','-c','copy','-movflags','+faststart',out]);[...o,out+'.txt'].forEach(x=>fs.unlinkSync(x));console.log('done',out)})();
