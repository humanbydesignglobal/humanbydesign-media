#!/bin/bash
# usage: run.sh <dir> <voice mp3>
set -e
cd $1
cp /home/claude/rk/{asr.py,align2.py,subs.py,build.py} .
mkdir -p fr
cp "$2" voice.mp3
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 voice.mp3); D=$(python3 -c "print(round($D,2))")
sed -i "s/^END=.*/END=$D/" timing.py
ffmpeg -y -loglevel error -i voice.mp3 -ar 16000 -ac 1 voice16.wav
python3 frames.py
python3 asr.py >/dev/null 2>&1
python3 align2.py > align.txt
python3 - <<'PY'
import numpy as np, json
from PIL import Image
B={'l':np.asarray(Image.open('fr/_blank_l.png').convert('L'),float),'d':np.asarray(Image.open('fr/_blank_d.png').convert('L'),float),'w':np.asarray(Image.open('fr/_blank_w.png').convert('L'),float)}
T=json.load(open('timeline.json'));ks=sorted({r['frame'] for r in T})
bad=[]
for k in ks:
    kind='w' if k=='1a' else 'd' if k=='7' else 'l'
    a=np.asarray(Image.open(f'fr/{k}.png').convert('L'),float); d=np.abs(a-B[kind])>35
    if d[1335:1560].any(1).sum(): bad.append(k)
print('ZONE BAD',bad)
PY
sed -i "s/END=[0-9.]*;FPS/END=$D;FPS/" build.py
python3 subs.py
python3 build.py >/dev/null
python3 -c "from PIL import Image; Image.open('fr/cover.png').convert('RGB').save('cover.jpg',quality=92)"
python3 - <<'PY'
import json,subprocess
from PIL import Image
T=json.load(open('timeline.json'))
ts=[r['start']+0.6 for r in T]
seen=[];pick=[]
for r,t in zip(T,ts):
    if r['frame'] not in seen: seen.append(r['frame']);pick.append(t)
n=len(pick);im=Image.new('RGB',(270*7,480*((n+6)//7)),'white')
for i,t in enumerate(pick):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(t),'-i','reel.mp4','-frames:v','1','-vf','scale=270:480','_p.png'])
    im.paste(Image.open('_p.png'),((i%7)*270,(i//7)*480))
im.save('sheet.png')
PY
echo DONE $D
