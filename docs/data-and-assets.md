# Data and assets

`site/assets/` is in git, so you need this page only to extract again. The ISO is not in git.

## Requirements

- `pippi.iso`
- Python with Pillow
- 7z and ffmpeg on the `PATH`
- [ProjectorRays](https://github.com/ProjectorRays/ProjectorRays) as `tools/projectorrays.exe`, or its path in `PROJECTORRAYS`

## Extract

```sh
python pipeline/extract.py <path to pippi.iso>   # site/assets and work/
python pipeline/lingo2js.py                      # src/lingo
```

## Output

Each cast folder has `data.json`, WebP atlases and Ogg Vorbis sounds. The head of `pipeline/extract.py` describes the fields of `data.json`. `site/assets/files.json` lists the external sounds.

`pipeline/director.py` reads the chunk dumps that ProjectorRays writes. All values are big-endian.
