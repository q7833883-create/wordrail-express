"""Extract offline practice examples. See VOCABULARY.md for input pins and licenses."""
from collections import defaultdict
import bz2
import json
from pathlib import Path
import re
import sys

root = Path(__file__).resolve().parent.parent
deck_path, atlas_path, corpus_path = sys.argv[1:]
deck = json.loads(Path(deck_path).read_text())
atlas = {row["w"].lower(): row for row in json.loads(Path(atlas_path).read_text())}
number_shards = 32

# FNV-1a on UTF-16 code units, shared with src/card-examples.ts.
def shard(key):
    result = 2166136261
    raw = key.encode("utf-16-le")
    for i in range(0, len(raw), 2):
        result = ((result ^ (raw[i] | raw[i+1] << 8)) * 16777619) & 0xffffffff
    return result % number_shards

token = re.compile(r"[A-Za-z]+(?:['’-][A-Za-z]+)*")
blocked = re.compile(r"\b(?:suicid\w*|kill\w*|murder\w*|rapist\w*|rape\w*|sex\w*|fuck\w*|shit\w*|bitch\w*|bastard\w*|racis\w*|nigg\w*|pedophil\w*|whor\w*|porn\w*|asshole\w*|corpse\w*|cocaine|terror\w*|homicide\w*|drug\w*|dick|slut|massacre\w*|abortion\w*|shotgun|rifle|cannibal\w*|nazi\w*)\b",re.I)
def allowed(sentence):
    return bool(sentence and 21<=len(sentence)<=145 and 5<=len(token.findall(sentence))<=23
                and sentence[0].isupper() and sentence[-1] in ".?!" and not blocked.search(sentence)
                and not re.search(r"[\t\r\n<>\[\]{}@]|https?[:/]",sentence))

def forms(word):
    out = {word}
    if re.fullmatch(r"[a-z]{2,}", word):
        out.update({word+"s",word+"es",word+"ed",word+"ing"})
        if word.endswith("e"):out.update({word+"d",word[:-1]+"ing"})
        if word.endswith("y") and word[-2] not in "aeiou":out.update({word[:-1]+x for x in ("ies","ied")})
        if re.search(r"[^aeiou][aeiou][^aeiouwxy]$",word):out.update({word+word[-1]+x for x in ("ed","ing")})
    return out

def match(word,s):
    return any(re.search(r"(?<![a-z])"+re.escape(f)+r"(?![a-z])",s,re.I) for f in forms(word))

def senses(text):
    return {v.strip("…的地之所（）() ") for v in re.split(r"[，,;；/、：:]",text) if v.strip()}

origin = json.loads((root/"tools/card-example-originals.json").read_text())
candidates = {}
need = defaultdict(list)
latin = set()
for w in deck:
    head = w["word"].lower()
    if head.isascii() and head.isalpha():latin.add(head)
    if w["id"] in origin:
        candidates[w["id"]] = (["original",*origin[w["id"]],False],1)
        continue
    row = atlas.get(head)
    if row:
        zh_targets = {x for x in senses(w["meaning"]) if len(x)>=2}
        hints = set(token.findall((w.get("question") or w["cue"]).lower()))-{head,w["pos"].strip('.'),"a","the","to","be","for","of","in","at","and"}
        ex = [e for e in row["ex"] if allowed(e["en"]) and match(head,e["en"])]
        if ex:
            def score(e):
                zh = e.get("zh") or ""
                matches = sum(x in zh for x in zh_targets)
                context = len(hints & set(token.findall(e["en"].lower())))
                return (bool(matches),matches,context,-abs(len(e["en"])-58))
            best=max(ex,key=score)
            related=not score(best)[0]
            candidates[w["id"]]=(["atlas",best["en"],best.get("zh") or None,related],1)
            continue
    # The corpus fills gaps only. An unmatched spelling is never fabricated.
    for form in forms(head):
        if form.isascii() and form.isalpha():need[form].append((w["id"],head))

best_corpus = {}
with bz2.open(corpus_path,"rt",encoding="utf-8") as f:
    for line in f:
        fields=line.rstrip("\n").split("\t")
        if len(fields)!=4 or fields[1]!="eng":continue
        sid,_,s,_=fields
        if not allowed(s):continue
        all_words=[x.lower() for x in token.findall(s)]
        if not 5<=len(all_words)<=16 or re.search(r'[“”"\u2026]',s):continue
        # Favor usable short contexts and ordinary supporting vocabulary.
        bonus=(sum(x in latin for x in all_words)/len(all_words),-abs(len(s)-55))
        for form in set(all_words)&need.keys():
            for key,head in need[form]:
                rating=(form==head,*bonus,-int(sid))
                if key not in best_corpus or rating>best_corpus[key][0]:
                    best_corpus[key]=(rating,["tatoeba",s,None,True,int(sid)])

indexes=[{} for _ in range(number_shards)]
counts=defaultdict(int)
for w in deck:
    key=w["id"]
    obj=candidates[key][0] if key in candidates else best_corpus[key][1] if key in best_corpus else None
    if not obj:continue
    indexes[shard(key)][key]=obj
    counts[obj[0]]+=1
folder=root/"public"/"study-examples"/"v1";folder.mkdir(parents=True,exist_ok=True)
for i,words in enumerate(indexes):
    (folder/f"{i:02x}.json").write_text(json.dumps(words,ensure_ascii=False,separators=(",",":"),sort_keys=True)+"\n",encoding="utf-8")
print(dict(counts),f"{sum(counts.values())}/{len(deck)}")
for level in "46":
    ids={k for a in indexes for k in a}
    print(level,sum(level in w["levels"] and w["id"] in ids for w in deck),sum(level in w["levels"] for w in deck))
