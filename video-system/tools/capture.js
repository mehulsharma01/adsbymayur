// node tools/capture.js name url  ->  img/r/name.jpg  (real page at iPhone size, 3x, top 2,000 px)
const {chromium,devices}=require('playwright');
(async()=>{const [,,name,url]=process.argv,b=await chromium.launch(),c=await b.newContext({...devices['iPhone 13'],defaultBrowserType:undefined,locale:'en-US'}),p=await c.newPage();
const clean=()=>p.evaluate(()=>{for(const e of document.querySelectorAll('body *')){if(getComputedStyle(e).position!='fixed')continue;const t=(e.innerText||'').toLowerCase(),r=e.getBoundingClientRect();if(/add to/.test(t)&&r.height<200)continue;if(/cookie|privacy|sign up|chat/.test(t)||/klaviyo|attentive|gorgias|onetrust|chat|widget/i.test(e.id+e.className)||(r.height>200&&r.width>250)||(r.width<90&&r.height<90)||e.tagName=='IFRAME')e.style.setProperty('display','none','important')}for(const e of [document.body,document.documentElement])e.style.setProperty('overflow','visible','important')});
await p.goto(url,{waitUntil:'domcontentloaded',timeout:30000});await p.waitForTimeout(4500);await clean();
for(let i=0;i<4;i++){await p.mouse.wheel(0,600);await p.waitForTimeout(500)}for(let i=0;i<12;i++){await p.mouse.wheel(0,-600);await p.waitForTimeout(150)}await p.waitForTimeout(1500);await clean();
await p.screenshot({path:`img/r/${name}.jpg`,type:'jpeg',quality:93,fullPage:true,clip:{x:0,y:0,width:390,height:2000}});await b.close()})();
