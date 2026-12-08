/* v9 timeline: every beat keyed to the voice (words.js, already sped up 1.1x) */
const OFF=0.12;                       // voice starts at 0.12s in the video
const E={lin:p=>p,out:p=>1-Math.pow(1-p,3),in:p=>p*p*p,inout:p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,
 expo:p=>p>=1?1:1-Math.pow(2,-10*p),back:p=>{const c=1.6;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)},
 sine:p=>-(Math.cos(Math.PI*p)-1)/2};
const T=new Map(),FN=[];
const $=s=>typeof s==='string'?document.querySelector(s):s;
function A(el,p,keys){el=$(el);let m=T.get(el);if(!m){m={};T.set(el,m)}m[p]=(m[p]||[]).concat(keys).sort((a,b)=>a[0]-b[0])}
function V(k,t){if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++){if(t<=k[i][0]){const a=k[i-1],b=k[i];const p=b[0]===a[0]?1:(t-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*E[b[2]||'out'](p)}}return k[k.length-1][1]}
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function render(t){
 for(const [el,m] of T){
  const g=p=>m[p]?V(m[p],t):null;
  const x=g('x'),y=g('y'),s=g('s'),r=g('r');
  if(x!==null||y!==null||s!==null||r!==null)el.style.transform=`translate(${x||0}px,${y||0}px) rotate(${r||0}deg) scale(${s===null?1:s})`;
  const o=g('o');if(o!==null)el.style.opacity=o;
  const b=g('b'),gr=g('g');if(b!==null||gr!==null)el.style.filter=((b?`blur(${b}px) `:'')+(gr?`grayscale(${gr})`:''))||'none';
 }
 FN.forEach(f=>f(t));
}
/* word cues */
const WD=WORDS.map(([w,s,e])=>({w:w.toLowerCase().replace(/[^a-z0-9'-]/g,''),s:s+OFF,e:e+OFF}));
function cue(ph,after=0,end=false){const p=ph.toLowerCase().split(' ');for(let i=0;i<WD.length;i++){if(WD[i].s<after)continue;let ok=true;for(let j=0;j<p.length;j++)if(!WD[i+j]||WD[i+j].w!==p[j]){ok=false;break}if(ok)return end?WD[i+p.length-1].e:WD[i].s}throw new Error('cue not found: '+ph)}
const LAST=WD[WD.length-1].e;
const DUR=+(LAST+1.9).toFixed(2);
/* helpers */
function pop(el,t0,from=.6,r=0){A(el,'o',[[t0,0],[t0+.14,1,'lin']]);A(el,'s',[[t0,from],[t0+.5,1,'back']]);A(el,'r',[[t0,r-6],[t0+.5,r,'back']])}
function rise(el,t0,d=70,dur=.7,r=0){A(el,'o',[[t0,0],[t0+.22,1,'lin']]);A(el,'y',[[t0,d],[t0+dur,0,'expo']]);if(r)A(el,'r',[[t0,r],[t0+dur,r]])}
function slideIn(el,t0,dx,r0,r1){A(el,'o',[[t0,0],[t0+.2,1,'lin']]);A(el,'x',[[t0,dx],[t0+.75,0,'expo']]);A(el,'y',[[t0,90],[t0+.75,0,'expo']]);A(el,'r',[[t0,r0],[t0+.9,r1,'back']])}
function ring(el,t0,col='#B6F07A'){el=$(el);FN.push(t=>{const p=E.out(cl((t-t0)/.35));el.style.boxShadow=p>0?`0 0 0 ${7*p}px ${col},0 40px 80px -36px rgba(14,18,13,.55)`:''})}
function count(el,a,b,t0,t1){el=$(el);FN.push(t=>{const p=E.out(cl((t-t0)/(t1-t0)));el.textContent=Math.round(a+(b-a)*p)})}
function typeV(el,str,t0,cps=13){el=$(el);FN.push(t=>{const n=Math.max(0,Math.min(str.length,Math.floor((t-t0)*cps)+1));el.textContent=t<t0?'':str.slice(0,n)})}
function splitHL(h){h.querySelectorAll('.ln').forEach(ln=>{const toks=ln.innerHTML.match(/<em[^>]*>.*?<\/em>\S*|\S+/g);ln.innerHTML=toks.map(k=>`<span class="m"><span class="w">${k}</span></span>`).join(' ')})}
function head(fr,t1,t2){const h=fr.querySelector('.hl');splitHL(h);h.querySelectorAll('.ln').forEach((ln,li)=>ln.querySelectorAll('.w').forEach((w,i)=>{const s=(li?t2:t1)+i*.065;A(w,'y',[[s,140],[s+.8,0,'expo']])}))}
function chap(fr,t0){const c=fr.querySelector('.chap');A(c,'o',[[t0,0],[t0+.2,1,'lin']]);A(c,'x',[[t0,-40],[t0+.7,0,'expo']])}
const F=n=>document.getElementById('f'+n);
const Q=(n,s)=>[...F(n).querySelectorAll(s)];

/* SFX cue list (read by mix script) */
const SFX=[];const sfx=(name,t,db=-16)=>SFX.push([name,+t.toFixed(3),db]);

function buildAnim(){
 document.querySelectorAll('.fr').forEach(f=>f.querySelectorAll('.win,.lose').forEach(e=>e.classList.remove('win','lose')));
 /* frame starts: just before each sentence */
 const S=[0,
  cue('this one ran')-.18, cue('and that matters')-.15, cue('so i pulled')-.12, cue('most were dead')-.15,
  cue('and all nine')-.12];
 S.push(cue('one',S[5]+1)-.12);S.push(cue('two',S[6]+1)-.1);S.push(cue('three',S[7]+1)-.1);S.push(cue('so we took')-.12);S.push(cue('want yours')-.12);
 S.unshift(null);                       // 1-based
 const N=11;
 for(let n=1;n<=N;n++){
  const fr=F(n),a=S[n],b=n<N?S[n+1]:DUR+1;
  const fade=(n===2);
  FN.push(t=>{fr.style.display=(t>=a&&t<b+.75)?'block':'none'});
  fr.style.zIndex=n;
  if(n>1){
   if(fade){A(fr,'o',[[a,0],[a+.28,1,'lin']])}
   else{A(fr,'y',[[a,1920],[a+.62,0,'expo']]);sfx('whoosh',a-.05,-19)}
  }
  if(n<N&&n!==1){A(fr,'y',[[b,0],[b+.62,-380,'expo']])}
  A(fr,'s',[[a,1],[b+.7,1.028,'lin']]);
  const bl=fr.querySelectorAll('.blob');A(bl[0],'x',[[a,0],[b+.7,70,'lin']]);A(bl[1],'x',[[a,0],[b+.7,-60,'lin']]);
 }
 const [_,S1,S2,S3,S4,S5,S6,S7,S8,S9,S10,S11]=S;

 /* F1 hook */
 chap(F(1),.05);head(F(1),.12,cue('guess')-.05);
 const c1=Q(1,'.ad');slideIn(c1[0],.35,-140,-10,-2);slideIn(c1[1],.55,140,10,2);sfx('pop',.4,-17);sfx('pop',.6,-17);
 const l1=Q(1,'.lt');pop(l1[0],.85);pop(l1[1],1.0);sfx('pop',.9,-20);sfx('pop',1.05,-20);
 rise(Q(1,'.big')[0],cue('actually'));

 /* F2 answer (crossfade, cards stay put) */
 chap(F(2),S2+.05);head(F(2),S2+.1,cue('this one',S2+1)-.05);
 const c2=Q(2,'.ad');A(c2[0],'r',[[0,-2]]);A(c2[1],'r',[[0,2]]);
 const tA=cue('hundred'),tB=cue('switched');
 ring(c2[0],tA);sfx('ding',tA,-17);
 rise('#dA',cue('ran')-.05);count('#cnt',0,112,cue('ran'),cue('days')+.1);sfx('ticks',cue('ran'),-20);
 A(c2[1],'g',[[tB,0],[tB+.35,.9,'out']]);A(c2[1],'s',[[tB,1],[tB+.35,.97,'out']]);
 const st=Q(2,'.stamp')[0];A(st,'o',[[tB+.05,0],[tB+.12,1,'lin']]);A(st,'s',[[tB+.05,2.2],[tB+.33,1,'in']]);A(st,'r',[[tB+.05,-8]]);sfx('thud',tB+.33,-12);
 rise('#dB',cue('six',S2)-.05);

 /* F3 why it matters */
 chap(F(3),S3+.1);head(F(3),S3+.12,cue('ads that make')-.05);
 const am=Q(3,'.amc')[0];rise(am,S3+.4,140,.8);
 const rows=Q(3,'.amr');rise(rows[0],S3+.6,40);rise(rows[1],S3+.75,40);
 const pills=Q(3,'.mpill');pop(pills[0],cue('keep paying'),.6);sfx('pop',cue('keep paying'),-17);
 pop(pills[1],cue('money',S3)-.1,.6);sfx('pop',cue('money',S3)-.1,-17);
 const tg=Q(3,'.tg')[1];const tOff=cue('money',S3)-.1;FN.push(t=>tg.classList.toggle('on',t<tOff+.1));sfx('click',tOff+.1,-14);
 const ch3=Q(3,'.chip')[0];rise(ch3,cue('money',S3)+.3,60);sfx('whoosh',cue('money',S3)+.25,-24);

 /* F4 research */
 chap(F(4),S4+.1);head(F(4),S4+.12,cue('uk')-.05);
 const wn=Q(4,'.wnd')[0];A(wn,'o',[[S4+.3,0],[S4+.5,1,'lin']]);A(wn,'y',[[S4+.3,220],[S4+1.0,0,'expo']]);A(wn,'s',[[S4+.3,.94],[S4+1.0,1,'expo']]);
 typeV('#sq','jewellery',S4+.75,16);sfx('typing',S4+.75,-18);
 const res=Q(4,'.res')[0];pop(res,cue('forty-eight'),.5);sfx('pop',cue('forty-eight'),-15);
 Q(4,'.alc').forEach((c,i)=>{rise(c,S4+1.15+i*.09,50,.6);});

 /* F5 only 9 */
 chap(F(5),S5+.1);head(F(5),S5+.12,S5+.4);
 const cells=Q(5,'.wc');const tDead=cue('dead'),tNine=cue('nine',S5);
 let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
 cells.forEach((c,i)=>{const d=S5+.35+(i%8)*.03+Math.floor(i/8)*.05;A(c,'o',[[d,0],[d+.15,1,'lin']]);A(c,'s',[[d,.5],[d+.45,1,'back']]);
  const img=c.querySelector('img'),lb=c.querySelector('.lb');
  if(c.classList.contains('x')){c.classList.remove('x');const td=tDead+R()*1.3;
   FN.push(t=>c.classList.toggle('x',t>=td));A(img,'g',[[td,0],[td+.3,1,'out']]);A(img,'o',[[td,1],[td+.3,.55,'out']]);A(lb,'o',[[td,0],[td+.15,1,'lin']])}
  else{c.classList.remove('w');FN.push(t=>c.classList.toggle('w',t>=tNine));A(lb,'o',[[tNine,0],[tNine+.15,1,'lin']]);A(c,'s',[[tNine,1],[tNine+.18,1.22,'out'],[tNine+.6,1,'back']])}});
 sfx('ticks',tDead,-21);sfx('ding',tNine,-14);
 const lg=Q(5,'.leg');rise(lg[0],tDead+.9,40);rise(lg[1],tNine+.25,40);

 /* F6 the 3 things */
 chap(F(6),S6+.1);head(F(6),S6+.12,cue('the same')-.05);
 const t3=cue('three',S6);Q(6,'.tr').forEach((r,i)=>{const d=t3-.05+i*.22;A(r,'o',[[d,0],[d+.2,1,'lin']]);A(r,'x',[[d,420],[d+.7,0,'expo']]);sfx('pop',d+.05,-17)});

 /* F7–F9: ✕ vs ✓ */
 const cmp=(n,S,cx,cy,zoom)=>{
  chap(F(n),S+.08);head(F(n),S+.12,S+.4);
  const cs=Q(n,'.ad'),vd=Q(n,'.vd');
  slideIn(cs[0],S+.35,-140,-9,-2);slideIn(cs[1],S+.5,140,9,2);sfx('pop',S+.4,-19);sfx('pop',S+.55,-19);
  A(cs[0],'g',[[cx,0],[cx+.35,.85,'out']]);A(cs[0],'s',[[cx,1],[cx+.35,.95,'out']]);
  rise(vd[0],cx,60,.6);sfx('marker',cx,-20);
  ring(cs[1],cy);A(cs[1],'s',[[cy,1],[cy+.2,1.05,'out'],[cy+.6,1.03,'back']]);
  rise(vd[1],cy,60,.6);sfx('ding',cy,-15);
  if(zoom){const im=cs[1].querySelector('.im img');A(im,'s',[[cy,1.15],[cy+1.4,1.45,'inout']])}
 };
 cmp(7,S7,cue('products'),cue('faces'));
 cmp(8,S8,cue('discount gets'),cue('a moment you'));
 cmp(9,S9,cue('far'),cue('close up looks'),true);

 /* F10 the fix */
 chap(F(10),S10+.08);head(F(10),S10+.12,cue('six-day')-.05);
 const c10=Q(10,'.ad');rise(c10[0],S10+.3,100,.7,-3);rise(Q(10,'.big')[0],S10+.4,20);
 pop(Q(10,'.arw')[0],cue('and rebuilt')-.1,.3);
 const tR=cue('rebuilt',S10);A(c10[1],'o',[[tR,0],[tR+.15,1,'lin']]);A(c10[1],'s',[[tR,.7],[tR+.55,1,'back']]);A(c10[1],'r',[[tR,8],[tR+.55,1.5,'back']]);ring(c10[1],tR+.2);sfx('whoosh',tR-.05,-18);
 const tW=cue('with all');Q(10,'.ck').forEach((c,i)=>{pop(c,tW+i*.2,.5);sfx('ding',tW+i*.2,-19)});

 /* F11 CTA */
 chap(F(11),S11+.08);head(F(11),S11+.12,cue('rebuilt',S11)-.05);
 const bg=Q(11,'.big'),cc=Q(11,'.ccard');
 rise(bg[0],S11+.35,20);rise(cc[0],S11+.4,60);
 const tC=cue('comment');typeV('#ctx','REBUILD',tC+.1,11);sfx('typing',tC+.1,-16);
 const car=$('#car');FN.push(t=>car.style.opacity=(Math.floor(t*2.4)%2)?0:1);
 const pst=Q(11,'.pst')[0];A(pst,'s',[[tC+.85,1],[tC+.95,.85,'out'],[tC+1.15,1,'back']]);sfx('click',tC+.9,-14);
 rise(bg[1],cue('send')-.25,20);rise(cc[1],cue('send')-.2,60);sfx('ding',cue('send')-.1,-15);
 rise(cc[2],cue('sheet')-.1,60);sfx('pop',cue('sheet'),-17);

 if(location.search.includes('ig'))document.getElementById('ig').style.display='block';
 window.render=render;window.DUR=DUR;window.SFX=SFX;window.SCUE=S;window.isReady=()=>true;
 render(0);
 if(new URLSearchParams(location.search).has('play')){const t0=performance.now();const loop=now=>{render(((now-t0)/1000)%DUR);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
}
