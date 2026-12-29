# Checking the people in and around the ground

## Photographic references

The [Wembley Park cup final guide](https://wembleypark.com/attractions/wembley-stadium/emirates-fa-cup-final-guide-2026/) shows the Steps, orange seats and timber edges with people seated or moving through. Use the [view of the lower tier](https://wembleypark.com/media/images/fa-cup-final-2026-_B8UaIDf.2e16d0ba.fill-1200x800.jpegquality-60.jpg) to compare the proportions of spectators and aisles. The [Guardian’s cup final coverage](https://www.theguardian.com/football/live/2026/may/16/chelsea-v-manchester-city-fa-cup-final-live) includes [a closer photograph of supporters](https://i.guim.co.uk/img/media/09925b1df709fbb301b7f9eb764dbf54281c73b9/0_0_5484_3656/master/5484.jpg?width=465&dpr=1&s=none&crop=none). Look for groups of different heights, shirts in several shades, outerwear and flashes of fabric above the heads. These photographs serve as visual references. Each character in the game is fictional.

## Watching from the street and the stand

* Go up the Steps in daylight. Look for speckling on the sunlit risers, handrails and calves. In a development build, compare the same frame with `?ao=0`. Check the edge where the silhouette of a head, tree or handlebar meets the bright sky. Local shading should be strongest under the feet and along folds, with no dark fringe extending into the sky.
* On an ordinary afternoon, approach the orange seats from the northwest. Inspect a seated person from in front and from the side. Watch the fingers throughout the idle loop. The hands should rest above the clothes and follow the lap. Check the knee at the hem of the skirt and the side of the calf below it.
* On match day, ride down Olympic Way to the gate. Press E to enter, 5 for the broadcast angle, then 1 to return to pitchside. Use Space when the next chance becomes available. The saved chance switches the view to behind the goal. Keep watching after the goal. Check the differences in timing, hand shapes and scarves within the nearest two rows. Replay with R when offered, then leave with Escape.

## Numerical checks

From the repository root, run `node source/tests/people_seats.mjs`. This reads the actual detailed meshes, runs the worker on two skeletons and samples the half-float pose rows the shaders use. It compares arm lengths and wrist locations across the two rendering paths, tests hand vertices against the surface directly below them, and checks finger closure, widths between scarf grips and quaternion signs across the celebration samples. The contact check uses a 20 mm footprint over the thigh. It samples two bodies and selected idle frames, so it cannot rule out occasional cloth intersections during movement.

Run `node source/tests/people_hands.mjs` for carried items and hand-holding, `node source/tests/people_feet.mjs` for foot placement, and `node source/tests/people_families.mjs` for different ages and routes. The phone uses simpler fingers and fewer close characters. Check both paths after changing the bone texture layout.

## Down the station stairs

Look north from the lower landing, slightly west of the centre rail. Compare head pitch and the movement of the free hands between people climbing and descending. Follow a pushchair and a linked pair. At the ends of the slope, the pose should ease back into a normal walk. Run `node source/tests/people_steps.mjs` to check the two directions, the hand targets and the different route fields used for match day and a regular afternoon.

## Scarves at close range

Check near the FA Cup banners on Olympic Way. As a fan dips their head, the front fold should stay on the collar, below their lips. The two knitted ends should move separately on the chest. A supporter lifting a scarf in both hands uses a different attachment. Run `node source/tests/people_scarves.mjs` to compare the three neck meshes against the measured lip lines and skeletons at five head pitches. This is a vertical clearance check in the rest pose with a nod. It cannot detect every collision in motion, especially with a turn of the head.

## Arms and pockets

Stand slightly to one side of the fans near BOXPARK and watch through a complete walking cycle, a turn and a pause. The wrists should follow the hips during a weight shift. A coat can have one or two hands resting at its pockets. Look for a free swing with short sleeves. Check people holding a phone or cup, particularly supporters who changed into their team colours. On a rainy day the umbrella takes priority.

Run `node source/tests/people_pockets.mjs` for the wardrobe, gestures, arm selection and the corresponding shader convention. A free arm with no other recording uses a signed angle. Check the nearby and distant models during a slow approach. The test covers pose selection, so use the rendered view to check silhouettes and the motion of fingers against clothing.

## Hair

Look down slightly on the front of a light-haired person's head. Follow a lock from the brow across the crown. The strand colour should keep a direction through the point where the old azimuthal coordinates met. The side part varies with the person. Compare the back and temples too, then lower the camera and check that eyes, brows and hats still have their own surfaces.
