/* pkg.js — packaging layer: beat grid locked to scene cuts, graphics snapped to the beat,
   beat-reactive motion and word-by-word captions. Loaded after the video's own anim script. */
(function(){
const _build=buildAnim;
buildAnim=function(){_build();PKG()};
function PKG(){
 const CFG=window.PKGCFG||{};
 const DURv=window.DUR;
 const cuts=(window.SCUE||[]).filter(v=>v!=null&&v>0.05).map(Number).sort((a,b)=>a-b);
 const anchors=[0,...cuts,DURv];
 /* pick the base tempo that lets every section hold a whole number of beats with the least stretch */
 let best=null;
 for(let bpm=CFG.bpmLo||100;bpm<=(CFG.bpmHi||124);bpm+=0.25){
  let err=0;for(let i=0;i<anchors.length-2;i++){const L=anchors[i+1]-anchors[i];const k=Math.max(1,Math.round(L*bpm/60));const loc=60*k/L;err+=Math.pow(Math.log(loc/bpm),2)*L}
  if(!best||err<best.err)best={bpm,err};
 }
 const BEATS=[];const SECS=[];
 for(let i=0;i<anchors.length-1;i++){
  const a=anchors[i],b=anchors[i+1],L=b-a;
  const last=i===anchors.length-2;
  const bl=last?60/best.bpm:L/Math.max(1,Math.round(L*best.bpm/60));
  const k=last?Math.ceil(L/bl)+2:Math.round(L/bl);
  SECS.push({i,a,b,bl,k});
  for(let j=0;j<k;j++)BEATS.push({t:+(a+j*bl).toFixed(4),sec:i,j,bl,down:j%4===0});
 }
 /* 8th-note grid */
 const GRID=[];BEATS.forEach(b=>{GRID.push(b.t);GRID.push(b.t+b.bl/2)});
 function q(t,tol){let g=null,d=1e9;for(const x of GRID){const dd=Math.abs(x-t);if(dd<d){d=dd;g=x}}return d<=tol?g:t}
 /* snap element entrances (and their later emphasis groups) to the grid */
 const SHIFTS=[];const ACC=[];
 const skip=el=>el.classList&&(el.classList.contains('fr')||el.classList.contains('blob')||el.classList.contains('w')||el.classList.contains('chap')||el.id==='cap');
 for(const [el,m] of T){
  if(skip(el))continue;
  const times=[...new Set(Object.values(m).flat().map(k=>k[0]))].sort((a,b)=>a-b);
  if(!times.length)continue;
  const groups=[];let g=[times[0]];
  for(let i=1;i<times.length;i++){if(times[i]-times[i-1]>0.4){groups.push(g);g=[]}g.push(times[i])}groups.push(g);
  const sh=new Map();
  groups.forEach(gr=>{const t0=gr[0];if(t0<0.25)return;const d=q(t0,CFG.tol||0.17)-t0;gr.forEach(t=>sh.set(t,d));SHIFTS.push([t0,d]);ACC.push(+(t0+d).toFixed(3))});
  for(const p in m)m[p]=m[p].map(k=>[k[0]+(sh.get(k[0])||0),...k.slice(1)]).sort((a,b)=>a[0]-b[0]);
 }
 /* move SFX with their elements, drop the scene-cut whooshes (the score does the transitions now) */
 const nearCut=t=>cuts.some(c=>Math.abs(c-t)<0.2);
 for(let i=SFX.length-1;i>=0;i--){
  const s=SFX[i];
  if(s[0]==='whoosh'&&nearCut(s[1])){SFX.splice(i,1);continue}
  let d=null,bd=0.08;for(const [t0,dd] of SHIFTS){const x=Math.abs(t0-s[1]);if(x<bd){bd=x;d=dd}}
  if(d!==null)s[1]=+(s[1]+d).toFixed(3);else s[1]=+q(s[1],0.09).toFixed(3);
  s[2]=Math.min(s[2],-19)-(s[0]==='whoosh'?3:0);
 }
 /* beat-reactive motion: blobs breathe on every beat, the frame punches on each downbeat */
 const frs=[...document.querySelectorAll('.fr')];
 const blobs=frs.map(f=>[...f.querySelectorAll('.blob')]);
 const hasTr=el=>{const m=T.get(el);return m&&(m.x||m.y||m.s||m.r)};
 const BT=new Map();[...frs,...blobs.flat()].forEach(el=>BT.set(el,el.style.transform||''));
 const base=el=>hasTr(el)?(el.style.transform||''):BT.get(el);
 FN.push(t=>{
  let b=null;for(let i=BEATS.length-1;i>=0;i--)if(BEATS[i].t<=t){b=BEATS[i];break}
  if(!b)return;const k=Math.exp(-(t-b.t)/0.11),amp=b.down?1:0.55;
  frs.forEach((f,i)=>{if(f.style.display==='none')return;
   blobs[i].forEach(bl=>{bl.style.transform=base(bl)+` scale(${1+0.05*k*amp})`});
   f.style.transform=base(f)+(b.down?` scale(${1+0.012*k})`:'')});
 });
 /* captions */
 buildCaptions(CFG);
 window.PKG={bpm:best.bpm,beats:BEATS,secs:SECS,cuts,acc:[...new Set(ACC)].sort((a,b)=>a-b),dur:DURv};
 window.SFX=SFX;
 render(0);
}
function buildCaptions(CFG){
 const map=(CFG.capMap||[]).map(([ph,disp])=>[ph.toLowerCase().split(' '),disp]);
 const toks=[];
 for(let i=0;i<WD.length;){
  let hit=null;for(const [p,disp] of map){if(p.every((w,j)=>WD[i+j]&&WD[i+j].w===p[j])){hit=[p.length,disp];break}}
  const raw=WORDS[i][0];
  if(hit){const last=WORDS[i+hit[0]-1][0];const punct=(last.match(/[.,?!]+$/)||[''])[0];toks.push({d:hit[1],p:punct,s:WD[i].s,e:WD[i+hit[0]-1].e});i+=hit[0]}
  else{const punct=(raw.match(/[.,?!]+$/)||[''])[0];toks.push({d:raw.replace(/[.,!]+$/,'').replace(/^"|"$/g,'').replace(/\?$/,'?'),p:punct,s:WD[i].s,e:WD[i].e});i++}
 }
 toks.forEach(t=>{if(t.p.includes('?')&&!t.d.endsWith('?'))t.d+='?'});
 const chunks=[];let c=[];
 toks.forEach((t,i)=>{c.push(t);const len=c.map(x=>x.d).join(' ').length;const nx=toks[i+1];
  if(/[.?!,]/.test(t.p)||c.length>=3||len>=14||(nx&&nx.s-t.e>0.35)||!nx){chunks.push(c);c=[]}});
 const cap=document.createElement('div');cap.id='cap';
 cap.style.cssText=`position:absolute;left:0;right:0;top:${CFG.capY||1545}px;height:120px;z-index:999;display:flex;justify-content:center;align-items:center;pointer-events:none`;
 const pill=document.createElement('div');
 pill.style.cssText=`font:800 60px/1.1 'Plus Jakarta Sans',sans-serif;letter-spacing:-.02em;color:#fff;background:rgba(14,18,13,.94);padding:18px 34px 20px;border-radius:30px;box-shadow:0 18px 50px -18px rgba(0,0,0,.55),inset 0 0 0 2px rgba(255,255,255,.06);white-space:nowrap;transform-origin:50% 60%`;
 cap.appendChild(pill);document.body.appendChild(cap);
 chunks.forEach((ch,i)=>{ch.a=ch[0].s-0.06;const nx=chunks[i+1];ch.b=nx?Math.min(nx[0].s-0.06,ch[ch.length-1].e+0.6):ch[ch.length-1].e+1.0});
 let cur=-1;
 FN.push(t=>{
  const i=chunks.findIndex(ch=>t>=ch.a&&t<ch.b);
  if(i<0){cap.style.opacity=0;cur=-1;return}
  const ch=chunks[i];
  if(i!==cur){pill.innerHTML=ch.map((w,j)=>`<span data-j="${j}" style="display:inline-block;margin:0 .2em;transition:none">${w.d}</span>`).join('');cur=i}
  const p=Math.min(1,(t-ch.a)/0.16),e=E.back(p);
  cap.style.opacity=Math.min(1,(t-ch.a)/0.06);
  pill.style.transform=`translateY(${(1-e)*18}px) scale(${0.86+0.14*e})`;
  [...pill.children].forEach((sp,j)=>{const w=ch[j],on=t>=w.s-0.04&&(j===ch.length-1||t<ch[j+1].s-0.04);
   sp.style.color=on?(CFG.capHi||'#B6F07A'):'#fff';sp.style.transform=on?'scale(1.07)':'scale(1)'});
 });
}
})();
