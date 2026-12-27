const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,locale:'en-US',userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'});const p=await c.newPage();
await p.goto('https://www.glowrecipe.com/',{waitUntil:'domcontentloaded',timeout:30000});await p.waitForTimeout(6000);
const hide=()=>p.evaluate(()=>{for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);if(s.position!=='fixed'||s.display==='none')continue;const r=e.getBoundingClientRect(),t=e.innerText||'';if(/When you visit our website|sign up|% off your|TODAY.S OFFERS/i.test(t)||(r.width<140&&r.height<200)||+s.zIndex>1e6)e.style.setProperty('display','none','important')}document.documentElement.style.overflow='auto';document.body.style.overflow='auto'});
await hide();let H=await p.evaluate(()=>document.documentElement.scrollHeight);
for(let y=0;y<H&&y<12000;y+=600){await p.evaluate(v=>scrollTo(0,v),y);await p.waitForTimeout(350)}
await hide();await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(800);H=await p.evaluate(()=>document.documentElement.scrollHeight);
console.log('height',H,H/844);
console.log(await p.evaluate(()=>JSON.stringify([...document.querySelectorAll('body *')].filter(e=>e.children.length<2&&/glass skin/i.test(e.textContent||'')&&!/SCRIPT|STYLE/.test(e.tagName)).map(e=>{const r=e.getBoundingClientRect();return [e.tagName,e.textContent.trim().slice(0,60),Math.round(r.x),Math.round(r.y+scrollY),Math.round(r.width),Math.round(r.height)]}))));
await p.screenshot({path:'home_top.png'});await p.screenshot({path:'home.png',fullPage:true});
console.log(await p.evaluate(()=>[...document.querySelectorAll('a[href*="glass-skin"]')].map(a=>a.getAttribute('href')+' y'+Math.round(a.getBoundingClientRect().y)+' w'+Math.round(a.getBoundingClientRect().width)).join('\n')));
await b.close()})()
