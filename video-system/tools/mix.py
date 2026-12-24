# python3 tools/mix.py cues.py seconds voice.wav out.wav
import numpy as np,subprocess
import sys
SR=48000;D=float(sys.argv[2]);N=int(SR*D)
def ld(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    x=np.frombuffer(r,np.float32).reshape(-1,2).copy()
    a=np.abs(x).max(1);i=np.argmax(a>a.max()*.04);x=x[i:];return x/np.abs(x).max()
import glob,os
F={os.path.basename(f)[:-4]:ld(f) for f in glob.glob('sfx/*.mp3')}
def pk(k):return np.argmax(np.convolve(np.abs(F[k]).max(1),np.ones(480)/480,'same'))/SR
sx=np.zeros((N+SR*4,2),np.float32)
def put(k,t,db,ln=None,pan=0,align=False,rate=1.0):
    x=F[k]
    if rate!=1: i=np.arange(0,len(x)-1,rate);x=np.stack([np.interp(i,np.arange(len(x)),x[:,c]) for c in(0,1)],1)
    if ln: x=x[:int(ln*SR)].copy();n=min(len(x),int(.06*SR));x[-n:]*=np.linspace(1,0,n)[:,None]
    if align: t-=pk(k)/rate
    s=int(t*SR); 
    if s<0:x=x[-s:];s=0
    g=10**(db/20);sx[s:s+len(x)]+=x*g*np.array([1-max(0,pan),1+min(0,pan)])
def thud(t,db=-15):  # soft low cut impact
    n=int(.28*SR);u=np.arange(n)/SR;y=np.sin(2*np.pi*(48*u+34*(1-np.exp(-u*26))/26*1.6))*np.exp(-u*15);s=int(t*SR);sx[s:s+n]+=(y*10**(db/20))[:,None]
W=lambda t,db=-22,r=1:put('whoosh' if r==1 else 's_whoosh',t,db,align=True,ln=1.0)
exec(open(sys.argv[1]).read())
import soundfile as sf
sf.write('sfx.wav',sx[:N],SR)
subprocess.run(['ffmpeg','-y','-v','error','-i',sys.argv[3],'-i','sfx.wav','-filter_complex',f'[0:a]aformat=channel_layouts=stereo,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120:makeup=2,loudnorm=I=-16:TP=-2:LRA=7,aresample=48000,adelay=120:all=1,apad,atrim=0:{D},asplit[v][k];[1:a][k]sidechaincompress=threshold=0.05:ratio=2:attack=5:release=120[s];[v][s]amix=2:normalize=0,volume=2dB,alimiter=limit=0.86:level=false[o]','-map','[o]','-ar','48000',sys.argv[4]],check=True)
