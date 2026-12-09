#!/usr/bin/env python3
"""Decode the actual distributable files. Check coverage against the live TypeScript bank."""
import json, re, subprocess, sys
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import numpy as np
ROOT=Path(__file__).resolve().parents[1]
A=ROOT/'public/audio'
entries=json.loads(subprocess.check_output(['node','--disable-warning=ExperimentalWarning','--input-type=module','--eval',"import {WORDS} from "+json.dumps((ROOT/'src/words.ts').as_uri())+";console.log(JSON.stringify(WORDS.filter(w=>!w.generated).map(w=>w.word.toLowerCase())))"]))
names=sorted(set(entries))
absent=[n for n in names if not (A/'words'/(n+'.mp3')).is_file()]
assert not absent, f'Missing recordings for {absent}'
extras=sorted(p.stem for p in (A/'words').glob('*.mp3') if p.stem not in names)
assert not extras, f'Stale/out-of-bank recordings: {extras}'
def metrics(path,channels,rate):
    b=subprocess.check_output(['ffmpeg','-nostdin','-hide_banner','-v','error','-i',str(path),'-ar',str(rate),'-ac',str(channels),'-f','f32le','-'])
    a=np.frombuffer(b,dtype='<f4').reshape((-1,channels))
    return len(a)/rate,float(np.abs(a).max()),float(np.sqrt(np.mean(a*a))),int(np.count_nonzero(np.abs(a)>=1.0)),float(np.linalg.norm(a[0]-a[-1]))
def voice(w):
    d,p,r,clip,_=metrics(A/'words'/(w+'.mp3'),1,22050)
    assert .21<d<3.5 and .04<p<1.0 and .008<r<.45 and not clip, f'{w}: duration={d}, peak={p}, rms={r}, clipped={clip}';return [w,d,p,r]
with ThreadPoolExecutor(max_workers=4) as pool: table=list(pool.map(voice,names))
track=metrics(A/'harbor-loop.mp3',2,44100);d,p,r,clip,jump=track
assert abs(d-(16*4*60/106))<.0001 and .4<p<1 and .065<r<.45 and clip==0 and jump<.02,track
print(json.dumps(dict(spellings=len(names),senses=len(entries),duration_seconds=[min(x[1] for x in table),max(x[1] for x in table)],voice_peak_range=[min(x[2] for x in table),max(x[2] for x in table)],music_duration=d,music_peak=p,music_rms=r,music_seam_delta=jump),indent=2))
