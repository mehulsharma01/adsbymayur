import random
from PIL import Image,ImageFilter
import os
os.makedirs('st',exist_ok=True)
for a,b in(('001','dad'),('022','gad')):
    m=Image.open(f'../ref/ads/{a}.jpg').convert('RGB');m.resize((1014,1800),3).filter(ImageFilter.UnsharpMask(3,90,2)).save(f'st/{b}.jpg',quality=95)
os.system('cp decon_f.png decon_e.png glass_f.png ../leak/stills/ad1.jpg ../leak/stills/sky.jpg st/')
H='''<!DOCTYPE html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&display=swap" rel=stylesheet><style>*{margin:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden}body{font-family:"Plus Jakarta Sans";position:relative;background:#0E120D;color:#F1F6EC;-webkit-font-smoothing:antialiased}
.a{position:absolute}.sky{position:absolute;inset:0;background:url(sky.jpg) center/cover}.s{font-family:"Instrument Serif";font-style:italic;font-weight:400;letter-spacing:-2px}.l{color:#B6F07A}
.h{position:absolute;left:0;right:0;text-align:center;font-weight:800;letter-spacing:-6px;line-height:1;white-space:nowrap}
.c{position:absolute;border-radius:34px;overflow:hidden;box-shadow:0 50px 110px -30px rgba(0,0,0,.75),0 0 0 2px rgba(255,255,255,.08)}.c img{display:block;width:100%}
.t{position:absolute;background:#B6F07A;color:#0E120D;border-radius:999px;font-weight:800;font-size:46px;letter-spacing:-1.5px;padding:18px 36px 21px;white-space:nowrap;box-shadow:0 20px 40px -12px rgba(0,0,0,.6)}
.r{position:absolute;border:8px solid #B6F07A;border-radius:22px}.k{position:absolute;font-weight:700;font-size:28px;letter-spacing:3px;border:2px solid rgba(182,240,122,.45);color:#B6F07A;border-radius:999px;padding:10px 22px}
</style>'''
def cur(x,y,s=1,r=0,o=1):return f'<svg class=a style="left:{x}px;top:{y}px;width:{int(54*s)}px;opacity:{o};transform:rotate({r}deg);filter:drop-shadow(0 8px 10px rgba(0,0,0,.4))" viewBox="0 0 24 32"><path d="M2 1v24l6-5.5 4 10 4.5-1.8-4-9.7H21z" fill="#111" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>'
def w(n,b):open(f'st/{n}.html','w').write(H+b)
random.seed(7);cs=''
for i in range(95):
    x=random.gauss(520,330);y=random.gauss(1010,280)
    if -20<x<1060 and 480<y<1640 and not(330<x<760 and 640<y<1130):cs+=cur(x,y,random.choice([.8,1,1.25,1.6]))
w('01',f'<div class=sky></div><div class=h style="top:215px;font-size:210px;letter-spacing:-12px">500 <span class=s style="font-size:200px">clicks.</span></div><div class=c style="left:200px;top:500px;width:680px;transform:rotate(-4deg)"><img src=ad2.jpg></div>{cs}')
card=lambda t,v,d,x,y,W:f'<div class=a style="left:{x}px;top:{y}px;width:{W}px;background:#fff;color:#1a1a1a;border-radius:26px;padding:34px 38px;font-family:Inter;height:{d}px"><div style="font-size:32px;font-weight:600;border-bottom:3px dotted #c9c9c9;display:inline-block;padding-bottom:6px">{t}</div><div style="font-size:66px;font-weight:600;letter-spacing:-2px;margin-top:14px">{v}</div></div>'
line=lambda x,y,p,c:f'<svg class=a style="left:{x}px;top:{y}px" width=844 height=250 viewBox="0 0 844 250"><path d="M0 60H844M0 140H844M0 220H844" stroke="#ececec" stroke-width=3 /><path d="{p}" fill=none stroke="{c}" stroke-width=7 stroke-linecap=round stroke-linejoin=round /></svg>'
w('02','<div class=h style="top:215px;font-size:210px;letter-spacing:-12px"><span class=l>0</span> <span class=s style="font-size:200px">sales.</span></div>'
 +f'<div class=a style="left:60px;top:500px;width:960px;height:985px;background:#f1f1f1;border-radius:40px"></div>'
 +'<div class=a style="left:100px;top:535px;font:600 34px Inter;color:#1a1a1a">Today</div>'
 +card('Sessions','500',410,90,600,900)+line(118,745,'M0 215 L90 205 L180 190 L270 160 L360 168 L450 110 L540 120 L630 60 L720 40 L844 12','#2c8df0')
 +card('Total sales','$0.00',410,90,1040,900)+line(118,1185,'M0 220H844','#2c8df0')+cur(800,1000,2.2))
k=720/338
w('03',f'<div class=h style="top:225px;font-size:100px">Look at <span class="s l" style="font-size:118px">this ad.</span></div><div class=c style="left:180px;top:390px;width:720px;height:1130px"><img src=dad.jpg></div><div class=r style="left:{180+40*k:.0f}px;top:{390+100*k:.0f}px;width:{255*k:.0f}px;height:{58*k:.0f}px"></div><div class=t style="left:285px;top:{390+160*k+10:.0f}px">This line is the hook</div>')
k=640/390
pg=lambda n,h,img,tag,extra='':w(n,f'<div class=h style="top:225px;font-size:100px">{h}</div><div class=c style="left:220px;top:390px;width:640px;height:1385px"><img src={img}></div><div class=r style="left:{220+14*k:.0f}px;top:{390+158*k:.0f}px;width:{362*k:.0f}px;height:{76*k:.0f}px"></div><div class=t style="left:50%;transform:translateX(-50%);top:{390+240*k:.0f}px">{tag}</div>{extra}')
pg('04','Now <span class="s l" style="font-size:118px">their page.</span>','decon_f.png','Where did the line go?')
pg('05','Say it <span class="s l" style="font-size:118px">again.</span>','decon_e.png','Our edit: same line, on top')
w('06','<div class=sky></div><div class=h style="top:225px;font-size:108px">This page<br><span class=s style="font-size:130px">remembers the ad.</span></div><div class=c style="left:50px;top:560px;width:480px;height:852px;transform:rotate(-2deg)"><img src=gad.jpg></div><div class=c style="left:556px;top:560px;width:480px;height:1000px;transform:rotate(2deg)"><img src=glass_f.png></div><div class=t style="left:200px;top:520px;background:#0E120D;color:#fff">Ad</div><div class=t style="left:700px;top:520px">Page</div>')
def crop(x,y,W,Hh,src,sw,sx,sy,sc):return f'<div class=c style="left:{x}px;top:{y}px;width:{W}px;height:{Hh}px;border-radius:26px"><img src={src} style="width:{sw*sc:.0f}px;margin-left:{-sx*sc:.0f}px;margin-top:{-sy*sc:.0f}px"></div>'
def row(y,h,lab,a,b):
    return crop(50,y,470,h,'gad.jpg',338,*a)+crop(560,y,470,h,'glass_f.png',390,*b)+f'<div class=t style="left:50%;transform:translateX(-50%);top:{y+h-44}px;font-size:44px">✓ {lab}</div>'
w('07','<div class=a style="left:50px;top:225px;width:470px;text-align:center;font-weight:800;font-size:60px;letter-spacing:-2px">The ad</div><div class=a style="left:560px;top:225px;width:470px;text-align:center;font-weight:800;font-size:60px;letter-spacing:-2px" >The page</div>'
 +row(330,230,'Same words',(28,62,1.66),(8,408,1.7))+row(650,400,'Same photo',(0,222,1.40),(8,100,1.44))+row(1140,300,'Same price',(200,181,3.4),(160,897,2.15)))
li=''.join(f'<div style="display:flex;gap:26px;align-items:center;padding:28px 0;border-top:2px solid #e9edf2;font-weight:600;font-size:44px;letter-spacing:-1.5px"><b style="flex:none;width:62px;height:62px;border-radius:50%;background:#B6F07A;display:grid;place-items:center;font-size:32px">{i}</b>{t}</div>' for i,t in((1,'Same words as the ad?'),(2,'Same photo as the ad?'),(3,'Same price as the ad?')))
w('08',f'''<div class=sky></div><div class=h style="top:225px;font-size:112px">Now check<br><span class=s style="font-size:134px">your page.</span></div>
<div class=a style="top:600px;left:100px;right:100px;background:#fff;color:#0E120D;border-radius:40px;padding:26px 50px 18px;transform:rotate(-2deg);box-shadow:0 40px 90px -24px rgba(10,50,120,.6)"><div style="font-weight:800;font-size:48px;letter-spacing:-2px;padding:14px 0 26px">Open your ad and your page</div>{li}</div>
<div class=a style="top:1200px;left:70px;right:70px;background:#0E120D;border-radius:40px;padding:48px 30px 52px;text-align:center"><div style="font-size:100px;font-weight:800;letter-spacing:-5px;line-height:1">Comment <span class=l>CHECK</span></div><div style="font-size:46px;font-weight:600;margin-top:20px">and I'll send you the full checklist.</div></div>''')
