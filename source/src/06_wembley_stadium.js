/* ---------- Wembley Stadium ---------- */
await tick('Building the stadium and its arch…');
const POD=20.8,PIT=14.4,rad=a=>a*Math.PI/180;
const podO=pts(D.podium[0].p),circ=(cx,cn,r,N=120)=>Array.from({length:N},(_,i)=>new THREE.Vector2(cx+Math.cos(i/N*6.28319)*r,cn+Math.sin(i/N*6.28319)*r));
const decks=[]; // walkable: {o, y(x,n)}
const DK=new Soup(),wc=K('#ffffff');
if(THREE.ShapeUtils.isClockWise(podO))podO.reverse();
const wa=K('#8d8d8c')/* up here it is asphalt */;DK.poly(podO,[circ(0,10,137)],POD,wa);decks.push({o:podO,y:()=>POD});
/* The terrace over the north entrance: a deck at the height of the podium, from the bowl out to the inner edges of the two ramps, 26 m in front of the bowl on the axis (laser survey of the Environment Agency, OGL v3;
   the same line in OpenStreetMap). The ramps climb along it from the plaza and come out on it at their upper ends. Two openings against the bowl let daylight down to the street below.
   It goes on round the east and west sides of the bowl; here it ends with the ramp in the west, and in the east 11 m past the head of the ramp, over its full width (survey), or one would have to turn through a gap of 5 m */
const /* the ramps are spirals: seen from a point 80 m north and 30 or 35 m aside they climb evenly with the angle, 13.7 to 20.8 m, 17.0 m at the head of the Spanish Steps (laser survey, within .1 m; the last stretch a little steeper than measured, to come out level with the terrace) */
 rampY=(x,n)=>{const w=x<-5,a=Math.atan2(w?-35-x:x-30,n-80)*57.2958,T=w?[-6.2,13.7,1,14.33,19,15.77,39,17.11,59,18.5,79.2,20.7,82,POD]:[-8.2,13.7,1,14.45,55,18.9,70.5,20.7,72,POD];let i=2;while(i<T.length-2&&a>T[i])i+=2;return lerp(T[i-1],T[i+1],clamp((a-T[i-2])/(T[i]-T[i-2]),0,1))},
 GATE=[-19.9,12.1,186]/* the ribbon: its two ends, and the line of its face. Its middle is the statue's (3a, 4c) */,HALL=[-19.5,11.8,178,185.7]/* west, east, doors, edge of the terrace over it */,MOORE=[-4,171]/* the statue, on the terrace */,
 SIDES=[],/* walls that stand on one level only, [ax,an,bx,bn,foot,top], solid to the right of a to b: 20_navigation.js */
 alongX=(L,x)=>{for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i];if((a.x-x)*(b.x-x)<=0&&a.x!==b.x)return lerp(a.y,b.y,(x-a.x)/(b.x-a.x))}},
 [TER,TERS,TERN]=(()=>{const V=(x,n)=>new THREE.Vector2(x,n),R=i=>pts(D.decks.find(d=>d.i===i).p),S=podO.filter(p=>p.y>80.9&&p.x>-124.5&&p.x<121.5).sort((a,b)=>a.x-b.x),e=R(12942438).slice(12),w=R(12942437).slice(0,13),o=[],
   /* where a ramp has come up to within a kerb's height of the deck, the way on to it begins */cut=(L,x)=>{const i=L.findIndex((p,i)=>i&&(L[i-1].x-x)*(p.x-x)<0);L.splice(i,0,V(x,alongX(L,x)))},N=[[-33,-13],[7,28]];cut(e,135.6);cut(w,-133.1);
   for(const p of S){while(N.length&&p.x>N[0][0]){const[a,b]=N.shift();o.push(V(a,alongX(S,a)),V(a,167),V(b,167),V(b,alongX(S,b)))}const q=o.at(-1);if(!q||p.x>q.x)o.push(p)}
   return[[...o,V(157,109.5),...R(12942438).slice(10,12),...e,V(12.12,HALL[3]),V(HALL[1],HALL[3]),V(HALL[0],HALL[3]),V(-22.7,HALL[3]),...w],S,[...w].reverse().concat([...e].reverse())]})(),
 onTer=(x,n)=>TER.some((p,i)=>{const q=TER[(i+1)%TER.length],a=q.x-p.x,b=q.y-p.y,t=clamp(((x-p.x)*a+(n-p.y)*b)/(a*a+b*b),0,1);return Math.hypot(x-p.x-a*t,n-p.y-b*t)<.3});
/* the map has footpaths of its own on the two ramps, with railings: the ramp is the way, so they lie well under it, and under the head of the Spanish Steps */for(const r of D.ribs)if(/^(pedestrian|footway)$/.test(r.c)&&r.r.every((v,i,a)=>i%3||a[i+2]>13.5&&a[i+1]>90&&a[i+1]<200&&Math.abs(v)<150))for(let i=0;i<r.r.length;i+=3)r.r[i+2]=Math.min(r.r[i+2],rampY(r.r[i],r.r[i+1])-2.4);
{const st={...S(6,'#b5b1a8',7,5.2,0,.9),x:1,seed:.2},W=(p,q,y0,y1)=>F.wall(p.x,p.y,q.x,q.y,y0,y1,st),/* coursed rough blocks (wk 9: 44 by 20 cm), under a smooth band as high as the ribbon (3a, 4c) */bl={...S(0,'#b3a793',7,5.2,0,.9),x:0,seed:.2,wk:9},WB=(p,q,y0,y1)=>{const m=POD-1.4;if(y0>m-.3)return W(p,q,y0,y1);F.wall(p.x,p.y,q.x,q.y,y0,m,bl);F.wall(p.x,p.y,q.x,q.y,m,y1,{...st,c:K('#bdb6a8'),c2:K('#bdb6a8')})},rail=(p,q)=>{const L=p.distanceTo(q),T=t=>[lerp(p.x,q.x,t/L),lerp(p.y,q.y,t/L)];for(const[h,r]of[[.80,.018],[.98,.018],[1.18,.04]])tube(v(p.x,POD+h,p.y),v(q.x,POD+h,q.y),r);for(let t=0;t<L;t+=2.4)tube(v(T(t)[0],POD+.5,T(t)[1]),v(T(t)[0],POD+1.18,T(t)[1]),.025)},
  ter=p=>TERS.includes(p);
 for(let i=0;i<podO.length;i++){const p=podO[i],q=podO[(i+1)%podO.length];W(p,q,Math.min(hT(p.x,p.y),hT(q.x,q.y))-1,POD);if(ter(p)&&ter(q))continue;tube(v(p.x,POD+1.1,p.y),v(q.x,POD+1.1,q.y),.05);tube(v(p.x,POD+.6,p.y),v(q.x,POD+.6,q.y),.025)}
 DK.poly(TER,[],POD,wa);DK.poly(TER,[],POD-1.2,K('#8a867e'),false);decks.push({o:TER,y:()=>POD/* no s: the street runs on underneath, and the hall stands under it */});
 /* the inner line of the parapet, 32 cm in, corners and all */const cp=K('#ffffff'),IN=TER.map((p,i)=>{const N=TER.length,u=(a,b)=>{const l=a.distanceTo(b);return[(a.y-b.y)/l,(b.x-a.x)/l]},a=u(TER[(i+N-1)%N],p),b=u(p,TER[(i+1)%N]),k=.32/(1+a[0]*b[0]+a[1]*b[1]);return[p.x+(a[0]+b[0])*k,0,-p.y-(a[1]+b[1])*k]}),Q=(i,y)=>{const[x,,z]=IN[i%TER.length];return[x,y,z]};
 for(let i=0;i<TER.length;i++){const p=TER[i],q=TER[(i+1)%TER.length],ps=p.y<alongX(TERS,p.x)+.05,qs=q.y<alongX(TERS,q.x)+.05,L=p.distanceTo(q);if(ps&&qs)continue;const ux=(q.x-p.x)/L,un=(q.y-p.y)/L,P=(p,d,y)=>[p.x-un*d,y,-(p.y+ux*d)],ry=Math.min(rampY(p.x,p.y),rampY(q.x,q.y)),well=ps||qs||p.y===167&&q.y===167,end=ps!==qs&&Math.abs(p.x)>100,past=!well&&Math.max(p.x,q.x)>156;
  if(!well&&!past&&ry>POD-.18){DK.quad(P(p,0,ry-.4),P(q,0,ry-.4),P(q,0,POD),P(p,0,POD),cp);continue}
  const hall=p.x===HALL[1]&&q.x===HALL[0],foot=hall?POD-1.2:end?POD-1.2:past?Math.min(hT(p.x,p.y),hT(q.x,q.y))-.5:well?ST1-1.4:ry-.4;(hall||end||well?W:WB)(p,q,foot,POD+.5);
  DK.quad(Q(i,POD),Q(i,POD+.5),Q(i+1,POD+.5),Q(i+1,POD),cp);DK.quad(P(p,0,POD+.5),P(q,0,POD+.5),Q(i+1,POD+.5),Q(i,POD+.5),cp);rail(p,q);
  for(let t=0;t<=L;t+=.7)PLOB.push([p.x+ux*t-un*.16,p.y+un*t+ux*.16,.3,undefined,0,POD]);if(!hall)SIDES.push([p.x,p.y,q.x,q.y,well?foot:ry-1,POD-.15])}
 // against the bowl the openings have a rail as well
 for(const[a,b]of[[-33,-13],[7,28]]){const L=[a,...TERS.map(p=>p.x).filter(x=>x>a&&x<b),b].map(x=>new THREE.Vector2(x,alongX(TERS,x)));for(let i=1;i<L.length;i++)rail(L[i-1],L[i])}
 // the hall under it: side walls; what is in it: 12b_street_kit.js
 const[x0,x1,nb,nf]=HALL,V=(x,n)=>new THREE.Vector2(x,n);for(const[a,b]of[[V(x0,nb),V(x0,nf)],[V(x1,nf),V(x1,nb)]]){F.wall(a.x,a.y,b.x,b.y,ST1-.02,POD-1.2,bl);SIDES.push([a.x,a.y,b.x,b.y,ST1-.6,POD-1.4])}SIDES.push([x1,nb,x0,nb,ST1-.6,POD-1.4]);
 /* and from outside, seen from the street under the terrace */for(const[a,b]of[[V(-23.45,184),V(-23.45,167)],[V(13.1,167),V(13.1,187.6)]]){W(a,b,ST1-1.4,POD-1.2);SIDES.push([a.x,a.y,b.x,b.y,ST1-1.4,POD-1.2])}}
// outer glazing. The entrance bay is set back between glass ends: 64 m wide and centred on the axis of the Olympic Steps (measured in p007 and p026)
const BA=Math.PI/2+6/144,BAY=.224,BM=.2185;
/* the bowl's curtain wall, all in one: dark blue-green panes in a thin grid, floors and galleries dimly behind them, the town mirrored in front - and the big screens, which hang
   INSIDE the building: the grid runs across them and the reflections lie over them. LEDG is filled in by 07 (pictures) and 18 (brightness).
   aU = metres along the wall (to the right as you face it), height, kind: 0 the outer wall, 1 doors and ground floor, 2 the terrace floor over the bay, 3 the main wall over the entrance */
const LEDG={uLF:{value:null},uLA:{value:null},uLC:{value:new C(0,0,0)}};
let GLASSY=null;const GLASSYU={uFg:{value:[0,1,2,3].map(()=>new THREE.Vector4())},uCo:{value:Array.from({length:12},()=>new V3())},uWa:{value:new THREE.Vector4()},uWl:{value:1}};
const GZ={p:[],n:[],u:[],wall(ax,an,bx,bn,y0,y1,u0,u1,k=0){const L=Math.hypot(bx-ax,bn-an),N=[(bn-an)/L,0,(bx-ax)/L],q=[[ax,an,y0,u0],[bx,bn,y0,u1],[bx,bn,y1,u1],[ax,an,y1,u0]];for(const i of[0,1,2,0,2,3]){const[x,n,y,u]=q[i];this.p.push(x,y,-n);this.n.push(...N);this.u.push(u,y,k)}}};
{const at=(r,a)=>[Math.cos(a)*r,10+Math.sin(a)*r],a0=BA+BAY,a1=BA-BAY+6.28319,N=156;
 for(let i=0;i<N;i++){const a=lerp(a0,a1,i/N),b=lerp(a0,a1,(i+1)/N),p=at(144,a),q=at(144,b),w=a>4.6?6.28319:0;if(Math.sin(a)>.2)GZ.wall(...p,...q,PIT-2,47,(a-w)*144,(b-w)*144);else F.wall(...p,...q,PIT-2,47,{...S(2,'#aeb3b4',2.4,4.4,i%5?.9:.0,.8),seed:.6},-(POD-PIT)-2,30)}
 for(let i=0;i<14;i++){const f=(h,r,y0,y1,k,o)=>{const a=lerp(BA-h,BA+h,i/14),b=lerp(BA-h,BA+h,(i+1)/14);GZ.wall(...at(r,a),...at(r,b),y0,y1,(a-o)*r,(b-o)*r,k)};f(BAY,130.5,POD,31.7,1,0);f(BAY,139,44,47,2,0);f(BM,140.4,34.6,43.5,3,BA-BM)}
 // the glass ends of the bay, and the sides of the deep part under the main wall
 for(const s of[-1,1]){const a=BA-s*BAY;for(const[r0,r1,y0,y1]of[[144.1,138.8,POD-6,47],[139,130.4,POD,31.7]]){const p=at(r0,a),q=at(r1,a),L=r0-r1;s>0?GZ.wall(...p,...q,y0,y1,0,L,1.4):GZ.wall(...q,...p,y0,y1,0,L,1.4)}}
 // the glazed frontage at street level under the podium
 {let u=0;for(let i=0;i<podO.length;i++){const p=podO[i],q=podO[(i+1)%podO.length];if(p.y<118||q.y<118||Math.abs(p.x)>76||Math.abs(q.x)>76)continue;const L=Math.hypot(q.x-p.x,q.y-p.y),nx=(q.y-p.y)/L*.22,nn=-(q.x-p.x)/L*.22;GZ.wall(p.x+nx,p.y+nn,q.x+nx,q.y+nn,Math.min(hT(p.x,p.y),hT(q.x,q.y))+.1,13.0,u,u+L,1);u+=L}}
 const g=GZ.geo=new THREE.BufferGeometry();
 const gm=M(0xffffff,.4,0,{side:2});
 /* One program for four things that read the same numbers at their corners: 0 this glass, 1 the plain stands seen from outside, 2 the Shadow Wall and 3 the ceiling above it (12d_royal_route.js).
    The glass is in the first picture, so its program is there before anybody rides; the other three each made the card stop in the middle of the ride on a first visit. */
 /* what the steps in the text below are, in their order (notes inside a shader text would travel to every visitor):
    one slide after another off a sheet of n columns by m rows, wiped sideways; the lamps show when you stand close
    no two panes hang quite alike, so the picture in them breaks from one to the next. By day they throw back nearly a third of the sky, higher ones more; the rooms behind stay dark
    what the glass mirrors: the sky and the blocks along Olympic Way, at the angles and roof heights of the survey
    behind the glass: slab edges, columns, gallery lights; after dark rooms of unequal brightness, two rows of small lamps under each ceiling, people on the floors (4c), in knots with gaps between, of different height, some leaning
    the terrace floor: small lamps in its ceiling
    the screens, a stride behind the panes. By day they pale from 200 to 330 m away and seen steeply from beneath: thinner letters, less colour from afar, the house showing through
    the coloured band under the outer wall tells the green from the yellow entrances (p007, p011, p026); beneath it the wall is set back in the shade
 */
 GLASSY=(m,k)=>{m.userData.k='bowlglass';m.userData.u={...LEDG,...GLASSYU,uRk:{value:k}};return patch(m,'attribute vec3 aU;varying vec3 vU,vW,vNw;','vU=aU;vW=transformed;vNw=normal;','varying vec3 vU,vW,vNw;uniform sampler2D uLF,uLA;uniform vec3 uLC;'+LMG+SILF+`uniform float uMatch,uRk,uWl;uniform vec4 uFg[4],uWa;uniform vec3 uCo[12];
 // Project the city onto the curtain wall. These are oriented bounds fitted
 // to the surveyed footprints on the north side of the bowl. A ray needs
 // just one side of Olympic Way. Rotating p and d into the building's frame
 // gives the first wall struck, distance along it, and height under its roof.
 void block_(vec3 p,vec3 d,vec4 box,vec2 east,float roof,inout vec4 hit){
  mat2 axes=mat2(east.x,-east.y,east.y,east.x);
  vec2 q=axes*(p.xz-box.xy),v=axes*d.xz;
  vec2 iv=1./(v+mix(vec2(-1e-6),vec2(1e-6),step(vec2(0.),v)));
  vec2 w=-q*iv,h=abs(iv)*box.zw,a=w-h,b=w+h;
  float t=max(a.x,a.y),below=roof-p.y-d.y*t;
  if(t>0.&&t<hit.x&&t<min(b.x,b.y)&&below>-.54){
   bool eastSide=a.x>a.y;
   vec2 n=eastSide?-sign(v.x)*east:-sign(v.y)*vec2(-east.y,east.x);
   float u=eastSide?q.y+v.y*t:q.x+v.x*t;
   hit=vec4(t,u,below,max(0.,dot(n,uSunD.xz*vec2(1.,-1.))));
  }
 }
 vec3 town_(vec3 d,vec3 sky,float px,float bd){
  vec3 p=vW*vec3(1.,1.,-1.);
  d.z=-d.z;
  vec4 hit=vec4(241.,0.,0.,0.);
  if(d.y<.55){
   if(p.x+d.x*94.>0.){
    // Madison West and East, Lexington and Bowery. The upper part of
    // the Robinson rises behind them, across the end of the sightline.
    block_(p,d,vec4(47.30,247.25,9.70,27.17),vec2(.9998,.0221),56.7,hit);
    block_(p,d,vec4(88.68,219.11,9.01,34.10),vec2(.8933,-.4494),46.3,hit);
    block_(p,d,vec4(122.25,192.60,8.96,28.03),vec2(.8329,-.5535),46.,hit);
    block_(p,d,vec4(150.79,163.11,9.31,21.02),vec2(.7564,-.6541),46.8,hit);
    block_(p,d,vec4(204.63,100.08,8.56,19.83),vec2(.9727,.232),65.7,hit);
   }else{
    // Two quite different roof heights at Alameda, then Beton and The Hive.
    block_(p,d,vec4(-58.99,244.90,8.94,25.08),vec2(.9997,.0259),53.6,hit);
    block_(p,d,vec4(-89.09,212.90,18.22,33.74),vec2(.7885,-.6151),39.5,hit);
    block_(p,d,vec4(-137.69,149.70,16.34,22.67),vec2(.799,-.6013),47.,hit);
    block_(p,d,vec4(-173.65,99.84,18.76,23.11),vec2(.8022,-.597),46.8,hit);
   }
  }
  // Accounts for the podium at the base, and the skyline running down
  // towards Wembley Park station. Its colour remains through the haze.
  float horizon=1.-smoothstep(-.12,.045,d.y+(p.y-25.)*.006);
  vec3 back=mix(sky,(uAmb*.13+uSunC*.023)*vec3(.91,.94,1.),horizon*.88);
  if(hit.x>240.)return back;
  float t=hit.x,top=p.y+hit.z+t*d.y;
  float spread=px*(1.+t*(.012+1./max(bd,4.))),f=min(1.3,.09+spread*.47);
  float roof=smoothstep(-f,f,hit.z);
  float band=.5+.5*smoothstep(43.,52.,top);
  vec2 tile=vec2(hit.y/3.12,(hit.z-.81)/(2.95-.12*band));
  vec2 whole=floor(tile),g=abs(fract(tile)-.5);
  float r=h21(whole),bl=h21(vec2(whole.x,9.)),af=min(.53,f*.32);
  float glass=1.-smoothstep(-af,af,max(g.x-.324,g.y-.364));
  float balcony=step(.68,bl);
  float slot=mix(glass,.48,smoothstep(.16,.44,af));
  // Deep balcony stacks read as one dark strip even when the individual
  // window bays no longer resolve. Their white slab edges pick up the sun.
  vec3 face=mix(vec3(.17,.143,.132),vec3(.52,.425,.32),smoothstep(38.,54.,top));
  vec3 light=face*(uAmb*.43+uSunC*(.18*hit.w))*(.84+.2*bl);
  light*=1.-.57*balcony*mix(1.,smoothstep(-af,af,.397-g.y),(1.-smoothstep(.1,.48,af)));
  vec3 pane=uAmb*vec3(.115,.157,.198)*(.33+.65*r)+uSunC*.009;
  pane+=uNight*step(.69,r)*vec3(.39,.246,.138);
  vec3 col=mix(light,pane,slot*.82);
  col=mix(col,sky,.054+t*.00029);
  return mix(back,col,roof);
 }
 vec3 below_(vec3 p){vec3 v=normalize(p-cameraPosition),r=vec3(v.x,-abs(v.y),v.z);float hl=max(length(r.xz),.05);vec2 h=r.xz/hl;float s=r.y/hl,g=0.;
 for(int i=0;i<12;i++){if(uCo[i].z<.5)break;vec2 d=uCo[i].xy-p.xz;float L=dot(d,h);if(L<.1)continue;float e=d.x*h.y-d.y*h.x,w=.30+.035*L,y=p.y+s*L;g+=exp(-e*e/(w*w))*exp(-pow((y-12.7)/1.5,2.))*(.35+.65*fbm(vec2(float(i)*7.+uTime*.05,3.)));}
 vec2 a=uWa.xy,b=uWa.zw,d=b-a;float dt=h.x*d.y-h.y*d.x;if(abs(dt)>.01){vec2 q=a-p.xz;float L=(q.x*d.y-q.y*d.x)/dt,t=(q.x*h.y-q.y*h.x)/dt;if(L>0.&&t>0.&&t<1.){float y=p.y+s*L,u=(1.-t)*uWl;g+=1.1*exp(-pow((y-12.5)/1.4,2.))*smoothstep(.42,.62,fbm(vec2(u*.62+uTime*.063,1.1-uTime*.0405)));}}
 return vec3(1.,.62,.27)*g;}
 float cap_(vec2 p,vec2 a,vec2 b,float r){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
 float fig_(vec2 p,float ph){float s=sin(ph)*.16;return min(min(length((p-vec2(0.,1.60))*vec2(1.12,1.))-.115,cap_(p,vec2(0.,1.34),vec2(0.,.92),.175)),min(min(cap_(p,vec2(-.05,.86),vec2(-.07-s,.06),.075),cap_(p,vec2(.05,.86),vec2(.07+s,.06),.075)),min(cap_(p,vec2(-.18,1.36),vec2(-.25+s*.8,.88),.05),cap_(p,vec2(.18,1.36),vec2(.25-s*.8,.88),.05))));}
 vec3 slide(sampler2D t,vec2 cr,vec2 uv,vec2 px){float n=cr.x*cr.y*.5,T=uTime/11.+.35,s0=floor(T),w=step(uv.x+sin(uv.y*9.)*.012,smoothstep(.93,1.,fract(T))*1.05-.02),c=mod(s0+w,n)+step(.5,uMatch)*n;vec2 dx=dFdx(uv)/cr,dy=dFdy(uv)/cr;
 vec3 o=textureGrad(t,(vec2(mod(c,cr.x),cr.y-1.-floor(c/cr.x))+clamp(uv,.004,.996))/cr,dx,dy).rgb;vec2 q=uv*px;float f=max(length(dFdx(q)),length(dFdy(q)));return o*mix(1.,(1.-smoothstep(.20,.52,length(fract(q)-.5)))*2.1+.03,clamp(1.35-f*2.6,0.,1.));}`,{'color_fragment':`#include <color_fragment>
 float gvis=1.,gz=0.,lit=0.;vec3 gcol=vec3(0.);
 if(uRk>1.5){if(uRk>2.5)diffuseColor.rgb*=vU.x*(.9+.2*vn(vec2(vW.x*3.,vW.z*40.)));else{
 float pr=vU.y/.048,rw=floor(pr),fy=(fract(pr)-.5)*.048;float hw=vn(vec2(rw*7.31+3.,rw*1.7));float cu=(vU.x+hw*3.7)/.205,ci=floor(cu),fu=fract(cu),sp_=.34+.32*vn(vec2(ci*5.3+rw*2.1,rw*9.7));
 float a0=fu<sp_?0.:sp_,a1=fu<sp_?sp_:1.,hl=(a1-a0)*.5*.205-.012,mx_=(fu-(a0+a1)*.5)*.205;float ds=length(vec2(max(abs(mx_)-hl+.0105,0.),fy))-.0105;
 float px=max(fwidth(vU.x),fwidth(vU.y)),band=step(.20,vU.y)*step(vU.y,vU.x<30.?2.02:1.62),sm=1.-smoothstep(-px*.6,px*.6,ds),slot=mix(sm,.36,smoothstep(.016,.045,px))*band;
 vec2 q=vec2((floor(vU.x/.033)+.5)*.033,(rw+.5)*.048);float tt=uTime*.09,fld=fbm(q*vec2(.62,.75)+vec2(tt*.7+floor(q.x/40.)*3.1,-tt*.45));lit=smoothstep(.535,.56,fld+.05*vn(q*19.));
 if(q.x<30.)for(int i=0;i<4;i++){vec4 g_=uFg[i];if(g_.z<=0.)continue;vec2 p=vec2(q.x-g_.x,q.y-.02)/g_.y;float d=fig_(p,g_.w),halo=smoothstep(1.55,.9,length((p-vec2(0.,1.))*vec2(1.,.72))+.35*vn(q*3.+uTime*.3));if(mod(float(i),2.)<.5)lit=mix(lit,mix(lit*smoothstep(.05,.5,d),1.,step(d,0.)),g_.z);else lit=mix(lit,max(lit,halo)*step(.0,d),g_.z);}
 float bead=mix(1.,.72+.5*cos(vU.x/.033*6.2832)*.5+.14,smoothstep(.012,.003,px));lit*=slot*bead;diffuseColor.rgb*=1.-.72*slot;diffuseColor.rgb*=.92+.16*vn(vW.xy*3.);float sj=vU.x<30.?abs(fract(vU.x/1.2)-.5)*1.2:9.;diffuseColor.rgb*=1.-.6*smoothstep(.596,.5975,sj);}}
 else if(uRk>.5){vec2 c=vec2(vU.x*1.7,vU.y*1.25),i=floor(c),f=fract(c);float fd=clamp(1.-fwidth(c.y)*1.3,0.,1.);float ais=step(.94,fract(vU.x/11.4));vec3 red=vec3(.46,.02,.03)*(.8+.4*h21(i));red*=mix(.75,.35+.8*smoothstep(.1,.5,f.y),fd);
 float ab=step(.5,sin(vU.x*.0098174));vec3 kit=mix(vec3(.62,.60,.57),vec3(.55,.03,.05),step(.35,h21(i+9.))*ab);kit=mix(kit,vec3(.05,.09,.33),step(.35,h21(i+9.))*(1.-ab));kit=mix(kit,vec3(.04,.04,.05),step(.72,h21(i+3.)));vec3 fan=mix(kit,vec3(.42,.24,.16),smoothstep(.5,.75,f.y));float shp=smoothstep(.55,.4,abs(f.x-.5));fan=mix(vec3(.30,.16,.15),fan,mix(1.,shp,fd));
 fan*=.85+.3*h21(i+floor(uTime*1.5+h21(i)*7.));diffuseColor.rgb=mix(mix(red,fan,uMatch*step(.06,h21(i+31.))),vec3(.35),ais);}
 else if(vU.z>3.5){
  // The band of glazing just inside the outer truss. The ring is washed
  // in warm red on event days. Each truss bay has its own floodlight.
  float bay=vU.x/8.25,glass=vU.x*1.18,ht=vU.y;
  vec2 w=max(fwidth(vU.xy),vec2(.0001));
  float rail=abs(fract(glass)-.5);
  float joint=clamp((.03+.55*w.x-rail)/w.x,0.,min(1.,.066/w.x));
  float bar=clamp((.036+.55*w.y-abs(ht-2.4))/w.y,0.,min(1.,.082/w.y));
  float d=fract(bay)-.5,tint=h21(vec2(floor(glass),2.));
  float lamp=exp(-d*d*20.)*exp(-.78*(ht-1.76)*(ht-1.76));
  float power=uMatch*(.2+.47*uSK.w+.8*uNight)*(.07+.99*lamp);
  vec3 c=(vec3(.11,.145,.19)*(.63+.44*tint))*(uAmb+uSunC*.043);
  c+=vec3(.58,.014,.022)*power;
  gcol=mix(c,vec3(.18,.18,.175)*uAmb,max(joint,bar)*.84);
  gz=1.;
 }
 else{
 vec3 N0=normalize(vNw),Vv=normalize(cameraPosition-vW);float bd=length(cameraPosition-vW);bool k0=vU.z<.5,k2=vU.z>1.5&&vU.z<2.5,k3=vU.z>2.5;
 vec2 pn=k3?vec2(2.556,4.1):vec2(2.4,k2?3.:3.45);vec2 pc=vec2(vU.x,vU.y-(k3?35.1:k2?44.:26.3))/pn,pi=floor(pc),pf=fract(pc),fw=fwidth(pc)+1e-4;
 // 70-90 mm mullions. Integrating their visible width avoids either
 // losing the grid at distance or turning thin gaskets into black bars.
 vec2 md=min(pf,1.-pf)*pn,mw=max(fw*pn,vec2(.0001));
 vec2 rail=vec2(.036,.046),bar=clamp((rail+.54*mw-md)/mw,vec2(0.),min(vec2(1.),2.*rail/mw));
 float mu=max(bar.x,bar.y);
 float ph=h21(pi+7.),dy=1.-uNight;
 // The curtain follows the bowl. Each individual pane is flat at its
 // centre and bows slightly within its frame, breaking up the reflection.
 vec3 radial=normalize(vec3(vW.x,0.,vW.z+10.));
 vec3 baseN=normalize(mix(N0,radial,step(.98,dot(N0,radial))*.72));
 vec3 Tn=vec3(N0.z,0.,-N0.x);
 vec2 flex=pf-.5,curve=flex*(1.-3.*flex.yx*flex.yx);
 vec2 tilt=(vec2(ph,h21(pi+3.))-.5)*.006+curve*(.004+.014*h21(pi+11.));
 vec3 Ng=normalize(baseN+Tn*tilt.x+vec3(0.,tilt.y,0.));
 vec3 R=reflect(-Vv,Ng);
 float nv=clamp(dot(Vv,Ng),0.,1.);
 float Fr=(k2?.064:k3?.125:.145+.15*dy)+.61*pow(1.-nv,5.);
 vec3 ss=skyWhite(skyCol(R));
 vec3 rf=town_(R,ss,min(1.3,max(mw.x,mw.y)),bd);
 rf+=uSunC*smoothstep(.9994,.9998,dot(R,uSunD))*18.;
 rf*=mix(1.,.89+.22*h21(pi+11.),dy);
 vec3 td=vec3(dot(-Vv,Tn),-Vv.y,max(dot(Vv,N0),.08));vec2 q=vec2(vU.x,vU.y)+td.xy/td.z*3.2,fw2=fwidth(q)+1e-4;float fl=(q.y-20.8)/6.9,sl=smoothstep(.055+fw2.y/6.9,.045,abs(fract(fl)-.5)),co=smoothstep(.055+fw2.x/9.6,.045,abs(fract(q.x/9.6)-.5)),ln=smoothstep(.03+fw2.y/6.9,.0,abs(fract(fl+.07)-.5))*step(.35,fract(q.x/2.4+.2*floor(fl)));
 float upk=mix(.55,1.,smoothstep(0.,1.,fract(fl+.5)));vec3 inn=vec3(.012,.018,.022)*upk*(.7+.6*h21(vec2(floor(q.x/9.6),floor(fl))));inn=mix(inn,vec3(.085,.092,.092),sl*.8);inn=mix(inn,vec3(.11,.115,.11),co*.6*(1.-sl));vec3 bg=inn*(uAmb*1.5+uSunC*.04);bg+=vec3(1.,.93,.78)*ln*.03*dy;if(uNight>.01){float yf=fract(fl+.5)*6.9,rm=h21(vec2(floor(q.x/9.6)+.5,floor(fl+.5)+7.)),pw=q.x/1.15,pr=h21(vec2(floor(pw),floor(fl+.5)));vec2 l1=vec2((fract(q.x/1.6)-.5)*1.6,yf-6.35),l2=vec2((fract(q.x/1.25+.4)-.5)*1.25,yf-5.75);float lw=max(fw2.x,fw2.y),lk=min(1.,.03/(lw*lw+.03));
 vec3 nb=vec3(1.,.84,.56)*(.05+.21*rm*rm+.06*vn(vec2(q.x*.4,yf*.5)))*(.45+.55*yf/6.9);nb=mix(nb,vec3(.23,.20,.15),sl*.8);nb=mix(nb,vec3(.34,.30,.22)*(.5+.5*rm),co*.75*(1.-sl));float pg=vn(vec2(floor(pw)*.31,floor(fl+.5)*9.+3.)),p2=fract(pr*17.3),p3=fract(pr*41.7);vec2 fp=vec2((fract(pw)-.5)*1.15+(p2-.5)*.75,yf-.38);fp.x+=(p2-.5)*.8*max(fp.y-.95,0.)*step(.45,p3);nb*=1.-mix(.45,.9,p2)*step(mix(.95,.22,smoothstep(.45,.66,pg)),pr)*step(28.7,vU.y)*step(0.,fp.y)*sil_(fp,1.50+.36*p3,lw*.5);
 // From Olympic Way most of the outside gallery reads as dark glass.
 // Keep the point lights, a few active bays and the screens behind it.
 // The sales desks and the inner lobby are a different depth of room.
 if(k0){
  float litBay=smoothstep(.72,.99,rm);
  // Light from the two flanking displays is carried into the
  // darkened galleries by the pale ceilings just behind the glass.
  float past=abs(vU.x-${(BA*144).toFixed(2)})-57.37;
  float spill=(1.-smoothstep(1.,35.,abs(past)))*smoothstep(27.,34.,vU.y);
  float lobby=mix(.175,.33,uMatch)+.19*litBay+.085*spill*(1.-litBay);
  nb*=vec3(.72,.94,1.16)*lobby*(.78+.32*ph);
 }
 bg+=uNight*(nb+vec3(1.,.94,.80)*(smoothstep(.13+lw,.05,length(l1))*1.5+smoothstep(.10+lw,.04,length(l2))*.7)*lk*(.4+.6*rm));}if(!k3)bg=bg*mix(1.,.25+.5*ph,dy)+uAmb*.07*dy*step(.86,h21(pi+17.));
 if(k2){
  // The lit ceiling is inside the top storey. Its rows recede into
  // the building as you climb, staying level behind the bowed panes.
  float reach=(47.13-vU.y)/max(td.y,.035);
  vec2 p=(vec2(vU.x,0.)+td.xz*reach)/1.92;
  vec2 d=(fract(p)-.5)*vec2(1.92,1.92*max(.245,td.y));
  float bright=.50+.60*h21(floor(p));
  float size=min(.36,.008+.25*dot(mw,mw));
  float lamp=exp(-dot(d,d)/size)*(.035/size);
  float lit=step(.0,td.y)*(1.-smoothstep(9.,18.,reach))*(.015+.34*uMatch+.34*uSK.w+.50*uNight);
  bg+=vec3(1.,.91,.57)*lamp*bright*lit;
 }
 {vec2 sp=vec2(vU.x,vU.y)+td.xy/td.z*.9;float sa=sp.x/144.-${BA.toFixed(5)},sd=(abs(sa)-.2526)*144.;vec2 lu=k3?vec2(sp.x/${(BM*2*140.4).toFixed(2)},(sp.y-35.1)/8.2):vec2(sa>0.?sd/21.:1.-sd/21.,(sp.y-32.4)/11.);
 if((k3||k0)&&lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.){float fa=dy*smoothstep(225.,375.,bd)*(.77-.44*uSK.w),fd=max(fa,dy*smoothstep(.35,.7,-Vv.y));vec3 c=pow(k3?slide(uLF,vec2(1.,8.),lu,vec2(1536.,224.)):slide(uLA,vec2(2.,4.),lu,vec2(416.,212.))*.8,vec3(1.+.7*fd));c=mix(c,dot(c,vec3(.3,.6,.1))*vec3(.8,1.,1.05),fa*.75)*mix(1.,.45,fd);rf*=mix(.58,.43,uSK.w*dy);
  float gain=mix(mix(1.31,1.05,smoothstep(.10,.45,uSunD.y)),1.83,uSK.w);
  bg=bg*mix(mix(.45,.9,fd),.12,uNight)+c*uLC*mix(gain,1.94,uNight);}}
 gcol=(bg*vec3(.88,.98,.95)*(1.-Fr)+rf*mix(mix(vec3(.70,.93,.94),vec3(.62,.93,1.08),dy),vec3(1.),Fr*.6)*Fr)*(k0||k2||k3?1.+.22*dy:mix(mix(2.5,.40,smoothstep(45.,120.,bd)),1.,uNight));gz=1.-mu;
 if(k0&&vU.y<28.7){bool bnd=vU.y>27.5;gz*=bnd?0.:1.;gcol*=.55;diffuseColor.rgb=bnd?(vU.x<${(BA*144).toFixed(2)}?vec3(.02,.26,.11):vec3(.52,.46,.03)):vec3(.035,.04,.042);}else diffuseColor.rgb=mix(vec3(.026,.031,.033),vec3(.02),gz);}`,'roughnessmap_fragment':'float roughnessFactor=uRk<.5?.45:roughness;if(uRk>2.5)roughnessFactor*=.85+.3*vn(vec2(vW.x*7.,vW.z*55.));','aomap_fragment':'if(uRk>1.5){gvis=texture2D(uVis,gUV(vW.xz)).r;'+VIS+'reflectedLight.indirectSpecular*=uRk>2.5?.5:.85;}','emissivemap_fragment':'if(uRk>2.5)totalEmissiveRadiance+=below_(vW)*vU.x*mix(.16,.42,uNight)+diffuseColor.rgb*lampAt(vW.xz)*uNight*.4;else if(uRk>1.5)totalEmissiveRadiance+=vec3(1.,.70,.36)*lit*mix(1.5,2.3,uNight)+diffuseColor.rgb*lampAt(vW.xz)*uNight*.5;else if(uRk>.5)totalEmissiveRadiance+=diffuseColor.rgb*(uNight*.34*max(uMatch,.12)+uAmb*.10);','opaque_fragment':'if(uRk<.5)outgoingLight=mix(outgoingLight,gcol,gz);\n#include <opaque_fragment>'})};
 const m=new THREE.Mesh(g,GLASSY(gm,0));m.castShadow=m.receiveShadow=true;m.userData.x='bowlglass';scene.add(m)}
// the floor of the deep bay under the main wall: without it one looks down at the red seats along the foot of the glass
{const o=[];for(const[r0,s]of[[137.6,1],[130.2,-1]])for(let i=0;i<=16;i++){const a=BA+s*(i/8-1)*BAY;o.push(new THREE.Vector2(Math.cos(a)*r0,10+Math.sin(a)*r0))}DK.poly(o,[],POD-.012,wa)}
/* what is painted what: the steel of the roof's edge is mid grey, the raking legs and the columns of the entrance nearly white */const TINT=[],tint=(c,n0)=>{for(let i=n0;i<tubes.length;i++)TINT[i]=c};
{const n0=tubes.length;for(let k=0;k<6;k++){const a=BA+(k-2.5)*.0705;tube(v(Math.cos(a)*139,POD,10+Math.sin(a)*139),v(Math.cos(a)*139,31.7,10+Math.sin(a)*139),.36)}tint('#dcdedb',n0)}
// gutter ring, roof disc (centre offset 13 m south of ring – measured), trusses
const RC=[0,-3],RR=126,rimY=a=>62+6*Math.sin(a)**2,rp=a=>[RC[0]+Math.cos(a)*RR,RC[1]+Math.sin(a)*(Math.sin(a)>0?RR*.965:RR*1.08)];
const RS=new Soup(),rw=K('#e3e4e2'),rg=K('#cfd2d2'),rd=K('#6d7274'),re=K('#43484a'),cc=K('#a0a4a5');
/* the edge of the roof. Four dated photographs from 268, 280, 667 and 712 m north (Oct 2025, Apr 2024, Jun 2015, Apr 2024) fitted together, good to about 1.5 m in depth and half a metre in height:
   a three-boomed ring truss hangs out over the roof's edge - top boom 8.7 m out, one at the eaves, the third 6.2 m below at the wall. Behind it glass, an open slit under it through which the
   light of the far side shows from down the street, a concrete band; from there a steep ribbed skirt goes down to a flat deck that runs out to the cornice (drone picture of Oct 2022).
   On it stand the pale raking legs, two and two in one foot, in every second bay.
   All of it is matt, only the sheets of the roof shine. o metres out from the roof's edge, h metres below it, as they are in the north; elsewhere in proportion to the room there is */
const ES=new Soup(),DKY=47.5,FT=(a,o)=>EDG(a,o,rimY(a)-DKY);/* a point on the deck */
const EDG=(a,o,h)=>{const p=rp(a),c=Math.cos(a),n=Math.sin(a),f=clamp((Math.hypot(c*145,13+n*145)-Math.hypot(p[0],p[1]+3))/36,.1,1);return[p[0]+c*o*f,p[1]+n*o*f,rimY(a)-h]};
{const N=144,P=(r,y,t)=>[Math.cos(t)*r,y,-(10+Math.sin(t)*r)],E=(t,o,h)=>{const e=EDG(t,o,h);return[e[0],e[2],-e[1]]};
 // the cornice steps back with the glass over the entrance
 {const A=[BA-BAY,BA+BAY];for(let i=0;i<=N;i++)A.push(i/N*6.28319);A.sort((a,b)=>a-b);const c=K('#c3c6c6'),e=K('#8f9698');
  for(let i=1;i<A.length;i++){const a=A[i-1],b=A[i],R=Math.abs((a+b)/2-BA)<BAY?139.7:145.4,y=R<140?48:DKY,p=FT(a,5),q=FT(b,5);ES.quad([p[0],DKY,-p[1]],P(R,DKY,a),P(R,DKY,b),[q[0],DKY,-q[1]],e);ES.quad(P(R,46.7,a),P(R,46.7,b),P(R,y,b),P(R,y,a),c);ES.quad(P(R,46.7,b),P(R,46.7,a),P(137,46.7,a),P(137,46.7,b),rd)}
  for(const s of[-1,1]){const a=BA+s*BAY;ES.quad(P(139,46.7,a),P(145.4,46.7,a),P(145.4,DKY,a),P(139,DKY,a),c)}}
 const SK=PHONE?6:12,k0=K('#4c4d4c'),k1=K('#676967'),kd=K('#2a2b2b'),kt=K('#5a5c5b');
 for(let i=0;i<N;i++){const a=i/N*6.28319,b=(i+1)/N*6.28319,p=rp(a),q=rp(b),ya=rimY(a),yb=rimY(b);
  // each rib is a step: from the street one sees the upright faces with the shadow under the next, from the air the flat ones. They keep below the line of the legs
  const L=(t,k,h)=>{const T=EDG(t,.1,7.4),F_=FT(t,5.2);return[lerp(F_[0],T[0],k),lerp(DKY,T[2],h),-lerp(F_[1],T[1],k)]};
  const Q=(f,...L)=>{for(const[o,h,O,H,c]of L)ES.quad(f(a,o,h),f(b,o,h),f(b,O,H),f(a,O,H),c)};
  for(let k=0;k<SK;k++){const c=k/SK,d=(k+1)/SK,m=lerp(c,d,.7),u=k0.clone().lerp(k1,d);Q(L,[c,c,d,c,kt],[d,c,d,m,u],[d,m,d,d,PHONE?u:kd])}
  // Continue the curtain-wall mesh up to the glazing behind the external
  // steelwork, retaining the two pitches of glass below the roof edge.
  const ring=(o,h,O,H)=>{
   const q=[E(a,o,h),E(b,o,h),E(b,O,H),E(a,O,H)];
   const n=[Math.cos((a+b)/2),.14,-Math.sin((a+b)/2)];
   for(const j of[0,1,2,0,2,3]){
    GZ.p.push(...q[j]);GZ.n.push(...n);
    GZ.u.push(((j===1||j===2?b:a)-BA)*126,j<2?h:H,4);
   }
  };
  ring(-.5,4.25,-.3,2.4);ring(-.3,2.4,0,.5);
  Q(E,[.1,7.4,.1,4.8,cc],[.1,4.8,-.9,4.8,cc],[-.9,4.8,-.9,4,wc],[0,.5,1.9,.2,re],[1.9,.2,1.9,-.3,cc],[1.9,-.3,0,0,rg]);
  // roof surface: rim -> opening
  const OPN=42,OPS=-52,OPX=66;const oq=(t)=>{const c=Math.cos(t),s=Math.sin(t),k=Math.min(OPX/Math.max(1e-6,Math.abs(c)),(s>0?OPN+3:-(OPS+3))/Math.max(1e-6,Math.abs(s)));return[c*k,-3+s*k]};
  const o1=oq(a),o2=oq(b),NR=8;for(let k=0;k<NR;k++){const t0=k/NR,t1=(k+1)/NR,Y=(yr,t)=>lerp(yr,72.6,Math.sin(t*1.5708)*.75+t*.25),X=(p,o,yr,t)=>[lerp(p[0],o[0],t),Y(yr,t),-lerp(p[1],o[1],t)];RS.quad(X(p,o1,ya,t0),X(q,o2,yb,t0),X(q,o2,yb,t1),X(p,o1,ya,t1),(i%6===0||k===4)?rg:rw)}
  RS.quad([o1[0],69.6,-o1[1]],[o2[0],69.6,-o2[1]],[o2[0],72.9,-o2[1]],[o1[0],72.9,-o1[1]],rg);
  }
 /* the ring truss, a post every 3.75 degrees with the middle of a bay on the axis: W legs up to the boom at the eaves, braces out to the top boom. Below, the posts go on down the skirt with a ring half way,
    and in every second bay two pale legs from each side come together at the cornice. Phones leave out what is a point thick or lies dark on dark */
 {const NB=96,D=6.28319/NB,A=i=>BA+(i+.5)*D,T=(i,o,h)=>{const e=EDG(A(i),o,h);return v(e[0],e[2],e[1])},B=(i,o=5.8)=>{const e=FT(A(i),o);return v(e[0],e[2]+.2,e[1])},far=!PHONE;let n0=tubes.length;
  for(let i=0;i<NB;i++){const t=T(i,8.7,.8),l=T(i,.8,7),m=T(i+.5,1.3,.8);tube(t,T(i+1,8.7,.8),.25);tube(l,m,.33);tube(m,T(i+1,.8,7),.33);tube(l,T(i+1,.8,7),.37);tube(m,T(i+1.5,1.3,.8),.3);if(far){tube(m,t,.2);tube(m,T(i+1,8.7,.8),.2)}}tint('#c9cbc9',n0);n0=tubes.length;
  for(let i=0;i<NB;i++)tube(T(i,8.7,.8),T(i,.8,7),.42);tint('#a4a6a5',n0);n0=tubes.length;
  for(let i=0;i<NB;i++){const s=i&1?1:-1,l=T(i,.9,7.1),w=T(i,.8,7).lerp(B(i),.47);tube(l,B(i+s*.41,7.6),.36);if(far)tube(w,B(i+s*.35,7.2),.29)}tint('#d6d8d7',n0);n0=tubes.length;
  if(far){for(let i=0;i<NB;i++){const l=T(i,.8,7),f=B(i),w=l.clone().lerp(f,.47);tube(l,f,.34);tube(w,T(i+1,.8,7).lerp(B(i+1),.47),.22);tube(l.clone().lerp(f,.445),l.clone().lerp(f,.495),.62)}tint('#8f918f',n0)}}}
{const m=flushTubes(M(0xffffff,.6,0)),c=new C(),d=K('#d3d6d7');for(let i=0;i<m.count;i++)m.setColorAt(i,TINT[i]?c.set(TINT[i]):d)}
{const g=GZ.geo;g.setAttribute('position',new THREE.Float32BufferAttribute(GZ.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(GZ.n,3));g.setAttribute('aU',new THREE.Float32BufferAttribute(GZ.u,3));}
for(const[S_,r,k]of[[RS,.42,.25],[ES,.95,0]]){const m=S_.mesh(finishM('bowlroof',0xffffff,r,k));m.userData.x='roof';scene.add(m)}
// The north roof hangs from the arch: pyramid struts on its southern edge carry twin 120 mm catenary cables that run from rim to rim
// (K. Kayvani, Structural Design of the Arch and Roof of Wembley Stadium, 2010; struts and their places from Geograph 4963979 and a photograph from the foot of the steps)
// they stand 33 m apart about a middle at x -4.5 and rise 14 m over the roof: the far view and the one from the steps agree on both
const PYR=[[0,86.6,73.2],[33.2,85,72.7],[65,81,70.4],[89,75.6,67.4]].flatMap(([x,y,g])=>x?[[-x-4.5,y,g],[x-4.5,y,g]]:[[-4.5,y,g]]).sort((a,b)=>a[0]-b[0]);
for(const[x,y,g]of PYR){const w=Math.abs(x)>80?5:7.7;for(const s of[-1,1]){tube(v(x+s*w,g,43.5),v(x,y,48),.24);tube(v(x+s*w*.45,g,53),v(x,y,48),.2)}}
flushTubes(white);
// The arch: 315 m span, apex 184.6 m above sea level, leaning 22 degrees north. Twelve 457 mm chords, six turning each way, cross on 41 rings about 11 m apart
// and are straight from ring to ring (504 lengths); 300 mm square rings, a round gangway inside each, both ends drawn out to a pencil point (Kayvani 2010; ring by ring from photographs)
// rounder at the shoulders than a parabola, and its rings 10.0 m apart: fitted to p000 and p007 together
const arch=t=>{const x=157*t,q=1-Math.pow(Math.abs(t),2.32);return v(x-5.5*q,POD+131.8*q,47+52*q)};let archMat;
 // Both the long stays and the handrail returns need coverage below
 // pixel width. One instanced program accepts either straight stock
 // (axis and diameter from the instance) or a sweep with a tangent
 // and radius at each vertex. Negative radius marks steel uprights.
 function latticeRuns(rail=false){
  const m=flushTubes(archMat,6),g=m.geometry;
  const a=new Float32Array(4*g.attributes.position.count);
  if(rail)for(let i=3;i<a.length;i+=4)a[i]=-1;
  g.setAttribute('aSpine',new THREE.BufferAttribute(a,4));
  m.renderOrder=-2;
  return m;
 }
{const nR=20,sp=10.03,P=[];{let L=0,o=arch(0);P.push([0,0]);for(let i=1;i<=2000;i++){const t=i/2000,q=arch(t);L+=q.distanceTo(o);o=q;P.push([L,t])}}
 const at=s=>{const a=Math.abs(s);let i=P.findIndex(p=>p[0]>=a);if(i<0)i=P.length-1;return Math.sign(s)*P[i][1]},TP=[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,.94,.83,.66,.44,.10],lean=new V3(0,Math.sin(rad(68.5)),-Math.cos(rad(68.5)));
 const node=k=>{const t=Math.abs(k)>nR?Math.sign(k):at(k*sp),p=arch(t),d=arch(Math.min(1,t+.004)).sub(arch(Math.max(-1,t-.004))).normalize(),nn=new V3().crossVectors(d,new V3().crossVectors(lean,d)).normalize(),bb=new V3().crossVectors(d,nn),R=3.45*TP[Math.abs(k)];return(a,r=1)=>p.clone().addScaledVector(nn,Math.cos(a)*R*r).addScaledVector(bb,Math.sin(a)*R*r)},N=new Map();for(let k=-nR-1;k<=nR+1;k++)N.set(k,node(k));
 for(let k=-nR-1;k<=nR;k++){const a=N.get(k),b=N.get(k+1),h=Math.PI/6;for(let i=0;i<6;i++)for(const s of[-1,1])tube(a(i*h*2+(k&1)*h),b(i*h*2+(k&1)*h+s*h),.2285)}
 for(let k=-nR;k<=nR;k++){const a=N.get(k),h=Math.PI/6;for(let i=0;i<12;i++)tube(a(i*h,.97),a(i*h+h,.97),.16);if(Math.abs(k)<19){for(let i=0;i<8;i++)tube(a(i*h*1.5,.52),a((i+1)*h*1.5,.52),.09);for(let i=0;i<4;i++)tube(a(i*h*3+h,.52),a(i*h*3+h,.97),.09)}}
 // A 130 mm diameter stay is about a third of a pixel wide from Engineers
 // Way. Widen its rasterisation footprint, then integrate the true projected
 // diameter over that pixel. The same treatment keeps the many thinner
 // rings and internal walking frames visible through the steelwork. The
 // real cylinders still cast shadows and carry the near view from a drone.
 archMat=new THREE.ShaderMaterial({
  uniforms:{uPitch:{value:.002},uSunD:U.uSunD,uSunC:U.uSunC,uAmb:U.uAmb,uFog:U.uFog,
   uSK:U.uSK,uMist:{value:.00025},uArch:{value:0},uWet:U.uWet,uNight:U.uNight},
  transparent:true,depthWrite:false,
  vertexShader:`
   uniform float uPitch;
   attribute vec4 aSpine;
   varying vec3 vAx,vPos,vTube,vIn;
   varying vec4 vWidth;
   void main(){
    bool swept=aSpine.w>0.;
    vec3 ax,off,p;
    if(swept){
     ax=aSpine.xyz;
     off=normal*aSpine.w;
     p=position-off+instanceMatrix[3].xyz;
    }else{
     ax=normalize(instanceMatrix[1].xyz);
     p=instanceMatrix[3].xyz+instanceMatrix[1].xyz*position.y;
     off=mat3(instanceMatrix)*vec3(position.x,0.,position.z);
    }
    float rad=length(off),depth=-(viewMatrix*vec4(p,1.)).z;
    float pitch=max(.0001,depth*uPitch/projectionMatrix[1].y);
    // Slightly overscan the polygon between successive radial samples.
    vTube=off*(1.+1.22*pitch/rad);
    vAx=ax;vPos=p;
    vWidth=vec4(rad,pitch,position.y,aSpine.w!=0.?2.:step(rad,.085));
    // Position relative to the local axis of the leaning bow, including
    // its asymmetric 5.5 m offset. Used for the floods facing the inside.
    if(aSpine.w!=0.)vIn=vec3(0.);else{
    float k=p.x/157.,t=k+.035*(1.-pow(abs(k+.035),2.32));
    float h=1.-pow(abs(t),2.32),dh=-2.32*sign(t)*pow(abs(t),1.32);
    vec3 ad=normalize(vec3(157.-5.5*dh,131.8*dh,-52.*dh));
    vec3 e=p-vec3(t*157.-5.5*h,20.8+131.8*h,-47.-52.*h);
    vIn=ad*dot(e,ad)-e;
    }
    gl_Position=projectionMatrix*viewMatrix*vec4(p+vTube,1.);
   }`,
  fragmentShader:`
   uniform vec3 uAmb,uSunC,uSunD,uFog;
   uniform float uArch,uMist,uWet,uNight;
   uniform vec4 uSK;
   varying vec3 vAx,vPos,vTube,vIn;
   varying vec4 vWidth;
   void main(){
    vec3 e=cameraPosition-vPos,V=normalize(e);
    vec3 s=normalize(cross(vAx,V)+1e-6),f=cross(s,vAx);
    float r=vWidth.x,px=vWidth.y,d=dot(vTube,s),stay=vWidth.w;
    float w=px*1.13;
    float coverage=clamp((r+.5*w-abs(d))/w,0.,min(1.,2.*r/w));
    if(coverage<.001)discard;
    // Cylinder shading integrated towards its mean as the tube narrows.
    float x=clamp(d/(r+.34*px),-.99,.99);
    vec3 N=f*sqrt(1.-x*x)+s*x;
    float thin=smoothstep(.35,1.7,px/r);
    float sun=mix(max(0.,dot(N,uSunD)),max(0.,.14+.64*dot(f,uSunD)),thin);
    float sky=mix(.46,.84,N.y*.5+.5);
    vec3 albedo=mix(vec3(.58,.607,.626),vec3(.185,.206,.22),stay);
    vec3 light=albedo*(uAmb*sky+uSunC*sun*.294);
    vec3 H=normalize(V+uSunD+1e-5);
    float hi=max(0.,dot(N,H)),broad=sqrt(max(0.,1.-pow(abs(dot(vAx,H)),2.)));
    float spec=mix(pow(hi,52.)*.76,pow(broad,40.)*.09,thin);
    light+=uSunC*spec*(.68+.36*uWet);
    if(stay>1.5){
     // A bright sky above and a grey stair below the polished tube.
     // Integrate the narrow specular response as the rail recedes.
     vec3 R=reflect(-V,N);
     float dome=mix(smoothstep(-.22,.57,R.y),.54+.23*f.y,thin);
     float stripe=mix(pow(hi,96.),pow(broad,38.)*.133,thin);
     light=vec3(.94,.96,1.)*uAmb*(.088+.93*dome);
     light+=uSunC*(.016*sun+.66*stripe);
     if(vPos.z< -760.){
      // On the double rail at the station the reflection runs from
      // granite through the dark horizon to a long band of clear sky.
      // Fade that band when the whole tube is a couple of pixels wide.
      float band=1.-smoothstep(.035,.22+thin*.48,abs(R.y-.30));
      float glint=1.-smoothstep(.07,.39,abs(R.y+.79));
      vec3 reflected=uAmb*(vec3(.43,.50,.60)*band+vec3(.24,.22,.195)*glint);
      light+=reflected*(1.-thin)*(1.-uNight);
     }
     // The narrow gold stripe is the stair in the lower hemisphere
     // of the brushed steel. Above the horizon it reflects the sky.
     light+=vec3(.137,.074,.025)*uNight*(.28+1.03*(1.-dome));
    }else{
     // The dark side of each overcast tube is silhouetted against
     // high cloud. Counter the loss of contrast when blending partial
     // coverage into the HDR sky before the eye response is applied.
     float grey=uSK.w*(1.-uNight);
     light*=1.-.906*grey;
     coverage/=1.-.58*grey*(1.-coverage);
     float wash=max(0.,dot(N,normalize(vIn+1e-4)));
     light+=vec3(.915,.97,1.)*uArch*(1.-stay)*(.15+1.65*wash)*(.61+1.71*vWidth.z*vWidth.z);
    }
    float L=length(e),air=uMist*L*L/(L+650.)*exp(-max(0.,(cameraPosition.y+vPos.y)*.006));
    gl_FragColor=vec4(mix(light,uFog,1.-exp(-air)),coverage);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 });
 archMat.emissiveIntensity=0;
 archMat.onBeforeRender=function(r,s){
  const u=this.uniforms;
  u.uArch.value=this.emissiveIntensity;
  u.uMist.value=s.fog?.density||0;
  u.uPitch.value=2/(r.getRenderTarget()?.height||r.domElement.height||720);
 };
 // forestays zigzag down to the struts; backstays drop to the perimeter truss on the near side. Both start at every fourth ring
 const low=k=>N.get(k)(Math.PI,1.06),rimP=x=>{const e=EDG(Math.acos(clamp((x-5)/138,-1,1)),1.5,-.6);return v(e[0],e[2],e[1])};
 [[2,0,33.2,6,28],[6,33.2,65,25,54],[10,65,89,50,84],[14,89,89,98,98]].forEach(([k,a,b,c,d])=>{for(const s of[-1,1]){const p=low(k*s);for(const x of a===b?[a]:[a,b]){const e=PYR.find(q=>Math.abs(q[0]+4.5-x*s)<.01);tube(p,v(e[0],e[1],48),.065)}for(const x of c===d?[c]:[c,d])tube(p,rimP(x*s),.065)}});
 {const C_=[[-119,63.5,27],...PYR.map(([x,y])=>[x,y,48]),[119,63.5,27]];for(let i=1;i<C_.length;i++)for(const o of[-.45,.45])tube(v(C_[i-1][0],C_[i-1][1]-o*.3,C_[i-1][2]+o),v(C_[i][0],C_[i][1]-o*.3,C_[i][2]+o),.075)}
 latticeRuns();
 for(const s of[-1,1]){const g=new THREE.CylinderGeometry(2.6,3.6,4,20);const m=new THREE.Mesh(g,M(0xb9b5ac,.8));m.position.copy(v(157*s,POD-1,47));scene.add(m)}}
// seating bowl
{const seat=M(0xffffff,.75,0,{side:2});const tiers=[[.0,15.4,.33,25.2],[.42,29.4,.55,34.2],[.6,38.2,1,57.5]],P=[],N=[],UVs=[],I=[];const ring=(t,a)=>{const e=lerp(.36,1,Math.min(1,t*1.15)),A=lerp(61,123,t),B=lerp(43,117,t),c=Math.cos(a),s=Math.sin(a);return[A*Math.sign(c)*Math.abs(c)**e,lerp(-5,0,t)+B*Math.sign(s)*Math.abs(s)**e]};const NN=160;
 for(const[t0,y0,t1,y1]of tiers){const k=P.length/3;for(let j=0;j<=8;j++)for(let i=0;i<=NN;i++){const t=lerp(t0,t1,j/8),a=i/NN*6.28319,p=ring(t,a);P.push(p[0],lerp(y0,y1,(j/8)**1.12),-p[1]);UVs.push(i/NN*640,(t-t0)*68)}for(let j=0;j<8;j++)for(let i=0;i<NN;i++){const q=k+j*(NN+1)+i;I.push(q,q+NN+1,q+1,q+1,q+NN+1,q+NN+2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));{const u=new Float32Array(UVs.length/2*3);for(let i=0;i<UVs.length/2;i++){u[i*3]=UVs[i*2];u[i*3+1]=UVs[i*2+1]}g.setAttribute('aU',new THREE.BufferAttribute(u,3))}g.setIndex(I);g.computeVertexNormals();
 g.userData.oldBowl=1;GLASSY(seat,1);
 const m=new THREE.Mesh(g,seat);m.receiveShadow=true;scene.add(m);
 // tier fascias: LED ribbon. The glass between the tiers is only noted as a wall (F.skip), not drawn: 06b_bowl_detail draws the real thing, and the town's walls are switched off under the roof, so this one sprang up in front of it when the camera left through the opening
 for(const[t,ya,yb,led]of[[.0,14.4,15.6,1],[.33,25.2,29.6,0],[.42,28.4,29.6,1],[.55,34.2,38.4,0],[.6,37.2,38.4,1]]){for(let i=0;i<NN;i++){const p=ring(t,i/NN*6.28319),q=ring(t,(i+1)/NN*6.28319);if(!led){F.skip=true;F.wall(q[0],q[1],p[0],p[1],ya,yb,{...S(2,'#777',2.2,4.3,.95,.8),seed:.4},0,9.6);F.skip=false}}
  if(led){const pos=[],uv=[];for(let i=0;i<NN;i++){const p=ring(t,i/NN*6.28319),q=ring(t,(i+1)/NN*6.28319),a=[p[0],ya,-p[1]],b=[q[0],ya,-q[1]],c=[q[0],yb,-q[1]],d=[p[0],yb,-p[1]];pos.push(...b,...a,...d,...b,...d,...c);const u0=i/NN*24,u1=(i+1)/NN*24;uv.push(-u1,0,-u0,0,-u0,1,-u1,0,-u0,1,-u1,1)}const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g2.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));const mm=new THREE.Mesh(g2,new THREE.MeshBasicMaterial({side:2}));ledRib.push(mm);scene.add(mm)}}
 // pitch
 const k=mobile?.5:1/* a phone took it at half the size anyway, and 11 MB waited here for somebody to come in */,[c,x]=canv(2048*k,1400*k),s=2048/126,X=a=>(a+63)*s,Y=b=>(b+43)*s;x.scale(k,k);x.fillStyle='#4a8a35';x.fillRect(0,0,2048,1400);for(let i=-60;i<63;i+=5.25){x.fillStyle=(Math.round(i/5.25)&1)?'#458433':'#55983e';x.fillRect(X(i),0,5.3*s,1400)}for(let j=-42;j<43;j+=5){x.fillStyle=(Math.round(j/5)&1)?'rgba(255,255,220,.05)':'rgba(0,20,0,.06)';x.fillRect(0,Y(j),2048,5*s)}
 x.strokeStyle='#f4f7ee';x.lineWidth=.14*s;const rr=(a,b,w,h)=>x.strokeRect(X(a),Y(b),w*s,h*s);rr(-52.5,-34,105,68);x.beginPath();x.moveTo(X(0),Y(-34));x.lineTo(X(0),Y(34));x.stroke();x.beginPath();x.arc(X(0),Y(0),9.15*s,0,7);x.stroke();for(const e of[-1,1]){rr(e<0?-52.5:36,-20.16,16.5,40.32);rr(e<0?-52.5:47,-9.16,5.5,18.32);x.beginPath();x.arc(X(e*41.5),Y(0),9.15*s,e<0?-.93:Math.PI-.93,e<0?.93:Math.PI+.93);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(X(e*41.5),Y(0),.2*s,0,7);x.fill()}
 const pm=M(0xffffff,.95);pm.map=tex(c);pm.emissiveMap=pm.map;pm.emissive=new C(1,1,1);pm.emissiveIntensity=0;pitchMat=pm;const pg=new THREE.PlaneGeometry(126,86);pg.rotateX(-Math.PI/2);const pp=new THREE.Mesh(pg,pm);pp.position.set(0,PIT+.02,5);pp.receiveShadow=true;scene.add(pp);
 const sub=new THREE.Mesh(new THREE.CircleGeometry(140,64).rotateX(-Math.PI/2),M(0x8c8c88,.9));sub.position.set(0,PIT-.05,-6);sub.receiveShadow=true;scene.add(sub);
 for(const e of[-1,1]){const g=e*52.5;tube(v(g,PIT,-5-3.66),v(g,PIT+2.44,-5-3.66),.06);tube(v(g,PIT,-5+3.66),v(g,PIT+2.44,-5+3.66),.06);tube(v(g,PIT+2.44,-5-3.66),v(g,PIT+2.44,-5+3.66),.06)}flushTubes(M(0xffffff,.4));
 for(const e of[-1,1]){const sc=new THREE.Mesh(new THREE.PlaneGeometry(26,9),new THREE.MeshBasicMaterial({side:2}));sc.position.copy(v(e*95.6,41.6,-3));sc.rotation.y=-e*Math.PI/2;sc.userData.inside=1;screens.push(sc);scene.add(sc)}
 const pl=[[-51,0],[-36,-22],[-38,-7],[-38,7],[-36,22],[-20,-10],[-22,8],[-14,0],[-8,-24],[-4,3],[-8,22],[51,0],[36,-22],[38,-7],[38,7],[36,22],[20,-10],[22,8],[14,2],[9,-23],[5,-3],[9,21]];pl.forEach((p,i)=>players.push({x:p[0],n:p[1],hx:p[0],hn:p[1],t:i<11?0:1,k:i%11===0,ph:rnd()*9}))}


