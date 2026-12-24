import sys,glob
from PIL import Image
d,o,c,w,h=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
fs=sorted(glob.glob(d+"/*.jpg"),key=lambda f:float(f.split("/")[-1][1:-4]));n=(len(fs)+c-1)//c
W=Image.new("RGB",(c*w,n*h))
for i,f in enumerate(fs):W.paste(Image.open(f).resize((w-4,h-4)),((i%c)*w,(i//c)*h))
W.save(o)
