/* Sneaker drop, adsbymayur style, no voice and no text.
   Uses engine/anim-engine.js (A, pop, slideIn, sfx, F, Q, E) and engine/pkg.js (beat grid, blob pulse, frame punch).
   Cuts sit on a 120 bpm grid: hook 4 beats, each shoot frame 3 beats, last frame 4 beats. */
const DUR=10;
function ring(el,t0){el=$(el);FN.push(t=>{const p=E.out(cl((t-t0)/.35));if(p<=0){el.style.boxShadow='';return}
 const ph=((t-t0)%0.5)/0.5,k=Math.exp(-ph*5);
 el.style.boxShadow=`0 0 0 ${7*p}px #B6F07A,0 0 0 ${(7+10+8*k)*p}px rgba(182,240,122,${.22+.18*k}),0 60px 110px -40px rgba(14,18,13,.5)`})}
function buildAnim(){
 const S=[null,0,2,3.5,5,6.5,8];const N=6;
 for(let n=1;n<=N;n++){
  const fr=F(n),a=S[n],b=n<N?S[n+1]:DUR+1;
  FN.push(t=>{fr.style.display=(t>=a&&t<b+.75)?'block':'none'});fr.style.zIndex=n;
  if(n>1){A(fr,'y',[[a,1920],[a+.62,0,'expo']]);sfx('whoosh',a-.06,-19)}
  if(n<N)A(fr,'y',[[b,0],[b+.62,-380,'expo']]);
  A(fr,'s',[[a,1],[b+.7,1.03,'lin']]);
  const bl=fr.querySelectorAll('.blob');A(bl[0],'x',[[a,0],[b+.7,70,'lin']]);A(bl[1],'x',[[a,0],[b+.7,-60,'lin']]);
 }
 /* F1: the product lands on a lime glow */
 const g=Q(1,'.glow')[0],pr=Q(1,'.prod')[0],fl=Q(1,'.floor')[0];
 A(g,'o',[[0,0],[.5,1,'out']]);A(g,'s',[[0,.6],[.9,1,'expo'],[2.6,1.08,'lin']]);
 slideIn(pr,.12,260,10,-4);sfx('pop',.15,-19);
 A(pr,'s',[[.12,1],[1.0,1,'lin'],[2.6,1.06,'inout']]);
 A(fl,'o',[[.12,0],[.7,1,'out']]);A(fl,'s',[[.12,.6],[.8,1,'expo']]);
 /* F2–F6: one photo card per frame, tilt settles, photo slowly pushes in */
 for(let n=2;n<=N;n++){
  const a=S[n],b=n<N?S[n+1]:DUR,card=Q(n,'.ph')[0],img=card.querySelector('img'),r=n%2?2:-2;
  A(card,'r',[[a,r*4],[a+.9,r,'back']]);
  A(img,'s',[[a,1.14],[b+.6,1.0,'out']]);
 }
 /* F4 is the on-feet product shot: lime ring on the card */
 ring(Q(4,'.ph')[0],S[4]+.5);sfx('ding',S[4]+.5,-19);
 /* F6 ending: the glow breathes back in behind the last card */
 const g6=Q(6,'.glow')[0];A(g6,'o',[[S[6],0],[S[6]+.8,.55,'out']]);
 window.render=render;window.DUR=DUR;window.SFX=SFX;window.SCUE=S;window.isReady=()=>[...document.images].every(i=>i.complete);
 render(0);
 if(q.has('play')){const t0=performance.now();const loop=n=>{render(((n-t0)/1000)%DUR);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
}
