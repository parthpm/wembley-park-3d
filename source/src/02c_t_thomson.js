/* ---------- Thomson, the tower of Canada Gardens at Engineers Way ----------
   Photograph 8a (18 October 2026), projected back through its solved camera onto the two faces it shows. North-east face: a glazed slot from top to bottom, a stack of balconies on
   either side of it, narrow windows beside them. North-west face: a stack at each end, a third one in the middle as far as the eighth storey, two rows of narrow windows above it.
   Glass balconies from the ninth storey, black rails below. Above the twenty-first storey deep slots between brick piers, on top an open screen through which one sees the sky.
   The two faces towards the park keep their walls, after their own photographs; only the screen goes round. */
{const b=D.B.find(b=>b.i===1309008533);if(b){const MT='#2b2a2a',BR='#7a726d',DK='#46403d',G0=11.05,FH=3.05,Y=j=>G0+j*FH,YC=Y(21),YR=86.4,YB=88.7,Z=b._s={...styleOf(b),c:BR,bd:['#736a65',3,.09,.34]};
 b.rfd=b.t-YR+.1;b.recess=[];const old=Z.bf,ne=L=>L>20,face=(p,q)=>p.x>q.x&&p.y<q.y?1:p.x>q.x?2:0;/* 1 north-east, 2 north-west */
 Z.bf=(L,k,nb,p,q)=>!face(p,q)&&old(L,k);
 const NW_=[1.1,3.2,5,7.2,11.2,25.5,29.5,31.7,33.5,35.6],SL=[17.6,19.1],row=(a,d,n)=>Array.from({length:n},(_,i)=>a+i*d),
  long=[...row(5,2.06,6),...row(21.7,1.96,8)].map(u=>[u,.85]),short=[[2.8,3.2],...row(5.6,2.07,4).map(u=>[u,.85]),[14.6,3.2]];
 b.skin=(p,q,base,st,f0,Hf)=>{const L=Math.hypot(q.x-p.x,q.y-p.y),ux=(q.x-p.x)/L,un=(q.y-p.y)/L,nx=un,nn=-ux,an=Math.atan2(un,ux),fc=face(p,q),k0=WALLS.length,at=u=>[p.x+ux*u,p.y+un*u],
   strip=(u0,u1,y0,y1,o)=>{if(u1-u0>.04)F.wall(...at(u0),...at(u1),y0,y1,{...st,bal:null,bw:u1-u0,...o},y0-f0,Hf)},
   // a row of strips from list [middle, width, style]; what is left between them is plain brick
   lay=(A,y0,y1)=>{let u=0;for(const[m,w,o]of A){strip(u,m-w/2,y0,y1,{solid:1});strip(m-w/2,m+w/2,y0,y1,o);u=m+w/2}strip(u,L,y0,y1,{solid:1})},
   win=u=>[u,1,{ww:.74}],door=u=>[u,3.2,{ww:.84,bal:st.bal&&[...Z.bal.slice(0,1),1,...Z.bal.slice(2)]}],slot=[(SL[0]+SL[1])/2,SL[1]-SL[0],{c:KC('#3b4348'),fc:0,ww:.92,wh:.94}],dark=(w,ww)=>u=>[u,w,{c:KC(DK),ww,wh:.70}],
   // a block of brick before (o1) and behind (o0) the wall's line, all six sides
   blk=(u0,u1,o0,o1,y0,y1)=>{const P=(u,o,y)=>[p.x+ux*u+nx*o,y,p.y+un*u+nn*o],o={x:0,seed:st.seed,H:99,wk:4000},c=st.c,w=u1-u0,h=y1-y0,d=o1-o0;
    F.part([P(u0,o1,y0),P(u1,o1,y0),P(u1,o1,y1),P(u0,o1,y1)],[nx,0,nn],0,c,c,w,h,o);F.part([P(u1,o0,y0),P(u0,o0,y0),P(u0,o0,y1),P(u1,o0,y1)],[-nx,0,-nn],0,c,c,w,h,o);
    F.part([P(u0,o0,y0),P(u0,o1,y0),P(u0,o1,y1),P(u0,o0,y1)],[-ux,0,-un],0,c,c,d,h,o);F.part([P(u1,o1,y0),P(u1,o0,y0),P(u1,o0,y1),P(u1,o1,y1)],[ux,0,un],0,c,c,d,h,o);
    F.part([P(u0,o0,y0),P(u1,o0,y0),P(u1,o1,y0),P(u0,o1,y0)],[0,-1,0],9,c,c,w,d)},
   open=ne(L)?fc?long:long.map(([u,w])=>[L-u,w]).reverse():short,stack=(u,j0,j1)=>{for(let j=j0;j<j1;j++){const[X,N]=at(u),g=j>8;b.recess.push([X,Y(j),N,an,3.4,g?'#93a9a6':MT,g?1:0,1.5,MT])}};
  if(!fc)F.wall(p.x,p.y,q.x,q.y,base,YR,st,base-f0,Hf);
  else{if(fc===1){const A=[...NW_.slice(0,5).map(win),door(14.4),slot,door(22.3),...NW_.slice(5).map(win)];lay(A,base,YC);stack(14.4,1,21);stack(22.3,1,21);
     lay([...long.slice(0,6).map(e=>dark(1.05,.62)(e[0])),slot,...long.slice(6).map(e=>dark(1.05,.62)(e[0]))],YC,YR)}
   else{lay([door(2.8),door(8.7),door(14.6)],base,Y(9));lay([door(2.8),win(7.6),win(9.8),door(14.6)],Y(9),YC);stack(2.8,1,21);stack(8.7,1,9);stack(14.6,1,21);
     lay(short.map(([u,w])=>dark(w>2?w:1.05,w>2?.94:.62)(u)),YC,YR);for(const u of[2.8,14.6])for(let j=21;j<24;j++){const[X,N]=at(u);b.recess.push([X,Y(j),N,an,3.1,MT,0,.16,MT])}}
   // piers of the crown stand before the slots
   let u=0;for(const[m,w]of[...open,[L+.5,1]]){const a=u,e=Math.min(L,m-w/2);if(fc===1&&a<SL[0]&&e>SL[1]){blk(a,SL[0],0,.2,YC,YR);blk(SL[1],e,0,.2,YC,YR)}else blk(a,e,0,.2,YC,YR);u=m+w/2}}
  // the open screen: posts and the beam on them
  {let u=0;for(const[m,w]of[...open,[L+.5,1]]){blk(u,Math.min(L,m-w/2),-.4,fc?.2:.02,YR,YB);u=m+w/2}blk(0,L,-.4,fc?.2:.02,YB,b.t)}
  WALLS.length=k0+1;const W=WALLS[k0];W[2]=q.x;W[3]=q.y;W[5]=b.t;W[6]=st;W[9]=L/Math.floor(L/st.bw+.35);W[10]=Math.floor(L/st.bw+.35)}}}
