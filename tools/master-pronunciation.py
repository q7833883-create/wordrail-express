#!/usr/bin/env python3
"""Offline, non-destructive mastering of the existing Wordrail recordings.

Pass separate input and output directories corresponding to public/audio.
No resampling is required: retain each original sample rate,
sample count, pronunciation, and shard offset order. The originals are read
with libmpg123 and encoded once with LAME after processing. No model/API.
"""
from __future__ import annotations

import argparse
import ctypes as C
import math
import shutil
import struct
from pathlib import Path

import numpy as np
from scipy.signal import sosfilt
from wordrail_flite import I, P, S, loadlib, native

HEAD = struct.Struct('<4sI')
SLOT = struct.Struct('<II')
VALUES = {'num_channels': 1, 'mode': 3, 'quality': 2, 'bWriteVbrTag': 1, 'write_id3tag_automatic': 0}
BYTE = C.POINTER(C.c_ubyte)
PCMS = C.POINTER(C.c_short)


class MP3:
    def __init__(self):
        dec, enc = loadlib('mpg123'), loadlib('mp3lame')
        if native(dec, 'mpg123_init', I)() != 0:
            raise RuntimeError('Cannot initialize mpg123')
        self.new = native(dec, 'mpg123_new', P, S, C.POINTER(I))
        self.open = native(dec, 'mpg123_open_feed', I, P)
        self.feed = native(dec, 'mpg123_feed', I, P, S, C.c_size_t)
        self.read = native(dec, 'mpg123_read', I, P, BYTE, C.c_size_t, C.POINTER(C.c_size_t))
        self.format = native(dec, 'mpg123_getformat', I, P, C.POINTER(C.c_long), C.POINTER(I), C.POINTER(I))
        self.free = native(dec, 'mpg123_delete', None, P)
        self.init = native(enc, 'lame_init', P)
        self.param = native(enc, 'lame_init_params', I, P)
        self.encode = native(enc, 'lame_encode_buffer', I, P, PCMS, PCMS, I, BYTE, I)
        self.flush = native(enc, 'lame_encode_flush', I, P, BYTE, I)
        self.tag = native(enc, 'lame_get_lametag_frame', C.c_size_t, P, BYTE, C.c_size_t)
        self.close = native(enc, 'lame_close', I, P)
        self.set = {k: native(enc, 'lame_set_'+k, I, P, I)
                    for k in [*VALUES, 'in_samplerate', 'out_samplerate', 'VBR', 'VBR_q', 'VBR_min_bitrate_kbps', 'VBR_max_bitrate_kbps',
                              'VBR_hard_min', 'lowpassfreq']}
        self.dst = (C.c_ubyte * 262144)()

    def pcm(self, data):
        code = I()
        h = self.new(None, C.byref(code))
        if not h:
            raise ValueError(f'mpg123 initialization error: {code.value}')
        try:
            if self.open(h) != 0 or self.feed(h, data, len(data)) not in (0, -10):
                raise ValueError('Cannot feed MP3')
            parts, r = [], 0
            rate, ch, codec = C.c_long(), I(), I()
            while r not in (-10, -12):
                n = C.c_size_t()
                r = self.read(h, self.dst, len(self.dst), C.byref(n))
                if r not in (0, -10, -11, -12):
                    raise ValueError(f'Unexpected mpg123 return {r}')
                if r == -11:
                    self.format(h, C.byref(rate), C.byref(ch), C.byref(codec))
                if n.value:
                    parts.append(bytes(self.dst[:n.value]))
            if ch.value != 1 or codec.value != 0xd0 or rate.value not in (16000, 22050) or not parts:
                raise ValueError(f'Unexpected sample rate, channels or format: {rate.value}, {ch.value}, {codec.value}')
            return rate.value, np.frombuffer(b''.join(parts), dtype=np.int16).astype(np.float64)/32768
        finally:
            self.free(h)

    def make(self, rate, data, brate):
        h = self.init()
        try:
            settings = ({'VBR_q': 8, 'VBR_min_bitrate_kbps': 16, 'VBR_max_bitrate_kbps': 32,
                         'lowpassfreq': 7600} if brate==24 else
                        {'VBR_q': 6, 'VBR_min_bitrate_kbps': 24, 'VBR_max_bitrate_kbps': 48, 'lowpassfreq': 8800})
            for k, v in {**VALUES, 'in_samplerate': rate, 'out_samplerate': rate,
                         'VBR': 4, 'VBR_hard_min': 1, **settings}.items():
                if self.set[k](h, v) < 0:
                    raise ValueError('Invalid LAME setting '+k)
            if self.param(h) < 0:
                raise ValueError('Cannot set LAME parameters')
            pcm = np.rint(np.clip(data, -.995, .995)*32767).astype(np.int16)
            s = pcm.ctypes.data_as(PCMS)
            a = self.encode(h, s, s, len(pcm), self.dst, len(self.dst))
            if a < 0:
                raise ValueError(f'LAME encode error: {a}')
            b = bytes(self.dst[:a])
            n = self.flush(h, self.dst, len(self.dst))
            if n < 0:
                raise ValueError(f'LAME flush error: {n}')
            b += bytes(self.dst[:n])
            n = self.tag(h, self.dst, len(self.dst))
            if not n or n > len(b):
                raise ValueError('Could not retain the LAME sample-count tag')
            return bytes(self.dst[:n])+b[n:]
        finally:
            self.close(h)


def biquad(kind, hz, rate, db=0, q=1/math.sqrt(2)):
    # Second-order bell/shelf filters. A unity shelf slope converts the low
    # mid boost into body rather than a narrow, resonant hump.
    w = 2*math.pi*hz/rate
    c, s, a = math.cos(w), math.sin(w), 10**(db/40)
    alpha = s/(2*q)
    if kind == 'hp':
        b, d = ((1+c)/2, -1-c, (1+c)/2), (1+alpha, -2*c, 1-alpha)
    elif kind == 'bell':
        b, d = (1+alpha*a, -2*c, 1-alpha*a), (1+alpha/a, -2*c, 1-alpha/a)
    else:
        beta = math.sqrt(2*a)*s
        p, m = a+1, a-1
        if kind == 'ls':
            b = (a*(p-m*c+beta), 2*a*(m-p*c), a*(p-m*c-beta))
            d = (p+m*c+beta, -2*(m+p*c), p+m*c-beta)
        else:
            b = (a*(p+m*c+beta), -2*a*(m+p*c), a*(p+m*c-beta))
            d = (p-m*c+beta, 2*(m-p*c), p-m*c-beta)
    return np.array([*b,*d])/d[0]


def active_level(samples, rate):
    block = round(rate*.018)
    frames = samples[:len(samples)//block*block].reshape(-1, block)
    env = np.sqrt(np.mean(frames*frames, axis=1))
    voiced = env[env > max(.005, np.max(env)*.13)]
    return float(np.quantile(voiced, .70)) if len(voiced) else 0.


class Master:
    def __init__(self, rate):
        self.rate = rate
        self.eq = np.array([biquad('hp',72,rate), biquad('ls',420,rate,2.4),
                            biquad('bell',2700,rate,-3.1,.93), biquad('hs',4600,rate,-3.7)])
        self.ess = biquad('hp',4600,rate)[None,:]

    def render(self, samples):
        y = sosfilt(self.eq, samples)
        high = sosfilt(self.ess, y)
        # Only back off more when a frame is dominated by energy in the
        # sibilant range. Cap the attenuation and interpolate it instead of
        # gating /s/, /th/, or stop releases out of the word.
        n = round(self.rate*.011)
        count = math.ceil(len(y)/n)
        h = np.pad(high, (0, count*n-len(y))).reshape(-1,n)
        z = np.pad(y, (0, count*n-len(y))).reshape(-1,n)
        rms, top = np.sqrt(np.mean(z*z,axis=1)), np.sqrt(np.mean(h*h,axis=1))
        amount = .19*np.clip((top/(rms+.001)-.32)/.52,0,1)*np.clip((top-.012)/.045,0,1)
        amount = np.convolve(np.pad(amount,(1,1),mode='edge'),[.21,.58,.21],mode='valid')
        y -= high*np.interp(np.arange(len(y)),(np.arange(count)+.5)*n,amount)
        # Match typical speech, not just the single loudest sample, so fast
        # listening/tapping doesn't jump from whispers to sharp clips. A
        # soft knee controls extreme peaks without rescheduling a clip.
        level = active_level(y, self.rate)
        y *= float(np.clip(.155/max(level,.001),.30,1.65))
        mag = np.abs(y)
        return np.sign(y)*np.where(mag<=.48,mag,.48+.26*np.tanh((mag-.48)/.26))


def split_shard(data):
    magic, count = HEAD.unpack_from(data)
    if magic != b'WRV1' or not 0 < count <= 24:
        raise ValueError('Invalid base shard')
    offset = HEAD.size+count*SLOT.size
    clips = []
    for k in range(count):
        a,n = SLOT.unpack_from(data,HEAD.size+k*SLOT.size)
        if a != offset or a+n > len(data):
            raise ValueError('Invalid base clip range')
        clips.append(data[a:a+n]);offset += n
    if offset != len(data):
        raise ValueError('Trailing unexpected data')
    return clips


def join_shard(clips):
    offset = HEAD.size+len(clips)*SLOT.size
    table = [HEAD.pack(b'WRV1',len(clips))]
    for b in clips:
        table.append(SLOT.pack(offset,len(b)))
        offset += len(b)
    return b''.join(table+clips)


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('input',type=Path)
    p.add_argument('output',type=Path)
    p.add_argument('--sample',type=int,default=0,help='Only analyze this many clips of each family, writing no media')
    p.add_argument('--check-output',action='store_true',help='Also decode every output and verify timing and signal')
    opts=p.parse_args()
    origin,out=opts.input.resolve(),opts.output.resolve()
    if origin==out:
        raise SystemExit('Refusing to overwrite the input directory')
    codec=MP3()
    eq={r:Master(r) for r in (16000,22050)}
    def work(b,brate,report):
        r,src=codec.pcm(b)
        m=eq[r].render(src)
        c=codec.make(r,m,brate)
        if opts.sample or opts.check_output:
            fs,y=codec.pcm(c)
            if fs!=r or len(y)!=len(src) or np.abs(y).max()>.965:
                raise ValueError(f'Master growth or clipping: {fs}, {r}, {len(src)}, {len(y)}, {np.abs(y).max()}')
            def stats(x):
                f=np.fft.rfftfreq(len(x),1/r)
                ps=np.abs(np.fft.rfft(x))**2
                return [active_level(x,r),np.abs(x).max(),
                        10*np.log10(np.sum(ps[(f>2300)&(f<7300)])/(np.sum(ps[(f>160)&(f<1600)])+1.e-9)+1.e-9)]
            before,after=stats(src),stats(y)
            if not .022 <= after[0] <= .25:
                raise ValueError(f'Master silent or abnormally loud: {after}')
            report.append([*before,*after])
        return c
    raw_words=sorted((origin/'words').glob('*.mp3'))
    raw_shards=sorted((origin/'us-v1').glob('*.bin'))
    if not raw_words or not raw_shards:
        raise SystemExit('Source must include both recorded words and shards')
    for directory in ('words','us-v1'):
        if not opts.sample:(out/directory).mkdir(parents=True,exist_ok=True)
    r_legacy,r_pack=[],[]
    for idx,f in enumerate(raw_words):
        if opts.sample and idx not in set(np.linspace(0,len(raw_words)-1,opts.sample,dtype=int)):
            continue
        b=work(f.read_bytes(),40,r_legacy)
        if not opts.sample:(out/'words'/f.name).write_bytes(b)
    done=0
    pack_end=(len(raw_shards)-1)*24+HEAD.unpack_from(raw_shards[-1].read_bytes())[1]-1
    take=set(np.linspace(0,pack_end,opts.sample,dtype=int)) if opts.sample else set()
    for idx,f in enumerate(raw_shards):
        b=[]
        for slot,raw in enumerate(split_shard(f.read_bytes())):
            if not opts.sample or idx*24+slot in take:
                try:b.append(work(raw,24,r_pack))
                except ValueError as e:raise ValueError(f'{f.name} clip {slot}: {e}') from e
        done+=len(b)
        if not opts.sample:(out/'us-v1'/f.name).write_bytes(join_shard(b))
        if not opts.sample and (idx+1)%50==0:print('Mastered',idx+1,'shards',flush=True)
    if not opts.sample:
        for f in (origin/'us-v1').glob('*.txt'):
            shutil.copyfile(f,out/'us-v1'/f.name)
        print(len(raw_words),done,sum(f.stat().st_size for f in (out/'us-v1').glob('*.bin')),flush=True)
    for name,row in [('legacy',r_legacy),('shards',r_pack)]:
        if row:
            x=np.asarray(row)
            print(name,len(x),'before/after medians (active RMS, peak, high-mid/body dB):',
                  np.round(np.median(x,axis=0),3).tolist(),
                  'active spreads dB q90/q10',np.round(20*np.log10(np.quantile(x[:,[0,3]],.9,axis=0)/np.quantile(x[:,[0,3]],.1,axis=0)),3).tolist())
if __name__=='__main__':main()
