"""Render POS-sensitive exceptions through Flite's documented public lexicon API.
Only invoked when regenerating the bundled speech. Bindings are build-time only.
"""
from __future__ import annotations
import ctypes as C, ctypes.util, re
from pathlib import Path
P,S,I,F=C.c_void_p,C.c_char_p,C.c_int,C.c_float
def native(lib,name,ret,*argtypes):
    fn=getattr(lib,name);fn.restype=ret;fn.argtypes=argtypes;return fn
def loadlib(name):
    path=C.util.find_library(name)
    if not path:
        raise RuntimeError('Missing build-only voice library '+name+'; install Flite 2.2 including CMU US SLT')
    return C.CDLL(path)
def exceptions(lex:Path,out:Path,require:set[str]):
    lib=loadlib('flite');vs=loadlib('flite_cmu_us_slt')
    native(lib,'flite_init',I)()
    voice=native(vs,'register_cmu_us_slt',P,S)(None)
    native(lib,'flite_voice_add_lex_addenda',None,P,S)(voice,str(lex.resolve()).encode())
    synth=native(lib,'flite_synth_text',P,S,P);rel=native(lib,'utt_relation',P,P,S);head=native(lib,'relation_head',P,P);nxt=native(lib,'item_next',P,P)
    feature=native(lib,'ffeature_string',S,P,S)
    wav=native(lib,'utt_wave',P,P);save=native(lib,'cst_wave_save_riff',I,P,S);free=native(lib,'delete_utterance',None,P)
    result={}
    for ln in lex.read_text().splitlines():
        if not ln or ln.startswith('#'):continue
        word,phones=ln.split(' : ')
        if word not in require:continue
        expected=phones.split();utt=synth(word.encode(),voice);node=head(rel(utt,b'Segment'));actual=[]
        while node:
            ph=feature(node,b'name').decode()
            if ph!='pau':
                if ph[0] in 'aeiou':ph+=feature(node,b'R:SylStructure.parent.stress').decode()
                actual.append(ph)
            node=nxt(node)
        try:
            assert actual==expected, f'Wordrail override ignored or misapplied: {word}, {actual} != {expected}'
            dest=out/(word+'.wav');ret=save(wav(utt),str(dest.resolve()).encode());assert dest.is_file() and dest.stat().st_size>512,(word,ret)
            result[word]=dest
        finally:free(utt)
    return result
