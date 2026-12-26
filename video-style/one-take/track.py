"""Follows each dive point backwards through its clip, so the ring stays on the product. Writes track.js."""
import cv2,json,glob,re
s=open('data.js').read();P=[tuple(map(int,m)) for m in re.findall(r'portal:\[(\d+),(\d+)\]',s)];o={}
for i,(x,y) in enumerate(P):
    f=sorted(glob.glob(f'v/{i+1}/*.jpg'));t=[[x,y]];a=cv2.imread(f[-1],0);r=60
    for g in reversed(f[:-1][-110:]):
        b=cv2.imread(g,0);T=a[y-r:y+r,max(0,x-r):x+r];x0,y0=max(0,x-r-28),y-r-28;R=b[y0:y+r+28,x0:x+r+28]
        _,v,_,l=cv2.minMaxLoc(cv2.matchTemplate(R,T,cv2.TM_CCOEFF_NORMED));cx=x-max(0,x-r)
        if v>.6:x,y=x0+l[0]+cx,y0+l[1]+r
        t.append([x,y]);a=b
    o[i]=t[::-1];print(i,t[-1],t[len(t)//2],t[0])
open('track.js','w').write('window.TK='+json.dumps(o,separators=(',',':'))+';\n')
