// node pkx.js <dir> [t1,t2,...]  -> writes pkg.json, sfx.json and shots
const {chromium}=require('playwright');const fs=require('fs');
const [dir,ts]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CERR',m.text())});
 await p.goto('file://'+dir+'/index.html?render');
 await p.waitForFunction(()=>window.isReady&&window.isReady()&&window.PKG,null,{timeout:60000});
 const o=await p.evaluate(()=>({pkg:window.PKG,sfx:window.SFX}));
 fs.writeFileSync(dir+'/pkg.json',JSON.stringify(o.pkg));fs.writeFileSync(dir+'/sfx.json',JSON.stringify(o.sfx));
 console.log('bpm',o.pkg.bpm,'beats',o.pkg.beats.length,'acc',o.pkg.acc.length,'dur',o.pkg.dur,'sfx',o.sfx.length);
 console.log(o.pkg.secs.map(s=>`${s.a.toFixed(2)}+${s.k}x${(60/s.bl).toFixed(1)}`).join(' '));
 if(ts){fs.mkdirSync(dir+'/pk',{recursive:true});for(const t of ts.split(',')){await p.evaluate(t=>render(t),+t);await p.screenshot({path:`${dir}/pk/t${t}.png`})}}
 await b.close()})();
