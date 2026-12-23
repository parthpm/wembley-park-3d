# Wembley Park Unlocked: source notes
- `src/` + `build.py`: the playable scene. Edit the sections, run `check.sh`; it writes `../index.html`.
- `../data/styles.js`: how each building looks. Edit this to change a facade in both the game and the film.
- `pipeline/`: data bakes and the film edit. They expect their downloads (OSM extract, EA LIDAR tiles, OS OpenMap Local TQ, Poly Haven and Rocketbox assets) in a scratch folder; paths inside need changing first.
- `blender_scene.py`: path-traced film. Export with `pipeline/expo.mjs`, then `WS=<scratch> WP=<this project> blender -b -P blender_scene.py -- film a_steps c_reveal d_arch e_dusk`.

## Places, people and vehicles (latest pass)
- `src/02b_places_ground.js`, `src/14b_places.js`: ponds, the Wealdstone Brook, play areas, gym, courts, dog areas, beds, car parks, podium gardens and building sites. Positions come from OpenStreetMap (`data/places.js`, baked by `pipeline/places.py` then `places2.py`). The exact equipment, planting, podium layouts, building-site contents and the furniture between mapped items are inferred.
- `src/15b_bus.js`: hand-built double-decker. `src/16_traffic.js`: car following, steering, sprung bodies, drivers, plates.
- `data/cars.js`: six CC BY 4.0 models (authors listed in the file and in `credits.html`, which `node source/credits.mjs` writes from the data), packed by `pipeline/cars/packc.py`.
- `data/people.js`: run `pipeline/stillpack.py` after `pack.py` to add the standing and talking clips.
- After any change to `data/people.js`, run `node pipeline/people_runs.mjs ../data/people.js` last: it cuts the coarse bodies into the strips and fans all of them share, and makes the coarsest one for phones.

## Controls and feel
- One scheme for both modes: W/S go and stop, A/D turn, mouse turns the same heading. Drone: Space up, C down, flies where you look, hovers on release. Bike cruises at 28 mph, 38 with Shift; hold C to glance round.
- `18b_tiles.js` batches instanced objects into one draw call per kind. `21_loop.js` picks a resolution the machine can hold and paces frames at 60.

## The entrance
- `data/intro-*.mp4` have two whole pictures: the first, and one 3 s before the end. When the town is ready early the page jumps there (`land()` in `page.html`). After making the film anew, add it again: `pipeline/intro/tail.swift <film> <frame> <tail> <h264|hevc> <bits> sw`, then `keyframe.py <film> <tail> <frame> <out>` (frame = pictures - 180, moved on until keyframe.py accepts it).
- Without a film the live camera flies the same 3 s (`LAND` in `20d_guide.js`). A reload in the same tab carries on where you were (`keepPlace`, `comeBack`).

- Tests in `tests/` open the page they lie beside; `SITE=<folder>` tests another copy, `PW=<folder>` says where playwright is installed. Scripts in `pipeline/` take their downloads from and write their results to `WORK=<folder>` (default `work`). No script names a folder of one particular machine: keep it so.
