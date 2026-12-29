"""Encode Greg Zaal's Kloofendal 43d Clear Pure Sky (Poly Haven, CC0).

python3 source/pipeline/clear_sky.py kloofendal_43d_clear_puresky_4k.hdr
https://polyhaven.com/a/kloofendal_43d_clear_puresky
Requires ffmpeg with the Radiance HDR decoder, numpy and Pillow.
"""
import base64
from io import BytesIO
import json
from pathlib import Path
import subprocess
import sys

import numpy as np
from PIL import Image

DATA = Path(__file__).resolve().parents[2] / 'data'
W, H = 4096, 2048
FRAC = .51953125


def sphere(path):
    raw = subprocess.check_output([
        'ffmpeg', '-loglevel', 'error', '-threads', '1', '-i', path,
        '-f', 'rawvideo', '-pix_fmt', 'gbrpf32le', '-threads', '1', '-'])
    rgb = np.frombuffer(raw, '<f4').reshape(3, H, W)
    # Keep just the part of the hemisphere sampled by skyCol. The horizon
    # is 51.953125% of the way through the original equirectangular image.
    sky = rgb[:, :int(H * FRAC)][[2, 0, 1]].transpose(1, 2, 0)
    y, x = divmod(int(np.argmax(sky[:H//2].sum(2))), W)
    az, el = (x + .5)/W, 90 - (y + .5)*180/H
    if not 42 < el < 45:
        raise ValueError('Unexpected solar elevation in the HDRI')
    # A distinct solar disk is lit in the shader. Compress glare in the
    # capture around that disk, retaining the radial falloff of the aureole.
    a = np.arange(W, dtype='f') - x
    e = (np.pi/2 - (np.arange(len(sky), dtype='f') + .5) * np.pi/H)[:, None]
    c = np.sin(e)*np.sin(e[y]) + np.cos(e)*np.cos(e[y])*np.cos(a*(2*np.pi/W))
    sky /= (1 + 1.35*np.exp(4.5*(c - 1)))[:, :, None]
    sky *= .96 / np.median(sky[:H//2].mean(2))
    np.minimum(sky, 14, out=sky)
    # The clear hemisphere varies slowly. Box-filter in linear radiance
    # before saving the same log2(1 + 4 L) encoding as the other skies.
    return sky, az, el


def picture(sky, width):
    rgb = np.stack([np.asarray(Image.fromarray(p).resize(
        (width, width//4), Image.Resampling.BOX)) for p in sky.transpose(2, 0, 1)], axis=2)
    code = np.log2(1 + rgb*4)*(255/np.log2(57))
    image = Image.fromarray(np.rint(code).clip(0, 255).astype('uint8'))
    out = BytesIO()
    image.save(out, 'WEBP', quality=91, method=6)
    return 'data:image/webp;base64,' + base64.b64encode(out.getvalue()).decode()


def append(path, entry):
    s = path.read_text()
    i = s.index('"sky":') + 6
    skies, n = json.JSONDecoder().raw_decode(s[i:])
    skies = [q for q in skies if q['k'] != 'blue'] + [entry]
    path.write_text(s[:i] + json.dumps(skies, separators=(',', ':')) + s[i+n:])
    print(path.name, len(entry['img']), 'encoded characters')


if __name__ == '__main__':
    sky, az, el = sphere(sys.argv[1])
    print('Solar azimuth within the image', az, 'elevation', el)
    for name, width in [('tex.js', 2048), ('tex-p.js', 1024)]:
        append(DATA / name, dict(k='blue', az=az, el=el,
                                frac=FRAC, img=picture(sky, width)))
