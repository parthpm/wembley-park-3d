/* ---------- faces on Olympic Way that 09c_landmarks.js draws: here their walls are only noted, and what is left of the ordinary wall under them (Geograph 8003227, 16 March 2025) ----------
   Landsby East, Landsby West and Vista: balcony stacks between brick piers. Unite Students: three tall blocks one behind the other, each a stack of glass boxes */
for(const b of D.B){const u=b.i===542239027&&b.t>40,l=/^(Landsby|Vista)/.test(b.n);if(!u&&!l)continue;b.face=[];const Z=styleOf(b);b._s={...Z,bal:null,lg:0,lb:null,cb:null,fin:null,bd:null,pal:null,...(l?{c:'#b5aca1',c2:'#2c2f31'}:{})};
 if(u)b.dp=[47.4,437.7,48.5,385.1,30.4,384.8,29,437.7];
 b.skin=(p,q,base,st,f0,H)=>{F.skip=1;F.wall(p.x,p.y,q.x,q.y,base,b.t,st,base-f0,H);F.skip=0;const up=b.b-hT(b.p[0],b.p[1])>4.5,top=b.t-1.2,n=Math.floor((top-(up?b.b:b.b+3.6))/3.2),y=u?b.b:up?b.b-.3:top-n*3.2;b.face.push([p,q,y,n]);
  if(!u&&!up){const k=WALLS.length;F.wall(p.x,p.y,q.x,q.y,base,y,st,base-f0,H);WALLS.length=k}}}
for(const b of D.B)if(b.i===542239027&&b.t<12)b._s={...styleOf(b),t:2,pal:null,c:'#3b4043',c2:'#33393c',bw:2.4,ww:.95,wh:.92,wk:0,bd:null};
/* BOXPARK: the banner wall rises some 3 m over the eaves, to 10 m over the ground in the south and 11.4 m at Fulton Road (Brent committee report 17/4877); the laser survey has only the roof */
for(const b of D.B)if(b.i===852414438)b.skin=(p,q,y,st,f0)=>F.wall(p.x,p.y,q.x,q.y,y,12.45,st,y-f0,12.45-f0);
