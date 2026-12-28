"""Voice (Gaston, 1.12x) plus soft pops, clicks and a chime. Writes mix.wav."""
import subprocess,sys,numpy as np,wave
sys.path.insert(0,'../../engine');import sfx
SR=44100;DUR=18.8;W=lambda x:x/1.12+.1
run=lambda *a:subprocess.run(['ffmpeg','-y','-v','error',*a],check=True)
run('-i','voice.mp3','-af',f'atempo=1.12,highpass=f=70,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120,loudnorm=I=-16:TP=-2,aresample={SR},adelay=100:all=1,apad,atrim=0:{DUR}','-ac','1','v.wav')
run('-i','../../../video-system/sfx/click.mp3','-af',f'silenceremove=start_periods=1:start_threshold=-45dB,aresample={SR}','-ac','1','ck.wav')
sfx.make('.');a=sfx._read('v.wav')[:int(SR*DUR)];n=len(a);a=np.concatenate([a,np.zeros(SR*2)])
g=lambda f:(lambda x:x/abs(x).max())(sfx._read(f))
pop,hit,ch,ck=[g(f) for f in('pop.wav','soft_hit.wav','soft_chime.wav','ck.wav')]
ev=[(t,ck,.04) for t in(.1,.2,.3,.42,.56,.74)]                         # the counter ticking up, slowing down
ev+=[(W(1.76)+.05,ck,.2)]
ev+=[(W(1.76)-.02,hit,.4),(W(5.56),ck,.3),(W(11.12),ck,.3),(W(11.92)-.05,hit,.22)]
ev+=[(W(t)-.02,pop,.14) for t in(2.96,4.16,7.6,9.84)]+[(W(10.64)+.3,pop,.14),(W(13.52)+.08,pop,.18),(W(14.4)+.08,pop,.18),(W(15.44),pop,.12)]
ev+=[(W(17.04)-.34,ch,.12)]
for t,s,v in ev:
    i=int(max(0,t)*SR);a[i:i+len(s)]+=s[:len(a)-i]*v
sfx._save('m0.wav',a[:n]*.7);run('-i','m0.wav','-af','loudnorm=I=-14:TP=-2:LRA=11,volume=1.5dB,alimiter=limit=0.84:level=false','-ar','48000','mix.wav')
