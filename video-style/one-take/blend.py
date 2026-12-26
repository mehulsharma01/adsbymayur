"""Averages the sub-frames from render.js and encodes the silent video."""
import glob,os,subprocess,sys;import numpy as np;from PIL import Image
d=os.path.dirname(os.path.abspath(__file__));g={}
for f in sorted(glob.glob(d+'/fr/*.jpg')):g.setdefault(os.path.basename(f)[:4],[]).append(f)
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE)
for k in sorted(g):
    a=[np.asarray(Image.open(f).convert('RGB'),np.uint16) for f in g[k]];p.stdin.write((sum(a)//len(a)).astype(np.uint8).tobytes())
p.stdin.close();p.wait();print(len(g),'frames')
