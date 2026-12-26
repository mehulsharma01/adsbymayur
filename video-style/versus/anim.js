/* "X vs Y ads" reel: wall of real ads, fast side-by-side pairs, comment card. Timing comes from timing.js. */
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),X=p=>p>=1?1:1-Math.pow(2,-10*p),BK=p=>{const c=1.3;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
const IC={tag:'<svg viewBox="0 0 24 24"><path d="M3 4v7l10 10 8-8L11 3H4a1 1 0 0 0-1 1z"/><circle cx="8" cy="8" r="1.4"/></svg>',bulb:'<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.6c.5.5.8 1.2.8 1.9h6c0-.7.3-1.4.8-1.9A6 6 0 0 0 12 3z"/></svg>'};
const im=(n,f)=>`img/${n}${f?'_01':''}.jpg`,P=V.pairs,cv=document.getElementById('cv');
const vid={};P.forEach(p=>[p.a,p.b].forEach(s=>{if(s[4])vid[s[0]]=[...Array(s[4])].map((_,i)=>{const e=new Image();e.src=`img/${s[0]}_${String(i+1).padStart(2,'0')}.jpg`;return e})}));
const pic=n=>`<img data-v="${vid[n]?n:''}" src="${im(n,vid[n])}">`;
const tag=(s,c,n)=>`<div class="tg ${c}">${IC[s.icon]}${s.word} <span>· ${n}</span></div>`;
let h=`<div class="sc sky" id="s0"><i class="bd"></i>`;
const W=[P[0].a,P[0].b,P[1].a,P[1].b,P[2].a,P[2].b,P[3].a,P[3].b,P[4].a,P[4].b,P[5].a,P[5].b];
W.forEach((s,i)=>h+=`<div class="tl" style="left:${46+i%4*252}px;top:${109+(i>>2)*436}px">${pic(s[0])}<div class="ic ${i%2?'b':''}">${IC[i%2?V.B.icon:V.A.icon]}</div></div>`);
h+=`<div class="ttl">${V.title}<div class="tags">${tag(V.A,'k',V.A.note)}${tag(V.B,'l',V.B.note)}</div></div><div class="pill"><p>${V.pill}</p></div><div class="sr" style="top:1655px;color:#0b3a7a">${V.src}</div></div>`;
P.forEach((p,k)=>{const side=(s,x,S,c,l)=>`<div class="sd">${tag(S,c,s[1]).replace('class="tg',`style="left:${x}px" class="tg`)}<div class="cd" style="left:${x}px">${pic(s[0])}<u class="${s[4]?'v':''}">${s[4]?'VIDEO':'IMAGE AD'}</u>${s[4]?'<s></s>':''}</div><div class="lb ${l}" style="left:${x}px"><b>${s[2]}</b><i>${s[3]}</i></div></div>`;
 h+=`<div class="sc dk" id="s${k+1}"><div class="bg">${`<img src="${im(p.a[0],p.a[4])}"><img src="${im(p.b[0],p.b[4])}">`}</div><div class="sh"></div><div class="cp">${p.chip}</div><div class="no">0${k+1}</div><div class="hd"><div>${p.t} <em>${p.i}</em></div></div>${side(p.a,60,V.A,'w','l1')}${side(p.b,560,V.B,'l','l2')}</div>`});
h+=`<div class="sc sky" id="s7"><i class="bd"></i><div class="eh"><div>${V.end[0]}</div><em>${V.end[1]}</em></div>`;
const FX=[[72,-13,30],[238,-6,6],[406,0,-14],[574,6,6],[740,13,30]];
[0,4,1,3,2].forEach(i=>h+=`<div class="fn" data-i="${i}" style="left:${FX[i][0]}px;top:${500+FX[i][2]}px">${pic(V.fan[i])}</div>`);
h+=`<div class="ct">${V.ask}<b>Comment <span>${V.key}</span></b><small>${V.send}</small></div></div><div id="gr"></div>`;cv.innerHTML=h;
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const set=(e,o,x,y,s=1,r=0)=>{e.style.opacity=o;e.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`};
const S=TM.scenes,N=S.length,SC=S.map((_,i)=>q('#s'+i));window.DUR=TM.dur;window.PKG={};
function frame(e,t){const n=e.dataset.v;if(!n)return;const L=vid[n],s=L[Math.floor(Math.max(0,t)*30)%L.length].src;if(e.src!==s)e.src=s}
function render(t){
 let c=0;for(let i=0;i<N;i++)if(t>=S[i]-1e-4)c=i;SC.forEach((e,i)=>e.style.display=i===c?'block':'none');
 const e=SC[c],u=t-S[c],L=(S[c+1]??DUR)-S[c];
 if(c===0){
  q('.bd',e).style.transform=`scale(${1.02+.04*u/L})`;
  qa('.tl',e).forEach((d,i)=>{const p=X(cl((u+.42-i*.022)/.6));set(d,cl(.35+p),0,(1-p)*70-u*5,.9+.1*p);frame(q('img',d),u)});
  const p=BK(cl((u+.22)/.45));set(q('.ttl',e),1,0,0,.8+.2*p);
  const b=cl((u-TM.pill)/.35);set(q('.pill',e),cl(b*1.6),0,(1-X(b))*50);
 }else if(c<N-1){
  qa('.bg img',e).forEach((d,i)=>d.style.transform=`scale(${1.1+.1*u/L})`);
  let p=X(cl(u/.4));set(q('.cp',e),cl(u/.15),0,0);set(q('.no',e),cl(u/.2),(1-p)*50,0);q('.hd div',e).style.transform=`translateY(${(1-X(cl((u+.05)/.42)))*115}%)`;
  qa('.sd',e).forEach((d,i)=>{const v=u-i*.09,p=X(cl((v+.02)/.55)),sg=i?1:-1;
   set(q('.cd',d),cl(v/.12),0,(1-p)*430-u*4,1+.012*u/L,(1-p)*(i?9:-6));
   const g=X(cl((v-.18)/.35));set(q('.tg',d),cl((v-.18)/.12),(1-g)*24,-u*4);
   const l=X(cl((v-.28)/.35));set(q('.lb',d),cl((v-.28)/.14),0,(1-l)*34);frame(q('.cd img',d),u);const s=q('s',d);if(s)s.style.width=cl(u/2)*425+'px'});
 }else{
  q('.bd',e).style.transform=`scale(${1.08-.04*u/L})`;
  const a=X(cl(u/.45));set(q('.eh',e),cl(u/.2),0,(1-a)*70);
  qa('.fn',e).forEach(d=>{const i=+d.dataset.i,p=BK(cl((u-.18-Math.abs(i-2)*.05)/.55));set(d,cl((u-.18)/.15),(1-p)*(540-134-FX[i][0]),(1-p)*140+Math.sin(u*1.7+i)*4,.8+.2*p,FX[i][1]*p);frame(q('img',d),u)});
  const v=u-TM.cta,p=BK(cl(v/.5)),z=cl((u-TM.key)/.35);set(q('.ct',e),cl(v/.16),0,(1-p)*170);
  q('.ct b span',e).style.cssText=`display:inline-block;transform:scale(${1+.12*Math.sin(Math.PI*z)})`;
 }}
window.render=render;let ok=false;window.isReady=()=>ok;
window.addEventListener('load',async()=>{await document.fonts.ready;await Promise.all([...document.images,...Object.values(vid).flat()].map(i=>i.decode().catch(()=>console.log('image failed',i.src))));ok=true;render(0);
 if(location.search.includes('play')){const a=performance.now();(function f(n){render((n-a)/1000%DUR);requestAnimationFrame(f)})(a)}});
