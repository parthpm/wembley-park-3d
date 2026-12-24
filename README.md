<div align="center">

<a href="https://parthpm.github.io/wembley-park-3d/"><img src="docs/hero.jpg" alt="Wembley Stadium and its lit arch at dusk from the air, with thousands of lit windows reaching to the horizon" width="100%"></a>

# Wembley Park

**A square kilometre of London, true to scale, in a browser tab.**

<a href="https://parthpm.github.io/wembley-park-3d/"><img src="docs/play.svg" alt="Play in your browser" height="56"></a>

Ride a hire bike through the crowd. Take off as a drone. Sit down for the cup final.

<sub>Free. Nothing to install, no account. Best on a computer with a keyboard; it runs on phones too.</sub>

</div>

<br>

<a href="https://parthpm.github.io/wembley-park-3d/"><img src="docs/ride.webp" alt="Riding through the match-day crowd, flying through the open roof into the full stadium, watching from behind the goal, and dusk falling over the arch as its lights come on" width="100%"></a>

<div align="center"><sub>Every picture on this page was taken in the game.</sub></div>

## Five things to do first

1. **Ride at the crowd.** It is cup final day and Olympic Way is full. Ring the bell with <kbd>F</kbd> and people step aside.
2. **Press <kbd>Tab</kbd>.** You are a drone. Go up and over the arch, then down through the open roof.
3. **Take a seat.** Ride to the stadium steps and press <kbd>E</kbd>: a few seconds later you are watching the final. There are six places to sit, from the dugout to the upper tier.
4. **Press <kbd>5</kbd>.** It rains. The paving darkens and shines, umbrellas go up, and some people run for the bridge.
5. **Press <kbd>6</kbd> and lean back.** Ten shots, two and a half minutes, filmed live by the game.

<table>
<tr>
<td width="50%"><img src="docs/seat.jpg" alt="The final seen over the heads of the fans behind the goal, in a full stadium"><br><sub><b>Your seat.</b> Behind the goal, a few rows up.</sub></td>
<td width="50%"><img src="docs/rain.jpg" alt="Night rain on Olympic Way: umbrellas, cyclists with lights, the lit arch, lamps shining in the wet paving"><br><sub><b>Rain.</b> Every lamp twice.</sub></td>
</tr>
<tr>
<td><img src="docs/bike.jpg" alt="View over the handlebars of a green hire bike, riding among fans towards the stadium"><br><sub><b>Match day.</b> The speed is on the handlebar.</sub></td>
<td><img src="docs/steps.jpg" alt="The cup final crowd climbing the Olympic Steps to the stadium in golden evening light, the arch above"><br><sub><b>The Olympic Steps.</b> At the top, press <kbd>E</kbd>.</sub></td>
</tr>
<tr>
<td><img src="docs/aerial.jpg" alt="The stadium from the air by day, with the streets of north-west London reaching to the horizon"><br><sub><b>From the drone.</b> Those are the real streets, all the way out.</sub></td>
<td><img src="docs/street.jpg" alt="People eating and talking behind the lit windows of a food hall at night"><br><sub><b>Behind the glass.</b> The shops have insides.</sub></td>
</tr>
</table>

## Look closer

**The match is a match.** It is the FA Cup Final of 16 May 2026, and it kicks off at three. Two teams press, pass, tackle and shoot, and nothing moves the ball but a boot, a head or a pair of hands. The great moments of the real final come when they came, so stay until the 72nd minute. The players wear numbers, not names, and look like nobody in particular.

**The busker really plays.** You hear the guitar before you see it. No recording: each plucked string is calculated, the notes fall with the strokes of the hand you are watching, and the people standing round clap when the piece ends. One films it. One puts a coin in the case.

**Everyone has something to do.** Trains stop, their doors open, and people get off while others get on. Somebody is always late for one. Couriers check the phone, carry the bag to the door and hand it over. In the park a dog fetches a ball, drops it and waits. Stewards look into your neighbour's rucksack before the turnstiles.

**The bike has weight.** It leans into bends, dips when you brake and ticks when you coast. Come up fast and people turn and step aside. The tyres sound of what is under them: a joint every eleven centimetres on the setts, every sixty on the slabs.

**The map has an edge.** You can go anywhere in Wembley Park and a hundred metres round it. A real hire bike knows where its zone ends, and so does this one: it slows down and turns back. A drone has a flight limit too. London goes on to the horizon.

**There are twelve places to find, eleven on a phone.** Each one answers in its own way and adds a note to a tune. Find them all and the whole tune plays, and on a clear day the evening begins to fall by itself.

**There are places to do nothing.** Ride to the bench by the pond in Union Park and press <kbd>E</kbd>: the screen clears and the park goes on without you. On any day without a match, do the same at the top of the Olympic Steps, and the sun goes down.

## Controls

Press a key and go. The game teaches the rest as you ride.

| | Bike | Drone |
|:--|:--|:--|
| <kbd>W</kbd> <kbd>S</kbd> | pedal, brake | forward, back |
| <kbd>A</kbd> <kbd>D</kbd> or the mouse | steer | turn |
| <kbd>Shift</kbd> | from 28 to 38 mph | faster |
| <kbd>Space</kbd> | hop | up |
| <kbd>C</kbd> | glance round | down |
| <kbd>Tab</kbd> | take off | back to the bike |

**Light and weather** &nbsp; <kbd>1</kbd> match day &nbsp;·&nbsp; <kbd>2</kbd> day &nbsp;·&nbsp; <kbd>3</kbd> golden hour &nbsp;·&nbsp; <kbd>4</kbd> night &nbsp;·&nbsp; <kbd>5</kbd> rain

**On the bike** &nbsp; <kbd>F</kbd> bell &nbsp;·&nbsp; <kbd>V</kbd> change view &nbsp;·&nbsp; <kbd>X</kbd> wheelie &nbsp;·&nbsp; <kbd>E</kbd> take a seat when prompted &nbsp;·&nbsp; <kbd>R</kbd> back to the road

**Anywhere** &nbsp; <kbd>M</kbd> map &nbsp;·&nbsp; <kbd>N</kbd> sound on or off &nbsp;·&nbsp; <kbd>H</kbd> hide the buttons &nbsp;·&nbsp; <kbd>6</kbd> film &nbsp;·&nbsp; <kbd>Esc</kbd> menu

On a phone, steer with your thumb. In the stadium, <kbd>1</kbd> to <kbd>6</kbd> change your seat and <kbd>Shift</kbd> zooms in.

## How it was made

Measured first, drawn second. The outlines come from OpenStreetMap and Ordnance Survey, the ground and the heights from the Environment Agency's laser scans, the shopfronts from photographs. The game is plain JavaScript on [three.js](https://threejs.org), with no game engine and no framework.

| In numbers | |
|:--|:--|
| Buildings you can ride up to | nearly 500 |
| Buildings beyond them, to the horizon | about 27,500, each with its own outline |
| The page itself | 57 kB |
| The program | 2.6 MB, packed to about 1 MB |
| First visit | up to about 29 MB on its way to you; it is kept, so the next one fetches almost nothing |
| Speed | 59 pictures a second on an M4 Pro, 1512 × 860 at Retina sharpness |

**A robot rides it.** It takes the real keys down every road, path, ramp and bridge, and lists each place where a visitor would get stuck, fall, sink or hit something invisible.

**The final is checked.** A test plays the match over and over to see that the one goal still comes in its minute, and that no other goal counts. Another watches the players' bodies: nobody through anybody else, no planted foot that slides.

**It is held against photographs.** Fixed cameras stand where real photographs were taken, and the two are compared.

**Out of sight is out of the way.** What stands wholly behind a large building is not drawn. If your computer is slower, the picture gets a little softer before it gets slower. When you stand still, the computer rests too.

## What is not perfect

- Where no source shows a detail, it is a best guess: play equipment, planting, private gardens, building sites, most of what is inside the shops.
- People look right in a crowd and less so nose to nose.
- Phones get a lighter town and one place to watch the match from.
- The first visit is a big download. Wi-Fi is kinder.

## Run it yourself

Download the project and open `index.html` while you are online. No server needed. To change something, edit the files in `source/src`, then rebuild:

```bash
bash source/check.sh    # rebuild index.html and check it
```

| Folder | What is there |
|:--|:--|
| `source/src` | the game, in small numbered files |
| `source/tests` | the robot cyclist, the match checks and the other tests |
| `source/pipeline` | the scripts that prepared the map, people and vehicles |

Some tests need Playwright, and the pipeline needs its own downloads. [The source notes](source/README.md) explain both.

## Credits

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. Contains OS data © Crown copyright and Environment Agency LIDAR © Environment Agency, [Open Government Licence v3](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Powered by TfL Open Data.

Surfaces and skies from [Poly Haven](https://polyhaven.com) and [ambientCG](https://ambientcg.com) (CC0). People from [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) (MIT). Recordings from [Freesound](https://freesound.org) (CC0). Vehicles and street objects by the artists on the credits page (CC BY 4.0). Lettering in Cabin (SIL Open Font License 1.1). Everyone is named on the **[full credits page](https://parthpm.github.io/wembley-park-3d/credits.html)**.

<br>

<div align="center"><sub>An independent fan project. Not affiliated with Wembley Park, Wembley Stadium, The FA or Transport for London.<br>Names and logos belong to their owners and show the place as it is.</sub></div>
