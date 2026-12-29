/* ---------- decks, ramps, steps ---------- */
await tick('Laying the Olympic Steps…');
// brushed stainless: fine lines along the grain, finger marks, a dull bloom low down
const inox=patch(M(0xc3c6c8,.24,1),'varying vec3 vW;','vW=(modelMatrix*vec4(transformed,1.)).xyz;\n#ifdef USE_INSTANCING\nvW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#endif','varying vec3 vW;'+LMG,{'color_fragment':`#include <color_fragment>
 float md=length(cameraPosition-vW),mk=clamp(1.3-md*.09,0.,1.);float gr=vn(vec2(vW.y*260.,(vW.x+vW.z)*5.))-.5,sm=fbm(vW.xz*2.3+vW.y*3.1);diffuseColor.rgb*=1.+gr*.05*mk;diffuseColor.rgb*=.84+.26*sm;`,'roughnessmap_fragment':'float roughnessFactor=clamp(roughness*(.8+.7*sm)+gr*.04*mk,.12,.8);','emissivemap_fragment':'/* a polished bar mirrors the sky on top and the dark steps underneath */{float nu=dot(normal,viewMatrix[1].xyz);/* and an upright one shows a bright line down its length between dark flanks */diffuseColor.rgb*=vec3(1.,.985,.955)*(mix(.13,.50,smoothstep(-.6,.45,nu))+.95*smoothstep(.45,.92,nu)+.75*(1.-smoothstep(.35,.7,abs(nu)))*smoothstep(.30,.04,abs(normal.x+.32)));}/* polished steel mirrors the white lamp above it, not the orange light on the ground */vec3 lp=lampAt(vW.xz);lp=mix(lp,dot(lp,vec3(.4,.5,.1))*vec3(1.05,1.,.86),smoothstep(.24,.12,lp.b/max(lp.r,.001)));totalEmissiveRadiance+=diffuseColor.rgb*lp*uNight*.17;'});
// Closed stainless tube with an explicit centre line. Keep the spine
// in local space so copies can share the same sweep at different heights.
class RailLoop extends THREE.Curve{constructor(P){super();this.P=P}at_(u){const n=this.P.length;return this.P[((Math.round(u*n)%n)+n)%n]}getPointAt(u,o=new V3()){return o.copy(this.at_(u))}getPoint(u,o){return this.getPointAt(u,o)}getTangentAt(u,o=new V3()){const n=this.P.length,i=Math.round(u*n)%n,a=this.P[(i-1+n)%n],b=this.P[(i+1)%n],c=this.P[i];return o.copy(b).sub(c).normalize().add(c.clone().sub(a).normalize()).normalize()}}
function railSweep(P,radius){
 const sides=PHONE?6:8,bar=new THREE.TubeGeometry(new RailLoop(P),P.length,radius,sides,true);
 // Reuse the eight bytes per vertex formerly taken by unused UVs.
 bar.deleteAttribute('uv');
 const spine=new Int16Array(bar.attributes.position.count*4);
 for(let j=0;j<=P.length;j++){
  const t=bar.tangents[j];
  for(let z=0;z<=sides;z++){
   const i=4*(j*(sides+1)+z);
   spine[i]=t.x*32767;spine[i+1]=t.y*32767;spine[i+2]=t.z*32767;
   spine[i+3]=Math.round(radius*32767);
  }
 }
 bar.setAttribute('aSpine',new THREE.BufferAttribute(spine,4,true));
 return bar
}
let STEPBAGS;
/* a tint that asks the paving for small blue-grey setts (the landings of the Spanish Steps): 03_textures_ground.js */const SETT_=(()=>{const q=K('#5a5f78'),d=K('#9a948a');return new C(q.r/d.r,q.g/d.g,q.b/d.b)})();/* and one dark enough for its asphalt */const TARM_=new C(.2,.2,.2);
/* t: metres along the Spanish Steps from their foot; the ramp begins behind their last step */const headT=(x,n)=>(x+131.04)*.8009-(n-188.14)*.5988;
for(const d of D.decks){if(d.i===12937180)continue;if(d.i===12942437)for(let i=0;i<d.p.length;i+=2){const t=34.6-headT(d.p[i],d.p[i+1]);if(t>0){d.p[i]+=t*.8009;d.p[i+1]-=t*.5988}}const o=pts(d.p);if(THREE.ShapeUtils.isClockWise(o))o.reverse();let y;
 if(d.i===12940713)y=()=>ST1;else if(d.i===12942437||d.i===12942438)y=rampY;
 else if(d.i===12937180)y=(x,n)=>7.4+.066*((x+17.4)*.73+(n-755.4)*.69);
 else y=()=>d.y;
 /* the two stadium ramps bend where they meet the terrace: drawn in small pieces, or the deck lies up to 64 cm below the wheels */if(d.i===12942437||d.i===12942438){const H_=d.h.map(pts),all=[...o,...H_.flat()];for(const t of THREE.ShapeUtils.triangulateShape(o,H_)){const Z=[t.map(i=>[all[i].x,all[i].y])];while(Z.length){const q=Z.pop(),e=[0,1,2].map(i=>Math.hypot(q[i][0]-q[(i+1)%3][0],q[i][1]-q[(i+1)%3][1])),m=e.indexOf(Math.max(...e));if(e[m]>4){const a=q[m],b=q[(m+1)%3],c=q[(m+2)%3],h=[(a[0]+b[0])/2,(a[1]+b[1])/2];Z.push([a,h,c],[h,b,c])}else DK.tri(...q.map(p=>[p[0],y(...p),-p[1]]),TARM_)}}}
 else DK.poly(o,d.h.map(pts),y,wc);const solid=d.i===12940713||d.i===12942437||d.i===12942438;decks.push({o,h:d.h.map(pts),y,s:solid});if(d.i===RRT.ID)continue;/* its edges, parapets and underside: 12d_royal_route.js */
 const rim=[];o.forEach((p,i)=>{rim.push(p);const q=o[(i+1)%o.length],m=q.clone().add(p).multiplyScalar(.5);if(Math.abs(y(m.x,m.y)*2-y(p.x,p.y)-y(q.x,q.y))>.03||Math.abs(y((p.x+m.x)/2,(p.y+m.y)/2)*4-y(p.x,p.y)*3-y(q.x,q.y))>.06){const k=Math.ceil(p.distanceTo(q)/3);for(let j=1;j<k;j++)rim.push(p.clone().lerp(q,j/k))}});
 for(let i=0;i<rim.length;i++){const p=rim[i],q=rim[(i+1)%rim.length],a=y(p.x,p.y),b=y(q.x,q.y),bt=(s,yy)=>solid?hT(s.x,s.y)-.5:yy-1.5;
  DK.quad([p.x,bt(p,a),-p.y],[q.x,bt(q,b),-q.y],[q.x,b,-q.y],[p.x,a,-p.y],K('#cfcac0'));
  const L=Math.hypot(q.x-p.x,q.y-p.y);/* open at the head of the Spanish Steps */if(d.i===12942437&&headT(p.x,p.y)<34.7&&headT(q.x,q.y)<34.7)continue;if(L>1&&!(p.y>229&&q.y>229&&p.y<240)/* nor where the plaza goes over into the ramps, or a ramp runs along the terrace, which has its own wall and rail */&&!(Math.abs((p.x+q.x)/2+5.05)<18.4&&p.y<197.2&&q.y<197.2)&&!(solid&&onTer((p.x+q.x)/2,(p.y+q.y)/2))&&d.i!==12937180){tube(v(p.x,a+1.15,p.y),v(q.x,b+1.15,q.y),.05);tube(v(p.x,a+.62,p.y),v(q.x,b+.62,q.y),.025);for(let k=0;k<=L;k+=.7)PLOB.push([lerp(p.x,q.x,k/L),lerp(p.y,q.y,k/L),.28,undefined,0,lerp(a,b,k/L)]);for(let k=0;k<L;k+=2.2){const t=k/L,x=lerp(p.x,q.x,t),n=lerp(p.y,q.y,t),yy=lerp(a,b,t);tube(v(x,yy,n),v(x,yy+1.15,n),.03)}}}
 if(!solid)DK.poly(o,[],(x,n)=>y(x,n)-1.5,K('#8a867e'),false)}
// the plaza runs on under the edge of the terrace into the hall, and to the bowl between the two openings
{const o=pts([-23.4,190.5,-23.4,167,-13,167,-13,150,7,150,7,167,13.1,167,12.9,190.5]);DK.poly(o,[],ST1-.012,wc);decks.push({o,y:()=>ST1,s:1,open:1/* street level runs on underneath, between the columns (12c_undercroft) */});for(const x of[-23.2,13])DK.quad([x,ST1-1.4,-190],[x,ST1-1.4,-167],[x,ST1-.01,-167],[x,ST1-.01,-190],K('#cfcac0'))}
/* the railway over Forty Avenue: a plain slab from bank to bank under the eight tracks, along them (t: along the street, s: across it). What the bridge looks like in detail is not known; nothing is added */
{const at=(t,s)=>[-345-.874*t+.486*s,1078-.486*t-.874*s],C_=[[-10.5,-19],[-10.5,15],[28,15],[28,-19]].map(([t,s])=>at(t-.24*s,s)),y1=7.05,y0=6.0,c=K('#a29d93'),f=(p,y)=>[p[0],y,-p[1]],o=pts(C_.flat());if(THREE.ShapeUtils.isClockWise(o))o.reverse();
 DK.poly(o,[],y1,c);const[a,b,e,d]=C_;DK.quad(f(a,y0),f(b,y0),f(e,y0),f(d,y0),K('#77756f'));for(const[p,q]of[[a,b],[b,e],[e,d],[d,a]])DK.quad(f(p,y0),f(q,y0),f(q,y1+.25),f(p,y1+.25),c);decks.push({o,y:()=>y1,s:1,open:1/* the street runs on underneath */})}
// where the crowd may walk on the Olympic Steps: the clear strips between the handrails, and the nearest one to any x
const STEP_LANES=Array.from({length:16},(_,k)=>[STRIP+.28+k*2.26,STRIP+1.98+k*2.26]),laneX=x=>{let b=x,d=1e9;for(const[p,q]of STEP_LANES){const m=Math.min(.35,(q-p)/2),c=clamp(x,p+m,q-m);if(Math.abs(c-x)<d){d=Math.abs(c-x);b=c}}return b};
{ // Olympic Steps
 const X0=STW,X1=STE,tr=K('#efeae1'),ri=K('#a1a4a4'),nos=K('#696f74'),nosT=K('#686d72');let py=ST0;
 for(let i=0;i<stair.length;i++){const[n,y]=stair[i],nx=i<stair.length-1?stair[i+1][0]:229.5;DK.quad([X0,py,-n],[X1,py,-n],[X1,y,-n],[X0,y,-n],ri);DK.quad([X0,y,-n],[X0,y,-nx],[X1,y,-nx],[X1,y,-n],tr);/* face up: with the normal pointing down the floor stands in its own shadow, in squares and curves *//* stones, joints and wear are drawn by the ground shader: 03_textures_ground.js */
  for(let k=0;k<8;k++)DK.quad([STRIP+.6+k*4.52,y-.05,-n-.006],[STRIP+4+k*4.52,y-.05,-n-.006],[STRIP+4+k*4.52,y+.004,-n-.006],[STRIP+.6+k*4.52,y+.004,-n-.006],nos);
  for(let k=0;k<8;k++)DK.quad([STRIP+.6+k*4.52,y+.005,-n+.04],[STRIP+.6+k*4.52,y+.005,-n+.11],[STRIP+4+k*4.52,y+.005,-n+.11],[STRIP+4+k*4.52,y+.005,-n+.04],nosT);py=y}
 // the 36 glass light panels: speckled glass ramps up the edge of every flight, lit from inside after dark
 {const P=[],U_=[];for(let k=0;k<=8;k++){const x=STRIP+k*4.52;for(let f=0;f<4;f++){const a=stair[f*12],b=stair[f*12+11],n0=a[0]+.62,y0=a[1]-ST_R+.02,n1=b[0]-.12,y1=b[1]+.06,L=Math.hypot(n1-n0,y1-y0),q=(A,B,C_,D_,uv)=>{for(const i of[0,2,1,0,3,2]/* face up */){P.push(...[A,B,C_,D_][i]);U_.push(...uv[i])}};q([x-.42,y0,-n0],[x+.42,y0,-n0],[x+.42,y1,-n1],[x-.42,y1,-n1],[[0,0],[.84,0],[.84,L],[0,L]]);const cs=K('#cfccc6');for(const s of[-1,1])DK.quad([x+s*.42,y0-.32,-n0],[x+s*.42,y1-.32,-n1],[x+s*.42,y1,-n1],[x+s*.42,y0,-n0],cs);DK.quad([x-.42,y1-.5,-n1],[x+.42,y1-.5,-n1],[x+.42,y1,-n1],[x-.42,y1,-n1],cs);DK.quad([x-.42,y0-.3,-n0],[x+.42,y0-.3,-n0],[x+.42,y0,-n0],[x-.42,y0,-n0],cs)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U_,2));g.computeVertexNormals();g.setAttribute('aE',new THREE.BufferAttribute(Float32Array.from({length:U_.length/2},(_,i)=>U_[i*2+1]),1));g.deleteAttribute('uv');const m=new THREE.Mesh(whiteOn(g),finishM('steplight',0x747c7c,.55));m.receiveShadow=true;scene.add(m)}
 for(const x of[X0-.5,X1+.1]){for(let n=SN1-3;n<SN0+.6;n+=.7)PLOB.push([x+.2,n,.32]);DK.quad([x,2,-SN0-.6],[x,2,-SN1+4],[x,ST1+.55,-SN1+4],[x,ST0+.35,-SN0-.6],K('#e2ddd3'));DK.quad([x+.4,2,-SN1+4],[x+.4,2,-SN0-.6],[x+.4,ST0+.35,-SN0-.6],[x+.4,ST1+.55,-SN1+4],K('#e2ddd3'));DK.quad([x,ST0+.35,-SN0-.6],[x+.4,ST0+.35,-SN0-.6],[x+.4,ST1+.55,-SN1+4],[x,ST1+.55,-SN1+4],K('#f4efe6'))}
 decks.push({o:pts([X0,SN0,X1,SN0,X1,229.5,X0,229.5]),y:(x,n)=>stepY(n),s:1});
 // handrails between the eight OSM flights
 // paired stainless rails with looped ends: one pair on every strip, one down the middle of every flight
 const railGeo=[],loops=[],box_=(x0,y0,n0,x1,y1,n1,t,w)=>{const L=Math.hypot(x1-x0,y1-y0),g=new THREE.BoxGeometry(L,t,w);g.rotateZ(Math.atan2(y1-y0,x1-x0));g.translate((x0+x1)/2,(y0+y1)/2,-(n0+n1)/2);railGeo.push(g)};
 // a rail is two straight runs joined by half-circle returns, swept from an exact list of points
 for(let k=0;k<17;k++){const x=STRIP+k*2.26;for(let f=0;f<4;f++){const a=stair[f*12],b=stair[f*12+11],n0=a[0]+(k===8&&!f?-.30:.62)/* behind the mast */,n1=b[0]-.50,y0=a[1]+.80,y1=b[1]+.92,w=k&1?.17:.29/* close together in the middle of a flight, wider on the strips (p007) */,P=[],bend=.22,_=(()=>{for(let n=n1;n<=n0+.01;n+=.7)PLOB.push([x,n,.25]);PLOB.push([x,n0,.25])})(),sl=Math.abs((y1-y0)/(n1-n0)),q=PHONE?6:12;
   // n falls as the steps climb: low end at n0, high end at n1
   for(let i=0;i<=q;i++){const t=Math.PI*i/q;P.push(v(x-Math.cos(t)*w,y1,n1-Math.sin(t)*w))}P.push(v(x+w,y1-sl*bend*.7,n1+bend),v(x+w,y0+sl*bend*.7,n0-bend));for(let i=0;i<=q;i++){const t=Math.PI*i/q;P.push(v(x+Math.cos(t)*w,y0,n0+Math.sin(t)*w))}P.push(v(x-w,y0+sl*bend*.7,n0-bend),v(x-w,y1-sl*bend*.7,n1+bend));
   loops.push(railSweep(P,.0255));
   for(let i=0;i<4;i++){const lo=i===0,hi=i===3,n=lo?n0+w-.07:hi?n1-w+.07:lerp(n0-.1,n1+.1,i/3),y=lo?y0:hi?y1:lerp(y0,y1,(n-n0)/(n1-n0)),g=n>SN0?ST0:stepY(n);tube(v(x,g-.03,n),v(x,y-.075,n),.041);tube(v(x,g-.02,n),v(x,g+.012,n),.075);for(const s of[-1,1])box_(x+s*.02,y-.10,n,x+s*(lo||hi?w*.72:w-.01),y-.022,n,.035,lo||hi?.12:.07)/* flat plates */}}}
 // clear sacks for litter hang from the lowest rail posts (p002, p003)
 {const bags=[];for(const k of[1,3,5,9,11,13,15]){const x=STRIP+k*2.26,n=stair[0][0]+.62+.27,g=new THREE.LatheGeometry([[.02,0],[.15,.03],[.21,.14],[.20,.32],[.13,.52],[.09,.62],[.12,.68]].map(p=>new THREE.Vector2(...p)),9);const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),r=1+.13*Math.sin(a*4+p.getY(i)*9+k);p.setXYZ(i,p.getX(i)*r,p.getY(i),p.getZ(i)*r*.8)}g.computeVertexNormals();g.translate(x,ST0+.06,-n-.12);bags.push(g)}const m=new THREE.Mesh(whiteOn(mergeGeometries(bags)),M(0xdfe3e2,.32,0,{side:2,vertexColors:true}));m.castShadow=m.receiveShadow=true;scene.add(m);STEPBAGS=m}
 {/* one copy of a mesh of copies: so it needs no program of its own beside the tubes and the jets, which are the same steel */const m=new THREE.InstancedMesh(mergeGeometries(railGeo),inox,1);m.setMatrixAt(0,new THREE.Matrix4());m.castShadow=m.receiveShadow=true;scene.add(m)}
 /* the masts, triangulated from photographs of April 2024 and October 2025, heights as published: five of 16 m across the foot of the steps, one on every second strip, two more beyond the crossing, and nine
    of 12 m in three rows of three on the plaza, 13.8 m apart. Grey steel, slimmer towards the top (55 cm at the foot of the big ones, 36 at eight metres), small brackets to both sides of the upper part */
 STAIRM=[[-18.6,302.8],[-1.8,302.8]].concat([-2,-1,0,1,2].map(i=>[i*9.04+STRIP+18.08,266.6])).map(q=>[...q,16,hT(...q)]);for(let i=0;i<9;i++)STAIRM.push([(i%3-1)*13.8+STRIP+18.08,231.4-(i/3|0)*14.8,12,ST1]);
 {const m=new THREE.InstancedMesh(mergeGeometries(loops),archMat,1);
  m.setMatrixAt(0,new THREE.Matrix4());m.renderOrder=-2;
  m.castShadow=m.receiveShadow=true;scene.add(m)}
 latticeRuns(true);/* the masts are not polished like the rails: pale, dull grey */
 for(const[x,n,h,y]of STAIRM){PLOB.push([x,n,h*.017,h]);for(let q=0;q<13;q++){const Y=y+h*(.62+q*.028);tube(v(x-h*.017,Y,n),v(x+h*.017,Y,n),.03)}}/* their lamps: 12_olympic_way_furniture.js */
 // The continuous vertical lens follows the taper exactly. Model its
 // casing too, so the glow cannot pass through the column when viewed
 // from behind. Each lamp is part of the same mesh as its shaft.
 {
  const stairMast=([x,n,h,y])=>{
   const parts=[];
   function clad(g,tag){
    const {position:P,normal:N}=g.attributes;
    const c=new Float32Array(P.count*3).fill(1),e=new Float32Array(P.count);
    for(let i=0;i<P.count;i++)e[i]=tag(P.getY(i)/h,N.getZ(i));
    g.setAttribute('color',new THREE.BufferAttribute(c,3));
    g.setAttribute('aE',new THREE.BufferAttribute(e,1));
    parts.push(g.translate(x,y,-n));
   }
   clad(new THREE.CylinderGeometry(h*.0077,h*.0167,h,PHONE?10:16,1,false).translate(0,h/2,0),t=>2+t);
   const strip=new THREE.BoxGeometry(.108,h*.376,.05).translate(0,h*.798,-.019);
   const p=strip.attributes.position;
   for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)-h*.0167+.009*p.getY(i));
   strip.computeVertexNormals();
   clad(strip,(t,z)=>z<-.9?4+(t-.61)/.376:2+t);
   clad(new THREE.SphereGeometry(.092,8,4,0,Math.PI*2,0,Math.PI*.5).translate(0,h,0),()=>6);
   return parts
  };
  const ms=new THREE.Mesh(mergeGeometries(STAIRM.flatMap(stairMast)),finishM('mast',0xc9cdce,.55,.15));
  ms.castShadow=ms.receiveShadow=true;scene.add(ms)
 }
 railGlow=[];for(let k=0;k<=8;k++){const x=STRIP+k*4.52;/* light under the handrails of the strips, flight by flight, as the rails run */for(let f=0;f<4;f++){const a=stair[f*12],b=stair[f*12+11],n0=a[0]+(k===4&&!f?-.30:.62)-.22,n1=b[0]-.28;for(const s of[-.29,.29])railGlow.push([v(x+s,a[1]+.755,n0),v(x+s,b[1]+.875,n1)])}}}
flushTubes(M(0xc9cdce,.55,.15),10);

