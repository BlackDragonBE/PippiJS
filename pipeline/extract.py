"""Extract the game from the Pippi CD into site/assets.

    python pipeline/extract.py <pippi.iso>

Steps: unpack the ISO to work/iso, dump the Director chunks and Lingo with ProjectorRays
(tools/projectorrays.exe or PROJECTORRAYS), then write per cast `site/assets/<cast>/`:
atlases, sounds and data.json (members, score, labels). The external AIFF files go to
site/assets/{pimusic,pippisnd}/ as Ogg Vorbis. Needs 7z, ffmpeg and Pillow.

data.json:
  members  {number: {t, name?, x, y, w, h, rx, ry, a?, u?, v?, text?, snd?, loop?, btn?, fill?}}
  fps      initial tempo
  frames   number of score frames
  markers  [frame] of every marker, in order; marker(n) counts these, also the unnamed ones
  labels   {label: frame} of the named markers
  sprites  {channel: [[from, to, lib, member, ink, x, y, w, h, flags, fore, back]]}
           (flags 1 = trails, 2 = stretched; fore and back are Mac palette indices)
  spans    {channel: [[from, to, [[lib, member]]]]}   sprite spans with behaviors; channel 0 = frame script
  sounds   {channel: [[from, to, lib, member]]}       score sound channels 1 and 2
  tempo    [[frame, fps]]
"""
import io
import json
import os
import shutil
import struct
import subprocess
import sys
import wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
import director as D

ASSETS = D.ROOT / 'site' / 'assets'
ATLAS = 2048
FIRST_SPRITE = 6  # score channels 0-5 are script, tempo, transition, sound 2, sound 1, palette


def projectorrays():
    exe = os.environ.get('PROJECTORRAYS') or D.ROOT / 'tools' / 'projectorrays.exe'
    if not Path(exe).exists():
        sys.exit('ProjectorRays not found: put it in tools/projectorrays.exe or set PROJECTORRAYS')
    return str(exe)


def unpack(iso):
    src = D.WORK / 'iso'
    if not (src / 'MENU.dxr').exists():
        subprocess.run(['7z', 'x', '-y', f'-o{src}', str(iso)], check=True, stdout=subprocess.DEVNULL)
    exe = projectorrays()
    for movie in sorted(src.glob('*.dxr')) + [src / 'SHARED.cxt']:
        name = movie.stem.upper()
        for kind, flag in (('chunks', '--dump-chunks'), ('lingo', '--dump-scripts')):
            out = D.WORK / kind / name
            if not out.exists():
                out.mkdir(parents=True)
                subprocess.run([exe, 'decompile', str(movie), '-o', str(out), flag], check=True,
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def mac_palette():
    """The Macintosh 8-bit system palette, the palette of every bitmap on the disc."""
    colors = []
    levels = (255, 204, 153, 102, 51, 0)
    for r in levels:
        for g in levels:
            for b in levels:
                colors.append((r, g, b))
    colors.pop()  # black is the last entry
    ramp = (238, 221, 187, 170, 136, 119, 85, 68, 34, 17)
    colors += [(v, 0, 0) for v in ramp] + [(0, v, 0) for v in ramp] + [(0, 0, v) for v in ramp]
    colors += [(v, v, v) for v in ramp] + [(0, 0, 0)]
    return [c for rgb in colors for c in rgb]


PALETTE = mac_palette()


def unpack_bits(data, size):
    if len(data) >= size:
        return data[:size]
    out = bytearray()
    i = 0
    while i < len(data) and len(out) < size:
        n = data[i]
        i += 1
        if n < 128:
            out += data[i:i + n + 1]
            i += n + 1
        else:
            out += data[i:i + 1] * (257 - n)
            i += 1
    return bytes(out.ljust(size, b'\0'))


def bitmap(member, bitd):
    """(image, info) of a bitmap member."""
    d = member['data']
    pitch = D.u16(d, 0) & 0x3fff
    top, left, bottom, right = struct.unpack_from('>4h', d, 2)
    w, h = right - left, bottom - top
    info = {'w': w, 'h': h, 'rx': D.s16(d, 20) - left, 'ry': D.s16(d, 18) - top}
    depth = d[23] if len(d) > 23 else 1
    if w <= 0 or h <= 0 or bitd is None:
        return None, info
    raw = unpack_bits(bitd, pitch * h)
    if depth == 8:
        img = Image.frombytes('P', (w, h), raw, 'raw', 'P', pitch)
        img.putpalette(PALETTE)
    elif depth == 1:
        img = Image.frombytes('1', (w, h), raw, 'raw', '1;I', pitch)
    else:
        raise ValueError(f'unhandled bit depth {depth}')
    return img.convert('RGB'), info


def pack(images):
    """Shelf packer. {key: image} -> (atlas images, {key: (atlas, x, y)})."""
    pages, where = [], {}
    shelf_x = shelf_y = shelf_h = 0
    placed = []
    for key, img in sorted(images.items(), key=lambda kv: (-kv[1].height, -kv[1].width, kv[0])):
        w, h = img.width + 2, img.height + 2
        if shelf_x + w > ATLAS:
            shelf_y += shelf_h
            shelf_x = shelf_h = 0
        if placed and shelf_y + h > ATLAS:
            pages.append(placed)
            placed = []
            shelf_x = shelf_y = shelf_h = 0
        placed.append((key, shelf_x + 1, shelf_y + 1))
        shelf_x += w
        shelf_h = max(shelf_h, h)
    if placed:
        pages.append(placed)
    out = []
    for n, page in enumerate(pages):
        width = max(x + images[k].width + 1 for k, x, _ in page)
        height = max(y + images[k].height + 1 for k, _, y in page)
        atlas = Image.new('RGBA', (width, height))
        for key, x, y in page:
            atlas.paste(images[key], (x, y))
            where[key] = (n, x, y)
        out.append(atlas)
    return out, where


def wav_bytes(header, data):
    """A WAV file from a Director 7 sndH header and sndS data."""
    rate, bits, channels = D.u32(header, 0x2c), D.u32(header, 0x44), D.u32(header, 0x4c)
    data = bytearray(data[:len(data) - len(data) % (channels * bits // 8)])
    if bits == 16:
        data[0::2], data[1::2] = data[1::2], data[0::2]
    out = io.BytesIO()
    with wave.open(out, 'wb') as w:
        w.setnchannels(channels)
        w.setsampwidth(bits // 8)
        w.setframerate(rate)
        w.writeframes(bytes(data))
    return out.getvalue()


def to_ogg(job):
    target, source = job
    if target.exists():
        return
    target.parent.mkdir(parents=True, exist_ok=True)
    piped = isinstance(source, bytes)
    tmp = target.with_suffix('.part.ogg')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'pipe:0' if piped else str(source),
                    '-c:a', 'libvorbis', '-q:a', '4', str(tmp)],
                   input=source if piped else None, check=True)
    tmp.replace(target)


def text_of(stxt):
    head, length = struct.unpack_from('>II', stxt, 0)
    return stxt[head:head + length].decode('mac_roman').replace('\r', '\n')


def read_members(movie, out, jobs):
    members = {}
    images = {}
    for num, m in movie.members().items():
        owned = movie.owned.get(m['section'], {})
        entry = {'t': m['type']}
        if m['name']:
            entry['name'] = m['name']
        data = m['data']
        if m['type'] == 'bitmap':
            bitd = movie.read('BITD', owned['BITD']) if 'BITD' in owned else None
            img, info = bitmap(m, bitd)
            entry.update(info)
            if len(data) <= 23 or data[23] == 1:
                entry['depth'] = 1
            if img:
                images[num] = img
        elif m['type'] in ('field', 'button'):
            if 'STXT' in owned:
                entry['text'] = text_of(movie.read('STXT', owned['STXT']))
            if m['type'] == 'button':
                entry['btn'] = D.u16(data, len(data) - 2)  # 1 push, 2 check box, 3 radio
        elif m['type'] == 'shape':
            top, left, bottom, right = struct.unpack_from('>4h', data, 2)
            entry.update(w=right - left, h=bottom - top, rx=0, ry=0, fill=data[14])
            if D.u16(data, 10) != 1:
                entry['pattern'] = D.u16(data, 10)
        elif m['type'] == 'sound':
            wav = None
            if 'sndH' in owned and 'sndS' in owned:
                wav = wav_bytes(movie.read('sndH', owned['sndH']), movie.read('sndS', owned['sndS']))
            if wav and len(wav) > 44:
                entry['snd'] = 1
                jobs.append((out / f'{num}.ogg', wav))
        members[num] = entry
    pages, where = pack(images)
    for n, page in enumerate(pages):
        page.save(out / f'atlas{n}.webp', lossless=True, method=4)
    for num, (n, x, y) in where.items():
        members[num].update(a=n, u=x, v=y)
    return members, len(pages)


def read_score(movie):
    header, entries, frames = D.score(movie)
    size = header['record']
    sprites, sounds, tempo = {}, {}, []
    open_sprites, open_sounds = {}, {}

    def run(target, running, channel, frame, value):
        current = running.get(channel)
        if current and current[1] == value:
            current[0][1] = frame
            return
        if value is None:
            running.pop(channel, None)
            return
        row = [frame, frame, *value]
        target.setdefault(channel, []).append(row)
        running[channel] = (row, value)

    for index, buf in enumerate(frames):
        frame = index + 1
        rate = buf[size + 5] if buf[size + 6] == 246 else 0
        if rate:
            tempo.append([frame, rate])
        for channel, score_channel in ((1, 4), (2, 3)):
            lib, member = struct.unpack_from('>HH', buf, size * score_channel)
            run(sounds, open_sounds, channel, frame, (lib, member) if member else None)
        for ch in range(FIRST_SPRITE, header['channels']):
            r = buf[size * ch:size * (ch + 1)]
            lib, member = struct.unpack_from('>HH', r, 4)
            value = None
            if member:
                y, x, h, w = struct.unpack_from('>4h', r, 12)
                value = (lib, member, r[1] & 0x3f, x, y, w, h, r[1] >> 6, r[2], r[3])
            run(sprites, open_sprites, ch - FIRST_SPRITE + 1, frame, value)

    spans = {}
    order = entries[1]
    for i in struct.unpack(f'>{len(order) // 4}I', order)[1:]:
        if not i or i >= len(entries) or len(entries[i]) < 20:
            continue
        start, end, _, _, ch = struct.unpack_from('>5I', entries[i], 0)
        scripts = []
        behaviors = entries[i + 1] if i + 1 < len(entries) else b''
        for k in range(0, len(behaviors) - 7, 8):
            lib, member, _ = struct.unpack_from('>HHI', behaviors, k)
            scripts.append([lib, member])
        if ch == 0:
            number = 0
        elif ch >= FIRST_SPRITE:
            number = ch - FIRST_SPRITE + 1
        else:
            continue
        spans.setdefault(number, []).append([start, end, scripts])
    for rows in spans.values():
        rows.sort()
    markers = D.markers(movie)
    return {'frames': len(frames), 'markers': [frame for frame, _ in markers],
            'labels': {label: frame for frame, label in markers if label}, 'sprites': sprites, 'spans': spans,
            'sounds': sounds, 'tempo': tempo}


def extract_cast(name, jobs):
    movie = D.Movie(name)
    out = ASSETS / name.lower()
    out.mkdir(parents=True, exist_ok=True)
    members, atlases = read_members(movie, out, jobs)
    data = {'atlases': atlases, 'members': members}
    if movie.chunk('VWSC'):
        data['fps'] = D.u16(movie.chunk('DRCF'), 54)
        data.update(read_score(movie))
    (out / 'data.json').write_text(json.dumps(data, separators=(',', ':'), ensure_ascii=False), encoding='utf-8')
    print(f'{name}: {len(members)} members, {atlases} atlases')


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    unpack(Path(sys.argv[1]))
    jobs = []
    for movie in sorted((D.WORK / 'chunks').iterdir()):
        extract_cast(movie.name, jobs)
    files = []
    for folder in ('PIMUSIC', 'PIPPISND'):
        for source in (D.WORK / 'iso' / folder).rglob('*'):
            if source.is_file():
                target = ASSETS / source.relative_to(D.WORK / 'iso').with_suffix('.ogg').as_posix().lower()
                jobs.append((target, source))
                files.append(target.relative_to(ASSETS).with_suffix('').as_posix())
    (ASSETS / 'files.json').write_text(json.dumps(sorted(files)), encoding='utf-8')
    with ThreadPoolExecutor(os.cpu_count()) as pool:
        list(pool.map(to_ogg, jobs))
    print(f'{len(jobs)} sounds')


if __name__ == '__main__':
    main()
