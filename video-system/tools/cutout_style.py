from PIL import Image,ImageFilter,ImageOps
import numpy as np
from scipy import ndimage as nd
def load(n,g=(.25,.8),cut=True):
    im=Image.open(f'cut/{n}.png');a=np.asarray(im).astype(np.float32)/255
    al=np.clip((a[...,3]-g[0])/(g[1]-g[0]),0,1)
    lab,k=nd.label(al>.4); sz=nd.sum(al>.4,lab,range(1,k+1)); 
    keep=np.isin(lab,1+np.where(sz>sz.max()*.08)[0]); al*=nd.binary_dilation(keep,iterations=3)
    fill=nd.binary_fill_holes(al>.5); small=fill&~(al>.5); l2,k2=nd.label(small)
    for i in range(1,k2+1):
        if (l2==i).sum()<al.size*.0012: al[l2==i]=1
    return a[...,:3],al
def crop(rgb,al,pad=40,bottom=True):
    ys,xs=np.where(al>.05);return rgb,al,(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
def save(rgb,al,box,name,scale=1,out=0,flat=None):
    im=Image.fromarray((np.dstack([rgb,al])*255).clip(0,255).astype('uint8')).crop(box)
    if scale!=1: im=im.resize((int(im.width*scale),int(im.height*scale)),Image.LANCZOS); r=im.convert('RGB').filter(ImageFilter.UnsharpMask(2,60,2)); r.putalpha(im.getchannel('A')); im=r
    p=out+6; c=Image.new('RGBA',(im.width+2*p,im.height+2*p)); c.paste(im,(p,p))
    if out:
        m=np.asarray(c.getchannel('A')).astype(np.float32)/255
        d=nd.distance_transform_edt(m<.5); o=np.clip(out-d+.5,0,1); o=nd.gaussian_filter(o,1)
        w=Image.new('RGBA',c.size,(250,251,247,0)); w.putalpha(Image.fromarray((o*255).astype('uint8'))); w.alpha_composite(c); c=w
    c.save(f'img/{name}.png'); print(name,c.size)
def bw(rgb,al,y0,x0=0,x1=1,keepcol=True):
    g=(rgb@np.array([.3,.55,.15])); g=np.clip((g-.04)*1.12,0,1)**.92; G=np.repeat(g[...,None],3,2)
    if not keepcol:return G
    hsv=np.asarray(Image.fromarray((rgb*255).astype('uint8')).convert('HSV')).astype(np.float32); h=hsv[...,0]*360/255; s=hsv[...,1]/255; H,W=g.shape
    m=((h>195)&(h<250)&(s>.42)); m[:int(H*y0)]=0; m[:,:int(W*x0)]=0;m[:,int(W*x1):]=0
    m=nd.binary_closing(m,iterations=max(3,W//220)); l,k=nd.label(m); 
    if k: sz=nd.sum(m,l,range(1,k+1)); m=np.isin(l,1+np.where(sz>sz.max()*.05)[0])
    m=nd.gaussian_filter(m.astype(np.float32),1.6)[...,None]; return G*(1-m)+rgb*m
for n,y0,sc,o in [('sit',.69,.72,12),('stand',.86,1.38,11),('legs',.55,1.2,0),('tie',.68,1.2,11),('pair',0,1,0),('side',0,1.6,0)]:
    rgb,al=load(n); b=crop(rgb,al)[2]
    save(rgb,al,b,n+'_c',sc,o); save(bw(rgb,al,y0),al,b,n+'_b',sc,o)
    if n in('pair','side'): save(bw(rgb,al,0,keepcol=False),al,b,n+'_g',sc,0)
