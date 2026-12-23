/* ---------- decks, ramps, steps ---------- */
await tick('Laying the Olympic Steps…');
// brushed stainless: fine lines along the grain, finger marks, a dull bloom low down
const inox=patch(M(0xcfd1d1,.34,1),'varying vec3 vW;','vW=(modelMatrix*vec4(transformed,1.)).xyz;\n#ifdef USE_INSTANCING\nvW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#endif','varying vec3 vW;'+LMG,{'color_fragment':`#include <color_fragment>
 float md=length(cameraPosition-vW),mk=clamp(1.3-md*.09,0.,1.);float gr=vn(vec2(vW.y*260.,(vW.x+vW.z)*5.))-.5,sm=fbm(vW.xz*2.3+vW.y*3.1);diffuseColor.rgb*=1.+gr*.16*mk;diffuseColor.rgb*=.84+.26*sm;`,'roughnessmap_fragment':'float roughnessFactor=clamp(roughness*(.8+.7*sm)+gr*.10*mk,.12,.8);','emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz)*uNight*.35;'});
let STEPBAGS;const rampY=x=>lerp(ST1,POD,clamp((Math.abs(x+5)-18)/112,0,1));
for(const d of D.decks){if(d.i===12937180)continue;const o=pts(d.p);if(THREE.ShapeUtils.isClockWise(o))o.reverse();let y;
 if(d.i===12940713)y=()=>ST1;else if(d.i===12942437||d.i===12942438)y=x=>rampY(x);
 else if(d.i===12937180)y=(x,n)=>7.4+.066*((x+17.4)*.73+(n-755.4)*.69);
 else y=()=>d.y;
 DK.poly(o,d.h.map(pts),y,wc);const solid=d.i===12940713||d.i===12942437||d.i===12942438;decks.push({o,h:d.h.map(pts),y,s:solid});if(d.i===RRT.ID)continue;/* its edges, parapets and underside: 12d_royal_route.js */
 for(let i=0;i<o.length;i++){const p=o[i],q=o[(i+1)%o.length],a=y(p.x,p.y),b=y(q.x,q.y),bt=(s,yy)=>solid?hT(s.x,s.y)-.5:yy-1.5;
  DK.quad([p.x,bt(p,a),-p.y],[q.x,bt(q,b),-q.y],[q.x,b,-q.y],[p.x,a,-p.y],K('#cfcac0'));
  const L=Math.hypot(q.x-p.x,q.y-p.y);/* open at the head of the Spanish Steps */if(d.i===12942437&&Math.hypot((p.x+q.x)/2+103,(p.y+q.y)/2-169)<4.5&&p.y+q.y>330)continue;if(L>1&&!(p.y>229&&q.y>229&&p.y<240)&&!(p.y<190&&Math.abs(p.x)<30&&q.y<190)&&d.i!==12937180){tube(v(p.x,a+1.15,p.y),v(q.x,b+1.15,q.y),.05);tube(v(p.x,a+.62,p.y),v(q.x,b+.62,q.y),.025);for(let k=0;k<=L;k+=.7)PLOB.push([lerp(p.x,q.x,k/L),lerp(p.y,q.y,k/L),.28,undefined,0,lerp(a,b,k/L)]);for(let k=0;k<L;k+=2.2){const t=k/L,x=lerp(p.x,q.x,t),n=lerp(p.y,q.y,t),yy=lerp(a,b,t);tube(v(x,yy,n),v(x,yy+1.15,n),.03)}}}
 if(!solid)DK.poly(o,[],(x,n)=>y(x,n)-1.5,K('#8a867e'),false)}
// the concourse runs on under the podium edge to the turnstiles
{const o=pts([-23.4,190.5,-23,140,13.1,140,12.9,190.5]);DK.poly(o,[],ST1-.012,wc);decks.push({o,y:()=>ST1,s:1,open:1/* street level runs on underneath, between the columns (12c_undercroft) */});for(const x of[-23.2,13]){DK.quad([x,ST1-1.4,-190],[x,ST1-1.4,-148],[x,ST1-.01,-148],[x,ST1-.01,-190],K('#cfcac0'));tube(v(x,ST1+1.15,184),v(x,ST1+1.15,150),.05);tube(v(x,ST1+.62,184),v(x,ST1+.62,150),.025);for(let n=147;n<190;n+=.7)PLOB.push([x,n,.28,undefined,0,ST1]);for(let n=150;n<185;n+=2.1)tube(v(x,ST1,n),v(x,ST1+1.15,n),.03)}}
// where the crowd may walk on the Olympic Steps: the clear strips between the handrails, and the nearest one to any x
const STEP_LANES=[[-26.5,-25.18],...Array.from({length:16},(_,k)=>[-24.62+k*2.26,-22.92+k*2.26]),[11.54,12.8]],laneX=x=>{let b=x,d=1e9;for(const[p,q]of STEP_LANES){const m=Math.min(.35,(q-p)/2),c=clamp(x,p+m,q-m);if(Math.abs(c-x)<d){d=Math.abs(c-x);b=c}}return b};
{ // Olympic Steps
 const X0=-26.9,X1=13.1,tr=[K('#efeae1'),K('#e4dfd6'),K('#f6f1e9')],ri=K('#97969a'),nos=K('#3a3a3a');let py=ST0;
 for(let i=0;i<stair.length;i++){const[n,y]=stair[i],nx=i<stair.length-1?stair[i+1][0]:229.5;DK.quad([X0,py,-n],[X1,py,-n],[X1,y,-n],[X0,y,-n],ri);for(let x=X0;x<X1-.1;x+=1.5){const x1=Math.min(X1,x+1.5);DK.quad([x,y,-n],[x1,y,-n],[x1,y,-nx],[x,y,-nx],tr[(i*7+x*3|0)%3>>>0]||tr[0])}
  for(let k=0;k<8;k++)DK.quad([-24.3+k*4.52,y-.05,-n-.006],[-20.9+k*4.52,y-.05,-n-.006],[-20.9+k*4.52,y+.004,-n-.006],[-24.3+k*4.52,y+.004,-n-.006],nos);
  for(let k=0;k<8;k++)DK.quad([-24.3+k*4.52,y+.005,-n+.015],[-20.9+k*4.52,y+.005,-n+.015],[-20.9+k*4.52,y+.005,-n+.115],[-24.3+k*4.52,y+.005,-n+.115],nos);py=y}
 // the 36 glass light panels: speckled glass ramps up the edge of every flight, lit from inside after dark
 {const P=[],U_=[];for(let k=0;k<=8;k++){const x=-24.9+k*4.52;for(let f=0;f<4;f++){const a=stair[f*12],b=stair[f*12+11],n0=a[0]+.62,y0=a[1]-ST_R+.02,n1=b[0]-.12,y1=b[1]+.06,L=Math.hypot(n1-n0,y1-y0),q=(A,B,C_,D_,uv)=>{for(const i of[0,1,2,0,2,3]){P.push(...[A,B,C_,D_][i]);U_.push(...uv[i])}};q([x-.42,y0,-n0],[x+.42,y0,-n0],[x+.42,y1,-n1],[x-.42,y1,-n1],[[0,0],[.84,0],[.84,L],[0,L]]);const cs=K('#cfccc6');for(const s of[-1,1])DK.quad([x+s*.42,y0-.32,-n0],[x+s*.42,y1-.32,-n1],[x+s*.42,y1,-n1],[x+s*.42,y0,-n0],cs);DK.quad([x-.42,y1-.5,-n1],[x+.42,y1-.5,-n1],[x+.42,y1,-n1],[x-.42,y1,-n1],cs);DK.quad([x-.42,y0-.3,-n0],[x+.42,y0-.3,-n0],[x+.42,y0,-n0],[x-.42,y0,-n0],cs)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U_,2));g.computeVertexNormals();const m=new THREE.Mesh(g,patch(M(0x8d908f,.46,0,{side:2}),'varying vec2 vG;varying vec3 vW;','vG=uv;vW=transformed;','varying vec2 vG;varying vec3 vW;'+LMG,{'color_fragment':`#include <color_fragment>
   float gd=length(cameraPosition-vW),nk=clamp(1.4-gd*.045,0.,1.);float sp=vn(vG*170.)*.6+vn(vG*390.)*.4;diffuseColor.rgb*=mix(.86,.60+.62*sp,nk);diffuseColor.rgb*=.86+.2*fbm(vW.xz*1.7);float jn=abs(fract(vG.y/1.52)-.5);diffuseColor.rgb*=1.-.55*smoothstep(.494-fwidth(vG.y)*.3,.5,jn);`,'emissivemap_fragment':`float edge=smoothstep(0.,.09,min(vG.x,.84-vG.x));float hue=.5+.5*sin(vW.x*.09+uTime*.12);totalEmissiveRadiance+=mix(vec3(1.,.93,.80),vec3(.62,.86,1.),hue)*uNight*(.22+.78*edge)*(.35+.65*sp)*(.75+.35*vn(vec2(vG.y*.8,vW.x)))*.21;`}));m.receiveShadow=true;scene.add(m)}
 for(const x of[X0-.5,X1+.1]){for(let n=SN1-3;n<SN0+.6;n+=.7)PLOB.push([x+.2,n,.32]);DK.quad([x,2,-SN0-.6],[x,2,-SN1+4],[x,ST1+.55,-SN1+4],[x,ST0+.35,-SN0-.6],K('#e2ddd3'));DK.quad([x+.4,2,-SN1+4],[x+.4,2,-SN0-.6],[x+.4,ST0+.35,-SN0-.6],[x+.4,ST1+.55,-SN1+4],K('#e2ddd3'));DK.quad([x,ST0+.35,-SN0-.6],[x+.4,ST0+.35,-SN0-.6],[x+.4,ST1+.55,-SN1+4],[x,ST1+.55,-SN1+4],K('#f4efe6'))}
 decks.push({o:pts([X0,SN0,X1,SN0,X1,229.5,X0,229.5]),y:(x,n)=>stepY(n),s:1});
 // handrails between the eight OSM flights
 // paired stainless rails with looped ends: one pair on every strip, one down the middle of every flight
 const railGeo=[],box_=(x0,y0,n0,x1,y1,n1,t,w)=>{const L=Math.hypot(x1-x0,y1-y0),g=new THREE.BoxGeometry(L,t,w);g.rotateZ(Math.atan2(y1-y0,x1-x0));g.translate((x0+x1)/2,(y0+y1)/2,-(n0+n1)/2);railGeo.push(g)};
 // a rail is two straight runs joined by half-circle returns, swept from an exact list of points
 class Loop extends THREE.Curve{constructor(P){super();this.P=P}at_(u){const n=this.P.length;return this.P[((Math.round(u*n)%n)+n)%n]}getPointAt(u,o=new V3()){return o.copy(this.at_(u))}getPoint(u,o){return this.getPointAt(u,o)}getTangentAt(u,o=new V3()){const n=this.P.length,i=Math.round(u*n)%n,a=this.P[(i-1+n)%n],b=this.P[(i+1)%n],c=this.P[i];return o.copy(b).sub(c).normalize().add(c.clone().sub(a).normalize()).normalize()}}
 for(let k=0;k<17;k++){const x=-24.9+k*2.26;for(let f=0;f<4;f++){const a=stair[f*12],b=stair[f*12+11],n0=a[0]+.62,n1=b[0]-.50,y0=a[1]+.80,y1=b[1]+.92,w=.25,P=[],bend=.22,_=(()=>{for(let n=n1;n<=n0+.01;n+=.7)PLOB.push([x,n,.25]);PLOB.push([x,n0,.25])})(),sl=Math.abs((y1-y0)/(n1-n0)),q=14;
   // n falls as the steps climb: low end at n0, high end at n1
   for(let i=0;i<=q;i++){const t=Math.PI*i/q;P.push(v(x-Math.cos(t)*w,y1,n1-Math.sin(t)*w))}P.push(v(x+w,y1-sl*bend*.7,n1+bend),v(x+w,y0+sl*bend*.7,n0-bend));for(let i=0;i<=q;i++){const t=Math.PI*i/q;P.push(v(x+Math.cos(t)*w,y0,n0+Math.sin(t)*w))}P.push(v(x-w,y0+sl*bend*.7,n0-bend),v(x-w,y1-sl*bend*.7,n1+bend));
   railGeo.push(new THREE.TubeGeometry(new Loop(P),P.length,.0255,10,true));
   for(let i=0;i<5;i++){const lo=i===0,hi=i===4,n=lo?n0+w-.07:hi?n1-w+.07:lerp(n0-.35,n1+.35,i/4),y=lo?y0:hi?y1:lerp(y0,y1,(n-n0)/(n1-n0)),g=n>SN0?ST0:stepY(n);tube(v(x,g-.03,n),v(x,y-.075,n),.041);tube(v(x,g-.02,n),v(x,g+.012,n),.075);for(const s of[-1,1])box_(x+s*.02,y-.10,n,x+s*(lo||hi?.17:w-.01),y-.022,n,.05,.012)}}}
 // clear sacks for litter hang from the lowest rail posts (p002, p003)
 {const bags=[];for(const k of[1,3,5,9,11,13,15]){const x=-24.9+k*2.26,n=stair[0][0]+.62+.27,g=new THREE.LatheGeometry([[.02,0],[.15,.03],[.21,.14],[.20,.32],[.13,.52],[.09,.62],[.12,.68]].map(p=>new THREE.Vector2(...p)),9);const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),r=1+.13*Math.sin(a*4+p.getY(i)*9+k);p.setXYZ(i,p.getX(i)*r,p.getY(i),p.getZ(i)*r*.8)}g.computeVertexNormals();g.translate(x,ST0+.06,-n-.12);bags.push(g)}const m=new THREE.Mesh(whiteOn(mergeGeometries(bags)),M(0xdfe3e2,.32,0,{side:2,vertexColors:true}));m.castShadow=m.receiveShadow=true;scene.add(m);STEPBAGS=m}
 {const m=new THREE.Mesh(mergeGeometries(railGeo),inox);m.castShadow=m.receiveShadow=true;scene.add(m)}
 // masts with stepped light brackets at the stair head
 for(const[x,n,h]of[[-31,226,26],[19,226,26],[-22,214,15],[-15,214,17],[3,214,17],[10,214,15],[-10,205,13],[-1,205,13]]){PLOB.push([x,n,h>20?.32:.2,h]);tube(v(x,ST1,n),v(x,ST1+h,n),h>20?.24:.12);for(let q=0;q<9;q++)tube(v(x-.22,ST1+h*.62+q*h*.04,n),v(x+.22,ST1+h*.62+q*h*.04,n),.04)}
 railGlow=[];for(let k=0;k<=8;k++){const x=-24.9+k*4.52;railGlow.push([v(x,ST0+1.0,SN0),v(x,ST1+.9,SN1)])}}
flushTubes(inox,10);

