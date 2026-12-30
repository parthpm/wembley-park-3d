/* ---------- the lived-in layer beyond the detailed map: chimneys, dormers, bays, extensions, fences, sheds, parked and moving cars, lamps ---------- */
{const RC_=new Set(),RN_=new Set();const line=c=>{for(let i=3;i<c.length;i+=3){const L=Math.hypot(c[i]-c[i-3],c[i+1]-c[i-2]),m=Math.ceil(L/3)||1;for(let k=0;k<=m;k++){const x=lerp(c[i-3],c[i],k/m),n=lerp(c[i-2],c[i+1],k/m);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)RN_.add((Math.floor(x/60)+a)*10000+Math.floor(n/60)+b);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)RC_.add((Math.floor(x/3.4)+a)*10000+Math.floor(n/3.4)+b)}}};for(const c of D.chains)line(c);const rail8=(x,n)=>RC_.has(Math.floor(x/3.4)*10000+Math.floor(n/3.4));let r_=99;const R1=()=>(r_=(r_*16807)%2147483647)/2147483647,pk=a=>a[R1()*a.length|0],inC=(x,n)=>x>TR.x0+6&&x<X1-6&&n<TR.n0-6&&n>NB+6,gy=(x,n)=>inC(x,n)?hT(x,n):farH(x,n)-.05,cl=a=>a.map(c=>new C(c));
 // Assign the cell before rounding the pose to the float precision of
 // its final buffers. The survey includes positions right on the edge.
 const list=cell=>({cell,rows:nums(Float32Array),cells:[],by:new Map(),colours:[],lookup:new Map()});
 const put=(L,x,y,n,a,sx,sy,sz,c,tilt=0)=>{
  const {cell,cells,by,rows,lookup,colours}=L;
  const u=Math.floor(x/cell),v=Math.floor(-n/cell),key=u*1000+v;
  let h=by.get(key);
  if(h===undefined){
   h=cells.length;by.set(key,h);
   cells.push({st:0,n:0,x:(u+.5)*cell,y:0,z:(v+.5)*cell,r:0,y0:1e9,y1:-1e9})
  }
  cells[h].n++;
  let col=lookup.get(c.r);
  if(col===undefined||colours[col*3+1]!==c.g||colours[col*3+2]!==c.b){
   let j=0;
   while(j<colours.length&&(colours[j]!==c.r||colours[j+1]!==c.g||colours[j+2]!==c.b))j+=3;
   if(j===colours.length)colours.push(c.r,c.g,c.b);
   col=j/3;lookup.set(c.r,col)
  }
  const q=Math.cos(a),s=Math.sin(a),m=rows.room(11),i=rows.n;
  m[i]=q*sx;m[i+1]=tilt*sx;m[i+2]=-s*sx;m[i+3]=sy;
  m[i+4]=s*sz;m[i+5]=q*sz;m[i+6]=x;m[i+7]=y;m[i+8]=-n;
  m[i+9]=h;m[i+10]=col;rows.n=i+11
 };
 const mk=async(geo,mat,L,maxD)=>{
  const {cells,cell,rows}=L,n=rows.n/11;
  if(!n)return;
  const S=rows.a,pose=new Float32Array(n*9),colours=new Float32Array(L.colours);
  const tint=new (colours.length<=256*3?Uint8Array:Uint32Array)(n);
  let st=0;cells.forEach(c=>{c.st=st;st+=c.n;c.n=0});
  const lay=(i,e)=>{
   for(;i<e;i++){
    const j=i*11,c=cells[S[j+9]],o=c.st+c.n++;
    for(let k=0;k<9;k++)pose[o*9+k]=S[j+k];
    tint[o]=S[j+10];
    const y=S[j+7];if(y<c.y0)c.y0=y;if(y>c.y1)c.y1=y
   }
  };
  for(let i=0;i<n;i+=2000)lay(i,Math.min(n,i+2000));
  cells.forEach(c=>{c.y=(c.y0+c.y1)/2;c.r=cell*.72+(c.y1-c.y0)/2+8});
  rows.a=null;L.by=L.lookup=null;
  const cap=capacityOf(cells,cell,maxD),q=new THREE.InstancedMesh(geo,mat,cap);
  q.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3);
  q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);q.frustumCulled=false;q.count=0;q.userData={live:1,x:'farlife'};
  scene.add(q);
  POOLS.push(farTable({packed:{pose,colours,tint},cells,maxD,minD:0,near:q,far:null,h:-1}));
  return q
 };
 const box=new THREE.BoxGeometry(1,1,1).toNonIndexed();{const p=box.attributes.position,k=[];for(let i=0;i<p.count;i+=3)if(!(p.getY(i)<0&&p.getY(i+1)<0&&p.getY(i+2)<0))k.push(i,i+1,i+2);for(const n of['position','normal','uv']){const a=box.attributes[n],s=a.itemSize,d=[];for(const i of k)for(let e=0;e<s;e++)d.push(a.array[i*s+e]);box.setAttribute(n,new THREE.Float32BufferAttribute(d,s))}box.translate(0,.5,0)}
 const life=o=>patch(M(0xffffff,.9,0,o),'varying vec3 vW;','vW=(instanceMatrix*vec4(transformed,1.)).xyz;','varying vec3 vW;'+LMG,{'color_fragment':'#include <color_fragment>\ndiffuseColor.rgb*=.72+.5*fbm(vW.xz*1.3+vW.y*2.1);'});
 // two-storey front bay with its gable, the signature of these streets
 const bay=(()=>{const P=[],Cl=[],q=(a,b,c,d,k)=>{for(const e of d?[a,b,c,a,c,d]:[a,b,c]){P.push(...e);Cl.push(...k)}},W=[1,1,1],G=[.05,.06,.07],F=[.8,.8,.78],T=[.30,.13,.09],w=.5,z=1,H=1;
  const v0=-w*.62;q([-w,0,0],[v0,0,z],[v0,H,z],[-w,H,0],W);q([v0,0,z],[-v0,0,z],[-v0,H,z],[v0,H,z],W);q([-v0,0,z],[w,0,0],[w,H,0],[-v0,H,z],W);
  for(const[a,b]of[[.13,.40],[.60,.86]]){const e=.015;q([v0*.94,a,z+e],[-v0*.94,a,z+e],[-v0*.94,b,z+e],[v0*.94,b,z+e],F);for(let i=0;i<3;i++){const l=-.94+i*.64,r=l+.58;q([-v0*l,a+.02,z+e*2],[-v0*r,a+.02,z+e*2],[-v0*r,b-.02,z+e*2],[-v0*l,b-.02,z+e*2],G)}for(const s of[-1,1]){const A=[s*w*.93,a+.02,.14],B=[s*w*.66,a+.02,.9];s>0?q([B[0]+e,a,B[2]],[A[0]+e,a,A[2]],[A[0]+e,b,A[2]],[B[0]+e,b,B[2]],G):q([A[0]-e,a,A[2]],[B[0]-e,a,B[2]],[B[0]-e,b,B[2]],[A[0]-e,b,A[2]],G)}}
  const g=1.13,y=1.36,b=-3.2;q([-w*g,H,z+.12],[w*g,H,z+.12],[0,y,z+.12],0,F);q([-w*g,H-.02,z+.3],[0,y,z+.3],[0,y,b],[-w*g,H-.02,b],T);q([0,y,z+.3],[w*g,H-.02,z+.3],[w*g,H-.02,b],[0,y,b],T);
  const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('color',new THREE.Float32BufferAttribute(Cl,3));o.computeVertexNormals();return o})();
 const car=(()=>{const P=[],Cl=[],ring=(z,y,hx,hz)=>[[-hx,y,-hz+z],[hx,y,-hz+z],[hx,y,hz+z],[-hx,y,hz+z]],q=(a,b,c,d,k)=>{for(const e of[a,b,c,a,c,d]){P.push(...e);Cl.push(...k)}},sk=(A,B,k)=>{for(let i=0;i<4;i++){const j=(i+1)%4;q(A[j],A[i],B[i],B[j],k)}},B0=[1,1,1],K0=[.03,.03,.035],G0=[.05,.06,.07],a=ring(0,.12,2.0,.82),b=ring(0,.42,2.12,.88),c=ring(0,.86,2.06,.86),d=ring(0,.92,1.35,.80).map(p=>[p[0]-.22,p[1],p[2]]),e=ring(0,1.42,.82,.66).map(p=>[p[0]-.30,p[1],p[2]]);
  sk(a,b,K0);sk(b,c,B0);q(c[3],c[2],c[1],c[0],B0);sk(d,e,G0);q(e[3],e[2],e[1],e[0],B0);for(const x of[-1.32,1.3])for(const s of[-1,1]){const n=[],z=s*.895;for(let i=0;i<8;i++){const t=i*Math.PI/4;n.push([x+Math.cos(t)*.33,.33+Math.sin(t)*.33,z])}for(let i=1;i<7;i++){for(const g of s>0?[n[0],n[i],n[i+1]]:[n[0],n[i+1],n[i]]){P.push(...g);Cl.push(.02,.02,.022)}}}
  for(const s of[-1,1]){q([2.125,.55,s*.62-.17],[2.125,.55,s*.62+.17],[2.115,.72,s*.62+.17],[2.115,.72,s*.62-.17],[.9,.9,.85]);q([-2.125,.55,s*.62+.17],[-2.125,.55,s*.62-.17],[-2.115,.74,s*.62-.17],[-2.115,.74,s*.62+.17],[.35,.02,.02])}
  const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('color',new THREE.Float32BufferAttribute(Cl,3));o.computeVertexNormals();return o})();
 /* sorted into squares by counting, a square at a time */
 const roofL=list(150),gardL=list(120),bayL=list(150),carL=list(120),markL=list(150),brick=cl(['#6e4334','#7d5240','#5d443a','#84644e']),tileC=cl(['#7a4a3a','#5f4a42','#55504b','#6b4238']),rend=cl(['#cfcabd','#c4b698','#8a5a48','#d8d5cc','#a08c76','#b9ae9c']),fen=cl(['#7b6a55','#6a5a49','#8a7a66','#5b5147','#93866f','#4a5a36','#55643c']),shed=cl(['#7a6b58','#5f6b58','#8b8579','#6d5a48']),flat=cl(['#9c9890','#7c7a76','#b4b0a6','#c3beb2']),paint=cl(['#1b1c1e','#8f9396','#e6e6e4','#4a4e53','#b9bcbe','#22304a','#7a1a1c','#2e2f31','#e9e9e7','#5b6470','#143a2c']);
 const plot=u=>{let[x,n,a,uw,hw,gb,gf,gr,ev,rg,ty,e0,e1,core]=u;if(core&&(NEARBY(x,n)||Math.hypot(x+420,n+215)<75||Math.hypot(x-20,n-320)<980))return;const c=Math.cos(a),s=Math.sin(a),tx=-s,tn=c,at=(f,t)=>[x+c*f+tx*t,n+s*f+tn*t],h=R1(),rise=rg-ev,G=(f,t)=>{const p=at(f,t);return gy(p[0],p[1])};
  if(!core){if(uw>4&&h<.72){const p=at(-.2,ty===1&&e0&&e1?.6:e0?-uw/2+.4:uw/2);put(roofL,p[0],rg-.75-(ty===1?.5:0),p[1],a,1.15,1.85,.62,pk(brick));put(roofL,p[0],rg+1.05-(ty===1?.5:0),p[1],a,.75,.32,.22,brick[1])}
   if(h>.70&&ev-gr>4&&hw>3){const p=at(-hw*.52,0),w=uw*(.5+R1()*.3);put(roofL,p[0],ev+rise*.16,p[1],a,hw*.86,rise*.80,w,pk(tileC));const q=at(-hw*.955,0);put(roofL,q[0],ev+rise*.32,q[1],a,.06,rise*.46,w*.6,K('#20262b'))}
   if(gf>2.2&&ev-gr>4.2&&h>.13&&h<.80&&hw>2.6&&ty<2){const p=at(hw-.05,(Math.round(x+n)&1?1:-1)*uw*.17);put(bayL,p[0],gr-.1,p[1],a+Math.PI/2,Math.min(3.1,uw*.46),ev-gr-.05,.85,pk(rend))}}
  // a garden ends where the railway land, a road or another building begins (the mapped depth is only a distance)
  if(gb>3&&(inC(x,n)||RN_.has(Math.floor(x/60)*10000+Math.floor(n/60)))){let g=0;for(let k=1;k<=gb+1;k+=2){let bad=false;for(const w of[-uw/2,0,uw/2]){const p=at(-hw-k,w);if(rail8(p[0],p[1])||inC(p[0],p[1])&&(lineGap(p[0],p[1])<.4||k>2.2&&bldTop(p[0],p[1])>-90)){bad=true;break}}if(bad)break;g=k}gb=Math.min(gb,Math.max(0,g-.4))}
  if(gb>3){const el=R1();let ex=0;if(el<.48){ex=Math.min(gb*.55,2.6+R1()*2);const p=at(-hw-ex/2,(R1()-.5)*uw*.2);put(gardL,p[0],gr-.6,p[1],a,ex,3.3+R1()*.5,uw*(el<.2?.94:.55),el<.25?pk(rend):pk(flat))}
   for(const sd of e1?[-1,1]:[-1]){const L=gb-.2;if(L<2)break;const N=Math.max(1,inC(x,n)?Math.ceil(L/4.5):Math.ceil(L/9));for(let i=0;i<N;i++){const f0=-hw-L*i/N,f1=-hw-L*(i+1)/N,y0=G(f0,sd*uw/2),y1=G(f1,sd*uw/2),p=at((f0+f1)/2,sd*uw/2),hd=R1()<.24&&!inC(x,n);put(gardL,p[0],(y0+y1)/2-.15,p[1],a,L/N,hd?1.95+R1()*.7:1.9,hd?.75:.07,hd?fen[5+(R1()*2|0)]:fen[R1()*5|0],-(y1-y0)/(L/N))}}
   {const p=at(-hw-gb+.1,0),hd=R1()<.3&&!inC(x,n);put(gardL,p[0],gy(p[0],p[1])-.2,p[1],a,hd?.9:.07,hd?2.4:2,uw,hd?pk(fen.slice(5)):pk(fen))}
   if(gb>9&&R1()<.55){const p=at(-hw-gb+1.7,(R1()-.5)*uw*.5);put(gardL,p[0],gy(p[0],p[1])-.1,p[1],a,2+R1()*1.4,2.2+R1()*.4,1.8+R1()*1.8,pk(shed))}}
  if(!core&&gf>4.5&&gf<14){const f=hw+gf-2.3,w=R1();if(w<.62){const p=at(f,-uw*.22);put(gardL,p[0],gy(p[0],p[1])-.2,p[1],a,.24,1.05,uw*.52,w<.4?pk(brick):fen[5])}if(R1()<.40&&gf>5.6){const p=at(hw+gf*.5-.2,uw*.24);put(carL,p[0],gy(p[0],p[1]),p[1],a+(R1()<.5?Math.PI:0),1,.96+R1()*.12,1,pk(paint))}}};for(const u of FARU)plot(u);
 // streets: cars at the kerb, centre lines, lamps
 const lampP=[],street=({w,q})=>{let k=R1()*9,m=0,lp=8,sd=1;for(let i=1;i<q.length;i++){const[ax,an]=q[i-1],dx=q[i][0]-ax,dn=q[i][1]-an,L=Math.hypot(dx,dn);if(L<1)continue;const a=Math.atan2(dn,dx),tx=dx/L,tn=dn/L,sl=(gy(q[i][0],q[i][1])-gy(ax,an))/L;
   for(;k<L-2.5;k+=5.6+(R1()<.45?6*R1()*3:0))if(w<3.8&&k>2.5){for(const s of[-1,1])if(R1()<.52){const o=(w-.75)*s,x=ax+tx*k-tn*o,n=an+tn*k+tx*o;if(!inC(x,n))put(carL,x,farH(x,n)-.24,n,a+(s>0?Math.PI:0)+(R1()-.5)*.04,1,.94+R1()*.2,1,pk(paint),s>0?-sl:sl)}}k-=L;
   if(w>3.3)for(;m<L;m+=9){const x=ax+tx*m,n=an+tn*m;if(!inC(x,n))put(markL,x,farH(x,n)-.32,n,a,w>6?6:3.4,.06,.13,K('#d8d6cf'),sl)}m-=L;
   for(;lp<L;lp+=34,sd=-sd){const o=(w+.9)*sd,x=ax+tx*lp-tn*o,n=an+tn*lp+tx*o;if(!inC(x,n)){const y=farH(x,n);lampP.push(x-(-tn*sd)*1.1,y+7.3,-(n-(tx*sd)*1.1));put(gardL,x,y-.3,n,a+(sd>0?-Math.PI/2:Math.PI/2),.13,7.6,.13,K('#4a4e50'));put(gardL,x+tn*sd*.6,y+7.25,n-tx*sd*.6,a+Math.PI/2,1.4,.12,.16,K('#5a5e60'))}}lp-=L}};for(const r of FARR)street(r);
 const mV=life({vertexColors:true}),mC=M(0xffffff,.38,.1,{vertexColors:true});
 await mk(box,life(),roofL,700);await mk(box,mV.clone?life():mV,gardL,mobile?220:340);await mk(bay,mV,bayL,mobile?300:480);await mk(car,mC,carL,mobile?300:640);await mk(box,M(0xffffff,.8),markL,520);RC_.clear();RN_.clear();FARU.length=0;
 {const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(lampP,3));const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uNight:U.uNight,uFog:U.uFog},vertexShader:'uniform float uNight;varying float vK;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float d=-p.z;gl_Position=uNight<.2?vec4(0.,0.,9.,1.):projectionMatrix*p;gl_PointSize=clamp(1500./d,1.6,26.);vK=smoothstep(.2,.8,uNight)*exp(-d*.00034)*clamp(d/60.,.2,1.);}',fragmentShader:'varying float vK;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.72,.42)*vK*(smoothstep(.45,.1,r)*2.2+.22*smoothstep(1.,.1,r)),1.);}'});const p=new THREE.Points(g,m);p.frustumCulled=false;scene.add(p)}
 // through traffic on the main roads, so the city moves
 {const R=FARR.filter(r=>r.w>3.3&&r.q.length>1).map(r=>{const S=[0];for(let i=1;i<r.q.length;i++)S.push(S[i-1]+Math.hypot(r.q[i][0]-r.q[i-1][0],r.q[i][1]-r.q[i-1][1]));return{...r,S,L:S.at(-1)}}),E=new Map(),ky=p=>Math.round(p[0]/3)+','+Math.round(p[1]/3);R.forEach((r,i)=>{for(const[e,d]of[[0,1],[r.q.length-1,-1]]){const k=ky(r.q[e]);(E.get(k)||E.set(k,[]).get(k)).push([i,d])}});
  const N=mobile?90:320,big=R.filter(r=>r.L>25),Cs=[],m=new THREE.InstancedMesh(car,mC,N),A=m.instanceMatrix.array;for(let i=0;i<N;i++){const r=pk(big);Cs.push({i:R.indexOf(r),d:R1()<.5?1:-1,s:R1()*r.L,v:(r.w>6?15:9)*(.8+R1()*.4),k:0});m.setColorAt(i,pk(paint));A[i*16+15]=1}
  FARR.length=0;m.frustumCulled=false;m.userData={live:1,x:'farlife'};let lt=0;m.onBeforeRender=()=>{const t=U.uTime.value,dt=Math.min(.1,t-lt);if(t===lt)return;lt=t;for(let j=0;j<N;j++){const c=Cs[j];let r=R[c.i];c.s+=c.v*dt;if(c.s>=r.L){const e=ky(r.q[c.d>0?r.q.length-1:0]),o=E.get(e);let p=null;for(let z=0;z<o.length;z++){const y=o[(z+j+c.k)%o.length];if(y[0]!==c.i&&(!p||Math.abs(R[y[0]].w-r.w)<Math.abs(R[p[0]].w-r.w)))p=y}c.k++;c.s=0;if(p){c.i=p[0];c.d=p[1]}else c.d=-c.d;r=R[c.i]}
    const s=c.d>0?c.s:r.L-c.s;let i=1;while(i<r.S.length-1&&r.S[i]<s)i++;const a=r.q[i-1],b=r.q[i],l=r.S[i]-r.S[i-1]||1,u=clamp((s-r.S[i-1])/l,0,1),tx=(b[0]-a[0])/l*c.d,tn=(b[1]-a[1])/l*c.d,o=r.w>6?r.w*(j&1?.62:.28):r.w*.5,x=lerp(a[0],b[0],u)-tn*o,n=lerp(a[1],b[1],u)+tx*o,h=inC(x,n)?-90:0;const z=j*16;A[z]=tx;A[z+2]=-tn;A[z+5]=1;A[z+8]=tn;A[z+10]=tx;A[z+12]=x;A[z+13]=farH(x,n)-.24+h;A[z+14]=-n}m.instanceMatrix.needsUpdate=true};scene.add(m)}
}
