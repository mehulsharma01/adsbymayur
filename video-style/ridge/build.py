"""Builds index.html for the Ridge ad-to-page reel. Images are not in git: see SCRIPT.md."""
import re
src=open('../example/index.html').read()
css=src[src.index('<style>')+7:src.index('</style>')]
kit=open('../kit.css').read(); iph='\n'.join(l for l in kit.splitlines() if l.startswith('.iph'))
extra='''
.pw{position:absolute;transform-origin:50% 60%}
.pw .iph{position:relative;width:476px}
.iph .pgw{height:var(--ph,776px)}.iph .scr{padding-bottom:74px}
.iph .pgw .pg{position:absolute;left:0;top:0;width:440px}
.rg{position:absolute;border-radius:18px;border:6px solid var(--lime);box-shadow:0 0 0 8px rgba(182,240,122,.3),0 0 34px rgba(182,240,122,.6);z-index:4}
.rg.red{border-color:#E5484D;box-shadow:0 0 0 8px rgba(229,72,77,.24),0 0 34px rgba(229,72,77,.5)}
.src{position:absolute;left:72px;width:936px;font:700 20px/1.3 var(--mono);letter-spacing:.05em;color:var(--sc,#6B7368);text-transform:uppercase}
.tile{position:absolute;border-radius:28px;overflow:hidden;background:#ECEBE8;box-shadow:var(--sh)}
.tile img{width:100%;height:100%;object-fit:cover}
.col{position:absolute;top:0;width:330px}.col .tile{position:relative;margin-bottom:24px;height:260px;box-shadow:none}
.vchip{position:absolute;display:flex;align-items:center;gap:20px;width:420px;height:128px;padding:0 24px 0 18px;border-radius:34px;background:#fff;box-shadow:var(--sh-s);font:800 42px/1 var(--display);letter-spacing:-.04em;color:var(--ink)}
.vchip img{width:92px;height:92px;border-radius:22px;object-fit:cover;object-position:88% 50%;background:#ECEBE8}
.vchip i{flex:none;width:76px;height:76px;border-radius:50%;background:var(--lime);display:grid;place-items:center;font-style:normal;font-size:38px}
.vchip small{display:block;font:600 24px/1.2 var(--display);letter-spacing:-.01em;color:var(--gm);margin-top:8px}
.qc{position:absolute;border-radius:36px;background:#fff;box-shadow:var(--sh);padding:30px 30px 32px;font:800 44px/1.08 var(--display);letter-spacing:-.04em;color:var(--ink)}
.qc span.k{display:inline-block;font:700 20px/1 var(--mono);letter-spacing:.08em;background:var(--ink);color:var(--lime);padding:10px 14px;border-radius:99px;margin-bottom:20px}
.qc.dk{background:var(--ink);color:#fff}.qc.dk span.k{background:var(--lime);color:var(--ink)}
.mini{position:absolute;width:168px;height:352px;border-radius:30px;background:#0B0D0B;padding:7px}
.mini .in{width:100%;height:100%;border-radius:24px;overflow:hidden;background:#2A3327;position:relative}
.mini img{width:100%}
.mini.g{box-shadow:0 0 0 6px var(--lime),0 0 44px rgba(182,240,122,.35)}
.cur{position:absolute;z-index:20;width:74px;height:74px;border-radius:50%;background:rgba(14,18,13,.28);border:6px solid #fff;box-shadow:0 8px 24px rgba(0,0,0,.4)}
.spk{position:absolute;left:72px;width:936px;height:400px;border-radius:44px;background:#fff;box-shadow:0 0 0 3px #E4ECDD,var(--sh);padding:36px 44px;font:800 46px/1 var(--display);letter-spacing:-.04em}
.spk small{float:right;font:700 20px/1 var(--mono);letter-spacing:.08em;color:var(--gm);margin-top:14px}
.spk svg{position:absolute;left:44px;bottom:34px;width:848px;height:250px;overflow:visible}
.spk path{fill:none;stroke-width:14;stroke-linecap:round;stroke-linejoin:round}
.tr .t b{font-size:48px;line-height:1.05}
.cin .av{background:var(--ink)}
.stk{position:absolute;z-index:9;border-radius:50%;display:grid;place-items:center;align-content:center;text-align:center;background:var(--lime);color:var(--ink);font:800 170px/.85 var(--display);letter-spacing:-.06em;box-shadow:0 30px 60px -20px rgba(0,0,0,.6)}
.stk small{display:block;font:800 28px/1.1 var(--display);letter-spacing:-.02em;margin-top:18px}
'''
B='<div class="blob" style="width:980px;height:1080px;left:-460px;top:-320px"></div><div class="blob" style="width:860px;height:920px;right:-420px;top:760px"></div>'
def fr(n,bg,blob,ink,hi,ic,ch,l1,l2,body,chs=''):
    return f'<section class="fr" id="f{n}" style="--bg:{bg};--blob:{blob};--ink2:{ink};--hi:{hi}">{B}{body}<div class="chap" style="{chs}"><i>{ic}</i>{ch}</div><h1 class="hl"><span class="ln a">{l1}</span><span class="ln b">{l2}</span></h1></section>'
def phone(id,x,y,img,zoom=1,inner='',ph=776,url='ridge.com'):
    return f'''<div class="pw" id="{id}" style="left:{x}px;top:{y}px"><div class="iph" style="zoom:{zoom};--ph:{ph}px"><div class="bt l1"></div><div class="bt l2"></div><div class="bt l3"></div><div class="bt r1"></div><div class="bz"><div class="scr"><div class="sbar"><span>9:41</span><span class="ic"><span class="sig"><i style="height:5px"></i><i style="height:8px"></i><i style="height:11px"></i><i style="height:13px"></i></span><span class="bat"><i></i></span></span></div><div class="pgw"><div class="pg"><img src="img/{img}.jpg">{inner}</div></div><div class="saf"><span>{url}</span></div><div class="isl"></div><div class="gl"></div></div></div></div></div>'''
K=440/390*1.3   # 300px-scale capture units -> phone page px
def rg(id,x0,y0,x1,y1,c=''): return f'<div class="rg {c}" id="{id}" style="left:{x0*K:.0f}px;top:{y0*K:.0f}px;width:{(x1-x0)*K:.0f}px;height:{(y1-y0)*K:.0f}px"></div>'
D='#0E120D','rgba(182,240,122,.06)','#F1F6EC','#B6F07A'
tiles=lambda o:''.join(f'<div class="tile"><img src="img/{n}.jpg" style="object-position:{p}"></div>' for n,p in (o*3))
c1=[('pbdark','60% 0'),('p1','50% 50%'),('wallet','50% 50%'),('hero','50% 50%'),('prod','50% 50%')]
c2=[('p2','50% 50%'),('prod','50% 50%'),('pbdark','60% 0'),('p3','50% 50%'),('wallet','50% 50%')]
c3=[('hero','50% 50%'),('wallet','50% 50%'),('p3','50% 50%'),('pbdark','60% 0'),('p2','50% 50%')]
F=[]
F.append(fr(1,*D,'↗','3,482 ads checked','3,000+ ads.','0 to the <em>homepage.</em>',
 f'<div id="wall" style="position:absolute;left:0;top:560px;width:1080px;height:1360px;overflow:hidden;opacity:.8"><div class="col" style="left:21px">{tiles(c1)}</div><div class="col" style="left:375px">{tiles(c2)}</div><div class="col" style="left:729px">{tiles(c3)}</div></div><div style="position:absolute;inset:0;background:linear-gradient(180deg,#0E120D 27%,rgba(14,18,13,0) 42%,rgba(14,18,13,.1) 70%,#0E120D 96%)"></div>'
 +phone('h1p',302,570,'home',.98)+'<div class="stk" id="zero" style="left:640px;top:1010px;width:350px;height:350px">0<small>ads land here</small></div>'))
F.append(fr(2,'linear-gradient(170deg,#B6F07A,#E6FBCB)','rgba(255,255,255,.25)','#0E120D','#2A6B1C','R','The brand','This is Ridge.','They sell <em>wallets.</em>',
 '<div class="tile" id="w1" style="left:72px;top:590px;width:936px;height:524px;border-radius:44px"><img src="img/wallet.jpg"></div><div class="data" id="d2" style="position:absolute;left:72px;top:1170px;width:936px;height:200px;border-radius:40px;background:#0E120D;display:flex;align-items:center;gap:36px;padding:0 44px;color:#fff;font:800 40px/1.12 var(--display);letter-spacing:-.03em"><b id="n2" style="font-size:112px;letter-spacing:-.06em;color:#B6F07A;width:330px">3,482</b><span>Meta ads we<br>went through</span></div><div class="src" style="top:1404px;--sc:#355a26">Meta Ad Library via Motion · 30 Nov 2026 · Photo: ridge.com</div>'))
F.append(fr(3,'#FFFFFF','#F2F8EC','#0E120D','#C2412D','!','Sound familiar?','Lots of clicks.','No <em>sales.</em>',
 '<div class="spk" id="s1" style="top:590px"><small>EXAMPLE</small>Clicks<svg viewBox="0 0 848 250"><path id="pa" stroke="#2F86E8" d="M0 235 L110 205 L220 215 L330 150 L440 165 L550 95 L660 105 L770 35 L848 10"/></svg></div><div class="spk" id="s2" style="top:1030px"><small>EXAMPLE</small>Sales<svg viewBox="0 0 848 250"><path id="pb" stroke="#E5484D" d="M0 232 L110 226 L220 234 L330 228 L440 234 L550 229 L660 234 L770 230 L848 234"/></svg></div>'))
ch4=[('wal','Wallets'),('pow','Power banks'),('lug','Luggage'),('rin','Rings')]
F.append(fr(4,'#F4EEE6','#FBF7F1','#0E120D','#C2412D','×','Their homepage','One homepage,','<em>too many</em> doors.',
 phone('p4',72,560,'home',.985,''.join(rg('r4'+str(i),9,y,291,y+136,'red') for i,y in enumerate((541,686,831,976))))
 +''.join(f'<div class="vchip v4" style="left:588px;top:{600+i*152}px"><img src="img/{a}.jpg">{b}</div>' for i,(a,b) in enumerate(ch4))
 +'<div class="vd no" id="v4x" style="left:588px;top:1236px;width:420px;height:150px;background:#C2412D;color:#fff;font-size:40px"><i style="background:#fff">?</i><span>Now go<br>find it</span></div>'))
mins=''
for i in range(10):
    x=72+(i%5)*192;y=570+(i//5)*384;g=i<6
    mins+=f'<div class="mini" style="left:{x}px;top:{y}px"><div class="in">'+(f'<img src="img/lp1.jpg">' if g else '<div style="position:absolute;inset:0;display:grid;place-items:center;font:700 19px/1.3 var(--mono);color:#8C9A85;text-align:center">other<br>pages</div>')+'</div></div>'
F.append(fr(5,*D,'%','What they do','6 in 10 open a','page <em>made for it.</em>',mins+'<div class="src" style="top:1372px;--sc:#fff;font-size:27px;text-transform:none;letter-spacing:0;font-family:var(--display);font-weight:800"><span style="color:#B6F07A">2,098 of 3,482 ads</span> go to a dedicated landing page.</div><div class="src" style="top:1422px;--sc:#9AA696">Meta Ad Library via Motion · 30 Nov 2026</div>'))
F.append(fr(6,'#FFF1CC','#FFF8E4','#0E120D','#C2412D','“','The ad','The ad makes','one <em>point.</em>',
 '<div class="ad" id="a6" style="left:220px;top:570px;width:640px;--fs:28px"><div class="ah"><b style="background:#0E120D;box-shadow:none;color:#fff;display:grid;place-items:center">R</b><div>Ridge<small>Sponsored</small></div><span class="dots">···</span></div><div id="q6" style="padding:4px 30px 24px;font:800 44px/1.12 var(--display);letter-spacing:-.045em;min-height:120px"><span id="q1">Your carry-on isn’t too small.</span><br><span id="q2" style="background:#B6F07A;padding:0 .12em;border-radius:12px">It’s full of air.</span></div><div class="im" style="aspect-ratio:1.24"><img src="img/hero.jpg"></div><div class="af"><div>Vacuum Packing Set</div><span id="b6">Shop now</span></div></div><div class="cur" id="c6" style="left:738px;top:1286px"></div><div class="src" style="top:1424px;text-align:center;--sc:#7A6A3A">Real ad copy, 28 Nov 2026 · layout redrawn · photo: ridge.com</div>'))
W='--cb:#E8FF9E;--cf:#0E120D'
F.append(fr(7,'#2F86E8','rgba(255,255,255,.12)','#fff','#E8FF9E','<span style="color:#E8FF9E">1</span>','Match 1 of 3','Same idea,','<em>first line.</em>',
 '<div class="qc" id="q7a" style="left:72px;top:600px;width:420px"><span class="k">THE AD</span><br>“It’s full of air.”</div><div class="arw" id="ar7" style="left:234px;top:862px">↓</div><div class="qc dk" id="q7b" style="left:72px;top:984px;width:420px"><span class="k">THE PAGE</span><br>“Pack smarter, not lighter.”</div>'
 +phone('p7',540,560,'lp',.985,rg('r7',6,370,205,446),url='ridge.com')+'<div class="src" style="top:1424px;width:420px;--sc:#D5E8FF">ridge.com · captured 26 Dec 2026</div>',W))
def ph3(i,x,y,l): return f'<div class="tile t8" style="left:{x}px;top:{y}px;width:590px;height:396px;border-radius:40px;box-shadow:0 0 0 8px #fff,var(--sh)"><img src="img/p{i}.jpg"></div><div class="vchip c8" style="z-index:6;left:{x+(24 if i==1 else 330 if i==2 else 24)}px;top:{y+(24 if i==2 else 268)}px;width:auto;height:104px;padding-right:36px;font-size:48px"><i style="width:68px;height:68px">{i}</i>{l}</div>'
F.append(fr(8,'#EAF3E1','#F5FAEF','#0E120D','#2E8B1E','2','Match 2 of 3','Proof in','<em>three photos.</em>',ph3(1,72,560,'Pack')+ph3(2,418,820,'Pump')+ph3(3,72,1090,'Close')))
F.append(fr(9,'#ECE6FB','#F6F2FE','#0E120D','#6A4BD8','3','Match 3 of 3','One thing to do.','<em>Only one.</em>',
 phone('p9',72,560,'lp',.985,rg('r9a',22,2318,287,2580)+rg('r9b',22,2694,115,2722)+rg('r9c',20,2738,285,2780))
 +''.join(f'<div class="vchip v9" style="left:588px;top:{700+i*190}px;height:150px"><i>✓</i><div>{a}<small>{b}</small></div></div>' for i,(a,b) in enumerate((('One product','the one in the ad'),('One price','$89, was $119'),('One button','shop now'))))+'<div class="src" style="left:588px;top:1424px;width:420px">ridge.com · 26 Dec 2026</div>'))
F.append(fr(10,*D,'✓','Do this tonight','Tap your <em>own</em> ad.','Then check this.',
 ''.join(f'<div class="tr t10" style="top:{580+i*250}px{s}"><span class="n"{n}>{k}</span><div class="t"><b>{a}</b><small{m}>{b}</small></div>{im}</div>' for i,(k,a,b,s,n,m,im) in enumerate((('1','Tap your best ad','on your phone, like a buyer','','','','<img src="img/hero.jpg">'),('2','Read the first screen','does it say what the ad said?','','','','<img src="img/lp1.jpg" style="object-position:50% 78%">'),('✕','No match? Fix the page','before you spend more on ads',';background:#B6F07A','',' style="color:#2A4A1C"',''))))))
F.append(fr(11,'#2F86E8','rgba(255,255,255,.12)','#fff','#E8FF9E','<span style="color:#E8FF9E">→</span>','Your turn','Want the','<em>checklist?</em>',
 '''<div class="big" style="left:72px;top:600px;color:#fff;font:700 26px/1 var(--mono);letter-spacing:.1em">1 · COMMENT THIS WORD</div><div class="ccard" style="left:72px;top:646px;width:936px"><div class="cin"><span class="av"></span><div class="fld"><span id="ctx">PAGE</span><span class="car" id="car"></span></div><span class="pst">Post</span></div></div>
 <div class="big" style="left:72px;top:832px;color:#fff;font:700 26px/1 var(--mono);letter-spacing:.1em">2 · GET THIS IN YOUR DMS</div><div class="ccard shc" style="left:72px;top:878px;width:936px;padding:36px 40px 26px"><span class="mono">Ad-to-page match checklist</span>'''
 +''.join(f'<div class="sr s11" style="grid-template-columns:56px 1fr;height:94px;font-size:34px;font-weight:700;letter-spacing:-.02em"><i style="width:52px;height:52px;border-radius:50%;background:#B6F07A;display:grid;place-items:center;font-style:normal;font-weight:800;color:#0E120D">✓</i><span style="font:inherit;color:inherit;text-align:left">{t}</span></div>' for t in ('First line repeats the ad’s idea','Same product, same photo style','Proof before the price','One product, one button'))
 +'</div><div class="src" style="top:1424px;text-align:center;--sc:#D5E8FF;font-size:18px">Independent breakdown · not affiliated with Ridge</div>',W))
capmap="[['three thousand','3,000'],['six in ten','6 in 10'],['page and','“PAGE”']]"
html=f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Ridge: ad to page</title>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@500;700&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>{css}{iph}{extra}</style></head><body><div id="cv">{"".join(F)}<div id="vig"></div><div id="grain"></div></div>
<script>const q=new URLSearchParams(location.search);
function fit(){{document.querySelectorAll('.hl').forEach(h=>{{const fr=h.closest('.fr'),was=fr.classList.contains('on');fr.classList.add('on');let fs=112;const l=[...h.querySelectorAll('.ln')];h.style.fontSize=fs+'px';while(fs>70&&l.some(x=>x.getBoundingClientRect().width>936)){{fs-=2;h.style.fontSize=fs+'px'}}if(!was)fr.classList.remove('on')}})}}
window.addEventListener('load',()=>document.fonts.ready.then(async()=>{{await Promise.all([...document.images].map(i=>i.decode().catch(()=>0)));fit();if(q.has('render')||q.has('play'))buildAnim();else document.getElementById('f'+(q.get('f')||1)).classList.add('on');window.READY=1}}));</script>
<script src="words.js"></script><script src="anim.js"></script><script>window.PKGCFG={{capMap:[['three thousand','3,000'],['six in ten','6 in 10'],['page','PAGE'],['ridge','Ridge']]}};</script><script src="../engine/pkg.js"></script></body></html>'''
html=html.replace("['page','PAGE'],","") # the script already writes PAGE in capitals for the call to action
open('index.html','w').write(html)
