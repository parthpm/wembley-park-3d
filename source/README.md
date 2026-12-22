# Wembley Park Unlocked: source notes
- `src/` + `build.py`: the playable scene. Edit the sections, run `check.sh`; it writes `../index.html`.
- `../wembley-styles.js`: how each building looks. Edit this to change a facade in both the game and the film.
- `pipeline/`: data bakes and the film edit. They expect their downloads (OSM extract, EA LIDAR tiles, OS OpenMap Local TQ, Poly Haven and Rocketbox assets) in a scratch folder; paths inside need changing first.
- `blender_scene.py`: path-traced film. Export with `pipeline/expo.mjs`, then `WS=<scratch> WP=<this project> blender -b -P blender_scene.py -- film a_steps c_reveal d_arch e_dusk`.

## Places, people and vehicles (latest pass)
- `src/02b_places_ground.js`, `src/14b_places.js`: ponds, the Wealdstone Brook, play areas, gym, courts, dog areas, beds, car parks, podium gardens and building sites. Positions come from OpenStreetMap (`wembley-places.js`, baked by `pipeline/places.py` then `places2.py`). The exact equipment, planting, podium layouts, building-site contents and the furniture between mapped items are inferred.
- `src/15b_bus.js`: hand-built double-decker. `src/16_traffic.js`: car following, steering, sprung bodies, drivers, plates.
- `wembley-cars.js`: six CC BY 4.0 models (authors listed in the file and under More), packed by `pipeline/cars/packc.py`.
- `wembley-people.js`: run `pipeline/stillpack.py` after `pack.py` to add the standing and talking clips.

## Controls and feel
- One scheme for both modes: W/S go and stop, A/D turn, mouse turns the same heading. Drone: Space up, C down, flies where you look, hovers on release. Bike cruises at 28 mph, 38 with Shift; hold C to glance round.
- `18b_tiles.js` batches instanced objects into one draw call per kind. `21_loop.js` picks a resolution the machine can hold and paces frames at 60.
