import subprocess,numpy as np,soundfile as sf,json
SR=48000;x=np.frombuffer(subprocess.run('ffmpeg -v error -i p8_vo.mp3 -f f32le -ac 1 -ar 48000 -'.split(),capture_output=True).stdout,np.float32)
G=[(4.76,.7),(10.6,.6),(13.18,1.1),(18.72,.6),(20.4,1.1),(24.4,.6),(26.52,1.1),(31.0,.6),(33.62,1.1),(37.72,.6),(40.3,1.2)]
e=np.convolve(x**2,np.ones(1440)/1440,'same');out=[];last=0;off=0;M=[]
for g,d in G:
    a,b=int((g-.16)*SR),int((g+.16)*SR);c=a+int(np.argmin(e[a:b]));print(round(c/SR,2),round(10*np.log10(e[c]+1e-9)),end=' | ')
    s=x[last:c].copy();f=240;s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f);out+=[s,np.zeros(int(d*SR),np.float32)];M.append((c/SR,d));last=c
out.append(x[last:]);sf.write('p8_gap.wav',np.concatenate(out),SR);json.dump(M,open('p8_map.json','w'))
