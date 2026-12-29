# Checking the hire bike

## Frame and rider

Compare the parked bike and the rider with the [London side view](https://commons.wikimedia.org/wiki/File:Lime_bicycles_in_London_23.jpg), [front view](https://commons.wikimedia.org/wiki/File:Lime_bicycle_electric_motor_cycle_Broadwater_Farm_Estate_Tottenham_01.jpg), [underside](https://commons.wikimedia.org/wiki/File:Lime_bicycle_electric_motor_cycle_Broadwater_Farm_Estate_Tottenham_05.jpg) and [Lime’s fleet photographs](https://www.li.me/vehicles/electric-bike). These are visual references. The game builds the parts and markings locally.

The front wheel in a 1,480-pixel-wide copy of the London side view spans about 437 pixels vertically. Using the game's 660 mm tyre diameter as a ruler, the 256-pixel basket rim projects to about 387 mm. The model uses 390 mm. Perspective, saddle adjustment and changes between fleet models limit the accuracy of that estimate. The instrument display, service number and bottle are game details.

The wheels sit at −0.55 m and +0.60 m on the bike's longitudinal axis. The steering axis passes through (0.372, 0.985) m and reaches the ground 67.5 mm ahead of the front contact. For scale, [Moore's Browser measurements](https://github.com/moorepants/BicycleParameters/blob/master/bicycleparameters/parameter_dicts.py) give a 1.121 m wheelbase and 68.58 mm trail. Browser is a different bike. The 95 kg combined mass and seated weight distribution are estimates.

Check the same rider from the saddle and behind with V. Look down while steering either way, stopping, pulling the brake with Q and ringing the bell with F. Look for a gap at either cuff, a hand turning through its lever, sliding feet or a wheel visibly skating sideways.

## Motion and controls

Run `node source/tests/ride_physics.mjs` from the project root for an isolated test of the actual drivetrain on level ground and a slope. It measures speed, cadence, assisted power, wheel slip, stopping distance, lean and bar movement. Stopping distances start at brake actuation, with no rider reaction time. The dry 24 km/h check uses the scale in [16 CFR 1512.5](https://www.law.cornell.edu/cfr/text/16/1512.5) and [1512.18](https://www.law.cornell.edu/cfr/text/16/1512.18) as a reference only.

Game assist preserves the fast ride and sprint. Choose road assist with B while riding, hold Bike for 550 ms on touch, or open with `?assist=road`. This profile uses a fixed ratio and a 250 W motor cutoff at 25 km/h, following the figures in the [UK electric bike rules](https://www.gov.uk/electric-bike-rules). The rider can still pedal faster. The short [countersteering](https://www.sheldonbrown.com/gloss_cn-z.html#countersteering) movement is tuned for play. Power, grip, handling and braking are approximations for a game.

After building, run `node source/tests/ride_assist.mjs` with Playwright installed to try the keyboard shortcuts and touch gestures in Chromium. Run `node source/tests/feel_rules.mjs` to test riding in town, including kerbs, stairs, people, cars, water and mode changes. The isolated measurements do not assess loading time or rendering speed.

## Places to try in the built game

In a disposable `?shot` session, wait for `window.READY`. The console can put you at a particular point with `APP.ride(x, north, heading, speed)`. Distances and initial speed use metres and seconds. Press W in the running game. For a stepped session, set `APP.keys.KeyW=1`, call `APP.step(1/60)` repeatedly, then clear the key and call `APP.render()`. Check a moving ride as well as individual frames.

* Start on Olympic Way with `APP.ride(-13.2,596,-Math.PI/2+.02,0)`. Try steering gently through the crowd. On touch, compare light pressure on the stick with pushing all the way forward. In road assist, continue pedalling as the motor cuts out. Switch views and brake on both dry and wet paving.
* Approach the two rows of bollards with `APP.ride(-6.6,315,-Math.PI/2,7)`. Check that the bike can pass south through both rows. Repeat 60 cm to the left and 1.4 m to the right. People, crossing vehicles and street furniture can change your path.
* Approach Royal Route from the north with `APP.ride(-230,10,-Math.PI/2,2.96)`. At the east end the bank rises to the bridge. Check that the camera cannot enter the slab. Try `APP.ride(-229.58,4.79,-3.37,2.96)` on the deck. The road should stay open.
* Follow Wembley Park Boulevard between the two rows of columns with `APP.ride(-284.24,5.5,Math.atan2(-9.1,-2.6),6)`. Check that the space under the bridge remains usable. Look up, stop and start again underneath it, then ride out.
