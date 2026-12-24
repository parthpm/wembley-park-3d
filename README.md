<div align="center">

# Wembley Park

**A square kilometre of London, built to scale in 3D.**

Ride a hire bike down Olympic Way. Fly a drone through the open roof of Wembley Stadium. Watch the FA Cup Final from behind the goal.

<a href="https://parthpm.github.io/wembley-park-3d/"><img src="docs/play.svg" alt="Play in your browser" height="56"></a>

Free on computers and phones. No account or installation needed.

<a href="https://parthpm.github.io/wembley-park-3d/"><img src="docs/ride.webp" alt="A ride down Olympic Way, a flight over the pitch, the view from the stands and the arch lighting up at dusk" width="100%"></a>

<sub>All footage and screenshots come from the game.</sub>

</div>

## From Olympic Way to kick-off

You start on the bike, facing the arch. Hold <kbd>W</kbd> to pedal. Ring the bell with <kbd>F</kbd> and watch the fans turn and make room. Stop pedalling and you can hear the freewheel tick.

At the Olympic Steps, press <kbd>E</kbd> when **Watch the final** appears. The first time you take a seat, the teams are ready to kick off.

<img src="docs/bike.jpg" alt="Looking over the handlebars at fans heading for Wembley Stadium" width="49%"> <img src="docs/steps.jpg" alt="Supporters climbing the Olympic Steps under the arch" width="49%">

### Chelsea v Manchester City · 16 May 2026

Match reports set the timing of the big moments, including the only goal in the 72nd minute. In between, the game simulates both teams. They press, pass, tackle and shoot.

You start on the television gantry, following the ball from above the halfway line. Press <kbd>3</kbd> to sit behind the goal, as here:

<img src="docs/seat.jpg" alt="The pitch over the shoulders of supporters just behind the goal" width="100%">

On a computer, use <kbd>A</kbd> and <kbd>D</kbd> to move between six views, from the dugout to the upper tier. Hold <kbd>Shift</kbd> to zoom in. Press <kbd>E</kbd> to go back outside.

On a phone, steer with your thumb and tap **Watch the final** for the gantry view. If a phone cannot finish loading, the next visit opens a lighter Wembley Park without the match.

## Over the arch and beyond

Press <kbd>Tab</kbd> to take off. Climb above the arch with <kbd>Space</kbd>, then drop through the open roof with <kbd>C</kbd>. Press <kbd>Tab</kbd> again to land on the bike.

Press <kbd>M</kbd> for the map. Click a place to jump there. The gold line marks the edge of the playable area, **100 m beyond Wembley Park**. Ride towards it and the bike slows and turns back. Fly straight at it and the drone hovers. From the **250 m** flight ceiling you can see London stretch to the horizon.

<img src="docs/aerial.jpg" alt="Wembley Stadium from above, with the streets and rooftops of north-west London beyond" width="100%">

There are **12 places to find**, or **11 on a phone**. Listen for hoofbeats on White Horse Bridge and a splash at the OVO Arena. Each discovery adds a note to a tune. Find them all to hear the whole tune.

## Stay until the lights come on

- **Outside BOXPARK**, stop for the busker. The browser synthesises each guitar string in time with the strumming hand. One listener films it. Another drops a coin in the case.
- **At Wembley Park station**, watch the train doors open on the platform side. Passengers step off and others board.
- **In Union Park**, watch a dog fetch a ball. On a computer, ride to the bench by the pond and press <kbd>E</kbd> to sit down. The controls fade away.
- **In the rain**, people run for cover under the bridge. Watch someone fold an umbrella and shake off the water.

<img src="docs/rain.jpg" alt="Umbrellas and reflections on the wet paving of Olympic Way at night" width="49%"> <img src="docs/street.jpg" alt="Diners at the counter of a brightly lit food stall" width="49%">

For sunset, choose **Golden hour** on a computer and press <kbd>E</kbd> at the top of the Olympic Steps. Sit facing down Olympic Way as the shadows lengthen and the lamps come on.

Press <kbd>6</kbd> while riding or flying to watch the **film** (2 min 25 sec). The game renders all ten shots live, from the walk up Olympic Way to a sweep over London. Click to return to where you were.

<a href="https://parthpm.github.io/wembley-park-3d/"><img src="docs/hero.jpg" alt="Play Wembley Park. The illuminated arch above the stadium and city at dusk" width="100%"></a>

## Controls

| Key | Bike | Drone |
| --- | --- | --- |
| W / S | Go / brake | Go / back |
| A / D | Steer | Turn |
| Shift | Go faster | Go faster |
| Space | Hop | Climb |
| C | Look round | Descend |
| V | View | View |
| Tab | Take off | Land |

You can also steer with the mouse. On level paving the speedometer settles at **28 mph**, or **39 mph** with Shift.

- **Bike** · Hold X while moving for a wheelie. Press R to get back on the road.
- **Scenes** · 1 match day, 2 day, 3 golden hour, 4 night, 5 rain, 6 film. Once seated, 1–6 select the six views.
- **Screen and sound** · M opens the map, N toggles sound, H hides the controls and Esc releases the mouse.

## How it works

The game uses plain JavaScript and [three.js](https://threejs.org). OpenStreetMap and Ordnance Survey supply the outlines. Environment Agency laser scans give the ground level and roof heights. Photographs guide the shopfronts. Details such as planting, play equipment and shop interiors are inferred.

- **[The bike](source/src/20c_ride.js)** balances pedal and motor power against gravity, rolling resistance and drag. It leans into bends and dips under braking. The [tyre sounds](source/src/20a_sound.js) change as you cross from paving slabs to stone setts.
- **[The wider city](source/src/04b_far.js)** uses over 25,000 building sections based on Ordnance Survey outlines. The [renderer](source/src/18b_a_hidden.js) skips objects hidden behind large buildings. The [frame loop](source/src/21_loop.js) adjusts resolution to the display and graphics card.
- **[The football simulation](source/src/17d_match_sim.js)** runs independently of the graphics. [Match tests](source/tests/match_final.mjs) check the score and the minute of the goal across different runs. [Animation tests](source/tests/match_bodies.mjs) check for collisions and sliding feet.
- **[A robot cyclist](source/tests/routes.mjs)** rides roads, paths and ramps to find places where the bike gets stuck.

On an M4 Pro, the game ran at **120 fps** in a normal window and **60 fps** at 1512 × 860 at Retina sharpness.
The published page is 57 kB. Gzip compresses the game code from 2.6 MB to 1 MB. The browser caches code and assets for return visits.

## Run it locally

Download the repository, keep `data/` beside `index.html` and open `index.html` in a browser. Stay online for three.js. No local server is needed.

To make changes, edit the numbered files in [source/src](source/src/). Run these commands from the repository root with Python 3 and Node.js installed.

```bash
# Rebuild index.html and check syntax, names and assets
bash source/check.sh

# Simulate the final twice
node source/tests/match_final.mjs seen 1 2
```

The [source notes](source/README.md) cover [browser tests](source/tests/) with Playwright, the [data pipeline](source/pipeline/) and the published build.

## Credits

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. Contains OS data © Crown copyright and database right 2026 and Environment Agency LIDAR © Environment Agency, both under the [Open Government Licence v3](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Powered by TfL Open Data. Distant terrain uses Mapzen Terrain Tiles, including EU-DEM produced using Copernicus data and information funded by the European Union.

Skies, surfaces and furnishings from [Poly Haven](https://polyhaven.com) and [ambientCG](https://ambientcg.com) (CC0). People from [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) (MIT). Recordings from [Freesound](https://freesound.org) (CC0). Original guitar piece, applause and discovery sounds (CC0). Cabin © The Cabin Project Authors, SIL Open Font License 1.1.

The [full credits](https://parthpm.github.io/wembley-park-3d/credits.html) list the artists and sources for vehicles and street objects (CC BY 4.0) and shop photographs (CC0, CC BY 2.0 and CC BY 4.0).

<div align="center"><sub>An independent fan project. Not affiliated with Wembley Park, Wembley Stadium, The FA or Transport for London.<br>Names and logos belong to their owners and show the place as it is.</sub></div>
