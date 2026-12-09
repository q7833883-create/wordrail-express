"""Render Wordrail's existing American pronunciations with Kokoro ONNX."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
import re
import struct
import time

import lameenc
import numpy as np
import onnxruntime as ort

ROOT = Path(__file__).resolve().parents[1]
RATE = 24000
PHONES = {
    "eɪ": "A", "aɪ": "I", "oʊ": "O", "aʊ": "W", "ɔɪ": "Y",
    "dʒ": "ʤ", "tʃ": "ʧ", "ɝ": "ɜɹ",
}
SHA256 = {
    "model": "fbae9257e1e05ffc727e951ef9b9c98418e6d79f1c9b6b13bd59f5c9028a1478",
    "voice": "d583ccff3cdca2f7fae535cb998ac07e9fcb90f09737b9a41fa2734ec44a8f0b",
    "tokenizer": "77a02c8e164413299b4b4c403b14f8e0e1c1b727db4d46a09d6327b861060a34",
}


def pronunciation_rows():
    text = (ROOT / "src" / "speech-index.ts").read_text(encoding="utf-8")
    encoded = re.search(r"export const SPEECH_LINES=(.*);", text).group(1)
    slots = int(re.search(r"export const SPEECH_SLOTS=(\d+);", text).group(1))
    return [line.split("\t") for line in json.loads(encoded).splitlines()], slots


def write_pack(path, clips):
    offset = 8 + 8 * len(clips)
    table = bytearray()
    for clip in clips:
        table.extend(struct.pack("<II", offset, len(clip)))
        offset += len(clip)
    path.write_bytes(b"WRV1" + struct.pack("<I", len(clips)) + table + b"".join(clips))


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    for name in ("model", "voice", "tokenizer", "out"):
        cli.add_argument(f"--{name}", required=True, type=Path)
    cli.add_argument("--workers", type=int, default=4)
    cli.add_argument("--sample", nargs="+", help="Build individual preview MP3s for these spellings")
    args = cli.parse_args()
    for asset, expected in SHA256.items():
        with getattr(args, asset).open("rb") as stream:
            if hashlib.file_digest(stream, "sha256").hexdigest() != expected:
                raise ValueError(f"The Kokoro v1.0 {asset} checksum does not match")
    vocab = json.loads(args.tokenizer.read_text(encoding="utf-8"))["model"]["vocab"]
    style = np.fromfile(args.voice, dtype="<f4").reshape(-1, 256)
    options = ort.SessionOptions()
    options.intra_op_num_threads = 1
    options.inter_op_num_threads = 1
    session = ort.InferenceSession(str(args.model), sess_options=options, providers=["CPUExecutionProvider"])
    speed = np.array([.96], dtype=np.float32)

    def render(row):
        word, ipa, legacy = row
        for source, dest in PHONES.items():
            ipa = ipa.replace(source, dest)
        if not ipa or len(ipa) >= len(style) or any(c not in vocab or vocab[c] == 0 for c in ipa):
            raise ValueError(f"Invalid Kokoro phonemes for {word}: {ipa}")
        ids = np.array([[0, *(vocab[c] for c in ipa), 0]], dtype=np.int64)
        pcm = session.run(None, {"input_ids": ids, "style": style[len(ipa):len(ipa)+1], "speed": speed})[0].reshape(-1)
        peak = np.max(np.abs(pcm))
        audible = pcm[np.abs(pcm) > .035 * peak]
        if not np.isfinite(pcm).all() or not .20 * RATE <= pcm.size <= 5 * RATE or audible.size < 400:
            raise ValueError(f"Invalid waveform for {word}")
        gain = min(.13 / np.sqrt(np.mean(audible**2)), .88 / peak)
        # Remove the long empty lead and tail around each synthesized token.
        # Use a low threshold and retain a margin for quiet consonants.
        voiced = np.flatnonzero(np.abs(pcm) > .003 * peak)
        first = max(0, voiced[0] - 1920)
        last = min(pcm.size, voiced[-1] + 2401)
        samples = np.pad(np.round(pcm[first:last] * gain * 32767).astype("<i2"), (960, 1440))
        encoder = lameenc.Encoder()
        encoder.set_bit_rate(24)
        encoder.set_in_sample_rate(RATE)
        encoder.set_channels(1)
        encoder.set_quality(2)
        return encoder.encode(samples.tobytes()) + encoder.flush()

    rows, slots = pronunciation_rows()
    args.out.mkdir(parents=True, exist_ok=True)
    if args.sample:
        by_word = {row[0]: row for row in rows}
        for word in args.sample:
            (args.out / f"{word}.mp3").write_bytes(render(by_word[word]))
        return

    words = args.out / "words"
    packs = args.out / "us-v1"
    words.mkdir(exist_ok=True)
    packs.mkdir(exist_ok=True)
    start = time.monotonic()
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        clips = []
        pack_idx = 0
        for i, (row, blob) in enumerate(zip(rows, pool.map(render, rows), strict=True), 1):
            word, _, legacy = row
            if legacy:
                (words / f"{word}.mp3").write_bytes(blob)
            else:
                clips.append(blob)
                if len(clips) == slots:
                    write_pack(packs / f"{pack_idx:03}.bin", clips)
                    pack_idx += 1
                    clips.clear()
            if i % 50 == 0:
                print(f"{i}/{len(rows)} clips in {time.monotonic() - start:.1f}s", flush=True)
        if clips:
            write_pack(packs / f"{pack_idx:03}.bin", clips)
    print(f"Generated {len(rows)} clips in {time.monotonic() - start:.1f}s", flush=True)


if __name__ == "__main__":
    main()
