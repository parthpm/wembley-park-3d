/* ---------- decks, ramps, steps ---------- */
await tick('Laying the Olympic Steps…');
const rampY=x=>lerp(ST1,POD,clamp((Math.abs(x+5)-18)/112,0,1));
for(const d of D.decks){if(d.i===12937180)continue;const o=pts(d.p);if(THREE.ShapeUtils.isClockWise(o))o.reverse();let y;
 if(d.i===12940713)y=()=>ST1;else if(d.i===12942437||d.i===12942438)y=x=>rampY(x);
 else if(d.i===12937180)y=(x,n)=>7.4+.066*((x+17.4)*.73+(n-755.4)*.69);
 else y=()=>d.y;
 DK.poly(o,d.h.map(pts),y,wc);decks.push({o,h:d.h.map(pts),y});const solid=d.i===12940713||d.i===12942437||d.i===12942438;
 for(let i=0;i<o.length;i++){const p=o[i],q=o[(i+1)%o.length],a=y(p.x,p.y),b=y(q.x,q.y),bt=(s,yy)=>solid?hT(s.x,s.y)-.5:yy-1.5;
  DK.quad([p.x,bt(p,a),-p.y],[q.x,bt(q,b),-q.y],[q.x,b,-q.y],[p.x,a,-p.y],K('#cfcac0'));
  const L=Math.hypot(q.x-p.x,q.y-p.y);if(L>1&&!(p.y>229&&q.y>229&&p.y<240)&&!(p.y<186&&Math.abs(p.x)<30&&q.y<186)&&d.i!==12937180){tube(v(p.x,a+1.15,p.y),v(q.x,b+1.15,q.y),.05);tube(v(p.x,a+.62,p.y),v(q.x,b+.62,q.y),.025);for(let k=0;k<L;k+=2.2){const t=k/L,x=lerp(p.x,q.x,t),n=lerp(p.y,q.y,t),yy=lerp(a,b,t);tube(v(x,yy,n),v(x,yy+1.15,n),.03)}}}
 if(!solid)DK.poly(o,[],(x,n)=>y(x,n)-1.5,K('#8a867e'),false)}
{ // Olympic Steps
 const X0=-26.9,X1=13.1,tr=[K('#efeae1'),K('#e4dfd6'),K('#f6f1e9')],ri=K('#aaa69e'),nos=K('#3a3a3a');let py=ST0;
 for(let i=0;i<stair.length;i++){const[n,y]=stair[i],nx=i<stair.length-1?stair[i+1][0]:229.5;DK.quad([X0,py,-n],[X1,py,-n],[X1,y,-n],[X0,y,-n],ri);for(let x=X0;x<X1-.1;x+=1.5){const x1=Math.min(X1,x+1.5);DK.quad([x,y,-n],[x1,y,-n],[x1,y,-nx],[x,y,-nx],tr[(i*7+x*3|0)%3>>>0]||tr[0])}
  for(let k=0;k<8;k++)DK.quad([-24.3+k*4.52,y-.05,-n-.006],[-20.9+k*4.52,y-.05,-n-.006],[-20.9+k*4.52,y+.004,-n-.006],[-24.3+k*4.52,y+.004,-n-.006],nos);
  for(let k=0;k<8;k++)DK.quad([-24.3+k*4.52,y+.005,-n+.015],[-20.9+k*4.52,y+.005,-n+.015],[-20.9+k*4.52,y+.005,-n+.115],[-24.3+k*4.52,y+.005,-n+.115],nos);py=y}
 // pale sloped granite strips between flights, following each run and landing
 const sp=[];for(let f=0;f<4;f++){const a=stair[f*12],b=stair[f*12+11];sp.push([a[0]+.55,a[1]-ST_R+.03],[b[0]-.05,b[1]+.05]);if(f<3)sp.push([stair[f*12+12][0]+.55,b[1]+.05])}
 for(let k=0;k<=8;k++){const x=-24.9+k*4.52;for(let i=1;i<sp.length;i++){const[a,ya]=sp[i-1],[b,yb]=sp[i];DK.quad([x-.42,ya,-a],[x+.42,ya,-a],[x+.42,yb,-b],[x-.42,yb,-b],K('#ffffff'));for(const s of[-1,1])DK.quad([x+s*.42,ya-.3,-a],[x+s*.42,yb-.3,-b],[x+s*.42,yb,-b],[x+s*.42,ya,-a],K('#d8d4cc'))}}
 for(const x of[X0-.5,X1+.1]){DK.quad([x,2,-SN0-.6],[x,2,-SN1+4],[x,ST1+.55,-SN1+4],[x,ST0+.35,-SN0-.6],K('#e2ddd3'));DK.quad([x+.4,2,-SN1+4],[x+.4,2,-SN0-.6],[x+.4,ST0+.35,-SN0-.6],[x+.4,ST1+.55,-SN1+4],K('#e2ddd3'));DK.quad([x,ST0+.35,-SN0-.6],[x+.4,ST0+.35,-SN0-.6],[x+.4,ST1+.55,-SN1+4],[x,ST1+.55,-SN1+4],K('#f4efe6'))}
 decks.push({o:pts([X0,SN0,X1,SN0,X1,229.5,X0,229.5]),y:(x,n)=>stepY(n)});
 // handrails between the eight OSM flights
 // paired stainless rails with looped ends: one pair on every strip, one down the middle of every flight
 const railGeo=[];for(let k=0;k<17;k++){const x=-24.9+k*2.26;for(let f=0;f<4;f++){const a=stair[f*12],b=stair[f*12+11],n0=a[0]+.55,n1=b[0]-.45,y0=a[1]+.78,y1=b[1]+.92,w=.24;railGeo.push(new THREE.TubeGeometry(new(class extends THREE.Curve{getPoint(t,o=new V3()){const L=Math.hypot(n1-n0,y1-y0),A=Math.PI*w,P=2*(L+A);let d=(t%1)*P;let X,Y,N;if(d<L){const k=d/L;X=-w;Y=lerp(y0,y1,k);N=lerp(n0,n1,k)}else if((d-=L)<A){const a=Math.PI-d/w;X=Math.cos(a)*w;N=n1-Math.sin(a)*w;Y=y1}else if((d-=A)<L){const k=1-d/L;X=w;Y=lerp(y0,y1,k);N=lerp(n0,n1,k)}else{d-=L;const a=-d/w;X=Math.cos(a)*w;N=n0-Math.sin(a)*w;Y=y0}return o.set(x+X,Y,-N)}})(),110,.030,10,true));
   for(let q=0;q<4;q++){const t=(q+.12)/3.6,n=lerp(n0,n1,Math.min(1,t)),y=lerp(y0,y1,Math.min(1,t));tube(v(x,stepY(n)-.05,n),v(x,y-.10,n),.048);tube(v(x-w,y-.02,n),v(x,y-.12,n),.02);tube(v(x+w,y-.02,n),v(x,y-.12,n),.02)}}}
 {const m=new THREE.Mesh(mergeGeometries(railGeo),steel);m.castShadow=m.receiveShadow=true;scene.add(m)}
 // masts with stepped light brackets at the stair head
 for(const[x,n,h]of[[-31,226,26],[19,226,26],[-22,214,15],[-15,214,17],[3,214,17],[10,214,15],[-10,205,13],[-1,205,13]]){tube(v(x,ST1,n),v(x,ST1+h,n),h>20?.24:.12);for(let q=0;q<9;q++)tube(v(x-.22,ST1+h*.62+q*h*.04,n),v(x+.22,ST1+h*.62+q*h*.04,n),.04)}
 railGlow=[];for(let k=0;k<=8;k++){const x=-24.9+k*4.52;railGlow.push([v(x,ST0+1.0,SN0),v(x,ST1+.9,SN1)])}}
flushTubes(steel,10);

