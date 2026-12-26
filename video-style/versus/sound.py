"""Cut times come from the first word of each line in the voice. Writes timing.js, sfx.json and mix.wav."""
import json,subprocess
CUT,RATE,OFF=.12,1.18,.12                     # trimmed head, voice speed, delay added by mix.py
LINES=[3.12,4.48,5.76,7.12,8.40,9.84,11.36]    # word starts in voice.mp3: six pairs, then the end card
CTA,KEY,END=13.92,14.32,15.84
at=lambda t:(t-CUT)/RATE+OFF
S=[0]+[round((at(t)-.10)*30)/30 for t in LINES];dur=round((at(END)+.75)*30)/30
tm=dict(scenes=S,dur=dur,pill=1.0,cta=at(CTA)-.45-S[-1],key=at(KEY)-S[-1])
open('timing.js','w').write('window.TM='+json.dumps(tm)+';\n')
fx=[['pop',.02,-15],['pop',1.0,-13]]
for s in S[1:-1]: fx+=[['whoosh',max(0,s-.06),-15],['click',s+.12,-15]]
fx+=[['whoosh',S[-1]-.06,-12],['pop',S[-1]+tm['cta'],-11],['ding',S[-1]+tm['key'],-14]]
json.dump(fx,open('sfx.json','w'))
r=lambda *a:subprocess.run(['ffmpeg','-y','-v','error',*a],check=True)
r('-ss',str(CUT),'-i','voice.mp3','-af',f'rubberband=tempo={RATE}','v.wav');r('-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-t',str(dur),'fx.wav')
subprocess.run(['python3','../engine/mix.py','v.wav','none','fx.wav','sfx.json',str(dur),'mix0.wav'],check=True);r('-i','mix0.wav','-af','volume=-1.2dB','mix.wav');print(S,dur)
