/* the ribs of Olympic House: six thin ones and a stouter one to each bay, from over the ground floor to the band under the roof (p000) */
for(const b of D.B)if(b.n==='Olympic House'){const o=pts(b.p),st={...styleOf(b),x:2,seed:.3},f0=b.f0??b.b;if(THREE.ShapeUtils.isClockWise(o))o.reverse();
 for(let i=0;i<o.length;i++){const p=o[i],q=o[(i+1)%o.length],L=Math.hypot(q.x-p.x,q.y-p.y),nb=Math.floor(L/3.6+.35),m=nb*6;R0B(F,p,q,L,L/2,b.t-1.25,b.t,L+.5,.26,KC('#ecebe7'),st);
  for(let k=0;k<=m;k++){const w=k%6?.13:.24;R0B(F,p,q,L,clamp(k*L/m,w/2,L-w/2),f0+st.gf-.1,b.t-1.2,w,k%6?.16:.24,KC('#ecebe7'),st)}}}
