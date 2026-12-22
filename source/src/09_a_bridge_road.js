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
 // North End Road leaves on the east side (NER below): no kerb across its mouth
 const mouth=(x,n)=>NER.kerb(x,n)<0,
  // surface to stand or ride on: a kerb's height more on the pavements, dropped at the crossing
  drop=(x,n)=>{const u=(x-17.3)*.47+(n-803.1)*.883,v=(x-17.3)*.883-(n-803.1)*.47;return Math.abs(v)<9?sst(1.5,2.4,Math.abs(u)):1},
  top=(x,n)=>{const h=y(x,n),[,o,w,e]=at(x,n),k=o>0?Math.min(o-e,NER.kerb(x,n)):-o-w;return k<-.1?h:h+.13*sst(-.1,.1,k)*drop(x,n)*NER.drop(x,n)+NER.isl(x,n)};
 return{E,W,RE,C,y,top,at,edge,mouth,drop,o:[...E,...W.slice().reverse()].map(p=>new THREE.Vector2(...p))}})();
/* North End Road, joined to Bridge Road in 2021: from the level junction steadily down to the old street, two lanes, a pavement on either side.
   u: metres along it from the mapped junction, v: metres to its left (north-east). Kerbs at 3.75, backs of the pavements at 5.95; the corners are rounded into Bridge Road's kerb */
const NER=(()=>{const X0=-14.2,N0=745.8,dx=.841,dn=-.541,HW=3.75,FW=5.95,U1=58,R=5,E=BRDG.E;
 const uv=(x,n)=>[(x-X0)*dx+(n-N0)*dn,-(x-X0)*dn+(n-N0)*dx],xy=(u,v)=>[X0+dx*u-dn*v,N0+dn*u+dx*v];
 // where the bridge's edge crosses the line v
 const ue=v=>{for(let i=4;i<7;i++){const a=uv(...E[i-1]),b=uv(...E[i]);if(v>=a[1]&&v<=b[1])return lerp(a[0],b[0],(v-a[1])/(b[1]-a[1]))}return v<0?3.3:4.5};
 // level at the mouth, a short round-over, then 1 in 10.5, as the survey of the old street's height asks; it settles on the street's own ground
 const P=u=>{const t=Math.max(0,u-5);return 7.24-(t<6?.095*t*t/12:.095*(t-3))},
  y=(x,n)=>{const[u,v]=uv(x,n),e=ue(v);if(u<=e)return BRDG.y(x,n);const g=hT(x,n)+.03-.1*sst(U1-1.6,U1,u),p=Math.max(P(u),hT(...xy(u,0))+.03);return lerp(lerp(BRDG.y(x,n),p,sst(e,20,u)),g,sst(47,U1,u))};
 // Bridge Road's east kerb here, near enough a straight line: a point on it and the direction, both in u and v; then the two rounded corners
 const C=BRDG.C,near=(x,n)=>{const s=BRDG.at(x,n)[0];let i=1;while(i<C.length-1&&C[i].s<s)i++;const a=C[i-1],b=C[i],t=(s-a.s)/(b.s-a.s),c=[0,1,2,3,4,5].map(k=>lerp(a[k],b[k],t));return[[c[0]+c[5]*c[3],c[1]-c[4]*c[3]],[c[4],c[5]]]},[k0,kd]=near(...xy(-3,0)),K0=uv(...k0),KD=[kd[0]*dx+kd[1]*dn,-kd[0]*dn+kd[1]*dx];
 const corner=g=>{/* centre at R from both kerbs */const v=g*(HW+R),off=[KD[1],-KD[0]],u=K0[0]+(R-(v-K0[1])*off[1])/off[0],c=[u,v],T1=[u-off[0]*R,v-off[1]*R],T2=[u,g*HW];let a0=Math.atan2(T1[1]-v,T1[0]-u),a1=Math.atan2(T2[1]-v,T2[0]-u);while(a1-a0>Math.PI)a1-=2*Math.PI;while(a1-a0<-Math.PI)a1+=2*Math.PI;return{c,T1,T2,arc:Array.from({length:9},(_,i)=>{const a=lerp(a0,a1,i/8);return[u+Math.cos(a)*R,v+Math.sin(a)*R]})}},A=[corner(-1),corner(1)];
 // metres from the kerb, negative on the road (for points east of Bridge Road's kerb)
 const kerb=(x,n)=>{const[u,v]=uv(x,n);if(u<-9||u>U1||Math.abs(v)>16)return 9;const k=Math.abs(v)-HW,q=A[v>0?1:0],a=q.T1[0]-q.c[0],b=q.T1[1]-q.c[1],c=q.T2[0]-q.c[0],d=q.T2[1]-q.c[1],D_=a*d-b*c,p=u-q.c[0],w=v-q.c[1],s=(p*d-w*c)/D_,t=(a*w-b*p)/D_;return s>0&&t>0?R-Math.hypot(p,w):k},
  // the signal crossing over the mouth: kerbs dropped
  XU=7.2,drop=(x,n)=>{const[u,v]=uv(x,n);if(u<3&&v<-6){const[s,o]=BRDG.at(x,n);return o>0?sst(1.4,2.3,Math.abs(s-NER.sX)):1}return Math.abs(v)<7?sst(1.4,2.3,Math.abs(u-XU))*(1-sst(U1-3,U1,u)):1},
  top=(x,n)=>{const h=y(x,n),k=kerb(x,n);return k<-.1?h:h+.13*sst(-.1,.1,k)*drop(x,n)};
 // the crossing of Bridge Road south of the mouth, and the two refuges beside it in the middle of the road: [metres along Bridge Road, half length], half a metre and a bit either side
 const sN=BRDG.at(...xy(...A[1].T1))[0]+.4,sS=BRDG.at(...xy(...A[0].T1))[0]-.4,sX=sS-2.7,ISL=[[sX-4.7,3.2],[sX+2.75,1.25]],IW=.72,
  isl=(x,n)=>{if(x>-14||x<-45||n>768||n<728)return 0;const[s,o]=BRDG.at(x,n);if(Math.abs(o)>IW)return 0;for(const[c,h]of ISL)if(Math.abs(s-c)<h)return .12;return 0};
 // the corner by the steps: the pavement's back runs into the raised path there
 const S0=[-12.75,737.8],o=[E[4],E[5],xy(ue(FW),FW),xy(U1,FW),xy(U1,-FW),S0].map(p=>new THREE.Vector2(...p));
 return{uv,xy,ue,y,top,kerb,drop,A,HW,FW,U1,XU,S0,o,sN,sS,sX,ISL,IW,isl,in:(x,n)=>x>-16&&x<42&&n>700&&n<752&&inPoly(o,x,n)}})();
// the drawn slope of the mapped line gives way to this one: same record, the true heights, nothing drawn from it (09i_c draws). The raised path starts at the corner, down five steps
for(const r of D.ribs){if(r.nm==='North End Road'){r.own=1;r.pw=2.2;if(r.solid){const q=[];for(let u=0;u<=NER.U1;u+=2){const e=NER.xy(u,0);q.push(...e,NER.y(...e)-.06)}r.r=q;r.w=7.5}}
 else if(r.c==='footway'&&Math.abs(r.r[0]+14)<.2&&Math.abs(r.r[1]-748)<.3){const q=r.r.slice(9),t=NER.top(-14,738)-.16;q[2]=6.12;for(let i=5;i<q.length&&q[i-2]>723.5;i+=3)q[i]=Math.min(q[i],6.12-(q[2-2+1]-q[i-1])*.022);r.r=[-14,738.05,t,-14,737.75,t,-13.88,736.1,t-.8,...q];r.p=r.r.filter((_,i)=>i%3<2);r.st=1}}
// the mapped paths beside this road are a metre or two out: keep them on their pavement, clear of kerb and parapet; the road's own height goes to the traffic
{const o=BRDG.o,push=(P,k)=>{for(let i=0;i<P.length;i+=k){const x=P[i],n=P[i+1];if(n<765||n>851||x<-14||x>44)continue;const[s,off,w,e]=BRDG.at(x,n);if(Math.abs(off)>12||Math.abs(off)<4)continue;const c=BRDG.C.reduce((a,b)=>Math.abs(b.s-s)<Math.abs(a.s-s)?b:a),g=off>0?1:-1,far=BRDG.edge(g>0?BRDG.E:BRDG.W,c,g);if(!far)continue;const q=clamp(Math.abs(off),(g>0?e:w)+.95,far-.75),m=(q-Math.abs(off))*g;P[i]=x+c[5]*m;P[i+1]=n-c[4]*m}};
 for(const l of[...D.lines,...D.ribs])if(l.c==='footway'){push(l.p,2);if(l.r)push(l.r,3)}
 for(const r of D.ribs)if(r.c==='primary'||r.c==='footway')for(let i=0;i<r.r.length;i+=3)if(inPoly(o,r.r[i],r.r[i+1]))r.r[i+2]=(r.c==='primary'?BRDG.y:BRDG.top)(r.r[i],r.r[i+1])-.06}
