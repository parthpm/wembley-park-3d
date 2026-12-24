# Wembley Park Unlocked: source notes
- `src/` + `build.py`: the playable scene. Edit the sections, run `check.sh`; it writes `../index.html`.
- `../data/styles.js`: how each building looks. Edit this to change a facade in both the game and the film.
- `pipeline/`: data bakes and the film edit. They expect their downloads (OSM extract, EA LIDAR tiles, OS OpenMap Local TQ, Poly Haven and Rocketbox assets) in a scratch folder; paths inside need changing first.
- `blender_scene.py`: path-traced film. Export with `pipeline/expo.mjs`, then `WS=<scratch> WP=<this project> blender -b -P blender_scene.py -- film a_steps c_reveal d_arch e_dusk`.

## Places, people and vehicles (latest pass)
- `src/02b_places_ground.js`, `src/14b_places.js`: ponds, the Wealdstone Brook, play areas, gym, courts, dog areas, beds, car parks, podium gardens and building sites. Positions come from OpenStreetMap (`data/places.js`, baked by `pipeline/places.py` then `places2.py`). The exact equipment, planting, podium layouts, building-site contents and the furniture between mapped items are inferred.
- `src/15b_bus.js`: hand-built double-decker. `src/16_traffic.js`: car following, steering, sprung bodies, drivers, plates.
- `data/cars.js`: six CC BY 4.0 models (authors listed in the file and in `credits.html`, which `node source/credits.mjs` writes from the data), packed by `pipeline/cars/packc.py`.
- `data/statue.js`, `statue2.js` (computers, near by): the bronze footballer before the stadium, his relief and caps, made by `pipeline/statue` (sources, measures and steps in its `notes.md`), put up by `src/12b_z_statue.js`.
- `data/people.js`: run `pipeline/stillpack.py` after `pack.py` to add the standing and talking clips.
- `data/people1-<body>.js` (computers) and `people1-<body>-p.js` (phones): what is seen of a person from less than 17 m, cut out by `pipeline/people_split.py split`. `data/people2-<body>.js`: the finest body, computers only (`people_split.py fine`). `people_split.py join` puts `people.js` together again for the scripts that write it.
- `data/<name>-p.js` (tex, rider, nature, rooms, faces, crowd): the same file with its pictures at the size a phone shows, written by `pipeline/phone_pictures.py`. Run it after any change to the file without `-p`; `SLO.file` in `src/00b_stage.js` picks the right one.
- `data/data.js` travels packed. `pipeline/town_pack.py open` makes it readable again for `bake2.py`, `fix_buildings.py` and `blender_scene.py`; `town_pack.py pack` packs it and proves that every number comes back the same. `src/00a_town.js` unpacks it.
- `data/sound.js` holds what is heard first, `sound2.js` the rest: `pipeline/sound_split.py` after `kit/packsound.py`.
- `data/wheels-<model>.js`: the close-up shape of a kerbside thing (bins, skips, scooters, hire bikes, diggers), fetched when the first of its kind is 45 to 70 m away; `data/wheels.js` has the shapes for further off and the outlines of the close-up ones, which is what you bump into. After `pipeline/wheels/packw.py`: `pipeline/wheels_split.py`, build, `node pipeline/wheels_outline.mjs`.
- `data/far.js` and `data/life.js` travel with their number lists packed: `pipeline/numbers_pack.py open` before a script reads them, `pack` after it wrote them.
- To change the people: `pipeline/people_split.py join` first, then the change, then run `node pipeline/people_runs.mjs ../data/people.js` last: it cuts the coarse bodies into the strips and fans all of them share, and makes the coarsest one for phones. Then `pipeline/people_split.py split`.

## What is sent, and when
- The page in the repository is one file and opens from disk. What is published is laid out from the same parts by `site.py` (called by `deploy.sh`): a small shell, the town's code as `app.<print>.js`, and every file of `data/` with a print of its content in the name. `python3 source/site.py <empty folder>` makes the same folder for a look or a test (`SITE=<folder>`).
- `src/keep.js` keeps those files in the browser's store (Cache Storage) and asks the line only for what is not there. The shell always comes fresh and names the files that belong together. No store, no trouble: then everything loads as it always did. Nothing is run or kept before its content has been compared with the print in its name. Tests: `tests/keep.mjs` (faults, releases, a full store, old pages), `tests/strip.mjs`.
- `files.cjs` reads from the code which files the page asks for: a missing one stops `check.sh` and `site.py`, and only those go out. `stay.py` leaves the files of all releases of the last 7 days (at least three) beside the new ones, for tabs that are still open. A page that is older still loads itself anew, once. Test: `tests/site.mjs`.
- Ask for a file with `SLO.file('data/x.js')`: true when it has run, false when it could not be had. `SLO.with(file, fn)` builds a part whenever its file comes, `SLO.must` is for work in `LATER`, `SLO.reach(metres, seconds)` says how far off to ask on this line and at this speed, `SLO.ridden()` waits for the ride. `pieces.cjs` lists the files that are cut into entries: `SLO.file('data/sound2.js','bus')`.
- When what is asked for: before the ride `KEEP.first`; recordings by place (`SWANT` in 20a_sound.js); a car model when one is about 46 m or three seconds away; a body's middle shape at 45 m and its finest at 20 m, or three seconds before; the crowd and the match on the way to the stadium (`TEAM_` in 17d_a_bowl.js).

## Controls and feel
- One scheme for both modes: W/S go and stop, A/D turn, mouse turns the same heading. Drone: Space up, C down, flies where you look, hovers on release. Bike cruises at 28 mph, 38 with Shift; hold C to glance round.
- `18b_tiles.js` batches instanced objects into one draw call per kind. `21_loop.js` picks a resolution the machine can hold and paces frames at 60.

## The match
One watches; nobody is steered.
- `src/17d_match_sim.js` is the football itself: ball, bodies, laws, shape. The two line-ups in it (shirt numbers and shapes) are those of 16 May 2026.
- `../data/final.js` (`FB.real`, `S.hd`) makes the watched match the final as it was played. A list of known moments (minute, side, shirt number, ending) steers play towards each in time; every pass, run and save in between is the simulation's own, and a ball nobody asked for that would go in leaves the boot a little wider. So it is 0-0 until the 72nd minute and 0-1 from then on. The clock is the hour of the day: warm-up before 15:00, half-time, the end at about 16:51. Out of sight the day runs thirty times as fast until three and eight times from then on; in the seat it keeps real time, with a short warm-up and half-time.
  Sources: match reports of thefa.com, chelseafc.com, rte.ie and hayters.com, line-ups and shapes from chelseafc.com and learning.coachesvoice.com, attendance from skysports.com, one shirt number from mancity.com; ends, kits and light from published agency photographs, looked at only. Not found, and so left neutral: the numbers of the two substitutes of the 65th and 85th minute (they wear none), what Chelsea's goalkeeper wore (grey), the time added to the first half (none is claimed).
- `src/17e_match.js` draws it: bodies, kits, ball, and the pose of every man at every moment. `src/20d_match_watch.js` holds the offer at the gates, the television place over the halfway line that follows the ball, the score, the boot and the whistle. `src/20e_seat.js` has the other five seats, where the eyes go with the ball.
- Tests: `match_final.mjs seen|unseen <seeds>` and `match_final.mjs hours` (is it the real final, from any hour?), `match_bodies.mjs` (no browser, four seconds: nobody in the grass, nobody through another, no limb that jumps, no foot that slides), `match_numbers.mjs`, `match_contact.mjs <seconds> <seeds>` (is the drawn boot on the ball?), `match_ways.mjs` (to the seat and back), `match_phone.mjs`, `match_day.mjs`, `match_sound.mjs`.

## The entrance
- `data/intro-*.mp4` have two whole pictures: the first, and one 3 s before the end. When the town is ready early the page jumps there (`land()` in `page.html`). After making the film anew, add it again: `pipeline/intro/tail.swift <film> <frame> <tail> <h264|hevc> <bits> sw`, then `keyframe.py <film> <tail> <frame> <out>` (frame = pictures - 180, moved on until keyframe.py accepts it).
- Without a film the live camera flies the same 3 s (`LAND` in `20d_guide.js`). A reload in the same tab carries on where you were (`keepPlace`, `comeBack`).

- Tests in `tests/` open the page they lie beside; `SITE=<folder>` tests another copy, `PW=<folder>` says where playwright is installed. Scripts in `pipeline/` take their downloads from and write their results to `WORK=<folder>` (default `work`). No script names a folder of one particular machine: keep it so.
