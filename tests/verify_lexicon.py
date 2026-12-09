#!/usr/bin/env python3
"""Structural audit plus exact coverage checks against optional pinned inputs."""
import argparse
import collections
import hashlib
import importlib.util
import json
import re
import subprocess
import sys
from pathlib import Path

root=Path(__file__).resolve().parents[1]
sys.dont_write_bytecode=True
spec=importlib.util.spec_from_file_location("vocab_gen",root/"tools"/"make-vocabulary.py")
gen=importlib.util.module_from_spec(spec)
spec.loader.exec_module(gen)
ap=argparse.ArgumentParser(description=__doc__)
ap.add_argument("--ecdict",type=Path,help="Pinned ECDICT ecdict.csv")
ap.add_argument("--cet-data",type=Path,help="Pinned noncommercial source list")
ap.add_argument("--base",action="store_true",help="Expect the ECDICT-only build")
args=ap.parse_args()
cmd=f"import {{WORDS}} from {json.dumps((root/'src'/'words.ts').as_uri())}; console.log(JSON.stringify(WORDS));"
rows=json.loads(subprocess.check_output(["node","--input-type=module","--eval",cmd]))
ids={r["id"]:r for r in rows}
assert len(ids)==len(rows)
def meaningful_word(word):
    return bool(re.fullmatch(r"[A-Za-zÉé]+(?:[ .'/-][A-Za-zÉé]+)*\.?",word))

counts=collections.Counter()
forms=collections.defaultdict(list)
reviewed=[]
for w in rows:
    word,meaning=w["word"],w["meaning"]
    assert word and meaningful_word(word),word
    assert tuple(w["levels"]) in {("4",),("6",),("4","6")},w["id"]
    assert type(w["rank"]) is int and w["rank"]>0
    assert w["rank"]<=gen.UNRANKED
    assert w["pos"] in gen.POOLS
    labels=[meaning,*w["options"]]
    assert len(labels)==len(set(labels))==3,(w["id"],labels)
    assert all(1<=len(v)<=6 and re.search(r"[\u3400-\u9fff]",v) for v in labels),(w["id"],labels)
    assert gen.norm(word) in gen.norm(w["cue"]) and gen.norm(word) in gen.norm(w.get("question",word)), w["id"]
    assert len(w["cue"])<=42
    assert len(w.get("aliases",[]))==len(set(w.get("aliases",[])))
    counts.update(w["levels"])
    forms[gen.norm(word)].append(w)
    if not w.get("generated"):
        reviewed.append(w)
    if w.get("examRank") is not None:
        assert type(w["examRank"]) is int and w["examRank"]>0 and w["examCount"]>0,w["id"]
    if w.get("supplement"):
        assert w["generated"] and w["id"].startswith("ex.") and "examCount" in w
    else:
        assert not w["id"].startswith("ex.")
assert all(a["rank"]<=b["rank"] for a,b in zip(rows,rows[1:]))
legacy=sorted([[w.get(k) for k in ("id","word","pos","meaning","cue","options","question")]
               for w in reviewed],key=lambda r:r[0])
sig=hashlib.sha256(json.dumps(legacy,ensure_ascii=False,separators=(",",":")).encode()).hexdigest()
assert len(legacy)==361 and sig=="bcdba362565a6b9c421067bcaebd410e79bb41b62a47d9d073e349a8ed60096e","Authored v1 IDs or meaning payloads changed"
if args.base:
    assert not any("examCount" in w or w.get("supplement") for w in rows)
    assert len(rows)==5793 and counts=={"4":3843,"6":5401},counts
else:
    assert len(rows)==7324 and counts=={"4":5260,"6":7225},counts
    assert sum(w.get("supplement",False) for w in rows)==1531
    assert sum(w.get("examRank") is not None for w in rows)==4975
    assert len({w["word"] for w in rows})==7322
    assert len({w["id"] for w in rows if len(w["levels"])==2})==5161
    assert ids["ex.the"]["examRank"]==1 and ids["ex.a"]["examRank"]==2
    assert ids["ex.may.month"]["meaning"]=="五月" and ids["ex.march.month"]["meaning"]=="三月"
    assert ids["ex.résumé"]["meaning"]=="简历" and ids["ec.resume"]["meaning"]=="重新开始"
print(f"PASS: {len(rows):,} playable cards; CET4 {counts['4']:,}; CET6 {counts['6']:,}; 361 authored IDs unchanged.")

groups=None
if args.ecdict:
    groups=gen.read_rows(args.ecdict)
    raw_counts=collections.Counter()
    mapping={k:[w for w in forms[k] if not w.get("supplement")] for k in groups}
    for k,source in groups.items():
        opts=mapping[k]
        assert opts,(k,source[0]["word"])
        expected_rank=gen.rank(source)
        for original in source:
            raw_counts.update(original["levels"])
            assert any((gen.norm(original["word"])==gen.norm(w["word"]) or original["word"] in w.get("aliases",[])) and original["levels"]<=set(w["levels"])
                       for w in opts),(original["word"],original["levels"])
        assert all(w["rank"]==expected_rank for w in opts)
    assert sum(map(len,groups.values()))==5805
    assert raw_counts=={"4":3849,"6":5407},raw_counts
    assert len(groups)==5791
    print("PASS: all 5,805 ECDICT source spellings, tags, aliases, and COCA/BNC fallback ranks mapped.")

if args.cet_data:
    assert not args.base and groups is not None,"Supply both pinned source paths and omit --base"
    input_rows=gen.read_exam(args.cet_data)
    keyed=collections.defaultdict(list)
    for i,(_,headword,star,freq) in enumerate(input_rows,1):
        ident=gen.exam_identity(headword,groups)
        options=([ids['ex.'+ident]] if 'ex.'+ident in ids else forms[ident])
        expected_levels={"6"} if star else {"4","6"}
        assert options and any(expected_levels<=set(w["levels"]) for w in options),(headword,options)
        assert any(gen.norm(w["word"])==gen.norm(headword) or headword in w.get("aliases",[]) for w in options),(headword,options)
        keyed[ident].append((i,freq))
    for ident,inputs in keyed.items():
        opts=([ids['ex.'+ident]] if 'ex.'+ident in ids else forms[ident])
        e=next(((i,n) for i,n in inputs if n),(None,0))
        assert all((w.get("examRank"),w.get("examCount"))==e for w in opts),(ident,opts,inputs)
    assert len(input_rows)==5278 and len(keyed)==5277
    print("PASS: all 5,278 supplemental source rows carry their required route and exact occurrence order.")
