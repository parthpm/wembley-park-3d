<div align="center">

<a href="https://parthpm.github.io/wembley-park-3d/"><img src="docs/hero.jpg" alt="Cup final crowd walking up Olympic Way towards Wembley Stadium and its arch" width="100%"></a>

# Wembley Park Unlocked

**A real London neighbourhood, rebuilt true to scale in your browser.<br>Ride through it. Fly over it. Take a seat at the cup final.**

<a href="https://parthpm.github.io/wembley-park-3d/"><img src="https://img.shields.io/badge/%E2%96%B6%20%20Play%20now-1f6feb?style=for-the-badge" alt="Play now" height="42"></a>

<sub>No install, no sign-up. Best on a laptop or desktop with Chrome, Edge or Safari. The first load is about 40 MB.</sub>

</div>

<br>

<img src="docs/ride.webp" alt="Riding a bike down Olympic Way, then taking off in the drone" width="100%">

<br>

## See it

<table>
<tr>
<td width="50%"><img src="docs/bike.jpg" alt="View over the handlebars at 16 mph on a busy Olympic Way"><br><sub><b>On the bike.</b> People step aside, glance up, and hear your bell.</sub></td>
<td width="50%"><img src="docs/aerial.jpg" alt="Wembley Park and the stadium from the air"><br><sub><b>From the drone.</b> Real footprints and heights, out to the horizon.</sub></td>
</tr>
<tr>
<td><img src="docs/night.jpg" alt="The lit stadium arch at night"><br><sub><b>After dark.</b> The arch lights up and so do the windows.</sub></td>
<td><img src="docs/rain.jpg" alt="Riding through night rain on Olympic Way, lights reflected in the wet paving"><br><sub><b>In the rain.</b> Paving darkens, puddles reflect, umbrellas open.</sub></td>
</tr>
<tr>
<td><img src="docs/bus.jpg" alt="Route 182 double-decker with passengers"><br><sub><b>On the road.</b> The 182 runs with a driver and passengers on board.</sub></td>
<td><img src="docs/chase.jpg" alt="Cyclist seen from behind on Olympic Way"><br><sub><b>Olympic Way.</b> Real shops, banners and paving, up to the stadium steps.</sub></td>
</tr>
</table>

## Play it

Use the keyboard, the mouse, or both together. Press a key and go.

| | 🚲 &nbsp;Bike | 🚁 &nbsp;Drone |
|:--|:--|:--|
| <kbd>W</kbd> <kbd>S</kbd> | pedal, brake | forward, back |
| <kbd>A</kbd> <kbd>D</kbd> | steer | turn |
| <kbd>Mouse</kbd> | the bike follows your gaze | flies where you look |
| <kbd>Shift</kbd> | flat out, 38 mph | faster |
| <kbd>Space</kbd> | hop | climb |
| <kbd>C</kbd> | glance round | descend |
| <kbd>Tab</kbd> | take off | land on the bike |

**Bike extras** &nbsp; <kbd>F</kbd> bell &nbsp;·&nbsp; <kbd>V</kbd> change view &nbsp;·&nbsp; <kbd>X</kbd> wheelie &nbsp;·&nbsp; <kbd>E</kbd> get off and walk &nbsp;·&nbsp; <kbd>R</kbd> back to the road

**Anywhere** &nbsp; <kbd>M</kbd> map &nbsp;·&nbsp; <kbd>P</kbd> photo &nbsp;·&nbsp; <kbd>1</kbd> match day &nbsp;·&nbsp; <kbd>2</kbd> day &nbsp;·&nbsp; <kbd>3</kbd> golden hour &nbsp;·&nbsp; <kbd>4</kbd> night &nbsp;·&nbsp; <kbd>5</kbd> rain &nbsp;·&nbsp; <kbd>6</kbd> film

> [!TIP]
> Press <kbd>5</kbd> for match day, ride up to the stadium steps, then press <kbd>E</kbd> to take a seat.

## What makes it real

- **Measured, not modelled by eye.** More than 1,500 building footprints from OpenStreetMap, with heights from the Environment Agency's laser scans.
- **The shops that are really there.** Names and fronts are checked against current maps and street photographs.
- **People with somewhere to be.** A busker plays, and you hear the guitar before you see it; couriers make deliveries, friends kick a ball about, and someone always runs for the bus.
- **A bike you can feel and hear.** It leans and skids. The tyre hum changes with the paving, and the freewheel ticks when you coast.
- **Solid things are solid.** You can't ride through a person, or fly through a bus.
- **Smooth.** The resolution adjusts itself to your screen, aiming for 60 frames a second.

> [!NOTE]
> The scene is set on 16 May 2026, FA Cup final day. Where no source shows the detail, such as play equipment, planting, private gardens and building sites, it is a best guess.

## Run it yourself

Download the project and open `index.html` while you are online. To change something, edit the files in `source/src`, then rebuild:

```bash
bash source/check.sh    # rebuild index.html and check it
```

| Folder | What is there |
|:--|:--|
| `source/src` | the game, in small numbered files |
| `source/tests` | rides the page with real key presses and times every frame |
| `source/pipeline` | scripts that prepared the map, people and vehicle data |

It is plain JavaScript on [three.js](https://threejs.org), with no framework. The tests and pipeline still contain paths from the original machine. More in [the source notes](source/README.md).

## Credits

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. Contains OS data and Environment Agency LIDAR, © Crown copyright, [Open Government Licence v3](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Powered by TfL Open Data.

Surfaces and skies from [Poly Haven](https://polyhaven.com) and [ambientCG](https://ambientcg.com) (CC0). People from [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) (MIT). Sounds from [Freesound](https://freesound.org) (CC0). Every vehicle artist and photographer is named on the **[full credits page](https://parthpm.github.io/wembley-park-3d/credits.html)**.

<br>

<div align="center"><sub>An independent fan project. Not affiliated with Wembley Park, Wembley Stadium, The FA or Transport for London.<br>Shop names and logos belong to their owners.</sub></div>
