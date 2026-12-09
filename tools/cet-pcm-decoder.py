"""Persistent libmpg123 subprocess for short speech clips, no encoding."""
import base64
import ctypes as c
import ctypes.util
import sys

name = ctypes.util.find_library("mpg123")
if not name:
    sys.exit("libmpg123 unavailable")
lib = c.CDLL(name)
P = c.c_void_p
I = c.c_int
L = c.c_long
S = c.c_size_t
for func, ret, args in [
    ("init", I, []), ("new", P, [c.c_char_p, c.POINTER(I)]),
    ("open_feed", I, [P]), ("feed", I, [P, P, S]),
    ("read", I, [P, P, S, c.POINTER(S)]),
    ("getformat", I, [P, c.POINTER(L), c.POINTER(I), c.POINTER(I)]),
    ("delete", None, [P]),
]:
    f = getattr(lib, "mpg123_" + func)
    f.restype, f.argtypes = ret, args
if lib.mpg123_init() != 0:
    sys.exit("libmpg123 failed to initialize")
print("ready", flush=True)

def decode(data):
    err = I()
    h = lib.mpg123_new(None, c.byref(err))
    if not h:
        raise ValueError("no decoder")
    try:
        block = c.create_string_buffer(data)
        if lib.mpg123_open_feed(h) != 0 or lib.mpg123_feed(h, block, len(data)) != 0:
            raise ValueError("invalid MP3 stream")
        chunk = c.create_string_buffer(16384)
        size = S()
        result = bytearray()
        while True:
            code = lib.mpg123_read(h, chunk, len(chunk), c.byref(size))
            result.extend(chunk.raw[:size.value])
            if len(result) > 512 * 1024:
                raise ValueError("PCM too large")
            if code == -11:
                rate, channels, encoding = L(), I(), I()
                if lib.mpg123_getformat(h, c.byref(rate), c.byref(channels), c.byref(encoding)) != 0 or (
                    rate.value, channels.value, encoding.value
                ) != (24000, 1, 0xD0):
                    raise ValueError("unexpected PCM format")
            elif code in (-10, -12):
                break
            elif code != 0:
                raise ValueError("decode error")
        if sys.byteorder != "little":
            result[::2], result[1::2] = result[1::2], result[::2]
        return result
    finally:
        lib.mpg123_delete(h)

for line in sys.stdin.buffer:
    ident, raw = line.strip().split(b" ", 1)
    try:
        out = base64.b64encode(decode(base64.b64decode(raw, validate=True)))
    except Exception:
        out = b"-"
    sys.stdout.buffer.write(ident + b" " + out + b"\n")
    sys.stdout.buffer.flush()
