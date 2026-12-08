/* v10 v5 timeline: scenes cued to the voiceover (words.js). */
const BEAT=0.7515,BAR=BEAT*4;
const E={lin:p=>p,out:p=>1-Math.pow(1-p,3),in:p=>p*p*p,inout:p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,
 expo:p=>p>=1?1:1-Math.pow(2,-10*p),back:p=>{const c=1.6;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)}};
const T=new Map(),FN=[];
const $=s=>typeof s==='string'?document.querySelector(s):s;
function A(el,p,keys){el=$(el);if(!el)return;let m=T.get(el);if(!m){m={};T.set(el,m)}m[p]=(m[p]||[]).concat(keys).sort((a,b)=>a[0]-b[0])}
function V(k,t){if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++){if(t<=k[i][0]){const a=k[i-1],b=k[i];const p=b[0]===a[0]?1:(t-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*E[b[2]||'out'](p)}}return k[k.length-1][1]}
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function render(t){
 for(const [el,m] of T){
  const g=p=>m[p]?V(m[p],t):null;
  const x=g('x'),y=g('y'),s=g('s'),r=g('r');
  if(x!==null||y!==null||s!==null||r!==null)el.style.transform=`translate(${x||0}px,${y||0}px) rotate(${r||0}deg) scale(${s===null?1:s})`;
  const o=g('o');if(o!==null)el.style.opacity=o;
 }
 FN.forEach(f=>f(t));
}
const SFX=[];const sfx=(name,t,db=-16)=>SFX.push([name,+t.toFixed(3),db]);
function pop(el,t0,from=.6,r=0){A(el,'o',[[t0,0],[t0+.14,1,'lin']]);A(el,'s',[[t0,from],[t0+.5,1,'back']]);A(el,'r',[[t0,r-5],[t0+.5,r,'back']])}
function rise(el,t0,d=70,dur=.7,r=0){A(el,'o',[[t0,0],[t0+.22,1,'lin']]);A(el,'y',[[t0,d],[t0+dur,0,'expo']]);if(r)A(el,'r',[[t0,r],[t0+dur,r]])}
function slideIn(el,t0,dx,r0,r1){A(el,'o',[[t0,0],[t0+.2,1,'lin']]);A(el,'x',[[t0,dx],[t0+.75,0,'expo']]);A(el,'y',[[t0,90],[t0+.75,0,'expo']]);A(el,'r',[[t0,r0],[t0+.9,r1,'back']])}
function splitHL(h){h.querySelectorAll('.ln').forEach(ln=>{const toks=ln.innerHTML.match(/<em[^>]*>.*?<\/em>\S*|\S+/g);ln.innerHTML=toks.map(k=>`<span class="m"><span class="w">${k}</span></span>`).join(' ')})}
function head(fr,t1,t2){const h=fr.querySelector('.hl');splitHL(h);h.querySelectorAll('.ln').forEach((ln,li)=>ln.querySelectorAll('.w').forEach((w,i)=>{const s=(li?t2:t1)+i*.065;A(w,'y',[[s,150],[s+.8,0,'expo']])}))}
function chap(fr,t0){const c=fr.querySelector('.chap');A(c,'o',[[t0,0],[t0+.2,1,'lin']]);A(c,'x',[[t0,-40],[t0+.7,0,'expo']])}
function typeV(el,str,t0,cps=13){el=$(el);FN.push(t=>{const n=Math.max(0,Math.min(str.length,Math.floor((t-t0)*cps)+1));el.textContent=t<t0?'':str.slice(0,n)})}
/* count up the first number inside a string, keep the rest */
function countUp(el,t0,dur=.9){el=$(el);const str=el.textContent,m=str.match(/\d+/);if(!m)return false;const n=+m[0];
 FN.push(t=>{const p=E.out(cl((t-t0)/dur));el.textContent=str.replace(m[0],String(Math.round(n*p)))});return true}
/* glow pulse on every beat once a ring is on */
function pulse(el,t0){el=$(el);FN.push(t=>{if(t<t0){el.style.boxShadow='';return}const ph=((t-t0)%BEAT)/BEAT,k=Math.exp(-ph*5);
 el.style.boxShadow=`0 0 0 ${10+12*k}px rgba(182,240,122,${.18+.22*k}),0 0 ${40+30*k}px rgba(182,240,122,${.45+.3*k})`})}
const F=n=>document.getElementById('f'+n);
const Q=(n,s)=>[...F(n).querySelectorAll(s)];

/* word cues */
const OFF=0.12;
const WD=WORDS.map(([w,s,e])=>({w:w.toLowerCase().replace(/[^a-z0-9'-]/g,''),s:s+OFF,e:e+OFF}));
function cue(ph,after=0,end=false){const p=ph.toLowerCase().split(' ');for(let i=0;i<WD.length;i++){if(WD[i].s<after)continue;let ok=true;for(let j=0;j<p.length;j++)if(!WD[i+j]||WD[i+j].w!==p[j]){ok=false;break}if(ok)return end?WD[i+p.length-1].e:WD[i].s}throw new Error('cue not found: '+ph)}
/* End of reusable engine. Per-video timeline goes in buildAnim(): see the watch video (anim10.js) for a full example. */
