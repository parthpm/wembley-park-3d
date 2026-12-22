<div align="center">

<a href="https://parthpm.github.io/wembley-park-3d/"><img src="docs/hero.jpg" alt="Match-day crowd walking up Olympic Way to Wembley Stadium at dusk" width="100%"></a>

# Wembley Park in 3D

**Ride a bike or fly a drone around a true-to-scale Wembley Park, right in your browser.**

<a href="https://parthpm.github.io/wembley-park-3d/"><img src="https://img.shields.io/badge/%E2%96%B6%20%20Ride%20it%20now-1f6feb?style=for-the-badge" alt="Ride it now" height="40"></a>

<img src="https://img.shields.io/badge/three.js-0.170-14191e?style=flat-square&logo=threedotjs&logoColor=white" alt="three.js 0.170">
<img src="https://img.shields.io/badge/1%2C500%2B-buildings-a3202f?style=flat-square" alt="Over 1,500 buildings">
<img src="https://img.shields.io/badge/laser--measured-heights-0f7f86?style=flat-square" alt="Laser-measured heights">
<img src="https://img.shields.io/badge/cruise-28%20mph-d9a441?style=flat-square" alt="28 mph cruise">

<br>

<img src="docs/ride.webp" alt="Riding down Olympic Way, then taking off in the drone" width="100%">

</div>

<br>

## Look around

<table>
<tr>
<td width="50%"><img src="docs/aerial.jpg" alt="Wembley Park and the stadium arch from the air"><br><sub><b>From the drone.</b> Real footprints and heights, out to the horizon.</sub></td>
<td width="50%"><img src="docs/chase.jpg" alt="Cyclist on Olympic Way with the stadium ahead"><br><sub><b>Olympic Way.</b> People chat, wait, and step aside for your bell.</sub></td>
</tr>
<tr>
<td><img src="docs/bus.jpg" alt="Red double-decker bus on route 83"><br><sub><b>Living streets.</b> Traffic stops at lights, leans into bends and gives you room.</sub></td>
<td><img src="docs/street.jpg" alt="Riding beside a wildflower meadow in Union Park"><br><sub><b>Union Park.</b> Ponds, reed beds, meadows and an outdoor gym.</sub></td>
</tr>
</table>

## Controls

Keyboard, mouse, or both at once. They turn the same heading.

| | 🚲 &nbsp;Bike | 🚁 &nbsp;Drone |
|:--|:--|:--|
| <kbd>W</kbd> <kbd>S</kbd> | go, brake | forward, back |
| <kbd>A</kbd> <kbd>D</kbd> | steer | turn |
| <kbd>Mouse</kbd> | bike follows your gaze | flies where you look |
| <kbd>Space</kbd> | hop | climb |
| <kbd>C</kbd> | glance round | descend |
| <kbd>Shift</kbd> | flat out, 38 mph | faster |
| <kbd>Tab</kbd> | take off | land on the bike |

<sub>On the bike: <kbd>F</kbd> bell, <kbd>V</kbd> change view, <kbd>X</kbd> wheelie, <kbd>R</kbd> back to the road. Anywhere: <kbd>M</kbd> map, <kbd>P</kbd> photo. Scenes on <kbd>1</kbd> to <kbd>6</kbd>: day, golden hour, night, rain, match day, film.</sub>

## How it works

- **Ground truth.** OpenStreetMap footprints, with heights from 1 m Environment Agency laser scans.
- **Glass that reflects the city.** Windows and water trace rays through a height map of the area, with rooms behind the panes.
- **Traffic with physics.** Drivers keep their distance, slow for corners and steer real front wheels on sprung bodies.
- **A bike you can hear.** Tyre hum changes with the paving, the freewheel ticks when you coast, and the chain clicks through its gears.
- **Smooth by design.** Objects are drawn in batches, and the resolution tunes itself to your screen.

> [!NOTE]
> Buildings, roads and mapped features come from open data. Play equipment, planting, garden layouts and building-site contents are best guesses.

<details>
<summary><b>Run and edit it</b></summary>

<br>

Open `index.html` in a modern browser while online. To change something, edit `source/src/`, then:

```bash
bash source/check.sh    # rebuild index.html and check it
bash source/deploy.sh   # put it live on GitHub Pages
```

| Folder | What is there |
|:--|:--|
| `source/src` | the app, in small numbered files |
| `source/tests` | rides the page with real key presses and times every frame |
| `source/pipeline` | scripts that baked the data |

The tests and pipeline contain paths from the original machine. More in [the source notes](source/README.md).

</details>

<details>
<summary><b>Credits</b></summary>

<br>

**Map** &nbsp;© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. Contains OS data and Environment Agency LIDAR, © Crown copyright, [Open Government Licence v3](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).

**Surfaces, skies and foliage** &nbsp;[Poly Haven](https://polyhaven.com), CC0 &nbsp;·&nbsp; **People** &nbsp;[Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), MIT

**Vehicles** &nbsp;[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), simplified and recoloured

| Model | Artist |
|:--|:--|
| [Mercedes E Class W212](https://sketchfab.com/3d-models/119c5e10733142b197aa53b86f6aeb04) | better_peter |
| [Range Rover Evoque](https://sketchfab.com/3d-models/e0bb09118ab84fe0a0530bd0df2fd74a) | minghau |
| [Tesla Model 3](https://sketchfab.com/3d-models/123c10f376ec4f18b93c73afc382808b) | David_Holiday |
| [Nissan Micra](https://sketchfab.com/3d-models/66aa00a8fd2c44498d1541c399df3673) | NissanFR |
| [2015 Audi Q7](https://sketchfab.com/3d-models/65917c52e0b24f1289126128600ed7aa) | razor24 |
| [Mercedes van](https://sketchfab.com/3d-models/6c73161cb95a4ceca00be9e9f553e87f) | vardges |

</details>

<br>

<div align="center"><sub>An independent fan project. Not affiliated with Wembley Park, Wembley Stadium or Transport for London.</sub></div>
