/* The opening shot: up out of the full bowl, back under the arch, down over Olympic Way on to the bike. p: [east, height, north]; a: [turn, tilt] in degrees, 180 = looking south at the stadium. */
export const SHOTS={
A:{wide:[{t:0,p:[5,16.2,30],a:[180,8]},{t:1.5,p:[5,33,25],a:[180,-1]},{t:2.9,p:[5,78,36],a:[180,-19]},{t:4.1,p:[5,109,90],a:[180,-22]},{t:5.4,p:[5,122,190],a:[180,-15]},{t:6.8,p:[-1,107,330],a:[180.3,-10.5]},{t:8.1,p:[-8,69,465],a:[180.8,-8]},{t:9.1,p:[-11.5,34,546],a:[181,-8]},{t:10,p:[-13,11,586],a:[181.1,-9]},{t:11.2,live:1}]}};
/* upright screens: the same way through the air, seen a little tighter inside the ground (less bare grass and sky), wide open by the time the arch comes over */
SHOTS.A.tall=SHOTS.A.wide.map((k,i)=>i<4?{...k,f:[64,66,74,82][i],a:[180,[9,0,-18,-22][i]]}:k);
