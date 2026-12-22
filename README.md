# Wembley Park in 3D

Ride a bike or fly a drone around a true-to-scale Wembley Park, London, in the browser.

**Run it:** open `index.html` in Chrome or another modern browser. three.js loads from a CDN, so you need to be online.

| | Bike | Drone |
|---|---|---|
| W / S or arrows | go / brake | forward / back |
| A / D or arrows | steer | turn |
| Mouse | bike follows your gaze | flies where you look |
| Space, C | hop, glance round | up, down |
| Shift | faster | faster |
| Tab | take off | land on the bike |

## Working on it
- Edit `source/src/*.js` and `source/src/page.html`, then run `bash source/check.sh`. That rebuilds `index.html`; do not edit it by hand.
- `wembley-*.js` in the root are baked data files the page loads.
- `source/pipeline/` holds the scripts that made the data. They contain absolute paths from the original machine and need their source downloads, so treat them as a record rather than a one-command rebuild.
- `source/tests/` drives the page with Playwright (real key presses, frame timing, traffic, bridges). Paths and the Playwright import are also machine-specific.
- More detail in `source/README.md`.

## What is real and what is inferred
Building footprints, heights, roads, parks and mapped street furniture come from open data. Play equipment, planting, garden layouts, building-site contents and some street furniture are best guesses.

## Credits
- Map data © OpenStreetMap contributors, ODbL. Contains OS data and Environment Agency LIDAR, © Crown copyright, Open Government Licence v3.
- Surfaces, skies and foliage: Poly Haven, CC0. People: Microsoft Rocketbox, MIT.
- Vehicles, CC BY 4.0, simplified and recoloured:
  - Mercedes E Class W212 by better_peter, CC BY 4.0, https://sketchfab.com/3d-models/119c5e10733142b197aa53b86f6aeb04
  - Range Rover Evoque by minghau, CC BY 4.0, https://sketchfab.com/3d-models/e0bb09118ab84fe0a0530bd0df2fd74a
  - Tesla Model 3 by David_Holiday, CC BY 4.0, https://sketchfab.com/3d-models/123c10f376ec4f18b93c73afc382808b
  - - NISSAN MICRA - by NissanFR, CC BY 4.0, https://sketchfab.com/3d-models/66aa00a8fd2c44498d1541c399df3673
  - 2015 Audi Q7 by razor24, CC BY 4.0, https://sketchfab.com/3d-models/65917c52e0b24f1289126128600ed7aa
  - Mercedes by vardges, CC BY 4.0, https://sketchfab.com/3d-models/6c73161cb95a4ceca00be9e9f553e87f
