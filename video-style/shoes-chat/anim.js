/* Sneaker chat reel, adsbymayur style. No music, no voice: SFX + soft cut thuds only.
   Uses engine/anim-engine.js helpers and engine/pkg.js (120 bpm grid, beat pulse). Every time below is on the 8th-note grid. */
const DUR=11;
function buildAnim(){
 const S=[null,0,5,6,7,8,9];const N=6;
 /* frames: F1 → F2 is our push-up scene change; the photos then cut straight */
 for(let n=1;n<=N;n++){
  const fr=F(n),a=S[n],b=n<N?S[n+1]:DUR+1;fr.style.zIndex=n;
  const end=n===1?b+.7:b;FN.push(t=>{fr.style.display=(t>=a&&t<end)?'block':'none'});
 }
 A(F(2),'y',[[5,1920],[5.62,0,'expo']]);sfx('whoosh',4.94,-19);A(F(1),'y',[[5,0],[5.62,-380,'expo']]);
 const f1=F(1);A(f1,'s',[[0,1],[5.7,1.03,'lin']]);
 const bl=f1.querySelectorAll('.blob');A(bl[0],'x',[[0,0],[5.7,70,'lin']]);A(bl[1],'x',[[0,0],[5.7,-60,'lin']]);
 /* photos: straight cut with a small punch, then a slow push */
 for(let n=2;n<=N;n++){const a=S[n],b=n<N?S[n+1]:DUR,img=Q(n,'.ph img')[0];
  A(img,'s',[[a,n===2?1.06:1.12],[a+.35,1.05,'expo'],[b,1.0,'lin']]);if(n>2)sfx('shutter',a,-21)}

 /* F1: phone rises in on the lime glow */
 A(Q(1,'.glow')[0],'o',[[0,0],[.6,1,'out']]);
 const phw=$('#phw');phw.style.transform='scale(1.36)';
 const phn=$('#phn');A(phn,'o',[[0,0],[.2,1,'lin']]);A(phn,'y',[[0,110],[.75,0,'expo']]);A(phn,'r',[[0,-7],[.9,-3,'back'],[4,-3],[5,0,'inout']]);
 A(phn,'s',[[0,1],[4,1,'lin'],[5,1.1,'inout']]);

 /* chat: measure each message, then grow it in (messages push up like the real app) */
 f1.style.display='block';
 const W=[1,2,3].map(i=>{const w=$('#w'+i);return {w,b:$('#b'+i),h:w.offsetHeight}});
 const kb=$('#kb');
 const grow=(o,t0)=>{FN.push(t=>{const p=E.out(cl((t-t0)/.22));o.w.style.height=(o.h*p)+'px'});pop(o.b,t0,.7)};
 grow(W[0],.75);sfx('pop',.75,-17);
 ring(W[0].b,1.25);sfx('ticks',1.25,-22);
 FN.push(t=>{$('#st').textContent=(t>=1.1&&t<1.75)?'typing…':'online'});
 grow(W[1],1.75);sfx('pop',1.75,-17);
 /* we type: keyboard up, letters land, send */
 FN.push(t=>{kb.style.height=(291*E.expo(cl((t-2.25)/.4)))+'px'});
 const msg='No problem',ty0=2.5,ty1=3.5,step=(ty1-ty0)/msg.length;
 const keys=[...document.querySelectorAll('.k[data-k]')];
 FN.push(t=>{const typed=t>=ty0&&t<3.75;const n=typed?Math.min(msg.length,Math.floor((t-ty0)/step)+1):0;
  $('#ft').innerHTML=typed?msg.slice(0,n)+'<span class="car"></span>':'<span style="color:#8E8E93">'+(t>=3.75?'':'')+'</span>';
  const has=n>0;$('#snd').style.display=has?'grid':'none';$('#cam').style.display=has?'none':'block';$('#mic').style.display=has?'none':'block';
  const ci=typed?Math.floor((t-ty0)/step):-1,ch=ci>=0&&ci<msg.length&&(t-ty0-ci*step)<step*.6?msg[ci].toUpperCase():'';
  keys.forEach(k=>k.classList.toggle('on',k.dataset.k===ch))});
 sfx('typing',ty0,-19);
 grow(W[2],3.75);sfx('click',3.75,-15);
 FN.push(t=>$('#tk').setAttribute('stroke',t>=4.25?'#53BDEB':'#8696A0'));
 W.forEach(o=>o.w.style.height='0px');

 window.render=render;window.DUR=DUR;window.SFX=SFX;window.SCUE=S;window.isReady=()=>[...document.images].every(i=>i.complete);
 render(0);
 if(q.has('play')){const t0=performance.now();const L=n=>{render(((n-t0)/1000)%DUR);requestAnimationFrame(L)};requestAnimationFrame(L)}
}
/* lime ring on a bubble (inside the phone, so 3 px native = about 4 px on screen) */
function ring(el,t0){FN.push(t=>{const p=E.out(cl((t-t0)/.35));if(p<=0){el.style.boxShadow='';return}const k=Math.exp(-(((t-t0)%0.5)/0.5)*5);
 el.style.boxShadow=`0 0 0 ${3*p}px #B6F07A,0 0 0 ${(3+5+4*k)*p}px rgba(182,240,122,${.25+.2*k})`})}
