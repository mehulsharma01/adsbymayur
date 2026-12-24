// node shot.js page outdir fps t0 t1 workers | or list
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,page,out,mode,...a]=process.argv;fs.mkdirSync(out,{recursive:true});
let ts=mode=='list'?a[0].split(',').map(Number).map(t=>[t,`t${t.toFixed(2)}`]):[];const [W,H]=page.includes('ui')?[2560,1440]:[1080,1920];
if(mode=='sub'){const [n0,n1]=a.map(Number);for(let i=n0;i<n1;i++)ts.push([Math.floor(i/4)/30+(i%4)/240,`f${String(i).padStart(5,'0')}`])}
const N=4,b=await chromium.launch({args:['--allow-file-access-from-files']});let k=0;
await Promise.all([...Array(N)].map(async()=>{const p=await b.newPage({viewport:{width:W,height:H}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log(m.text()));await p.goto('file://'+process.cwd()+'/'+page);await p.evaluate(n=>{window.NH=n},fs.existsSync('host')?fs.readdirSync('host').length:1);await p.evaluate(()=>window.ready);
while(k<ts.length){const [t,n]=ts[k++];await p.evaluate(t=>window.render(t),t);await p.screenshot({path:`${out}/${n}.jpg`,type:'jpeg',quality:95})}}));await b.close()})()
