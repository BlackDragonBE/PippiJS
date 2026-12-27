"""Reader for the chunk dumps that ProjectorRays writes for a Director 7 movie or cast.

`projectorrays decompile <movie> -o <dir> --dump-chunks` gives one file per chunk (`<fourcc>-<id>.bin`).
All values are big-endian (the discs were authored on a Mac).
"""
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / 'work'

TYPES = {1: 'bitmap', 3: 'field', 6: 'sound', 7: 'button', 8: 'shape', 11: 'script', 14: 'transition'}


def u16(b, o):
    return struct.unpack_from('>H', b, o)[0]


def s16(b, o):
    return struct.unpack_from('>h', b, o)[0]


def u32(b, o):
    return struct.unpack_from('>I', b, o)[0]


class Movie:
    def __init__(self, name):
        self.name = name
        self.dir = next((WORK / 'chunks' / name).glob('*/chunks'))
        key = self.chunk('KEY_')
        self.owned = {}  # CASt section id -> {fourcc: section id}
        for i in range(u32(key, 8)):
            section, owner, fourcc = struct.unpack_from('>II4s', key, 12 + 12 * i)
            self.owned.setdefault(owner, {})[fourcc.decode('latin1')] = section

    def read(self, fourcc, section):
        return (self.dir / f'{fourcc}-{section}.bin').read_bytes()

    def chunk(self, fourcc):
        """The first chunk of a type, or None."""
        found = sorted(self.dir.glob(f'{fourcc}-*.bin'))
        return found[0].read_bytes() if found else None

    def members(self):
        """{member number: dict} of the movie's own cast."""
        cas = self.chunk('CAS_')
        first = u16(self.chunk('DRCF'), 12)  # lowest member number of the movie's cast
        out = {}
        for i in range(len(cas) // 4):
            section = u32(cas, 4 * i)
            if not section:
                continue
            raw = self.read('CASt', section)
            kind, info_len, data_len = struct.unpack_from('>III', raw, 0)
            info = raw[12:12 + info_len]
            items = info_items(info)
            out[first + i] = {
                'num': first + i,
                'type': TYPES.get(kind, f't{kind}'),
                'name': pascal(items[1]) if len(items) > 1 else '',
                'scriptId': u32(info, 16) if len(info) >= 20 else 0,
                'data': raw[12 + info_len:12 + info_len + data_len],
                'section': section,
            }
        return out


def info_items(info):
    """The data items behind the fixed header of a CASt info block (item 1 is the member name)."""
    if len(info) < 4:
        return []
    start = u32(info, 0)
    if start + 2 > len(info):
        return []
    count = u16(info, start)
    offsets = [u32(info, start + 2 + 4 * i) for i in range(count + 1)]
    base = start + 2 + 4 * (count + 1)
    return [info[base + offsets[i]:base + offsets[i + 1]] for i in range(count)]


def pascal(b):
    return b[1:1 + b[0]].decode('mac_roman') if b else ''


def score(movie):
    """(header, entries, frames) of the score. A frame is the full channel buffer after its deltas."""
    c = movie.chunk('VWSC')
    count = u32(c, 12)
    offsets = struct.unpack_from(f'>{count + 1}I', c, 24)
    base = 24 + 4 * (count + 1)
    entries = [c[base + offsets[i]:base + offsets[i + 1]] for i in range(count)]
    data = entries[0]
    total, _, _, version, record, channels, displayed = struct.unpack_from('>IIIHHHH', data, 0)
    pos = 20
    buf = bytearray(record * channels)
    frames = []
    while pos + 2 <= total:
        length = u16(data, pos)
        if length == 0:
            break
        q = pos + 2
        while q < pos + length:
            size, at = struct.unpack_from('>HH', data, q)
            buf[at:at + size] = data[q + 4:q + 4 + size]
            q += 4 + size
        frames.append(bytes(buf))
        pos += length
    header = {'version': version, 'record': record, 'channels': channels, 'displayed': displayed}
    return header, entries, frames


def markers(movie):
    """[(frame number, label)] in score order; a label can be empty."""
    c = movie.chunk('VWLB')
    if not c:
        return []
    count = u16(c, 0)
    pairs = [struct.unpack_from('>HH', c, 2 + 4 * i) for i in range(count)]
    p = 2 + 4 * count
    size = u32(c, p)
    text = c[p + 4:p + 4 + size]
    ends = [at for _, at in pairs[1:]] + [size]
    return [(frame, text[at:end].decode('mac_roman').strip('\r\n\x00')) for (frame, at), end in zip(pairs, ends)]
