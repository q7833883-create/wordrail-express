#!/usr/bin/env python3
"""Generate the selected CET decks from two headword lists and licensed gloss sources.

The lists determine membership only. Existing cards retain their established
meaning, stable ID, and assets. New meanings/IPA come from the pinned public
sources documented in VOCABULARY.md; never copy the input lists' gloss columns.
"""
import argparse
import csv
import hashlib
import json
from pathlib import Path
import re
import subprocess
import unicodedata
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
ATLAS_SHA = 'c892cccac179b3812693282b84f9f0c4653b224f302a111cd2f980e091c91ca5'
ECDICT_SHA = 'd1ecbdf9ee2b920afb6f430ca6b6bb9f559588cf0dff86e04bd255f9390843cc'
POS = {'n':'n.', 'v':'v.', 'vt':'v.', 'vi':'v.', 'a':'adj.', 'adj':'adj.',
       'adv':'adv.', 'prep':'prep.', 'conj':'conj.', 'pron':'pron.', 'num':'num.',
       'int':'interj.', 'interj':'interj.', 'art':'art.', 'abbr':'abbr.'}
HAN = re.compile(r'[\u3400-\u9fff]')
# Keep a compact, complete gloss for a few licensed entries where alternatives
# are similarly long, the generic one is poor, or the dictionary has a typo.
EDITORIAL = {
 'pole': ('n.', '杆子', 'poʊl'),
 'attributable': ('adj.', '可归因的', 'əˈtrɪbjətəbl'),
 'feminist': ('n.', '女权主义者', 'ˈfemənɪst'),
 'headmistress': ('n.', '女校长', 'ˌhedˈmɪstrəs'),
 'microwaveable': ('adj.', '可微波加热的', 'ˈmaɪkrəweɪvəbl'),
 'olympics': ('n.', '奥运会', 'əˈlɪmpɪks'),
 'parenting': ('n.', '育儿', 'ˈperəntɪŋ'),
 'privatize': ('v.', '使私有化', 'ˈpraɪvətaɪz'),
 'tech': ('n.', '技术', 'tek'),
 'teenage': ('adj.', '青少年的', 'ˈtiːneɪdʒ'),
 'cliché': ('n.', '陈词滥调', 'kliːˈʃeɪ'),
 'cancelation': ('n.', '取消', 'ˌkænsəˈleɪʃən'),
 'dating': ('n.', '约会', 'ˈdeɪtɪŋ'),
 'deployment': ('n.', '部署', 'dɪˈplɔɪmənt'),
 'derailment': ('n.', '脱轨', 'diːˈreɪlmənt'),
 'durability': ('n.', '耐用性', 'ˌdʊrəˈbɪləti'),
 'facilitation': ('n.', '促进', 'fəˌsɪlɪˈteɪʃən'),
 'geographically': ('adv.', '地理上', 'ˌdʒiːəˈɡræfɪkəli'),
 'hacker': ('n.', '黑客', 'ˈhækər'),
 'hierarchical': ('adj.', '分层的', 'ˌhaɪəˈrɑːrkɪkl'),
 'imaging': ('n.', '成像', 'ˈɪmɪdʒɪŋ'),
 'infliction': ('n.', '施加', 'ɪnˈflɪkʃən'),
 'intrinsically': ('adv.', '本质上', 'ɪnˈtrɪnzɪkəli'),
 'networking': ('n.', '建立人脉', 'ˈnetwɜːrkɪŋ'),
 'privatization': ('n.', '私有化', 'ˌpraɪvətəˈzeɪʃən'),
 'quantification': ('n.', '量化', 'ˌkwɑːntɪfɪˈkeɪʃən'),
}
SPELLINGS = {'cancelation': 'cancellation'}

def key(s):
    return ' '.join(unicodedata.normalize('NFKC', s).strip().lower().split())

def load_list(path, level):
    header, *lines = path.read_text(encoding='utf-8-sig').splitlines()
    m = re.fullmatch(fr'# CET-{level}\s+(\d+)\s+词', header)
    assert m, f'{path.name}: incorrect level header'
    out = []
    for row in lines:
        if not row.strip():
            continue
        cols = row.split('\t')
        assert len(cols) == 3 and cols[0].strip() and cols[1].strip(), f'{path.name}: malformed TSV row'
        term = key(cols[0])
        assert re.fullmatch(r"[^\W\d_]+(?:[ '\-][^\W\d_]+)*", term), f'invalid spelling: {term}'
        out.append(term)
    assert int(m[1]) == len(out) == len(set(out)), f'{path.name}: count or duplicate problem'
    return out

def variants(w):
    deaccent = ''.join(c for c in unicodedata.normalize('NFKD', w) if not unicodedata.combining(c))
    return dict.fromkeys((w, w.replace(' ', '-'), w.replace('-', ' '), w.replace(' ', '').replace('-', ''), deaccent, SPELLINGS.get(w,w)))

def senses(text, pos):
    out = []
    for segment in re.split(r'\\n|\n|；|;', text):
        segment = re.sub(r'^\[[^\]]{1,8}\]\s*', '', segment)
        m = re.match(r'^([a-z]+)\.\s*', segment)
        if m:
            pos = POS.get(m[1], pos)
            segment = segment[m.end():]
        for s in re.split(r'[,，、]', segment):
            s = s.strip().strip('。；;')
            if 1 <= len(s) <= 28 and HAN.search(s) and not any(c in s for c in ('|','\t','<','>')):
                out.append((pos, s))
    return out

def generate(term, ec, atlas):
    er = next((ec[s] for s in variants(term) if s in ec and HAN.search(ec[s]['translation'])), {})
    ar = next((atlas[s] for s in variants(term) if s in atlas), {})
    es = [z for s in variants(term) if s in ec for z in senses(ec[s]['translation'], '短语' if ' ' in term else '')]
    ats = [z for s in ar.get('senses', []) for z in senses(s['zh'], s.get('pos', ''))]
    # Prefer Word Atlas's common senses where available, use ECDICT for
    # technical/rare forms, and choose a readable label without truncating it.
    entries = ats + es
    phonetic = (ar.get('us') or er.get('phonetic') or ar.get('uk') or '').strip('/')
    if term in EDITORIAL:
        pos, meaning, phonetic = EDITORIAL[term]
    else:
        if not entries:
            raise ValueError(f'No licensed definition for {term}')
        pos, meaning = next((z for z in entries if 2 <= len(z[1]) <= 6),
                            min(entries, key=lambda z: len(z[1])))
    rank = next((int(er[k]) for k in ('frq','bnc') if er.get(k, '').isdigit() and int(er[k]) > 0), 0)
    other = list(dict.fromkeys(s for _,s in entries if s != meaning))[:12]
    return [pos or ('短语' if ' ' in term else '词汇'), meaning, phonetic, rank, other]

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for n in ('cet4', 'cet6', 'ecdict', 'atlas'):
        parser.add_argument(n, type=Path)
    args = parser.parse_args()
    assert hashlib.sha256(args.ecdict.read_bytes()).hexdigest() == ECDICT_SHA, 'Unexpected ECDICT revision'
    assert hashlib.sha256(args.atlas.read_bytes()).hexdigest() == ATLAS_SHA, 'Unexpected Word Atlas revision'
    legacy = json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',
        "import {WORDS} from './src/words.ts'; console.log(JSON.stringify(WORDS))"], cwd=ROOT))
    old = {key(w['word']) for w in legacy if w['word'] != 'Pole'}
    legacy_aliases = {}
    for w in legacy:
        for alias in w.get('aliases', []):
            legacy_aliases.setdefault(key(alias), set()).add(key(w['word']))
    cet4, cet6 = load_list(args.cet4, '4'), load_list(args.cet6, '6')
    by4, by6 = set(cet4), set(cet6)
    all_terms = by4 | by6
    ec = {}
    expanded = {v for k in all_terms for v in variants(k)}
    with args.ecdict.open(encoding='utf-8-sig', newline='') as f:
        for row in csv.DictReader(f):
            if key(row['word']) in expanded:
                ec[key(row['word'])] = row
    atlas = {key(x['w']):x for x in json.loads(args.atlas.read_text(encoding='utf-8'))}
    picks = sorted(all_terms)
    additions = {}
    alias_terms = {}
    used = set()
    missing = []
    for w in picks:
        if w in old:
            continue
        candidates = legacy_aliases.get(w, set()) - all_terms - used
        if len(candidates) == 1:
            original = next(iter(candidates))
            alias_terms[w] = original
            used.add(original)
        else:
            try:
                additions[w] = generate(w, ec, atlas)
            except ValueError:
                missing.append(w)
    if missing:
        raise ValueError(f'No licensed definitions for: {missing}')
    layout = [[w, int(w in by4)+2*int(w in by6), alias_terms.get(w)] for w in picks]
    dump = lambda x: json.dumps(x, ensure_ascii=False, separators=(',',':'))
    dest = ROOT / 'src' / 'cet-selection-data.ts'
    dest.write_text('// Generated by tools/make-cet-selection.py. See VOCABULARY.md.\n'
        "export const selectedRows: ReadonlyArray<readonly [string,number,string|null]> = [\n"
        + ''.join(dump(x)+',\n' for x in layout) + '];\n'
        + 'export const supplementRows: ReadonlyArray<readonly [string,string,string,string,number,ReadonlyArray<string>]> = [\n'
        + ''.join(dump([w,*d])+',\n' for w,d in additions.items()) + '];\n', encoding='utf-8')
    examples = {}
    for w in additions:
        row = atlas.get(w)
        if not row:
            continue
        for ex in row.get('ex', []):
            en, zh = ex.get('en'), ex.get('zh')
            if isinstance(en, str) and 10 <= len(en) <= 150 and en[-1] in '.?!' and re.search(
                rf'(?<![a-z]){re.escape(w)}(?![a-z])', en, re.IGNORECASE
            ) and (zh is None or isinstance(zh, str)):
                examples['cet.'+quote(w,safe="-_.!~*'()")] = ['atlas',en,zh or None,True]
                break
    (ROOT / 'public/study-examples/cet-selection.json').write_text(
        dump(examples)+'\n', encoding='utf-8')
    print(f'{len(examples)} examples for newly added headwords')
    print(f'{len(by4)} CET-4 / {len(by6)} CET-6 headwords; {len(additions)} new, {len(alias_terms)} preserved alias mappings')
    print('Uncommonly long new labels:', [(k,a[1]) for k,a in additions.items() if len(a[1])>6])

if __name__ == '__main__':
    main()
