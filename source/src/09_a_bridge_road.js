/* ---------- Bridge Road at Wembley Park station: one road from the Bobby Moore Bridge to the shops ----------
   Outline and heights from the Environment Agency's 1 m laser survey: the road climbs from the crossroads, is level at 9.6 m over the tracks and comes down to the shops.
   Everything that asks for the height of this road (drawing, riding, traffic, walkers) asks here, so nothing can part company at a joint. */
const BRDG=(()=>{
 // the two edges, south to north: bridge railing up to E[RE], then the brick parapet over the railway; on the west the steps' wall, the station front, the wall by the platform stairs
 const E=[[-58,713],[-44,719],[-32.3,722.5],[-23.2,731],[-15.1,738.3],[-6.3,746.5],[-2.6,755.5],[.9,763],[5,768.6],[9.3,776.3],[11.9,780],[15.2,785.2],[18.6,791],[21.6,796.6],[24.4,802],[26.9,807],[29.6,812.6],[32.1,818.4],[34.3,823.8],[36.6,830],[39,835.3],[40.6,839.2],[44.4,843.1],[47.6,850.8]],
  W=[[-70,724],[-59,736],[-40.6,751.1],[-32.1,758.6],[-25,765],[-19.4,769.9],[-9.6,780.2],[-6.2,785.32],[19.9,828.32],[19.6,832],[20.8,844],[22.6,852],[23.6,856.6]],RE=9,
 // height at metres along the climb; before the first point the plain slope of the old bridge
  H=[[-12,6.71],[-6,7.06],[0,7.42],[10.8,8.08],[17,8.45],[22.8,8.75],[28.8,9.08],[34.6,9.34],[40.5,9.53],[46.3,9.62],[52,9.64],[58,9.61],[69,9.52],[80,9.42],[90.7,9.32],[104,9.2],[125,9.0]],
  M=H.map((p,i)=>{const a=H[Math.max(0,i-1)],b=H[Math.min(H.length-1,i+1)];return i?(b[1]-a[1])/(b[0]-a[0]):.066}),
  up=t=>{if(t<=H[0][0])return 7.5+.066*t;for(let i=1;i<H.length;i++)if(t<=H[i][0]||i===H.length-1){const a=H[i-1],b=H[i],d=b[0]-a[0],s=Math.min(1,(t-a[0])/d),q=s*s,c=q*s;return(2*c-3*q+1)*a[1]+(c-2*q+s)*d*M[i-1]+(3*q-2*c)*b[1]+(c-q)*d*M[i]}},
  y=(x,n)=>{const h=up((x+17.4)*.73+(n-755.4)*.69);return n>843?lerp(h,clamp(hT(x,n)+.03,h-.35,h+.2),sst(843,850,n)):h}/* the last metres settle on the ground of the shops' side */;
 // centre line, with the distance from it to the kerb on either side: [x, n, west, east]
 const C0=[[-64,719,5.85,5.85],[-52,727,5.85,5.85],[-37,739,5.85,5.85],[-17,755,5.85,5.85],[-10.2,763.5,5.85,5.7],[-2.6,772.8,5.9,5.4],[1.1,777.6,6,5.2],[7.5,787.7,6.2,5.2],[13.9,797.8,6.2,5.1],[17.1,802.9,6.2,4.9],[22.1,813.8,6.2,5],[27,824.8,6.1,4.9],[31.6,835.1,5.6,4.6],[37.9,852,4.95,4.95]],C=[];
 for(let i=1;i<C0.length;i++){const p=C0[Math.max(0,i-2)],a=C0[i-1],b=C0[i],q=C0[Math.min(C0.length-1,i+1)],m=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/2.4));for(let j=i>1?1:0;j<=m;j++){const t=j/m,f=k=>.5*(2*a[k]+(b[k]-p[k])*t+(2*p[k]-5*a[k]+4*b[k]-q[k])*t*t+(3*a[k]-p[k]-3*b[k]+q[k])*t*t*t);C.push([f(0),f(1),lerp(a[2],b[2],t),lerp(a[3],b[3],t)])}}
 C.forEach((c,i)=>{const a=C[Math.max(0,i-1)],b=C[Math.min(C.length-1,i+1)],dx=b[0]-a[0],dn=b[1]-a[1],L=Math.hypot(dx,dn);c.push(dx/L,dn/L);c.s=i?C[i-1].s+Math.hypot(c[0]-C[i-1][0],c[1]-C[i-1][1]):0});
 // where a point lies: metres along, metres to the east of the centre line, and the two kerbs there
 const at=(x,n)=>{let bd=1e9,r=null;for(let i=1;i<C.length;i++){const a=C[i-1],b=C[i],dx=b[0]-a[0],dn=b[1]-a[1],t=clamp(((x-a[0])*dx+(n-a[1])*dn)/(dx*dx+dn*dn),0,1),ex=x-a[0]-dx*t,en=n-a[1]-dn*t,d=ex*ex+en*en;if(d<bd){bd=d;r=[lerp(a.s,b.s,t),ex*dn-en*dx>0?Math.sqrt(d):-Math.sqrt(d),lerp(a[2],b[2],t),lerp(a[3],b[3],t)]}}return r};
 // distance from the centre line to an edge, along the cross line at centre point c
 const edge=(P,c,s)=>{let best=null;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],nx=c[5]*s,nn=-c[4]*s,ex=b[0]-a[0],en=b[1]-a[1],D_=nx*en-nn*ex;if(Math.abs(D_)<1e-6)continue;const u=((a[0]-c[0])*en-(a[1]-c[1])*ex)/D_,v=((a[0]-c[0])*nn-(a[1]-c[1])*nx)/D_;if(u>3&&v>=-1e-6&&v<=1+1e-6&&(best===null||u<best))best=u}return best};
 // North End Road leaves on the east side: no kerb across its mouth
 const mouth=(x,n)=>{const dx=38.7,dn=-24.9,L=46.02,u=((x+14.2)*dx+(n-745.8)*dn)/L,v=(-(x+14.2)*dn+(n-745.8)*dx)/L;return u>-9&&Math.abs(v)<4.1},
  // surface to stand or ride on: a kerb's height more on the pavements, dropped at the crossing
  drop=(x,n)=>{const u=(x-17.3)*.47+(n-803.1)*.883,v=(x-17.3)*.883-(n-803.1)*.47;return Math.abs(v)<9?sst(1.5,2.4,Math.abs(u)):1},
  top=(x,n)=>{const h=y(x,n),[,o,w,e]=at(x,n),k=o>0?o-e:-o-w;return k<-.1||o>0&&mouth(x,n)?h:h+.13*sst(-.1,.1,k)*drop(x,n)};
 return{E,W,RE,C,y,top,at,edge,mouth,drop,o:[...E,...W.slice().reverse()].map(p=>new THREE.Vector2(...p))}})();
// the mapped paths beside this road are a metre or two out: keep them on their pavement, clear of kerb and parapet; the road's own height goes to the traffic
{const o=BRDG.o,push=(P,k)=>{for(let i=0;i<P.length;i+=k){const x=P[i],n=P[i+1];if(n<765||n>851||x<-14||x>44)continue;const[s,off,w,e]=BRDG.at(x,n);if(Math.abs(off)>12||Math.abs(off)<4)continue;const c=BRDG.C.reduce((a,b)=>Math.abs(b.s-s)<Math.abs(a.s-s)?b:a),g=off>0?1:-1,far=BRDG.edge(g>0?BRDG.E:BRDG.W,c,g);if(!far)continue;const q=clamp(Math.abs(off),(g>0?e:w)+.95,far-.75),m=(q-Math.abs(off))*g;P[i]=x+c[5]*m;P[i+1]=n-c[4]*m}};
 for(const l of[...D.lines,...D.ribs])if(l.c==='footway'){push(l.p,2);if(l.r)push(l.r,3)}
 for(const r of D.ribs)if(r.c==='primary'||r.c==='footway')for(let i=0;i<r.r.length;i+=3)if(inPoly(o,r.r[i],r.r[i+1]))r.r[i+2]=(r.c==='primary'?BRDG.y:BRDG.top)(r.r[i],r.r[i+1])-.06}
