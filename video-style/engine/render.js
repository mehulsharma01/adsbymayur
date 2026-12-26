// usage: node vr.js <dir> <out.mp4> [fps]
const {chromium}=require('playwright');
const {spawn}=require('child_process');
const [dir,out,fpsArg]=process.argv.slice(2);const fps=+fpsArg||30;
(async()=>{
 const b=await chromium.launch();
 const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+dir+'/index.html?render'+(process.argv[5]||''));
 await p.waitForFunction(()=>window.isReady&&window.isReady(),null,{timeout:60000});
 const dur=await p.evaluate(()=>window.DUR);const N=Math.round(dur*fps);
 const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-',
  '-c:v','libx264','-preset','slow','-crf','18','-pix_fmt','yuv420p','-profile:v','high','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
 const t0=Date.now();
 for(let i=0;i<N;i++){
  await p.evaluate(t=>render(t),i/fps);
  const buf=await p.screenshot({type:'jpeg',quality:94,clip:{x:0,y:0,width:1080,height:1920}});
  if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
  if(i%150===0)console.log(`frame ${i}/${N} ${((Date.now()-t0)/1000).toFixed(0)}s`);
 }
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',out);
})();
