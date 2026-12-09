#!/usr/bin/env python3
"""Create small first-party voice shards without runtime synthesis or API calls.

Inputs: bundled words.ts + optional pinned CMUdict. Build on Linux with Flite
2.2 SLT, LAME, NumPy, Node 22.18+; no native library is shipped to the browser.
This preserves the original curated MP3 assets byte-for-byte.
"""
from __future__ import annotations
import argparse, ctypes as C, hashlib, json, re, struct, subprocess, tempfile
from collections import Counter
from pathlib import Path
import numpy as np
from wordrail_flite import P,S,I,F,loadlib,native

ROOT=Path(__file__).resolve().parents[1]
SLOTS=24       # A cold word costs a small shard, not the full speech catalogue.
MAGIC=b'WRV1'
CMU_SHA='74790861f652b15e4ac49015a90074ad62a27690'
CMU_DIGEST='81917843c7f44ce2b094ac63873c2c7a4cf802040792c455ba3ca406891c3d22'
T={'aa':'ɑ','ae':'æ','ah':'ʌ','ao':'ɔ','aw':'aʊ','ax':'ə','ay':'aɪ','b':'b','ch':'tʃ','d':'d','dh':'ð','eh':'ɛ','er':'ɝ','ey':'eɪ','f':'f','g':'ɡ','hh':'h','ih':'ɪ','iy':'i','jh':'dʒ','k':'k','l':'l','m':'m','n':'n','ng':'ŋ','ow':'oʊ','oy':'ɔɪ','p':'p','r':'ɹ','s':'s','sh':'ʃ','t':'t','th':'θ','uh':'ʊ','uw':'u','v':'v','w':'w','y':'j','z':'z','zh':'ʒ'}
PHRASE={'b.c.':'bee see','i.e.':'eye ee','p.m.':'pea em','résumé':'wavelotus','x-ray':'ex ray'}
WORD_RE=re.compile(r"[a-z]+(?:[ '-][a-z]+)*$")
EXTRASHA=re.compile(r'\([0-9]+\)$')

def lexical(path):
    result={}
    for line in path.read_text(encoding='utf8').splitlines():
        if not line or line.startswith('#'): continue
        word, phones=line.split(' : ',1)
        result[word]=phones
    return result

def source_words():
    f=(ROOT/'src/words.ts').as_uri()
    code="import {WORDS} from "+json.dumps(f)+";console.log(JSON.stringify(WORDS.map(w=>[w.word,w.id,!!w.generated])))"
    return json.loads(subprocess.check_output(['node','--disable-warning=ExperimentalWarning','--input-type=module','--eval',code]))

def cmu_entries(path, wanted):
    out={}
    if not path:return out
    checksum=hashlib.sha256(path.read_bytes()).hexdigest()
    if checksum!=CMU_DIGEST:
        raise SystemExit('CMUdict hash differs; use the pinned file '+CMU_SHA)
    print('CMUdict SHA256',checksum,flush=True)
    for ln in path.read_text(encoding='utf8').splitlines():
        ln=ln.split(' #',1)[0].strip()
        if not ln or ln.startswith(';'):continue
        word, *phones=ln.lower().split()
        if word not in wanted or EXTRASHA.search(word):continue
        p=[]
        for ph in phones:
            if ph[-1].isdigit():
                if ph=='ah0': ph='ax0'
                else: ph=ph[:-1]+('0' if ph[-1]=='0' else '1')
            p.append(ph)
        out[word]=' '.join(p)
    return out

class Wave(C.Structure):
    _fields_=[('type',S),('sample_rate',I),('frames',I),('channels',I),('samples',C.POINTER(C.c_short))]

class Voice:
    def __init__(self,addendum):
        f=loadlib('flite');vs=loadlib('flite_cmu_us_slt')
        native(f,'flite_init',I)()
        self.voice=native(vs,'register_cmu_us_slt',P,S)(None)
        native(f,'flite_voice_add_lex_addenda',None,P,S)(self.voice,str(addendum).encode())
        self.synth=native(f,'flite_synth_text',P,S,P)
        self.wave=native(f,'utt_wave',C.POINTER(Wave),P)
        self.rel=native(f,'utt_relation',P,P,S)
        self.head=native(f,'relation_head',P,P)
        self.nxt=native(f,'item_next',P,P)
        self.feature=native(f,'ffeature_string',S,P,S)
        self.end=native(f,'ffeature_float',F,P,S)
        self.asr=native(f,'item_as',P,P,S)
        self.parent=native(f,'item_parent',P,P)
        self.free=native(f,'delete_utterance',None,P)

    def raw(self,text):
        utter=self.synth(text.encode('ascii'),self.voice)
        if not utter: raise ValueError('Failed synthesis: '+text)
        try:
            node=self.head(self.rel(utter,b'Segment'))
            first=None;last=0.;end=0.; syllables=[]; trace=[]
            prev_syl=None
            while node:
                name=self.feature(node,b'name').decode()
                t=self.end(node,b'end')
                if name not in ('pau','sil'):
                    if first is None:first=end
                    last=t
                    syl=self.parent(self.asr(node,b'SylStructure'))
                    stress=self.feature(node,b'R:SylStructure.parent.stress').decode()=='1'
                    if syl!=prev_syl or not syllables: syllables.append([stress,[]]);prev_syl=syl
                    syllables[-1][1].append(name)
                    trace.append(name+('1' if stress else '0') if name[0] in 'aeiou' else name)
                node=self.nxt(node);end=t
            if first is None or last-first<.05:raise ValueError('Empty phone trace: '+text)
            samples=self.wave(utter).contents
            if samples.channels!=1 or samples.sample_rate!=16000: raise ValueError('Unexpected Flite data format')
            pcm=np.ctypeslib.as_array(samples.samples,shape=(samples.frames,))
            # Use Segment endpoints, not an amplitude threshold: quiet /h/,
            # /f/, /s/ or final stops are preserved. Keep extra real release,
            # then house silence to leave decoder/autoplay a safety margin.
            rs=round((first-.045)*16000);re_=round((last+.125)*16000)
            valid=pcm[max(rs,0):min(re_,samples.frames)].copy().astype(np.float32)
            mx=float(np.abs(valid).max())
            if mx<500:raise ValueError('Abnormally weak '+text)
            valid*=min(2.3,26600/mx)
            pack=np.pad(np.rint(np.clip(valid,-32600,32600)).astype(np.int16),(max(0,-rs)+288,max(0,re_-samples.frames)+960))
            if len(pack)/16000>4.2:raise ValueError('Unexpected long phrase '+text)
            # Convert the actual US speech segments, not the mixed ECDICT
            # annotations. Monosyllables omit primary stress marks.
            ipa=[]
            marked=False
            mult=len(syllables)>1
            for stress, seq in syllables:
                if mult and stress and not marked:ipa.append('ˈ');marked=True
                elif mult and stress and marked:ipa.append('ˌ')
                ipa.extend(('ɚ' if p=='er' and not stress else T.get(p,p)) for p in seq)
            return pack,''.join(ipa),trace
        finally:self.free(utter)

class MP3:
    def __init__(self):
        l=loadlib('mp3lame');self.init=native(l,'lame_init',P)
        self.param=native(l,'lame_init_params',I,P)
        u=C.POINTER(C.c_ubyte);sh=C.POINTER(C.c_short)
        self.encode=native(l,'lame_encode_buffer',I,P,sh,sh,I,u,I)
        self.flush=native(l,'lame_encode_flush',I,P,u,I)
        self.tag=native(l,'lame_get_lametag_frame',C.c_size_t,P,u,C.c_size_t)
        self.close=native(l,'lame_close',I,P)
        values={'num_channels':1,'in_samplerate':16000,'out_samplerate':16000,'mode':3,'brate':24,'quality':3,'bWriteVbrTag':1,'write_id3tag_automatic':0}
        self.settings=[(native(l,'lame_set_'+k,I,P,I),v) for k,v in values.items()]
    def make(self,pcm):
        g=self.init()
        try:
            for f,v in self.settings:f(g,v)
            assert self.param(g)>=0
            dst=(C.c_ubyte*16384)()
            src=pcm.ctypes.data_as(C.POINTER(C.c_short))
            n=self.encode(g,src,src,len(pcm),dst,len(dst));assert n>=0
            b=bytes(dst[:n])
            n=self.flush(g,dst,len(dst));assert n>0
            b+=bytes(dst[:n]);tag=self.tag(g,dst,len(dst))
            return bytes(dst[:tag])+b[tag:] if tag>0 else b
        finally:self.close(g)

def pack(path,blobs):
    head=8+8*len(blobs);offset=head
    with path.open('wb') as f:
        f.write(MAGIC+struct.pack('<I',len(blobs)))
        for b in blobs:f.write(struct.pack('<II',offset,len(b)));offset+=len(b)
        for b in blobs:f.write(b)

def main():
    api=argparse.ArgumentParser();api.add_argument('--cmudict',type=Path);api.add_argument('--limit',type=int);api.add_argument('--inspect',nargs='*');
    a=api.parse_args()
    entries=source_words();files={p.stem for p in (ROOT/'public/audio/words').glob('*.mp3')}
    forms={}
    for spelling,_,generated in entries:forms.setdefault(spelling.lower(),spelling)
    out=ROOT/'public/audio/us-v1'
    dst=ROOT/'src/speech-index.ts'
    if a.limit or a.inspect:
        out=Path(tempfile.mkdtemp(prefix='voice-preview-'));dst=out/'index.ts'
    out.mkdir(exist_ok=True,parents=True)
    curated=lexical(ROOT/'tools/audio-phones.txt')
    hand=lexical(ROOT/'tools/speech-phones.txt')
    cmu=cmu_entries(a.cmudict,set(forms)-files)
    # Unique pronounceable alphabetic aliases sidestep Flite special token/POS
    # expansion (for example, the built-in READ past tense).
    base=['ba','de','fi','go','ha','je','ki','lo','mu','ne']
    alias={word:'lanemora'+''.join(base[int(d)] for d in str(i)) for i,word in enumerate(sorted(hand))}
    addenda={**cmu,**{alias[w]:p for w,p in hand.items()},**curated}
    # The older audited MP3s used only the curated override set, so preserve
    # their acoustic/phonetic consistency rather than applying new hints.
    for key in files:
        if key not in curated:addenda.pop(key,None)
    with tempfile.TemporaryDirectory(prefix='rail-word-phones-') as tmp:
        lex=Path(tmp)/'addenda';lex.write_text(''.join(f'{w} : {p}\n' for w,p in sorted(addenda.items())),encoding='utf8')
        f=Voice(lex);mp=MP3();counter=Counter();arr=[];group=[];length=[]
        keys=sorted(forms,key=lambda x:x.encode('utf8'))
        keys=[x.lower() for x in a.inspect] if a.inspect else keys[:a.limit] if a.limit else keys
        for i,key in enumerate(keys):
            display=forms[key]
            text=PHRASE.get(key,display) if key in PHRASE else display.replace('-',' ')
            if key in addenda and key not in PHRASE and WORD_RE.fullmatch(key): text=key
            expected=hand.get(text) if key not in files else None
            if expected:text=alias[text]
            if not WORD_RE.fullmatch(text.lower()):raise ValueError('Unexpected input '+text)
            pcm,ipa,phones=f.raw(text)
            if expected:assert phones==expected.split(),(key,text,phones,expected)
            if a.inspect:
                print(key,text,ipa,' '.join(phones),f'{len(pcm)/16000:.3f}s',(key in cmu),flush=True)
                (out/(key.replace('/','')+'.mp3')).write_bytes(mp.make(pcm))
            recorded=key in files
            arr.append([key,ipa,recorded])
            if recorded:
                counter['audited']+=1
                continue
            counter['preferred dictionary' if key in cmu else 'Flite G2P/phrase']+=1
            counter['manual']+=bool(expected)
            blob=mp.make(pcm)
            length.append(len(pcm)/16000)
            group.append(blob)
            if len(group)==SLOTS:
                pack(out/f"{counter['packs']:03d}.bin",group);group=[];counter['packs']+=1
            if i%1000==999:print('Synthesized',i+1,flush=True)
        if group:pack(out/f"{counter['packs']:03d}.bin",group);counter['packs']+=1
    data='\n'.join(f'{key}\t{ipa}\t{"L" if legacy else ""}' for key,ipa,legacy in arr)
    dst.write_text('// Generated by tools/make-speech-packs.py. Keep original curated recordings alongside these shards.\n'
        +f'export const SPEECH_SLOTS={SLOTS};\nexport const SPEECH_LINES='+json.dumps(data,ensure_ascii=False)+';\n',encoding='utf8')
    total=sum(p.stat().st_size for p in out.glob('*.bin')); peak=max((p.stat().st_size for p in out.glob('*.bin')),default=0)
    print(len(arr),dict(counter),f'{total/1048576:.2f} MiB; largest shard {peak} B; synthesized durations {min(length,default=0):.3f}–{max(length,default=0):.3f}s',out)
if __name__=='__main__':main()
