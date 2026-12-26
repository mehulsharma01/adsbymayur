/* Ridge ad-to-page reel. Helpers come from example/anim.js; every beat is keyed to the voice. */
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
function draw(id,t0,t1){const p=$(id),L=p.getTotalLength();p.style.strokeDasharray=L;FN.push(t=>{p.style.strokeDashoffset=L*(1-E.inout(cl((t-t0)/(t1-t0))))})}
function ringIn(id,t0,t1){A(id,'o',[[t0,0],[t0+.1,1,'lin']].concat(t1?[[t1,1],[t1+.12,0,'lin']]:[]));A(id,'s',[[t0,1.35],[t0+.35,1,'back']])}

function buildAnim(){
 const S=[null,0,cue('this is ridge')-.12,cue('and if you')-.12,cue('look at')-.12,cue('so six')-.12,cue('like this one')-.12,cue('one the headline')-.12,cue('two it')-.12,cue('three one')-.12,cue('so tonight')-.12,cue('comment')-.14];
 const N=11;
 for(let n=1;n<=N;n++){const fr=F(n),a=S[n],b=n<N?S[n+1]:DUR+1;
  FN.push(t=>{fr.style.display=(t>=a&&t<b+.65)?'block':'none'});fr.style.zIndex=n;
  if(n>1){A(fr,'y',[[a,1920],[a+.62,0,'expo']]);sfx('whoosh',a-.05,-19)}
  if(n<N)A(fr,'y',[[b,0],[b+.62,-380,'expo']]);
  A(fr,'s',[[a,1],[b+.7,1.025,'lin']]);
  const bl=fr.querySelectorAll('.blob');A(bl[0],'x',[[a,0],[b+.7,70,'lin']]);A(bl[1],'x',[[a,0],[b+.7,-60,'lin']]);
  if(n>1)chap(fr,a+.08)}
 const [_,S1,S2,S3,S4,S5,S6,S7,S8,S9,S10,S11]=S;

 /* 1 hook: the wall of products runs, the real homepage waits, zero ads land on it */
 head(F(1),-.55,cue('not one')-.1);
 Q(1,'.col').forEach((c,i)=>A(c,'y',i%2?[[0,-1500],[S2+.7,-300,'lin']]:[[0,-200],[S2+.7,-1400,'lin']]));
 A('#h1p','y',[[0,120],[.7,0,'expo']]);A('#h1p','r',[[0,-7],[.9,-3,'back']]);
 const t0=cue('homepage')-.05;A('#zero','o',[[t0,0],[t0+.08,1,'lin']]);A('#zero','s',[[t0,2.4],[t0+.24,.92,'in'],[t0+.5,1,'back']]);A('#zero','r',[[t0,14],[t0+.4,8,'back']]);sfx('thud',t0+.22,-12);
 A('#h1p','x',[[t0+.2,0],[t0+.26,-16,'out'],[t0+.5,0,'back']]);
 A(Q(1,'#wall')[0],'o',[[t0+.15,.8],[t0+.5,.25,'out']]);

 /* 2 brand */
 head(F(2),S2+.1,cue('they sell')-.08);
 pop('#w1',S2+.2,.8);const wi=$('#w1 img');A(wi,'s',[[S2,1.25],[S3+.7,1.0,'out']]);
 rise('#d2',S2+.55,90);$('#n2').textContent='';FN.push(t=>{$('#n2').textContent=Math.round(3482*E.out(cl((t-S2-.55)/.9))).toLocaleString('en-US')});sfx('ticks',S2+.6,-21);

 /* 3 clicks, no sales */
 head(F(3),cue('get clicks')-.35,cue('no sales')-.08);
 rise('#s1',S3+.2,120);draw('#pa',cue('clicks')-.1,cue('clicks')+.6);
 rise('#s2',cue('but no')-.15,120);draw('#pb',cue('sales',S3)-.1,cue('sales',S3)+.6);sfx('thud',cue('sales',S3)+.1,-15);

 /* 4 homepage: the phone scrolls to each door as it's named */
 head(F(4),S4+.1,cue('wallets',S4)-.1);A('#p4','r',[[S4,-6],[S4+.8,-1.5,'back']]);
 const w4=['wallets','power banks','luggage','rings'].map(w=>cue(w,S4)-.04),y4=[-430,-640,-850,-1060].map((v,i)=>v);
 const pg=$('#p4 .pg');A(pg,'y',[[w4[0]-.4,0],[w4[0]+.05,y4[0],'inout'],[w4[1]-.15,y4[0]],[w4[1]+.15,y4[1],'inout'],[w4[2]-.15,y4[1]],[w4[2]+.15,y4[2],'inout'],[w4[3]-.15,y4[2]],[w4[3]+.15,y4[3],'inout']]);
 Q(4,'.v4').forEach((v,i)=>{pop(v,w4[i],.6);sfx('pop',w4[i],-17);ringIn('#r4'+i,w4[i]+.02)});
 const tf=cue('now you',S4);A(pg,'y',[[tf,y4[3]],[tf+.55,-300,'inout'],[tf+1.0,-900,'inout'],[tf+1.4,-500,'inout']]);
 pop('#v4x',cue('go find')-.05,.6);sfx('marker',cue('go find'),-19);

 /* 5 six in ten */
 head(F(5),S5+.1,cue('dedicated')-.1);
 const m=Q(5,'.mini'),t6=cue('six in ten');
 m.forEach((e,i)=>{pop(e,S5+.2+i*.04,.7);if(i<6){const tt=cue('dedicated')-.1+i*.09,im=e.querySelector('img');FN.push(t=>e.classList.toggle('g',t>=tt));A(im,'o',[[tt,0],[tt+.1,1,'lin']]);A(e,'y',[[tt,0],[tt+.12,-22,'out'],[tt+.45,0,'back']]);sfx('pop',tt,-20)}});
 rise(Q(5,'.src')[0],cue('page',S5)-.1,40);

 /* 6 the ad */
 head(F(6),S6+.1,S6+.45);
 slideIn('#a6',S6+.2,0,-5,-1.5);
 const ty=(id,ph,ph2)=>{const e=$(id),s=e.textContent,a=cue(ph,S6),b=cue(ph2,S6,true);FN.push(t=>{const n=Math.round(s.length*cl((t-a)/(b-a)));e.innerHTML=s.slice(0,n)+'<span style="opacity:0">'+s.slice(n)+'</span>';if(id==='#q2')e.style.background=n>=s.length?'#B6F07A':'transparent'})};
 ty('#q1','your carry-on','small');ty('#q2',"it's full",'air');
 const im6=Q(6,'.im img')[0];A(im6,'s',[[S6,1],[S7,1.14,'lin']]);
 const tw=cue('now watch');A('#c6','o',[[tw-.2,0],[tw,1,'lin']]);A('#c6','x',[[tw-.2,160],[tw+.25,0,'expo']]);A('#c6','y',[[tw-.2,160],[tw+.25,0,'expo']]);A('#c6','s',[[tw+.4,1],[tw+.5,.7,'out'],[tw+.75,1,'back']]);A('#b6','s',[[tw+.42,1],[tw+.5,.9,'out'],[tw+.75,1.08,'back']]);sfx('click',tw+.47,-13);
 A('#a6','s',[[tw+.5,1],[tw+.6,.985,'out'],[tw+.85,1,'back']]);

 /* 7 headline match */
 head(F(7),S7+.1,cue('headline',S7)-.05);A('#p7','r',[[S7,7],[S7+.9,1.5,'back']]);A('#p7','y',[[S7+.1,260],[S7+.95,0,'expo']]);
 pop('#q7a',cue('headline',S7),.7);sfx('pop',cue('headline',S7),-17);pop('#ar7',cue('finishes'),.3);
 const tp=cue('pack smarter');pop('#q7b',tp,.7);ringIn('#r7',tp);sfx('ding',tp,-15);
 A('#p7','s',[[tp-.1,1],[tp+.35,1.04,'out']]);

 /* 8 three photos */
 head(F(8),S8+.1,cue('three photos')-.08);
 const c8=Q(8,'.t8'),l8=Q(8,'.c8'),k8=['pack','pump','close'].map(w=>cue(w,S8)-.05);
 c8.forEach((c,i)=>{const d=S8+.2+i*.16,x=i%2?1:-1;slideIn(c,d,x*300,x*10,x*2);A(c,'s',[[k8[i],1],[k8[i]+.14,1.07,'out'],[k8[i]+.45,1.02,'back']]);A(c.querySelector('img'),'s',[[S8,1.12],[S9+.7,1.0,'lin']]);pop(l8[i],k8[i],.5);sfx('shutter',k8[i],-19)});

 /* 9 one product, one price, one button */
 head(F(9),S9+.1,cue('one price')-.35);A('#p9','r',[[S9,-6],[S9+.8,-1.5,'back']]);
 const K=440/390*1.3,p9=$('#p9 .pg');A(p9,'y',[[S9+.05,-1300],[S9+.75,-(2282*K),'expo']]);
 [['one product','#r9a'],['one price','#r9b'],['one button','#r9c']].forEach(([w,r],i)=>{const t=cue(w,S9)-.04;ringIn(r,t,i<2?cue(['one price','one button'][i],S9)-.06:0);pop(Q(9,'.v9')[i],t,.6);sfx(i==2?'ding':'pop',t,-16)});

 /* 10 the test */
 head(F(10),S10+.1,cue('own ad')-.1);
 [cue('tap your'),cue('if the first'),cue('fix that')].forEach((d,i)=>{const r=Q(10,'.t10')[i];A(r,'o',[[d,0],[d+.15,1,'lin']]);A(r,'x',[[d,420],[d+.65,0,'expo']]);if(i==2)A(r,'s',[[d+.5,1],[d+.65,1.04,'out'],[d+.95,1,'back']]);sfx(i==2?'ding':'pop',d+.05,-16)});

 /* 11 call to action */
 head(F(11),S11+.1,cue('checklist')-.5);
 const bg=Q(11,'.big'),cc=Q(11,'.ccard'),tC=cue('page and')-.1;
 rise(bg[0],S11+.2,20);rise(cc[0],S11+.25,60);typeV('#ctx','PAGE',tC,11);sfx('typing',tC,-17);
 const car=$('#car');FN.push(t=>car.style.opacity=(Math.floor(t*2.4)%2)?0:1);
 const ps=Q(11,'.pst')[0];A(ps,'s',[[tC+.5,1],[tC+.6,.8,'out'],[tC+.8,1,'back']]);sfx('click',tC+.56,-14);
 const tS=cue("i'll send");rise(bg[1],tS,20);rise(cc[1],tS+.05,80);sfx('like',tS+.1,-17);
 Q(11,'.s11').forEach((r,i)=>{const d=tS+.3+i*.2;A(r,'o',[[d,0],[d+.15,1,'lin']]);A(r,'x',[[d,60],[d+.45,0,'expo']])});

 window.render=render;window.DUR=DUR;window.SFX=SFX;window.SCUE=S;window.isReady=()=>true;render(0);
}
