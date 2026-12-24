#!/bin/bash
# tools/render.sh <reel> <seconds> <mixed.wav>   1080x1920, 30 fps, 4 sub-frames per frame for motion blur
set -e; N=$(python3 -c "print(round($2*120))"); python3 tools/build.py $1; rm -rf .frames; mkdir .frames
node tools/sub.js $1.html .frames sub 0 $N
ffmpeg -nostdin -v error -y -framerate 120 -i .frames/f%05d.jpg -i $3 -vf "tmix=frames=4:weights='1 1 1 1',select='eq(mod(n,4),3)',setpts=N/30/TB,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -r 30 -c:v libx264 -crf 17 -maxrate 16M -bufsize 24M -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart -t $2 $1.mp4
