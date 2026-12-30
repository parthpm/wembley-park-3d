/* ---------- nothing behind buildings ----------
   What stands wholly behind a large building cannot be seen, whatever it is. From each building the largest upright box is taken that lies inside its walls; every frame the few boxes that
   cover most of the view are chosen. The space hidden by a box lies between two upright planes through the eye and its outermost corners, beyond the line between those corners, and below the
   plane over its top edge. OCC.hid(ball): is it wholly inside one of these spaces? That is exact and errs only on the side of drawing, so nothing pops: whatever comes round a corner has been
   there for a while already. ?nohid switches it off. */
const OCC={on:!Q.has('nohid'),bare:()=>false/* places from which the town's walls are not drawn, so they hide nothing: inside the ground (17d_a_bowl.js) */,n:0,version:0,MOST:LITE?6:10,P:new Float64Array(16*10),e:new V3(1e9,0,0),bins:new Uint16Array(8),
 // Each octant is spanned by one axis and a diagonal. Both side
 // planes pass through the eye, so if either one excludes both
 // directions it also excludes every point between them.
 index(){
  const P=OCC.P;
  for(let i=0;i<8;i++){
   const sx=i&1?-1:1,sz=i&2?-1:1;
   let mask=0;
   for(let n=0,j=0;n<OCC.n;n++,j+=16){
    const a=sx*P[j],b=sz*P[j+1],c=sx*P[j+3],d=sz*P[j+4];
    if((a+b>=-1e-7||(i&4?b:a)>=-1e-7)&&(c+d>=-1e-7||(i&4?d:c)>=-1e-7))mask|=1<<n
   }
   OCC.bins[i]=mask
  }
 },
 hid(x,y,z,r){
  if(!OCC.n)return false;
  const P=OCC.P,dx=x-OCC.e.x,dz=z-OCC.e.z;
  let mask=r>1e-6?OCC.bins[(dx<0?1:0)|(dz<0?2:0)|(Math.abs(dz)>Math.abs(dx)?4:0)]:(1<<OCC.n)-1;
  for(;mask;mask&=mask-1){
   const j=(31-Math.clz32(mask&-mask))*16;
   if(P[j]*x+P[j+1]*z+P[j+2]>r&&P[j+3]*x+P[j+4]*z+P[j+5]>r&&P[j+6]*x+P[j+7]*z+P[j+8]>r&&P[j+9]*x+P[j+10]*y+P[j+11]*z+P[j+12]>r)return true
  }
  return false
 }};
OCC.sky=Q.has('nohorizon')?null:streetHorizon();
{const L=[];for(const b of D.B){if(b.rf||b.hm||b.k==='canopy'||b.k==='construction'||b.unit||b.low||b.h?.length||LMK.has(b.n)||/BOXPARK|Red Parking|Civic|Pixar|Depot/.test(b.n)||b.t-b.b<9)continue;const o=pts(b.dp||b.p),A=Math.abs(THREE.ShapeUtils.area(o));if(A<180)continue;const x=o.reduce((s,p)=>s+p.x,0)/o.length,n=o.reduce((s,p)=>s+p.y,0)/o.length;if(!(x>TR.x0+90&&x<TR.x0+GW-90&&n<TR.n0-90&&n>TR.n0-GH+90))continue;L.push({b,o,A,x,n,R:Math.max(...o.map(p=>Math.hypot(p.x-x,p.y-n))),c:undefined})}
 // the largest box in a building: a net of squares along its longest wall, the largest rectangle of squares that are all inside
 const box=q=>{const{o,b}=q;let c=1,s=0,m=0;for(let i=0;i<o.length;i++){const p=o[i],r=o[(i+1)%o.length],l=Math.hypot(r.x-p.x,r.y-p.y);if(l>m){m=l;c=(r.x-p.x)/l;s=(r.y-p.y)/l}}
  let a=1e9,d=-1e9,e=1e9,f=-1e9;const O=o.map(p=>{const u=p.x*c+p.y*s,w=-p.x*s+p.y*c;a=Math.min(a,u);d=Math.max(d,u);e=Math.min(e,w);f=Math.max(f,w);return{x:u,y:w}}),g=Math.max(1,Math.max(d-a,f-e)/48),U=Math.floor((d-a)/g),V=Math.floor((f-e)/g);if(U<2||V<2)return null;
  const E=(x,y)=>{let i=false,near=1e9;for(let k=0,j=O.length-1;k<O.length;j=k++){const p=O[k],r=O[j];if(p.y>y!==r.y>y&&x<(r.x-p.x)*(y-p.y)/(r.y-p.y)+p.x)i=!i;const dx=r.x-p.x,dy=r.y-p.y,t=clamp(((x-p.x)*dx+(y-p.y)*dy)/(dx*dx+dy*dy||1),0,1);near=Math.min(near,(x-p.x-dx*t)**2+(y-p.y-dy*t)**2)}return i&&near>g*g*.5+.35*g+.1};/* the whole square and a hand more is inside */
  const H=new Int32Array(U);let best=0,B=null;for(let j=0;j<V;j++){for(let i=0;i<U;i++)H[i]=E(a+(i+.5)*g,e+(j+.5)*g)?H[i]+1:0;for(let i=0;i<U;i++){let h=1e9;for(let k=i;k<U&&H[k];k++){h=Math.min(h,H[k]);const w=(k-i+1)*h;if(w>best){best=w;B=[a+i*g,a+(k+1)*g,e+(j+1-h)*g,e+(j+1)*g]}}}}
  if(!B||best*g*g<90)return null;const C_=[[B[0],B[2]],[B[1],B[2]],[B[1],B[3]],[B[0],B[3]]].map(([u,w])=>[u*c-w*s,u*s+w*c]);let lo=1e9;for(const p of C_)lo=Math.min(lo,hT(p[0],p[1]));if(b.b>lo+.4)return null;/* it stands on legs, or on a deck */return C_.flatMap(p=>[p[0],-p[1]]).concat(b.t-1.2)};
 // Only the eye position enters the planes. Keep looking until all boxes in reach have been made.
 /* Before the ride only the fourteen that would hide most: a box takes half a millisecond, and one more in each picture is soon enough */
 const S=[],W=[],byWeight=(a,b)=>b.weight-a.weight;let ready=0,early=14;
 OCC.L=L;OCC.set=(p,cut)=>{if(!OCC.on||OCC.bare(p)){if(OCC.n)OCC.version++;OCC.n=ready=0;return}if(ready===OCC.MOST&&OCC.e.equals(p))return;OCC.n=0;OCC.e.copy(p);let make=window.PLAY||SLO.full?cut?40:1:early;early=0;S.length=W.length=0;const weigh=(q,d,top)=>q.R*Math.max(4,top-p.y+30)/Math.max(8,d+q.R*.5)**2;ready=OCC.MOST;for(const q of L){const d=Math.hypot(q.x-p.x,q.n+p.z)-q.R;if(d>420)continue;if(q.c===undefined){q.weight=weigh(q,d,q.b.t-1.2);W.push(q);continue}if(!q.c||d<-q.R*.9)continue;q.weight=weigh(q,d,q.c[8]);S.push(q)}
  if(W.length){if(make)W.sort(byWeight);for(const q of W){if(!make){ready=0;break}make--;q.c=box(q);if(q.c&&Math.hypot(q.x-p.x,q.n+p.z)>=q.R*.1)S.push(q)}}
  S.sort(byWeight);const P=OCC.P,x=p.x,z=p.z,y=p.y;
  const sky=OCC.sky;
  if(sky)sky.reset(p);
  let n=0;
  for(let k=0;k<S.length&&(n<OCC.MOST||sky&&k<64);k++){const c=S[k].c;/* the outermost corners as seen from the eye: every other corner lies between them */let l=-1,r=-1;for(let i=0;i<8;i+=2){let L_=true,R_=true;for(let j=0;j<8;j+=2){if(j===i)continue;const t=(c[i]-x)*(c[j+1]-z)-(c[i+1]-z)*(c[j]-x);if(t<0)L_=false;if(t>0)R_=false}if(L_)l=i;if(R_)r=i}if(l<0||r<0||l===r)continue;
    const ax=c[l]-x,az=c[l+1]-z,bx=c[r]-x,bz=c[r+1]-z,la=Math.hypot(ax,az),lb=Math.hypot(bx,bz);if(la<1||lb<1)continue;
    if(sky)sky.insert(ax,az,bx,bz,c[8]);
    if(n>=OCC.MOST)continue;
    const j=n*16;
    // to the right of the left edge, to the left of the right edge
    P[j]=-az/la;P[j+1]=ax/la;P[j+2]=-(P[j]*x+P[j+1]*z);P[j+3]=bz/lb;P[j+4]=-bx/lb;P[j+5]=-(P[j+3]*x+P[j+4]*z);
    let nx=-(c[r+1]-c[l+1]),nz=c[r]-c[l];const ln=Math.hypot(nx,nz);nx/=ln;nz/=ln;let dd=(c[l]-x)*nx+(c[l+1]-z)*nz;if(dd<0){nx=-nx;nz=-nz;dd=-dd}if(dd<.5)continue;P[j+6]=nx;P[j+7]=nz;P[j+8]=-(nx*c[l]+nz*c[l+1]);
    // below the plane through the eye and the top edge: height over the eye grows with the way beyond that line
    const g=(c[8]-y)/dd,m=Math.hypot(g,1);P[j+9]=nx*g/m;P[j+10]=-1/m;P[j+11]=nz*g/m;P[j+12]=(y-(nx*x+nz*z)*g)/m;n++}OCC.n=n;OCC.version++;OCC.index()}}
