#!/usr/bin/env python3
"""Regenerate Wordrail's original score and/or its offline English pronunciations.

python tools/make-audio.py [--music|--words|--all]
Dependencies for regeneration only: Python 3, NumPy, FFmpeg with libmp3lame + flite,
Node 22.18+ (to read the TypeScript vocabulary). Playback needs none of these tools.
"""
from __future__ import annotations
import argparse, io, json, math, re, subprocess, tempfile, wave
from wordrail_flite import exceptions
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public'/'audio'
def run(*args, data=None):
    return subprocess.run(args, input=data, stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True).stdout
def score():
    rate=44100; bpm=106; beat=60/bpm; bar=4*beat; bars=16
    N=round(rate*bars*bar); mix=np.zeros((N,2),dtype=np.float64); R=np.random.default_rng(721041)
    def put(st, a, pan=0):
        off=round(st*rate)%N; n=len(a); l=np.sqrt((1-pan)*.5);r=np.sqrt((1+pan)*.5)
        stereo=a[:,None]*np.array([l,r])[None,:];head=min(N-off,n)
        mix[off:off+head]+=stereo[:head]
        if head<n: mix[:n-head]+=stereo[head:]
    def tdur(s):return np.arange(round(s*rate))/rate
    def hz(note): return 440*2**((note-69)/12)
    def pluck(t0,note,vol,pan,decay=2.6,delay=True):
        t=tdur(1.85);freq=hz(note);omega=2*np.pi*freq
        amp=vol*np.minimum(1,t/.004)*np.exp(-t*decay)*np.maximum(0,np.minimum(1,(t[-1]-t)/.07))
        # Felt plucked keys with a brief brighter inharmonic attack.
        a=amp*(.78*np.sin(omega*t+.18*np.sin(omega*2*t)*np.exp(-8*t))
           +.19*np.sin(omega*2*t)*np.exp(-t*4)+.08*np.sin(omega*3.013*t)*np.exp(-t*7))
        put(t0,a,pan)
        if delay:
            put(t0+.19,a*.092,-pan*.7);put(t0+.34,a*.041,pan*.5)
    def bass(t0,note,length,vol):
        t=tdur(length+.09); f=hz(note);w=2*np.pi*f
        env=(1-np.exp(-t*77))*np.exp(-.9*t)*np.exp(-50*np.maximum(t-length,0))
        put(t0,vol*env*(.79*np.sin(w*t)+.17*np.sin(2*w*t)+.045*np.sin(3*w*t)))
    def pad(t0,notes):
        duration=bar+.21;t=tdur(duration); env=np.clip(t/.19,0,1)**1.4*np.clip((duration-t)/.32,0,1)**1.5
        for i,note in enumerate(notes):
            f=hz(note);w=2*np.pi*f;a=.021*env*(np.sin(w*t)+.20*np.sin(w*t*2))
            put(t0,a,[-.4,.08,.46,-.18][i%4])
    def kick(st,strong):
        t=tdur(.26);phase=2*np.pi*(50*t+64*.046*(1-np.exp(-t/.046)))
        a=.21*strong*(1-np.exp(-t*260))*np.exp(-t*17)*np.sin(phase)
        put(st,a)
    def rim(st,strong):
        t=tdur(.105);noise=R.standard_normal(len(t));h=noise-np.roll(noise,1);h[0]=0
        a=strong*(.032*h*np.exp(-t*54)+.047*np.sin(2*np.pi*1350*t)*np.exp(-t*74)
          +.036*np.sin(2*np.pi*630*t)*np.exp(-t*52))*np.minimum(1,t/.002)
        put(st,a,.17);put(st+.12,a*.075,-.15)
    def shaker(st,closed,level,pan):
        t=tdur(.062 if closed else .125);n=R.standard_normal(len(t));h=n-2*np.roll(n,1)+np.roll(n,2);h[:2]=0
        a=.008*level*np.minimum(1,t/.004)*h*np.exp(-t*(67 if closed else 36));put(st,a,pan)
    # Original ascending/departure and resolving/responding cells in D major.
    progression=[(38,[57,61,64,66]),(35,[54,57,62,66]),(43,[55,59,62,66]),(40,[55,59,62,66]),
                 (38,[54,57,61,64]),(42,[54,57,61,64]),(43,[55,59,62,66]),(45,[55,59,61,64])]
    cells=[[(.50,69,1),(1.25,73,.83),(3,71,.88)],[(.75,66,.83),(2.25,62,.80)],
           [(.5,67,.88),(1.25,71,.80),(2.75,74,.9)],[(.25,71,.65),(2,69,1)],
           [(.5,66,.88),(2.75,73,.85)],[(.75,69,.75),(1.5,68,.63),(3,66,.79)],
           [(.25,67,.87),(1.5,71,.74),(2.75,69,.82)],[(1,64,.8),(2.5,61,.66)]]
    for b in range(bars):
        root,notes=progression[b%8];st=b*bar;pad(st,notes)
        for bt,amp in ((0,1),(2,.82)):kick(st+bt*beat,amp)
        if b%4==3:kick(st+3.5*beat,.54)
        for bt,amp in ((1,.93),(3,1.02)):rim(st+bt*beat,amp)
        for j in range(8):
            shaker(st+(j*0.5+(0.03 if j%2 else 0))*beat,j%4!=3,[.57,.98,.5,.82][j%4],-.29+.09*(j%3))
        for bt,n,l,v in [(0,root,1.05,.17),(1.6,root+12,.35,.10),(2,root,.65,.15),(3.18,root+7,.48,.115)]:
            bass(st+bt*beat,n,l*beat,v)
        for bt,n,v in cells[b%8]:
            if b>=8 and b%4 in (0,2) and bt>=2.7:n+=2
            pluck(st+bt*beat,n,.125*v,(-.25 if b%2 else .27)+bt*.02)
        if b in (3,7,11):pluck(st+3.65*beat,76 if b==11 else 73,.044,-.52,3.5)
        if b>=8 and b%2==0:
            for bt,n in ((1.85,notes[1]+12),(3.57,notes[0]+12)):pluck(st+bt*beat,n,.037,-.47,4)
    # Gentle master bounding, then integer down-mix only once.
    x=np.tanh(mix*1.23);x*=.78/max(abs(x.max()),abs(x.min()))
    mem=io.BytesIO()
    with wave.open(mem,'wb') as f:
        f.setnchannels(2);f.setsampwidth(2);f.setframerate(rate);f.writeframes((x*32767).astype('<i2').tobytes())
    run('ffmpeg','-nostdin','-hide_banner','-loglevel','error','-y','-i','pipe:0','-map_metadata','-1',
        '-c:a','libmp3lame','-b:a','112k','-metadata','title=Harbor Switchback','-metadata','artist=Wordrail',
        '-f','mp3',str(OUT/'harbor-loop.mp3'),data=mem.getvalue())
    print('Harbor Switchback: %.3fs, %d samples, %d bars'%(N/rate,N,bars))
def words():
    file=(ROOT/'src/words.ts').as_uri()
    raw=run('node','--disable-warning=ExperimentalWarning','--input-type=module','--eval',
        "import {WORDS} from "+json.dumps(file)+";console.log(JSON.stringify(WORDS.filter(w=>!w.generated).map(w=>({word:w.word,pos:w.pos}))))")
    entries=json.loads(raw); spellings=sorted(set(w['word'].lower() for w in entries))
    out=OUT/'words';out.mkdir(parents=True,exist_ok=True)
    tmp=tempfile.TemporaryDirectory(prefix='rail-pronunciations-')
    overrides=exceptions(ROOT/'tools/audio-phones.txt',Path(tmp.name),set(spellings))
    def render(w):
        if not re.fullmatch(r"[a-z]+(?:[- ][a-z]+)*",w): raise ValueError('Review unusual spelling '+w)
        graph=f"flite=voice=slt:text='{w}':nb_samples=512"
        inputs=['-i',str(overrides[w])] if w in overrides else ['-f','lavfi','-i',graph]
        run('ffmpeg','-nostdin','-hide_banner','-loglevel','error','-y','-filter_threads','1',*inputs,
           '-af','silenceremove=start_periods=1:start_duration=0.008:start_threshold=-54dB,apad=pad_dur=0.045',
           '-c:a','libmp3lame','-b:a','40k','-ar','22050','-ac','1','-map_metadata','-1','-metadata','title='+w,str(out/(w+'.mp3')))
        return w
    with ThreadPoolExecutor(max_workers=4) as pool: list(pool.map(render,spellings))
    tmp.cleanup();print('Spoken headwords:',len(spellings),' | verified POS-sensitive hints:',len(overrides))
if __name__=='__main__':
    parser=argparse.ArgumentParser();group=parser.add_mutually_exclusive_group()
    for x in ['music','words','all']:group.add_argument('--'+x,action='store_true')
    a=parser.parse_args();OUT.mkdir(parents=True,exist_ok=True)
    if not a.words:score()
    if not a.music:words()
