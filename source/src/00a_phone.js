/* ---------- the phone's own settings ----------
   One page, two profiles. LITE 0, a computer, never reads this file: PHONE is null there. Everything a phone draws more simply is named here, with the reason, so that it can be tuned in one
   place. The rule: give up only what cannot be seen on a 6-inch screen at arm's length, and leave more than half of every frame's time free, because a phone that runs flat out gets hot and slows down.
   ?ph=px:1.4e6,msaa:0 changes single values for a trial. */
const PHONE=LITE?{
 px:1.25e6,        // points in the picture, upright 760 x 1640: with smoothed edges about what the eye resolves at arm's length, and every point costs heat
 pxLow:.72e6,      // never coarser than this, however slow the phone: below it signs begin to blur
 msaa:0,           // edges smoothed by the card itself: 2 or 4 cost a sixth of the whole frame. 0: they are smoothed in the last pass instead (19_post.js), which costs next to nothing
 aniso:3,          // how carefully ground is read at a slant: 8 looks the same beyond the first few metres and costs up to three times the reads
 noise:true,       // stains, mottling and drifts from one small picture of noise instead of being worked out anew for each point: same look, a fraction of the arithmetic
 soft:22,          // metres. Nearer than this a shadow is soft and gets wider with height (16 reads); beyond it, where a shadow point is smaller than a screen point, 4 reads
 tube:4,           // sides of a tube in the lattice of the arch and the roof, thousands of them, hardly a point thick
 kit:260,          // metres from the rim of a tile of 80 m. Street furniture built in place (rails, planters, low walls): nothing of it is as much as a point wide out there
 folk:[10,42],     // metres. People nearer than the first have their full middle shape (the six nearest a finer one still), up to the second one of 400 triangles, then one of 150
 rooms:110,       // metres. Furnished rooms behind shop windows; farther off a window shows its painted room, which on this screen is the same few points
 fine:[60,140,280],bump:[7,18,45],over:2.5, // metres and centimetres. The ground has every bump nearer than 60 m; then it may be 7 cm off, from 140 m 18 cm, from 280 m 45 cm: always less than a screen point.
                   // Above its true height it may only be a 2.5th of that, so that it does not come through a road or a kerb
 floor:[1024,3,10], // the ground as a store of pictures that travels with you (20y_floor.js): 1024 points a side, the finest 3 mm each,
                   // 10 layers, each twice as wide, up to 1.5 km. 40 MB. 0: off
 mirror:0, // on trial, [1024,192,6]: what windows, trains and water mirror: one round picture of the town from where you are, painted in 6 strips (20x_mirror.js). 1024 round is a third of a degree a point. 3 MB. 0: off
 idle:8,           // seconds without a touch, standing: from then on 30 pictures a second instead of 60, until the next touch
 /* what gives way when the phone cannot keep up (20z_governor.js), step by step; each is worth about a sixth of the frame. px: share of the points; far: coarser shapes begin this much nearer;
    folk: the finer bodies reach this share of their distance; crowd: metres to which people are drawn */
 ladder:[{px:1,far:1,folk:1,crowd:1e4},{px:.86,far:1.25,folk:.9,crowd:1e4},{px:.74,far:1.6,folk:.8,crowd:260},{px:.66,far:2,folk:.7,crowd:190},{px:.58,far:2.5,folk:.6,crowd:150}],
 }:null;
if(PHONE&&Q.has('ph'))for(const q of Q.get('ph').split(',')){const[k,v]=q.split(':');if(k in PHONE)PHONE[k]=v==='false'?false:v==='true'?true:v.includes('/')?v.split('/').map(Number):+v}
