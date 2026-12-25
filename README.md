# Wembley Park

The real Wembley Park in London, built to scale in 3D and running in a browser tab. You get a hire bike, a drone and, on match day, a seat at the 2026 FA Cup Final. It is free, and it runs on phones too.

<a href="https://parthpm.github.io/wembley-park-3d/"><img src="docs/play.svg" alt="Play in your browser" height="56"></a>

<a href="https://parthpm.github.io/wembley-park-3d/"><img src="docs/ride.avif" alt="Cycling down Olympic Way, flying over the arch and through the roof, watching the goal from the stands and seeing the arch light up at dusk" width="100%"></a>

The match is Chelsea v Manchester City. Ride to the Olympic Steps and press <kbd>E</kbd>. You walk through a passage under the lower tier and out into the bowl in time for kick-off, in real time. Both teams are simulated, yet the final finishes the way it did on the day. The game holds 25 moments from the match reports, listed by minute, side and shirt number, and steers play towards each one as it comes due. Any other shot that would beat the keeper leaves the boot a little wider.

The goal is due in the 72nd minute, and if the move for it runs late, the match clock drops to a fifth of its speed until the ball is in. In your seat, <kbd>Space</kbd> takes you to it: you are behind that goal, a quarter of a minute before the ball goes in, and <kbd>R</kbd> shows it again from the television camera. After the final whistle the losing end empties.

<img src="docs/seat.jpg" alt="The pitch over the shoulders of supporters just behind the goal" width="49%"> <img src="docs/steps.jpg" alt="Supporters climbing the Olympic Steps under the arch" width="49%">

On dry days a busker plays outside BOXPARK. His guitar is computed in your browser: each plucked string is a burst of noise sent round a loop, losing brightness on every lap. If a slow frame leaves his strumming hand behind the music, the hand hurries until it is back on the beat. One listener films him. Another walks up and puts a coin in the case.

Your tyres knock on a joint every 11 cm over the setts, and the freewheel ticks when you stop pedalling. Ring the bell with <kbd>F</kbd> and people ahead look round and step aside. The hire zone ends 100 m outside Wembley Park. Keep pedalling there and the bike turns itself round and follows your own track back in.

Press <kbd>Tab</kbd> to fly. Go over the arch and down through the open roof, or climb to 250 m, where the houses for 3 km around are Ordnance Survey outlines with laser-scanned heights.

When it rains, a man steps under the bridge by the station, folds his umbrella and shakes off the water.

<img src="docs/aerial.jpg" alt="Wembley Stadium from above, with the streets of north-west London beyond" width="49%"> <img src="docs/rain.jpg" alt="Umbrellas and reflections on the wet paving of Olympic Way at night" width="49%">

There are twelve places to find, eleven on a phone. White Horse Bridge answers with hooves. The OVO Arena answers with a splash, because it was built as a swimming pool in 1934. Every find adds a note to a tune, and the last one plays it whole.

A [robot cyclist](source/tests/routes.mjs) tests the map. It rides every road, path, ramp and bridge with the game's own keys and lists each place where it got stuck, fell, sank into the ground or hit something invisible.

On an M4 Pro the game runs at 120 frames a second in a normal window, and at 60 in 1512 × 860 at Retina sharpness.

## Controls

| Key | Bike | Drone |
| --- | --- | --- |
| W / S | Pedal / brake | Forwards / back |
| A / D or mouse | Steer | Turn |
| Shift | 39 mph instead of 28 | Faster |
| Space | Hop | Up |
| C | Hold to look round | Down |
| Tab | Take off | Land |
| F, X, R | Bell, wheelie, back to the road | |

<kbd>1</kbd> to <kbd>5</kbd>: match day, ordinary day, golden hour, night, rain. <kbd>6</kbd> plays a film of ten shots, rendered live. In the stadium, <kbd>1</kbd> to <kbd>5</kbd> change your seat and <kbd>Shift</kbd> zooms in.

<kbd>V</kbd> changes the view, <kbd>N</kbd> turns sound on or off, <kbd>H</kbd> hides the buttons. <kbd>M</kbd> opens the map; click a place to go there.

On a phone, steer with your thumb. The match is shown from the television gantry.

## Run it locally

Download the repository and open `index.html` while online. No server is needed.

The code is plain JavaScript and [three.js](https://threejs.org). Edit [source/src](source/src/), then rebuild with `bash source/check.sh` (needs Python 3 and Node.js). More in the [source notes](source/README.md).

## Credits

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. Contains OS data © Crown copyright and database right 2026 and Environment Agency LIDAR © Environment Agency, both under the [Open Government Licence v3](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Powered by TfL Open Data. Distant terrain uses Mapzen Terrain Tiles, including EU-DEM produced using Copernicus data and information funded by the European Union.

Skies, surfaces and furnishings from [Poly Haven](https://polyhaven.com) and [ambientCG](https://ambientcg.com) (CC0). People from [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) (MIT). Recordings from [Freesound](https://freesound.org) (CC0). Original guitar piece, applause and discovery sounds (CC0). Cabin © The Cabin Project Authors, SIL Open Font License 1.1.

The [full credits](https://parthpm.github.io/wembley-park-3d/credits.html) list the artists and sources for vehicles and street objects (CC BY 4.0) and shop photographs (CC0, CC BY 2.0 and CC BY 4.0).

<div align="center"><sub>An independent fan project. Not affiliated with Wembley Park, Wembley Stadium, The FA or Transport for London.<br>Names and logos belong to their owners and show the place as it is.</sub></div>
