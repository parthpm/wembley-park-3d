# Wembley Park

Wembley Park in London, built to scale in 3D. It runs in the browser, on computers and phones.

<a href="https://parthpm.github.io/wembley-park-3d/"><img src="docs/play.svg" alt="Play in your browser" height="56"></a>

<a href="https://parthpm.github.io/wembley-park-3d/"><img src="docs/ride.avif" alt="Cycling down Olympic Way, flying over the arch and through the roof, watching the goal from the stands and seeing the arch light up at dusk" width="100%"></a>

You ride a hire bike or fly a drone, anywhere in Wembley Park and up to 100 m beyond it. There are 12 places to find, 11 on a phone.

It opens on the day of the 2026 FA Cup Final, Chelsea v Manchester City. Ride to the Olympic Steps and press <kbd>E</kbd> to watch the match from one of six seats. The goal comes in the 72nd minute, as it did on the day. On a phone you watch from the television gantry.

You can switch to an ordinary day, golden hour, night or rain. Press <kbd>6</kbd> for a film of about two and a half minutes, rendered live.

<img src="docs/bike.jpg" alt="Looking over the handlebars at fans heading for Wembley Stadium" width="49%"> <img src="docs/steps.jpg" alt="Supporters climbing the Olympic Steps under the arch" width="49%">
<img src="docs/seat.jpg" alt="The pitch over the shoulders of supporters just behind the goal" width="49%"> <img src="docs/aerial.jpg" alt="Wembley Stadium from above, with the streets of north-west London beyond" width="49%">
<img src="docs/rain.jpg" alt="Umbrellas and reflections on the wet paving of Olympic Way at night" width="49%"> <img src="docs/street.jpg" alt="Diners at the counter of a brightly lit food stall" width="49%">

## Controls

| Key | Bike | Drone |
| --- | --- | --- |
| W / S | Go / brake | Forward / back |
| A / D or mouse | Steer | Turn |
| Shift | Faster | Faster |
| Space | Hop | Up |
| C | Look round | Down |
| Tab | Take off | Land |
| F | Bell | |
| X | Wheelie | |
| R | Back to the road | |

| Key | |
| --- | --- |
| 1 to 5 | Match day, day, golden hour, night, rain |
| 6 | Film |
| 1 to 6 in a seat | Change seat |
| V | Change view |
| M | Map. Click a place to go there |
| N | Sound on or off |
| H | Hide the buttons |

On a phone, steer with your thumb.

## Run it locally

Download the repository and open `index.html` while online. No server is needed.

The code is plain JavaScript with [three.js](https://threejs.org). Edit the files in [source/src](source/src/), then run `bash source/check.sh` to rebuild `index.html`. This needs Python 3 and Node.js. The [source notes](source/README.md) cover the tests and the map data.

## Credits

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. Contains OS data © Crown copyright and database right 2026 and Environment Agency LIDAR © Environment Agency, both under the [Open Government Licence v3](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Powered by TfL Open Data. Distant terrain uses Mapzen Terrain Tiles, including EU-DEM produced using Copernicus data and information funded by the European Union.

Skies, surfaces and furnishings from [Poly Haven](https://polyhaven.com) and [ambientCG](https://ambientcg.com) (CC0). People from [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) (MIT). Recordings from [Freesound](https://freesound.org) (CC0). Original guitar piece, applause and discovery sounds (CC0). Cabin © The Cabin Project Authors, SIL Open Font License 1.1.

The [full credits](https://parthpm.github.io/wembley-park-3d/credits.html) list the artists and sources for vehicles and street objects (CC BY 4.0) and shop photographs (CC0, CC BY 2.0 and CC BY 4.0).

<div align="center"><sub>An independent fan project. Not affiliated with Wembley Park, Wembley Stadium, The FA or Transport for London.<br>Names and logos belong to their owners and show the place as it is.</sub></div>
