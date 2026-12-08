/* Sneaker drop reel: no voice, no text. 120 bpm grid, every cut on a beat or 8th note.
   Product first (light stage, then cobalt close-up cards), then the photoshoot full-bleed,
   a fast recap of the shoot, and a hold on the on-feet close-up. */
const BPM=120,BL=60/BPM,H=BL/2;
const E={out:p=>1-Math.pow(1-p,3),expo:p=>p>=1?1:1-Math.pow(2,-10*p),inout:p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,lin:p=>p};
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

/* [image, kind, width px, enter, length in seconds] */
const P=[
 ['p-hero','stage',1180,'zoom',BL],
 ['p-side1','stage',1320,'right',BL],
 ['p-side2','stage',1320,'left',BL],
 ['p-top','stage',1500,'down',BL],
 ['p-back','stage',1300,'zoom',BL],
 ['p-toe','cobalt',880,'tiltL',H],
 ['p-eyelet','cobalt',880,'tiltR',H],
 ['p-heel','cobalt',880,'tiltL',H],
 ['p-sole','cobalt',880,'tiltR',H],
 ['p-hero','stage',1180,'punch',BL],
 /* the shoot */
 ['s4','full',0,'push',2*BL],
 ['s2','full',0,'left',2*BL],
 ['s3','full',0,'push',2*BL],
 ['s1','full',0,'right',2*BL],
 ['s5','full',0,'up',2*BL],
 /* recap on 8ths */
 ['s1','full',0,'cut',H],['s2','full',0,'cut',H],['s4','full',0,'cut',H],['s5','full',0,'cut',H],
 /* hold */
 ['s3','full',0,'end',3.5*BL],
];
const STAGE={'p-hero':'#ECEBF0','p-side1':'#EDEDEF','p-side2':'#EBEBED','p-top':'#ECECEE','p-back':'#EAEAED'};
let t=0;const SHOTS=P.map(([src,kind,w,enter,d])=>{const s={src,kind,w,enter,a:t,b:t+d};t+=d;return s});
const DUR=+t.toFixed(3);
const PHOTO_START=SHOTS.find(s=>s.kind==='full').a;

const cv=document.getElementById('cv'),flash=document.getElementById('flash');
let pending=0;
SHOTS.forEach((s,i)=>{
 const el=document.createElement('div');el.className='sh '+s.kind;if(s.kind==='stage')el.style.background=STAGE[s.src];el.style.zIndex=i+1;
 const mv=document.createElement('div');mv.className='mv';
 const im=new Image();pending++;im.onload=im.onerror=()=>pending--;im.src='img/'+s.src+'.jpg';
 if(s.kind!=='full')im.style.width=s.w+'px';
 mv.appendChild(im);el.appendChild(mv);cv.appendChild(el);s.el=el;s.mv=mv;s.im=im;
});

function shotXform(s,t){
 const u=t-s.a,L=s.b-s.a,e=E.expo(cl(u/0.32)),drift=u/L;
 let x=0,y=0,sc=1,r=0;
 switch(s.enter){
  case 'zoom': sc=1.22-0.22*e+0.04*drift;break;
  case 'punch':sc=1.3-0.3*e+0.06*E.inout(cl(drift));break;
  case 'right':x=260*(1-e);sc=1.02+0.04*drift;break;
  case 'left': x=-260*(1-e);sc=1.02+0.04*drift;break;
  case 'down': y=-240*(1-e);sc=1+0.05*drift;break;
  case 'up':   y=260*(1-e);sc=1.04+0.04*drift;break;
  case 'tiltL':r=-7*(1-e)-1.5;sc=1.1-0.1*e+0.03*drift;y=120*(1-e);break;
  case 'tiltR':r=7*(1-e)+1.5;sc=1.1-0.1*e+0.03*drift;y=120*(1-e);break;
  case 'push': sc=1.16-0.12*e+0.05*drift;break;
  case 'cut':  sc=1.12-0.06*e;break;
  case 'end':  sc=1.14-0.1*e+0.1*E.inout(cl(drift));break;
 }
 return {x,y,sc,r};
}

/* downbeat punch on the whole frame */
function beatPunch(t){const n=Math.floor(t/BL+1e-6),bt=n*BL,k=Math.exp(-(t-bt)/0.11);return 1+(n%4===0?0.012:0.006)*k}

function render(t){
 let cur=null;
 for(const s of SHOTS){const on=t>=s.a&&t<s.b||(s===SHOTS[SHOTS.length-1]&&t>=s.a);s.el.style.display=on?'block':'none';if(on)cur=s}
 if(!cur)return;
 const {x,y,sc,r}=shotXform(cur,t);const bp=beatPunch(t);
 if(cur.kind==='full')cur.mv.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${sc*bp})`;
 else cur.mv.style.transform=`translate(-50%,-50%) translate(${x}px,${y}px) rotate(${r}deg) scale(${sc*bp})`;
 /* white flash into the shoot and into the recap */
 const fl=[PHOTO_START,SHOTS[15].a].map(a=>t>=a?Math.max(0,1-(t-a)/0.18):0);
 flash.style.opacity=Math.max(...fl)*0.85;
}

/* sound cues (voice-free mix): whoosh into the shoot, pop on close-ups, shutter on shoot cuts */
const SFX=[];const sfx=(n,t,db)=>SFX.push([n,+t.toFixed(3),db]);
SHOTS.forEach((s,i)=>{
 if(s.kind==='cobalt')sfx('pop',s.a,-21);
 if(s.kind==='full')sfx('shutter',s.a,i>=15?-22:-19);
 if(s.kind==='stage'&&i>0)sfx('click',s.a,-24);
});
sfx('whoosh',PHOTO_START-0.18,-20);sfx('whoosh',SHOTS[15].a-0.15,-23);

window.render=render;window.DUR=DUR;window.SFX=SFX;window.CUTS=SHOTS.map(s=>+s.a.toFixed(3));window.BPM=BPM;
window.isReady=()=>pending===0;
render(0);
if(new URLSearchParams(location.search).has('play')){const t0=performance.now();const loop=n=>{render(((n-t0)/1000)%DUR);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
