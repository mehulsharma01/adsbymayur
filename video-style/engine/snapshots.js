const {chromium}=require('playwright');const [d,o,n]=[process.argv[2],process.argv[3],+process.argv[4]];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
for(let i=1;i<=n;i++){await p.goto(`file://${d}/index.html?f=${i}`);await p.waitForFunction(()=>window.READY);await p.waitForTimeout(400);await p.locator('#cv').screenshot({path:`${o}/s${i}.png`})}
await b.close()})();
