"""Voice plus a few effects placed on the camera moves. Writes mix.wav."""
import json,subprocess
DUR=28.0;fx=[['whoosh',t,-9] for t in (7.25,10.8,13.7,17.2)]+[['whoosh',18.95,-6],['whoosh',19.4,-9],['whoosh',27.35,-9]]
fx+=[['pop',t,-17] for t in (1.8,3.62,5.42,9.36,12.4,15.4,17.95,18.2,18.45,21.3,23.35)]+[['ding',25.15,-15]]
json.dump(fx,open('sfx.json','w'));r=lambda *a:subprocess.run(['ffmpeg','-y','-v','error',*a],check=True)
r('-ss','0.08','-i','voice.mp3','v.wav');r('-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-t',str(DUR),'fx.wav')
subprocess.run(['python3','../engine/mix.py','v.wav','none','fx.wav','sfx.json',str(DUR),'mix0.wav'],check=True);r('-i','mix0.wav','-af','volume=-1.2dB','mix.wav')
