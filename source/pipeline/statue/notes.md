# The bronze footballer on the stadium's terrace

What it is: the statue of Bobby Moore by Philip Jackson, unveiled 11 May 2007. Ours is a new model with the same pose, dress and size. **The face is a general one and nobody's likeness**; no signature, no private names on the ring.

## Measures
| what | value | from |
|---|---|---|
| place | x -4.0, n 170 to 171, terrace at 20.8 | laser survey (Environment Agency, 1 m, OGL v3) |
| height in all | 20 ft = 6.1 m, twice life size | philipjacksonsculptures.co.uk, "Bobby Moore statue unveiled"; en.wikipedia.org/wiki/Statue_of_Bobby_Moore |
| figure | 3.70 m, stone 2.22 m, slab .18 m | 6.1 m shared out by the front photograph (41); the laser has 23.0 m in the cell over the slab, which its edge pulls down |
| stone | 2.12 m wide at the foot, 1.72 m at the top, joint at .30 m | photograph 41 |
| slab | 1.46 m square | photographs 41 and 37 |
| ball | .46 m | photographs 41 and 37 |
| men in relief | ten of .59 m, one of .79 m a step ahead with a ball | photographs 41 and 10 |
| caps | one on either side, .44 m | photographs 10, 36, 18 |
| ring | about 4.2 m across, a strip of setts inside | photograph 1; estimated |
| colour | weathered grey-green, brown in the hollows; .50 .58 .61 of the stone's red, green, blue | photograph 1 |

The arms: his left forearm lies on top, that hand in the crook of the right elbow; the right hand comes up behind it and lies on the left sleeve. Left boot on the ball, weight on the right leg, head turned to his left and a little down. Long sleeves, round neck.

## Photographs
All on Wikimedia Commons. Looked at and measured, nothing copied from them.

- 1: front three-quarter, March 2025: how it looks now, stone, relief, ring. [Bobby Moore Statue at Wembley - Sidemen Charity Match.jpg](https://commons.wikimedia.org/wiki/File:Bobby_Moore_Statue_at_Wembley_-_Sidemen_Charity_Match.jpg), Celsoazevedo, CC BY 4.0, 2025-03-08
- 5: front. [Bobby Moore statue (559377042).jpg](https://commons.wikimedia.org/wiki/File:Bobby_Moore_statue_(559377042).jpg), sachab, CC BY 2.0, 2006-03-21
- 8: front. [Bobby Moore statue 387.jpg](https://commons.wikimedia.org/wiki/File:Bobby_Moore_statue_387.jpg), Taopman at English Wikipedia, Public domain, 5 July 200
- 10: stone, relief and cap. [Bobby Moore statue plinth, Wembley.jpg](https://commons.wikimedia.org/wiki/File:Bobby_Moore_statue_plinth,_Wembley.jpg), User:Ultra7, original:Ben Sutherland from Forest Hill, London, European Union, CC BY 2.0, 2008-04-06
- 18: the cap from the front. [Bobby Moore statue, Wembley (16).jpg](https://commons.wikimedia.org/wiki/File:Bobby_Moore_statue,_Wembley_(16).jpg), Andrew King, CC BY-SA 2.0, 2008-04-03
- 20: front, long view: folds, hands, boots. [Bobby Moore statue, Wembley (18).jpg](https://commons.wikimedia.org/wiki/File:Bobby_Moore_statue,_Wembley_(18).jpg), User:Ultra7, originally Peter Bonnett from Manchester, UK, CC BY-SA 2.0, 2007-05-12
- 25: from his left, below. [Bobby Moore statue, Wembley (6).jpg](https://commons.wikimedia.org/wiki/File:Bobby_Moore_statue,_Wembley_(6).jpg), Andrew King, CC BY-SA 2.0, 2008-04-03
- 26: from his left and behind: outline. [Bobby Moore statue, Wembley (7).jpg](https://commons.wikimedia.org/wiki/File:Bobby_Moore_statue,_Wembley_(7).jpg), Andrew King, CC BY-SA 2.0, 2008-04-03
- 36: from his left: relief and second cap. [Sir Bobby Moore statue (14861989966).jpg](https://commons.wikimedia.org/wiki/File:Sir_Bobby_Moore_statue_(14861989966).jpg), Ronnie Macdonald from Chelmsford and Largs, United Kingdom, CC BY 2.0, 2014-08-10
- 37: from the side, far off: proportions. [Sir Bobby Moore statue .jpg](https://commons.wikimedia.org/wiki/File:Sir_Bobby_Moore_statue_.jpg), Ronnie Macdonald from Chelmsford and Largs, United Kingdom, CC BY 2.0, 2014-08-10
- 39: shoulder and sleeve close up. [Statue of Bobby Moore at Wembley Stadium - geograph.org.uk - 3931623.jpg](https://commons.wikimedia.org/wiki/File:Statue_of_Bobby_Moore_at_Wembley_Stadium_-_geograph.org.uk_-_3931623.jpg), Neil Theasby, CC BY-SA 2.0, 2014-04-13
- 41: front: proportions of stone and figure. [The Great Bobby Moore at Wembly Stadium - panoramio.jpg](https://commons.wikimedia.org/wiki/File:The_Great_Bobby_Moore_at_Wembly_Stadium_-_panoramio.jpg), Dilwar H, CC BY-SA 3.0, Taken on 1

## Making it
Blender 5 (its own numpy and OpenVDB, nothing else), about two minutes:

    node bodies.mjs <work>                                    head, hands and boots of a body of data/match.js (Microsoft Rocketbox, MIT)
    blender -b -P sculpt.py -- <work> .004                    the figure as one solid (figure.py), its skin (skin.py) -> high.npz
    blender -b -P sculpt.py -- <work> .02 small               a man of the relief and the cap (small.py)
    blender -b -P reduce.py -- <work> high.npz near 7700      also: mid 2300 f.5, tiny 330 plain; man.npz manl 330 plain; cap.npz capl 240 plain
    blender -b -P bake.py -- <work> near 512                  the fine folds as a picture; also: mid 256, manl 128 88 man.npz, capl 128 88 cap.npz
    python3 -I picture.py <work>                              near.webp, mid.webp, relief.webp in the colours of the bronze
    python3 -I pack.py <work> <data>                          -> data/statue.js (with shape.js, which unpacks it) and data/statue2.js
    blender -b -P view.py -- <work>/high.npz <picture> all    to look at it: all, top or low

`reduce.py` says how many edges are open: it must be 0.

The page's test is `source/tests/statue.mjs`.
