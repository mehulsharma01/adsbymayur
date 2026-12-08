/* Music: MONTAGEM_XONADA.mp3 from the user's Drive, starting at 33.53 s (a beat in the quiet build).
   Beats below are the track's detected beats minus 33.53. The drop lands at 4.597 = first full-screen photo. */
const MUSIC_START=33.53;
const BEATS=[0,.464,.928,1.393,1.857,2.322,2.763,3.227,3.692,4.156,4.597,5.085,5.549,6.014,6.478,6.942,7.384,7.848,8.312,8.777,9.241,9.706,10.17,10.658,11.122,11.586,12.074,12.562];
const DROP=4.597,DUR=12.56;
const E={out:p=>1-Math.pow(1-p,3),expo:p=>p>=1?1:1-Math.pow(2,-10*p),back:p=>{const c=1.6;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)},inout:p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2};
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const $=s=>document.querySelector(s);
/* full-screen photos: 2 beats each, then 1 beat each, last one holds */
const SEQ=[['s4',4.597],['s2',5.549],['s3',6.478],['s1',7.384],['s5',8.312],['s1',9.241],['s4',9.706],['s2',10.17],['s5',10.658],['s3',11.122]];
const cv=$('#cv');let pending=0;
const SH=SEQ.map(([src,a],i)=>{const d=document.createElement('div');d.className='shot';d.style.zIndex=10+i;const im=new Image();pending++;im.onload=im.onerror=()=>pending--;im.src='../shoes/img/'+src+'.jpg';d.appendChild(im);cv.appendChild(d);return{d,im,a,b:i<SEQ.length-1?SEQ[i+1][1]:DUR+1}});
const pop=(el,t0,t)=>{const p=cl((t-t0)/.42);el.style.opacity=t<t0?0:Math.min(1,(t-t0)/.1);el.style.transform=`scale(${t<t0?.6:.6+.4*E.back(p)})`};
const SFX=[['pop',.464,-12],['pop',1.393,-12],['typing',1.9,-16],['click',3.227,-12]];
function render(t){
 /* chat */
 const ch=$('#chat');ch.style.display=t<DROP?'block':'none';
 ch.style.transform=`scale(${1+0.05*E.inout(cl((t-2.8)/(DROP-2.8)))})`;
 pop($('#m1'),.464,t);pop($('#m2'),1.393,t);pop($('#m3'),3.227,t);
 const msg='No problem',ty0=1.9,ty1=3.0,ft=$('#ft'),fld=$('#fld');
 if(t<ty0||t>=3.227){ft.textContent='Message';fld.classList.remove('on')}
 else{const n=Math.min(msg.length,Math.floor((t-ty0)/(ty1-ty0)*msg.length)+1);ft.innerHTML=msg.slice(0,n)+'<span class="car"></span>';fld.classList.add('on')}
 $('#tk').setAttribute('stroke',t>=3.75?'#53BDEB':'#8696A0');
 /* photos */
 let bi=-1;for(let i=0;i<BEATS.length;i++)if(BEATS[i]<=t)bi=i;
 const beatK=bi>=0?Math.exp(-(t-BEATS[bi])/0.1):0;
 SH.forEach((s,i)=>{const on=t>=s.a&&t<s.b;s.d.style.display=on?'block':'none';if(!on)return;
  const u=t-s.a,L=Math.min(s.b,DUR)-s.a,e=E.expo(cl(u/.3));
  const sc=1.12-0.08*e-0.03*cl(u/L)+0.015*beatK;
  s.im.style.transform=`scale(${sc})`});
}
window.render=render;window.DUR=DUR;window.SFX=SFX;window.isReady=()=>pending===0&&document.fonts.status==='loaded';
render(0);
if(location.search.includes('play')){const t0=performance.now();const L=n=>{render(((n-t0)/1000)%DUR);requestAnimationFrame(L)};requestAnimationFrame(L)}
