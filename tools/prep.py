# /// script
# requires-python = "==3.13.*"
# dependencies = ["pillow==11.3.0"]
# ///
"""tools/prep.py <raw picture> <id>: writes art/<id>.png with no background, 72 px tall, in the cafe's colours."""
import json, sys
from pathlib import Path
from PIL import Image, ImageDraw
HERE, ROWS = Path(__file__).parent.parent, 72
raw, name = Image.open(sys.argv[1]).convert("RGBA"), sys.argv[2]
if raw.getchannel("A").getextrema()[0] > 250:               # no transparency: clear the background from the corners
    w, h = raw.size
    for p in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
        if raw.getpixel(p)[3]: ImageDraw.floodfill(raw, p, (0, 0, 0, 0), thresh=90)
raw = raw.crop(raw.getchannel("A").point(lambda a: 255 * (a > 128)).getbbox())
small = raw.resize((max(1, round(raw.width * ROWS / raw.height)), ROWS), Image.Resampling.BOX)
pal = [tuple(bytes.fromhex(c[1:])) for c in json.loads((HERE / "palette.json").read_text()).values()]
def nearest(c): return min(pal, key=lambda p: 2 * (p[0]-c[0])**2 + 4 * (p[1]-c[1])**2 + 3 * (p[2]-c[2])**2)
out = Image.new("RGBA", small.size)
out.putdata([(*nearest(p), 255) if p[3] > 128 else (0, 0, 0, 0) for p in small.getdata()])
out.save(HERE / "art" / f"{name}.png"); print(f"art/{name}.png {out.size}, {len(set(out.getdata()))} colours")
