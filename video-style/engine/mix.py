"""mix.py <voice.wav> none <fx.wav> <sfx.json> <dur> <out.wav>
Our style is always "none" (no music). The music branch is kept only for reference."""
import subprocess,json,sys
voice,music,fx,sj,DUR,out=sys.argv[1],sys.argv[2],sys.argv[3],sys.argv[4],float(sys.argv[5]),sys.argv[6]
import os
S6=os.path.dirname(os.path.abspath(__file__));OFF=0.12  # sound effects are read from engine/sfx
run=lambda a:subprocess.run(['ffmpeg','-y','-v','error']+a,check=True)
C=json.load(open(sj));LEN={'typing':0.9}
files=sorted(set(c[0] for c in C));inp=[];idx={}
for i,n in enumerate(files): inp+=['-i',f'{S6}/sfx/{n}.mp3'];idx[n]=i
f=[];lab=[]
for n in files:
    cnt=sum(1 for c in C if c[0]==n)
    f.append(f'[{idx[n]}:a]silenceremove=start_periods=1:start_threshold=-45dB,aresample=48000,aformat=channel_layouts=stereo,dynaudnorm=p=0.9:m=3,asplit={cnt}'+''.join(f'[{n}{k}]' for k in range(cnt)))
k2={n:0 for n in files}
for j,(n,t,db) in enumerate(C):
    k=k2[n];k2[n]+=1;extra=''
    if n in LEN: d=LEN[n];extra=f',atrim=0:{d},afade=t=out:st={d-0.08}:d=0.08'
    f.append(f'[{n}{k}]volume={db}dB{extra},adelay={max(0,int(t*1000))}:all=1[s{j}]');lab.append(f'[s{j}]')
f.append(f'anullsrc=r=48000:cl=stereo,atrim=0:{DUR}[base]');f.append('[base]'+''.join(lab)+f'amix=inputs={len(lab)+1}:normalize=0:duration=first[out]')
sfxw=out.replace('.wav','_sfx.wav');run(inp+['-filter_complex',';'.join(f),'-map','[out]',sfxw])
if music=='none':
    run(['-i',voice,'-i',fx,'-i',sfxw,'-filter_complex',
     f'[0:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=70,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120:makeup=2,loudnorm=I=-16:TP=-2:LRA=7,adelay={int(OFF*1000)}:all=1,apad=pad_dur=5,atrim=0:{DUR}[v];'
     f'[1:a]atrim=0:{DUR},volume=-3dB[fx];[2:a]volume=1dB[sx];'
     '[v][fx][sx]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.2:LRA=11,alimiter=limit=0.9[o]',
     '-map','[o]','-ar','48000',out]);print('ok',out);sys.exit()
run(['-i',voice,'-i',music,'-i',fx,'-i',sfxw,'-filter_complex',
 f'[0:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=70,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120:makeup=2,loudnorm=I=-16:TP=-2:LRA=7,adelay={int(OFF*1000)}:all=1,apad=pad_dur=5,atrim=0:{DUR},asplit=2[v][vk];'
 f'[1:a]atrim=0:{DUR},loudnorm=I=-19:TP=-3,equalizer=f=2500:t=q:w=1.2:g=-3[m0];'
 '[m0][vk]sidechaincompress=threshold=0.025:ratio=5:attack=12:release=280:makeup=1[md];'
 f'[2:a]atrim=0:{DUR},volume=-4dB[fx];[3:a]volume=0dB[sx];'
 '[md][v][fx][sx]amix=inputs=4:normalize=0:duration=first,loudnorm=I=-14:TP=-1.2:LRA=10,alimiter=limit=0.9[o]',
 '-map','[o]','-ar','48000',out])
print('ok',out)
