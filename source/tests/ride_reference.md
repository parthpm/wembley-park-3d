# Checking the hire bike

## Frame and rider

Compare the parked bike and the rider with the [London side view](https://commons.wikimedia.org/wiki/File:Lime_bicycles_in_London_23.jpg), [front view](https://commons.wikimedia.org/wiki/File:Lime_bicycle_electric_motor_cycle_Broadwater_Farm_Estate_Tottenham_01.jpg), [underside](https://commons.wikimedia.org/wiki/File:Lime_bicycle_electric_motor_cycle_Broadwater_Farm_Estate_Tottenham_05.jpg) and [Lime’s fleet photographs](https://www.li.me/vehicles/electric-bike). These are visual references. The game builds the parts and markings locally.

The front wheel in a 1,480-pixel-wide copy of the London side view spans about 437 pixels vertically. Using the game's 660 mm tyre diameter as a ruler, the 256-pixel basket rim projects to about 387 mm. The model uses 390 mm. Perspective, saddle adjustment and changes between fleet models limit the accuracy of that estimate. The instrument display, service number and bottle are game details.

The wheels sit at −0.55 m and +0.60 m on the bike's longitudinal axis. The steering axis passes through (0.372, 0.985) m and reaches the ground 67.5 mm ahead of the front contact. For scale, [Moore's Browser measurements](https://github.com/moorepants/BicycleParameters/blob/master/bicycleparameters/parameter_dicts.py) give a 1.121 m wheelbase and 68.58 mm trail. Browser is a different bike. The 95 kg combined mass and seated weight distribution are estimates.

Check the same rider from the saddle and behind with V. Look down while steering either way, stopping, pulling the brake with Q and ringing the bell with F. Look for a gap at either cuff, a hand turning through its lever, sliding feet or a wheel visibly skating sideways.

## Motion and controls

Run `node source/tests/ride_physics.mjs` from the project root for an isolated test of the actual drivetrain on level ground and a slope. It measures speed, cadence, assisted power, wheel slip, stopping distance, lean and bar movement. Stopping distances start at brake actuation, with no rider reaction time. The dry 24 km/h check uses the scale in [16 CFR 1512.5](https://www.law.cornell.edu/cfr/text/16/1512.5) and [1512.18](https://www.law.cornell.edu/cfr/text/16/1512.18) as a reference only.

Road assist is the default on a first visit. Press B while riding or hold Bike for 550 ms on touch to switch. The browser remembers the setting when local storage is available. Either `?assist=game` for the original fast ride and sprint or `?assist=road` overrides that preference for the current visit. Road assist uses a fixed ratio and a 250 W motor cutoff at 25 km/h, following the figures in the [UK electric bike rules](https://www.gov.uk/electric-bike-rules). The rider can still pedal faster. The short [countersteering](https://www.sheldonbrown.com/gloss_cn-z.html#countersteering) movement is tuned for play. Power, grip, handling and braking are approximations for a game.

After building, run `node source/tests/ride_assist.mjs` with Playwright installed to try the keyboard shortcuts and touch gestures in Chromium. Run `node source/tests/feel_rules.mjs` to test riding in town, including kerbs, stairs, people, cars, water and mode changes. The isolated measurements do not assess loading time or rendering speed.

### Braking and crowded paths

The left lever operates the rear brake and the right lever operates the front, the common [British arrangement](https://www.sheldonbrown.com/brakturn.html). Try a light backward movement of the stick, then pull further or press Q. Look down to compare how far each index finger and lever moves. In [32.5 hours of naturalistic e-bike observations](https://doi.org/10.1080/15389588.2019.1643015), the six cyclists usually chose one brake for routine slowing. Four favoured the rear. The rider here starts with the rear and adds the front as the load shifts forwards.

[Trials of eight bicycles on dry asphalt](https://doi.org/10.4271/2020-01-0876) reported average decelerations of 0.25–0.37 g with the rear brake alone and 0.40–0.71 g with both brakes. The comparison in `ride_physics.mjs` starts at 8.3 m/s (18.6 mph), within the 11–21 mph test range. Those tests used different bicycles. The game’s own rain, grass and cornering responses are estimates.

At 120 physics steps per second, the level-track model gives the following results from that speed. A full stick pull is equivalent to S until the bicycle starts to reverse. The measurement ends below 0.16 m/s.

| Input | Average deceleration | Left lever travel | Right lever travel |
| --- | ---: | ---: | ---: |
| 45% backward | 0.272 g | 71% | 0% |
| S | 0.577 g | 100% | 81% |
| Q | 0.644 g | 100% | 100% |

With just W held, the rider looks ahead along the turn and brakes for someone about to cross the front tyre. Steering or holding Shift leaves braking to the player. The forecast assumes walkers keep their current velocity. A person can change direction or step out unexpectedly, and physical collisions are still possible.

After building, use Playwright to run `node source/tests/ride_south.mjs road` and repeat with `game`. The test holds W on Olympic Way, from the station end towards the match entrance. It records trip distance and time, the hardest 1/30 s speed loss including impacts, contacts with people and camera clearance. Compare in the same crowd and weather. To use a ready disposable `?shot` page, import `rideSouth` from the same script and call `await rideSouth(page, {trace:true})`. Each test advances the match clock, which changes the crowd on the next run. A slower approach to the entrance can result from braking earlier around people even when the top speed stays the same.

For a repeatable sequence try `node source/tests/ride_south.mjs pair`. This visits 18 viewpoints, starts in Game at about 44.27 s on the simulation clock, then presses B for Road without reloading. The second ride starts later in the match and meets different people. Compare the same leg between builds. The single-mode runs give a second check from a fresh crowd.

In a 5,374-person test scene, both rides reached the entrance. Game covered 292.19 m in 36.13 s, with a peak speed loss of 6.90 m/s². Road covered 292.70 m in 75.23 s, with a peak of 6.73 m/s². The Road rider passed one walker closely enough to brush them with the rear of the bike, slowing from 2.28 to 2.09 m/s in that frame. The forecast follows the front wheel. It leaves extra space in Road for someone turning aside, which can add time in dense crowds. The simulation can still produce a sharp impact if someone steps back into the path. These are individual stepped rides, with no rendering speed measurement.

## Places to try in the built game

In a disposable `?shot` session, wait for `window.READY`. The console can put you at a particular point with `APP.ride(x, north, heading, speed)`. Distances and initial speed use metres and seconds. Press W in the running game. For a stepped session, set `APP.keys.KeyW=1`, call `APP.step(1/60)` repeatedly, then clear the key and call `APP.render()`. Check a moving ride as well as individual frames.

* Start on Olympic Way with `APP.ride(-13.2,596,-Math.PI/2+.02,0)`. Try steering gently through the crowd. On touch, compare light pressure on the stick with pushing all the way forward. In road assist, continue pedalling as the motor cuts out. Switch views and brake on both dry and wet paving.
* Approach the two rows of bollards with `APP.ride(-6.6,315,-Math.PI/2,7)`. Check that the bike can pass south through both rows. Repeat 60 cm to the left and 1.4 m to the right. People, crossing vehicles and street furniture can change your path.
* Approach Royal Route from the north with `APP.ride(-230,10,-Math.PI/2,2.96)`. At the east end the bank rises to the bridge. Check that the camera cannot enter the slab. Try `APP.ride(-229.58,4.79,-3.37,2.96)` on the deck. The road should stay open.
* Follow Wembley Park Boulevard between the two rows of columns with `APP.ride(-284.24,5.5,Math.atan2(-9.1,-2.6),6)`. Check that the space under the bridge remains usable. Look up, stop and start again underneath it, then ride out.
