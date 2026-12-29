"""Measure the balance of the Olympic Steps, flanking glass and screen.

    python3 source/tests/olympic_light.py north.png [--photo guide.jpg]

For north.png use a 4:3 frame, Natural, clear, 22.6 h, match off.
Place the camera at x=-5.84, north=292, 1.65 m above hP. Look south
and up 22 degrees with a vertical FOV of 62 degrees. Wait for a full
frame after changing time. Compare the blue Wembley screen slide.

The optional reference is the 1200x800 night photo from the 2026 FA
Cup guide. The photograph remains with Wembley Park.
https://wembleypark.com/media/images/fa-cup-final-2026-_M4cVxI7.2e16d0ba.fill-1200x800.jpegquality-60.jpg

These are comparisons of rendered 8-bit pixels under unknown camera
exposure. They measure the ordering and warmth of the lights, not lux.
They do not test the event-specific lighting colour of the arch.
"""
from argparse import ArgumentParser
from statistics import median, mean

from PIL import Image

# Measured in the two compositions. Avoid the signs and the five masts.
PHOTO = {
    'glass west': (251, 524, 325, 557), 'glass east': (874, 524, 948, 557),
    'screen': (452, 505, 746, 535), 'forecourt': (323, 702, 561, 728),
    'steps centre': (480, 614, 592, 684), 'steps west': (375, 625, 428, 681),
    'steps east': (708, 625, 821, 681),
}
VIEW = {
    'glass west': (169, 451, 234, 485), 'glass east': (729, 451, 794, 485),
    'screen': (365, 442, 594, 470), 'forecourt': (169, 634, 305, 666),
    'steps centre': (479, 543, 566, 617), 'steps west': (233, 554, 303, 619),
    'steps east': (601, 554, 684, 617),
}


def measure(path, photo=False):
    im = Image.open(path).convert('RGB')
    w, h = (1200, 800) if photo else (960, 720)
    if abs(im.width / im.height - w / h) > .005:
        raise ValueError('Wrong aspect ratio for ' + str(path))
    scale = im.width / w
    samples = {}
    for key, box in (PHOTO if photo else VIEW).items():
        area = im.crop([round(v * scale) for v in box])
        pixels = list(area.get_flattened_data() if hasattr(area, 'get_flattened_data')
                      else area.getdata())
        rgb = tuple(round(mean(c)) for c in zip(*pixels))
        y = round(median(.26*r + .65*g + .09*b for r, g, b in pixels))
        print(f'{key:14s}  mean RGB {rgb!s:17s}  median luma {y:3d}')
        samples[key] = y, rgb
    return samples


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('render')
    parser.add_argument('--photo')
    args = parser.parse_args()
    if args.photo:
        print('Photograph')
        measure(args.photo, True)
    print('Game')
    result = measure(args.render)
    stairs = [result[k] for k in VIEW if k.startswith('steps')]
    glass = [result[k][0] for k in VIEW if k.startswith('glass')]
    brightness = median(y for y, _ in stairs)
    warmth = median(r-b for _, (r, g, b) in stairs)
    if brightness <= mean(glass) or brightness <= result['forecourt'][0]:
        raise SystemExit('The steps are too dark relative to their surroundings')
    if warmth < 50 or result['screen'][0] <= brightness:
        raise SystemExit('Check stair lighting and screen slide')
