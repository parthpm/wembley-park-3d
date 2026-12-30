# Wembley Park

The real Wembley Park in London, built to scale in 3D and running in a browser tab. Explore on foot, ride a hire bike, fly a drone or take a seat at the 2026 FA Cup Final. It is free, and it runs on phones too.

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

There are twelve places to find. The phone route has eleven and leaves out the pitch. Press <kbd>M</kbd> or tap the map to check how many you’ve visited this trip. Each place counts once, whether you arrive on foot, by bike or by drone.

Opening the game in a new tab or following a shared view starts a new count. Reloading the tab resumes your trip. If you’ve installed the game on your home screen, it can also pick up where you left off within the hour.

White Horse Bridge answers with hooves. The OVO Arena answers with a splash, because it was built as a swimming pool in 1934. Every find adds a note to a tune, and the last one plays it whole.

A [robot cyclist](source/tests/routes.mjs) tests the map. It rides every road, path, ramp and bridge with the game's own keys and lists each place where it got stuck, fell, sank into the ground or hit something invisible.

The game adjusts the drawing resolution and effects to the device. On a slow graphics chip, try the [lighter rendering preset](https://parthpm.github.io/wembley-park-3d/?eco). The controls, streets, stadium and places to find stay the same. See the [benchmark instructions](source/README.md) for measuring startup and a ride on your own browser.

## Controls

| Key | Bike | Drone |
| --- | --- | --- |
| W / S | Pedal / slow down, then reverse | Forwards / back |
| Q | Brake and hold | |
| A / D or mouse | Steer | Turn |
| Shift | Pedal harder | Faster |
| B | Switch between game and road assistance | |
| P | Stop and walk | Land and walk |
| Space | Hop | Up |
| C | Hold to look round | Down |
| Tab | Take off | Land |
| F, X, R | Bell, wheelie, back to the road | |

<kbd>1</kbd> to <kbd>5</kbd>: match day, ordinary day, golden hour, night, rain. <kbd>6</kbd> plays a film of ten shots, rendered live. In the stadium, <kbd>1</kbd> to <kbd>5</kbd> change your seat and <kbd>Shift</kbd> zooms in.

Open the map and select **Live weather** to use the time in London, the position of the sun today and local conditions from [Open-Meteo](https://open-meteo.com/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). You can also start with `?live`. The game requests a model estimate for Wembley Park every 15 minutes while active. It never asks for your location. Precipitation is shown as rain. Press the weather button again to return to your previous light, or choose any scene.

<kbd>V</kbd> changes the view, <kbd>N</kbd> turns sound on or off, <kbd>H</kbd> hides the buttons. <kbd>M</kbd> opens the map; click a place to go there.

Your first ride starts with a 250 W motor that tapers off at 15.5 mph. You can still pedal harder or coast downhill. Press <kbd>B</kbd> to switch to the original game speeds of about 28 mph or 39 mph in a sprint. The browser remembers your choice. You can also open a link with [road assistance](https://parthpm.github.io/wembley-park-3d/?assist=road) or [game assistance](https://parthpm.github.io/wembley-park-3d/?assist=game) for one visit.

Press <kbd>P</kbd> to brake, park and step off. On foot, use <kbd>W A S D</kbd> to walk, hold <kbd>Shift</kbd> to jog or <kbd>C</kbd> to crouch, and press <kbd>Space</kbd> to jump. Press <kbd>P</kbd> again to return to your parked bike. When you walk away, a green bicycle marks it on the map. You can also press <kbd>E</kbd> beside a cycle stand to ride from there.

On a phone, steer with your thumb. Tap **Walk** to get off and use the stick to walk. Tap **Walk** again to switch views or **Bike** to ride again. Hold **Bike** to change assistance, or tap it to switch views. The match is shown from the television gantry.

## Check the ride on your device

[Open the performance meter](https://parthpm.github.io/wembley-park-3d/?fps). From a standstill on Olympic Way, hold <kbd>W</kbd> or push the thumbstick forward. Tap the meter to expand it and copy the readings. Look for the delay to the first metre and the longest gaps between frames. The bike clock shows how much game time passes each second.

The [measurement guide](source/tests/ride_costs.md) explains how to repeat a ride and measure CPU time and memory across the browser.

## Run it locally

Download the repository, keep `data/` next to `index.html` and open the page in a WebGL 2 browser. The Three.js renderer and its add-ons are included. If your browser blocks local files, run `python3 -m http.server 8000` in the project folder and open [localhost](http://localhost:8000/).

The code is plain JavaScript and [three.js](https://threejs.org). Edit [source/src](source/src/), then rebuild with `bash source/check.sh` (needs Python 3 and Node.js). More in the [source notes](source/README.md).

## Credits

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. Contains OS data © Crown copyright and database right 2026 and Environment Agency LIDAR © Environment Agency, both under the [Open Government Licence v3](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Powered by TfL Open Data. Distant terrain uses Mapzen Terrain Tiles, including EU-DEM produced using Copernicus data and information funded by the European Union.

Skies, surfaces and furnishings from [Poly Haven](https://polyhaven.com) and [ambientCG](https://ambientcg.com) (CC0). People from [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) (MIT). Recordings from [Freesound](https://freesound.org) (CC0). Original guitar piece, applause and discovery sounds (CC0). Cabin © The Cabin Project Authors, SIL Open Font License 1.1.

The [full credits](https://parthpm.github.io/wembley-park-3d/credits.html) list the artists and sources for vehicles and street objects (CC BY 4.0) and shop photographs (CC0, CC BY 2.0 and CC BY 4.0).

<div align="center"><sub>An independent fan project. Not affiliated with Wembley Park, Wembley Stadium, The FA or Transport for London.<br>Names and logos belong to their owners and show the place as it is.</sub></div>
