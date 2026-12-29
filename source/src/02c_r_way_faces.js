/* ---------- faces on Olympic Way that 09c_landmarks.js draws: here their walls are only noted, and what is left of the ordinary wall under them (Geograph 8003227, 16 March 2025) ----------
   Landsby East, Landsby West and Vista: balcony stacks between brick piers. Unite Students: three tall blocks one behind the other, each a stack of glass boxes */
for(const b of D.B){const u=b.i===542239027&&b.t>40,l=/^(Landsby|Vista)/.test(b.n);if(!u&&!l)continue;b.face=[];const Z=styleOf(b);b._s={...Z,bal:null,lg:0,lb:null,cb:null,fin:null,bd:null,pal:null,...(l?{c:'#b5aca1',c2:'#2c2f31'}:{})};
 if(u)b.dp=[47.4,437.7,48.5,385.1,30.4,384.8,29,437.7];
 b.skin=(p,q,base,st,f0,H)=>{F.skip=1;F.wall(p.x,p.y,q.x,q.y,base,b.t,st,base-f0,H);F.skip=0;const up=b.b-hT(b.p[0],b.p[1])>4.5,top=b.t-1.2,n=Math.floor((top-(up?b.b:b.b+3.6))/3.2),y=u?b.b:up?b.b-.3:top-n*3.2;b.face.push([p,q,y,n]);
  if(!u&&!up){const k=WALLS.length;F.wall(p.x,p.y,q.x,q.y,base,y,st,base-f0,H);WALLS.length=k}}}
for(const b of D.B)if(b.i===542239027&&b.t<12)b._s={...styleOf(b),t:2,pal:null,c:'#3b4043',c2:'#33393c',bw:2.4,ww:.95,wh:.92,wk:0,bd:null};
/* BOXPARK: the banner wall rises some 3 m over the eaves, to 10 m over the ground in the south and 11.4 m at Fulton Road (Brent committee report 17/4877); the laser survey has only the roof */
for(const b of D.B)if(b.i===852414438)b.skin=(p,q,y,st,f0)=>F.wall(p.x,p.y,q.x,q.y,y,12.45,st,y-f0,12.45-f0);

/* Looking south from the station (Geograph 7399820, 8003223). Continuous ribbons in pairs of panes, with a flush horizontal seam in the pale sheet below them.
   Three shorter rows complete the north end above the setback. The west return has the name on a solid strip between the ribbons. */
for(const b of D.B)if(b.n==='Merevale House'||b.n==='Fridman House'){
 const tall=b.n==='Merevale House',cap=b.b>30,rows=tall?(cap?3:11):(cap?3:10),gf=cap?0:4.15;
 b._s={...styleOf(b),c:'#d6d3c9',c2:'#cecbc2',bw:2.5,fh:(b.t-b.b-gf-(cap?.64:1.08))/rows,gf,ww:.996,wh:.50,wk:1,bd:null};
 if(cap)b.skin=(p,q,y,st,f0,H)=>F.wall(p.x,p.y,q.x,q.y,y,b.t,st,y-f0,H+.4);
}
/* Wembley Park Gate (Geograph 8003227). Thirteen levels above the perforated podium. The four long balcony stacks on the Way have their own doors and screens in 09c. */
for(const b of D.B)if(b.n==='Wembley Park Gate'&&b.t>20){
 b._s={...styleOf(b),fh:(b.t-b.b-1.35)/13,gf:0,fin:null,c:'#a78e69',bw:2.65,ww:.57,wh:.76,wk:4,
  bal:['#a9b9b6',4,1,1.7,3,'#655549'],cb:['#9faeac',0,1,1.6,1,'#655549']};
 b.gateFaces=[];b.ownBalcony=(p,q)=>p.x<31&&q.x<31&&p.y-q.y>12;
 // Geograph 8003227 and the match-day view from Olympic Way show
 // a glazed return at the south end. The last balcony stops before
 // the glazing. It does not wrap around the corner on this end.
 b.skipWrap=(p,q,k)=>!k&&p.y<302&&q.y<302;
 b.skin=(p,q,y,st,f0,H)=>{
  const way=b.ownBalcony(p,q),corner=p.x<31&&q.x<31&&p.y>306&&p.y<307&&q.y<302;
  if(way)b.gateFaces.push([p,q]);
  const L=Math.hypot(q.x-p.x,q.y-p.y);
  const wall=corner?{...st,bal:null,t:2,x:2,bw:L/3,ww:.954,wh:.864,wk:7,fc:2,
    c:K('#504641'),c2:K('#435151')}:way?{...st,bal:null}:st;
  F.wall(p.x,p.y,q.x,q.y,y,b.t,wall,y-f0,H);
  if(corner)for(const x of[.064,L/3,L*2/3,L-.064]){
   const u=x/L;
   R.box(lerp(p.x,q.x,u),lerp(p.y,q.y,u),y,.073,.122,b.t-y-.02,Math.atan2(q.y-p.y,q.x-p.x),K('#524338'));
  }
 };
}
