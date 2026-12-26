/* One-take endless zoom. The camera depth z says where we are: -1 board, 0..4 the shots. Every level sits inside the one before it. */
const K=.055,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,X=p=>p>=1?1:1-Math.pow(2,-10*p),BK=p=>{const c=1.1;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
const q=s=>document.querySelector(s),N=V.clips.length,cv=q('#cv'),BT=[[60,480,452,804],[540,480,230,392],[790,480,230,392],[540,892,230,392],[790,892,230,392]];
let h=`<div class="lv" id="bd"><h1>${V.board.head}</h1>`+BT.map((b,i)=>i?`<div class="tl" style="left:${b[0]}px;top:${b[1]}px;width:${b[2]}px;height:${b[3]}px"><img id="t${i}"></div>`:'').join('')+`<div id="sd">${V.board.send}</div></div>`;
for(let i=0;i<N;i++)h+=`<div class="lv" id="l${i}"><img id="i${i}"></div>`;h+=`<div class="lv" id="ov" style="pointer-events:none"></div>`;cv.innerHTML=h;
const add=(p,c,s,x='')=>{const e=document.createElement('div');e.className=c;e.style.cssText=s;e.innerHTML=x;p.appendChild(e);return e};
const RG=V.rings.map(r=>[r,add(q('#l'+r[0]),'rg',`left:${r[2]}px;top:${r[3]}px`)]);
const TG=V.tags.map(r=>[r,add(q('#l4'),'tg',`left:${r[1]}px;top:${r[2]}px`,r[3])]);
const NM=BT.map((b,i)=>add(q('#ov'),'nm',`left:${b[0]+12}px;top:${b[1]+b[3]-64}px`,`${i+1}&nbsp; ${V.board.names[i]}`));
const DM=add(q('#ov'),'dm','','?');
const ST=V.straps.map(s=>[s,add(s[0]==='b'?q('#ov'):q('#l'+s[0]),'st '+s[5],`top:${s[3]}px`,'<i></i><span>'+s[6].replace('<b>','</span><b>'))]);
/* camera */
function cam(t){const[a,b]=V.back,[c,d]=V.loop;if(t>=c)return -1+ez(cl((t-c)/(d-c)));if(t>=a)return 4-5*ez(cl((t-a)/(b-a)));let z=0;V.dives.forEach(([x,y],i)=>{if(t>=x)z=i+ez(cl((t-x)/(y-x)))});return z}
/* rectangle of level i+1 inside level i */
const rect=i=>i<0?[BT[0][0],BT[0][1],BT[0][2]/1080]:[V.clips[i].portal[0]-540*K,V.clips[i].portal[1]-960*K,K];
function frameOf(i,t){const S=V.play[i],n=V.clips[i].n;if(t>=V.back[1]-.3){const u=(t-V.back[1])*.45+(i?i*.17:1);let p=u%2;p=p>1?2-p:p;if(t>=V.loop[0]-1&&i===0){const g=cl((t-V.loop[0]+1)/1);p=p+(1-p)*g}return 1+Math.round(p*(n-1))}
 let p=S[0][2];for(const s of S)if(t>=s[0])p=s[2]+(s[3]-s[2])*cl((t-s[0])/(s[1]-s[0]));return 1+Math.round(p*(n-1))}
const src=(i,f)=>`v/${i+1}/${String(f).padStart(3,'0')}.jpg`;
async function put(e,s){if(e.dataset.s===s)return;e.dataset.s=s;e.src=s;await e.decode()}
async function render(t){
 const z=cam(t),i=Math.min(N-2,Math.floor(z+1e-9)),p=z-i,job=[];
 const lv=k=>k<0?q('#bd'):q('#l'+k);for(let k=-1;k<N;k++)lv(k).style.display='none';
 const[rx,ry,k]=rect(i),s=Math.pow(k,-p),fx=rx/(1-k),fy=ry/(1-k),P=lv(i),C=lv(i+1);
 P.style.display='block';P.style.transform=`translate(${fx-s*fx}px,${fy-s*fy}px) scale(${s})`;P.style.webkitMaskImage='none';P.style.opacity=1;P.style.borderRadius=0;
 if(p>1e-4||i<0){C.style.display='block';C.style.transform=`translate(${fx+s*(rx-fx)}px,${fy+s*(ry-fy)}px) scale(${s*k})`;
  if(i<0){C.style.opacity=1;C.style.webkitMaskImage='none';C.style.borderRadius=62*(1-p)+'px'}
  else{C.style.borderRadius=0;C.style.opacity=cl((p-.1)/.28);const R=540+cl((p-.45)/.3)*900,f=20*(1-cl((p-.84)/.15)),M=p>.995?'none':`radial-gradient(circle,#000 ${R*.7}px,transparent ${R}px),linear-gradient(90deg,transparent,#000 ${f}%,#000 ${100-f}%,transparent),linear-gradient(transparent,#000 ${f*.7}%,#000 ${100-f*.7}%,transparent)`;C.style.webkitMaskImage=M;C.style.webkitMaskComposite='source-in'}}
 for(const e of[i,i+1])if(e>=0)job.push(put(q('#i'+e),src(e,frameOf(e,t))));
 const bd=i<0;if(bd)for(let j=1;j<N;j++)job.push(put(q('#t'+j),src(j,frameOf(j,t))));
 /* straps: pulled through the frame along their own angle */
 ST.forEach(([d,e],n)=>{let a=X(cl((t-d[1])/.42)),b=cl((t-d[2])/.26);b=b*b*b;let on=t>=d[1]&&b<1;
  if(d[0]===0&&t>V.back[0]){on=n===0&&t>=V.loop[0];a=1;b=0}
  const dir=d[4]<0?1:-1;e.style.display=on?'flex':'none';e.style.transform=`rotate(${d[4]}deg) translateX(${dir*((1-a)*1700-b*1700)}px)`});
 RG.forEach(([r,e])=>{const u=t-r[1],on=u>0&&t<V.back[0];e.style.display=on?'block':'none';e.style.transform=`scale(${BK(cl(u/.35))*(1+.07*Math.sin(u*7))})`;e.style.opacity=cl(u/.1);if(on){const T=TK[r[0]],n=V.clips[r[0]].n,o=T[Math.max(0,T.length-1-(n-frameOf(r[0],t)))];e.style.left=o[0]+'px';e.style.top=o[1]+'px'}});
 TG.forEach(([r,e])=>{const u=t-r[0];e.style.display=u>0&&t<V.back[1]?'block':'none';e.style.transform=`scale(${BK(cl(u/.3))})`});
 /* board */
 const ov=q('#ov');ov.style.display=bd?'block':'none';if(bd){ov.style.transform=P.style.transform;
  NM.forEach((e,j)=>{const u=cl((t-V.back[1]-.05-j*.13)/.3);e.style.opacity=cl(u*3)*(1-cl((t-V.loop[0])/.2));e.style.transform=`translateY(${(1-X(u))*26}px)`});
  const w=(t-23.45)/.32,j=w>=0&&t<25.05?1+Math.floor(w)%4:-1;DM.style.display=j>0?'grid':'none';if(j>0){const b=BT[j];DM.style.left=b[0]+'px';DM.style.top=b[1]+'px';DM.style.width=b[2]+'px';DM.style.height=b[3]+'px'}
  const v=X(cl((t-25.9)/.4));q('#sd').style.opacity=v;q('#sd').style.transform=`translateY(${(1-v)*30}px)`}
 await Promise.all(job)}
window.render=render;window.DUR=V.dur;window.cam=cam;
window.addEventListener('load',async()=>{await document.fonts.ready;await document.fonts.load('800 40px "Plus Jakarta Sans"');await document.fonts.load('500 40px "Plus Jakarta Sans"');await render(0);window.OK=1});
