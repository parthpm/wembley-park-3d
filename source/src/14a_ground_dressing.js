/* ---------- tree pits, fallen leaves, and the ducks ---------- */
/* what the ground is at a place: [road, grass, setts] 0..255, from the one copy of the class sheets that everybody shares (03_textures_ground.js) */
for(const c of[cCls,cCls2])c.getContext('2d').getImageData(0,0,c.width,c.height);/* read anew: what has been painted so far counts */
const groundCls=(()=>{return(x,n)=>{const c=x>CR[0]&&x<CR[2]&&n>CR[1]&&n<CR[3],sheet=c?cCls2:cCls,G=sheet.table(),i=clamp(c?(x-CR[0])/(CR[2]-CR[0])*G.w:(x-TR.x0)/GW*G.w,0,G.w-1)|0,j=clamp(c?(CR[3]-n)/(CR[3]-CR[1])*G.h:(TR.n0-n)/GH*G.h,0,G.h-1)|0;return sheet.rgb(i,j,G)}})();
const LKND=[0,2,3,5,6,8,9,10,11,14,15,1,13];
/* small things that only show close by are drawn cell by cell, 120 m square, and a cell only when you are near it */
const CELLM=120,CSEE=[];NATF.push(()=>{const p=cam.position;for(let i=0;i<CSEE.length;i++){const c=CSEE[i],m=c[0],r=c[3],v=Math.abs(c[1]-p.x)<r&&Math.abs(c[2]+p.z)<r&&(!c[4]||c[4](p));if(m.visible!==v)m.visible=v}});
const cells=(L,X,N)=>{const G=new Map();for(const q of L){const a=Math.floor(X(q)/CELLM),b=Math.floor(N(q)/CELLM),k=a+','+b,g=G.get(k);g?g[2].push(q):G.set(k,[(a+.5)*CELLM,(b+.5)*CELLM,[q]])}return[...G.values()]},
 /* now if it can be seen from the start, else when its turn comes; with random numbers of its own */
 cellAt=(x,n,fn)=>{const go=async()=>{const k=_ns;_ns=1+Math.floor(hash('cell'+x+n)*2e9);const r=fn();_ns=k;await r};return SLO.full||ZONE.seen(x,n,85)?go():later(x,n,85,go)};
function treeStakes(){proto('stake',(f,hi)=>{for(const w of[-.42,.42])f.rod(0,w,0,0,w,1.25,.038,SOFT,hi?8:5);f.box(0,0,1.0,.03,.92,.09,SOFT);f.box(.02,0,1.02,.035,.2,.06,RUBB)},90,24);
 for(const t of TREES)if(t[2]<5.2&&t[3]===undefined&&nearTown(t[0],t[1])&&hash(t[1]+'s'+t[0])<.35)stand('stake',t[0],t[1],hash(t[0]+'a')*3,hP(t[0],t[1]))}
const nearTown=(x,n)=>NEARBY(x,n)||Math.abs(x+20)<260&&n>120&&n<900;
/* the grille at the foot of a tree in paving, and the leaves under it (May: seven in ten are gone) */
async function dressTrees(){for(const[cx,cn,L]of cells(TREES.filter(t=>t[3]===undefined&&nearTown(t[0],t[1])),t=>t[0],t=>t[1]))await cellAt(cx,cn,()=>{const gr=GRATE(),O=[];let ng=0;
 for(const t of L){const[x,n,h]=t,c=groundCls(x,n),grass=c[1]>120;if(!grass&&c[0]<200&&c[1]<60&&!inMarketSquare(x,n)&&!(n>305&&n<726&&Math.abs(x-owX(n))<16)){gr.add(x,n,Math.abs(x-owX(n))<30?0:hash(x+'r')*1.57);ng++}
  const N=Math.min(190,(grass?12:80)+h*(t.k===0?8:4))*nu(.5,1.2)*(mobile?.4:1)*.3,R=h*.42;for(let i=0;i<N;i++){const a=nr()*6.283,r=R*Math.sqrt(nr())*nu(.5,1.9),X=x+Math.cos(a)*r,Z=n+Math.sin(a)*r;if(bldTop(X,Z)>-90||inWater(X,Z))continue;const g=groundCls(X,Z)[1]>120;O.push([X,Z,hP(X,Z)+(g?.022:.008),LKND[nr()*13|0],t.k===0?nu(.10,.17):nu(.05,.10),g?.35:.12])}}
 if(ng)CSEE.push([gr.end(),cx,cn,190]);litterMesh(O,cx,cn)})}
/* mallards: a lofted body, a head that looks about, and a slow paddle round their own patch of pond */
const DKS=[];
function launchDucks(){if(!DUCKS.length)return;const P=[],N=[],C_=[],ring=(L,k)=>{const pt=(r,t)=>[r[0],r[1]+Math.sin(t)*r[2],Math.cos(t)*r[3]];for(let i=1;i<L.length;i++)for(let j=0;j<k;j++){const a=j/k*6.283,b=(j+1)/k*6.283,A=L[i-1],B=L[i];for(const[r,t]of[[A,a],[B,a],[B,b],[A,a],[B,b],[A,b]]){const p=pt(r,t);P.push(...p);const m=new V3((A[2]-B[2])/(B[0]-A[0]+1e-4)*.6,Math.sin(t),Math.cos(t)).normalize();N.push(m.x,m.y,m.z);const c=new C(Math.sin(t)>.1?r[4]:r[5]);C_.push(c.r,c.g,c.b)}}};
 ring([[-.27,.115,.004,.01,'#2a2622','#d9d4c8'],[-.20,.10,.028,.05,'#37302a','#d9d4c8'],[-.10,.075,.07,.092,'#6f665c','#b7aea0'],[.02,.065,.08,.10,'#847a6e','#c3bcb0'],[.12,.065,.07,.082,'#5b3a28','#6d4630'],[.18,.08,.04,.048,'#4b2f22','#553526'],[.20,.09,.004,.01,'#4b2f22','#553526']],10);
 ring([[.125,.10,.034,.034,'#4b2f22','#4b2f22'],[.140,.145,.024,.026,'#e8e4da','#e8e4da'],[.147,.17,.025,.026,'#1e4d38','#1e4d38']],8);ring([[.10,.205,.004,.004,'#1e4d38','#1e4d38'],[.125,.205,.032,.03,'#1f5a40','#1a4634'],[.165,.203,.034,.03,'#246347','#1a4634'],[.20,.193,.018,.018,'#1e4d38','#1a4634'],[.215,.187,.009,.014,'#c9a22e','#b98f22'],[.262,.180,.004,.014,'#d3ad3a','#b98f22'],[.268,.180,.001,.004,'#d3ad3a','#b98f22']],8);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C_,3));
 const m=patch(M(0xffffff,.62,0,{vertexColors:true,side:2}),'varying vec3 vW;','vW=(instanceMatrix*vec4(transformed,1.)).xyz;','varying vec3 vW;'+LMG,{'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz)*uNight*.4;'}),q=new THREE.InstancedMesh(g,m,DUCKS.length),o=new THREE.Object3D(),c=new C(),W=DUCKS.map(([x,n,p],i)=>{const hen=hash('d'+x)<.5;q.setColorAt(i,hen?c.setRGB(1.25,1.0,.72):c.setRGB(1,1,1));return{x,n,y:p.y,r:Math.min(3.2,segD(p.p,x,n,true)-1.1),w:nu(.05,.11)*(nr()<.5?1:-1),f:nr()*6.28}});
 q.userData.live=1;q.frustumCulled=false;q.castShadow=false;q.receiveShadow=true;scene.add(q);DKS.push(...W);
 NATF.push(()=>{if(Math.hypot(cam.position.x-W[0].x,-cam.position.z-W[0].n)>260){q.visible=false;return}q.visible=true;const T_=U.uTime.value;for(let i=0;i<W.length;i++){const d=W[i],a=d.f+T_*d.w,e=1+.35*Math.sin(a*2.3+d.f),X=d.x+Math.cos(a)*d.r*e*.74,Z=d.n+Math.sin(a)*d.r*.6*e,b=a+.02*Math.sign(d.w),e2=1+.35*Math.sin(b*2.3+d.f),dx=d.x+Math.cos(b)*d.r*e2*.74-X,dn=d.n+Math.sin(b)*d.r*.6*e2-Z;o.position.set(X,d.y-.012+.004*Math.sin(T_*2.1+i),-Z);o.rotation.set(0,Math.atan2(dn,dx),.03*Math.sin(T_*1.7+i*2));o.updateMatrix();q.setMatrixAt(i,o.matrix)}q.instanceMatrix.needsUpdate=true})}

/* mark ground that something else now covers, so no lawn grows through it; colours as in paintGround */
function paintCls(list){
 for(const[tx,c,x0,n0,x1,n1]of[[tCls,cCls,TR.x0,NB,X1,TR.n0],[tCls2,cCls2,...CR]]){
  const g=c.getContext('2d'),sx=c.width/(x1-x0),sy=c.height/(n1-n0);
  c.paths(touch=>{
   for(const[P,col]of list){
    let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
    g.fillStyle=col;g.beginPath();
    P.forEach((p,i)=>{
     const x=(p[0]-x0)*sx,y=(n1-p[1])*sy;
     left=Math.min(left,x);right=Math.max(right,x);
     top=Math.min(top,y);bottom=Math.max(bottom,y);
     g[i?'lineTo':'moveTo'](x,y)
    });
    if(P.length)touch(left,top,right,bottom);
    g.fill()
   }
  });
  tx.needsUpdate=true
 }
}
/* cut ponds and play pits out of the coarse ground mesh, so their edges are ours to draw: a class colour nothing else uses means 'no ground here' */
const TURF=new Soup(),TG=K('#66783f');
function cutGround(){const gm=scene.children.find(m=>m.userData.x==='ground'&&!m.userData.yard);if(!gm)return;gm.material.userData.u.uHole.value=1;
 if(TURF.p.length){const t=TURF.mesh(mPave(0xffffff,2));t.castShadow=false;scene.add(t)}}
/* the bank: from the turf, down a wet earth lip, under the water */
const HOLES=[];
function pondBank(o){const q=ringOf(o),n=q.length,W=KM('#3d3223','soil'),D=KM('#2a2419','soil'),R=q.map((p,i)=>{const a=q[(i+n-1)%n],b=q[(i+1)%n],cw=THREE.ShapeUtils.isClockWise(q)?-1:1,dx=b.x-a.x,dn=b.y-a.y,l=Math.hypot(dx,dn)||1,ix=-dn/l*cw,iy=dx/l*cw;let w=Math.min(3,Math.max(.75,(hT(p.x,p.y)-o.y)*1.7));w=Math.min(w,Math.max(.35,lineGap(p.x,p.y)-.35));const X=(t)=>[p.x-ix*t,p.y-iy*t],T=X(w),M_=X(w*.45),h=hT(T[0],T[1])+.012,I=X(-.5),J=X(-1.6);return[[T,h],[M_,lerp(o.y,h,.42)+.02],[[p.x,p.y],o.y+.004],[I,o.y-.14],[J,o.y-.6]]});
 HOLES.push(R.map(r=>r[0][0].map((v,k)=>v+(r[1][0][k]-v)*.12)));for(let i=0;i<n;i++){const A=R[i],B=R[(i+1)%n];for(let k=1;k<5;k++){const P=v=>[v[0][0],v[1],-v[0][1]];k<2?TURF.quad(P(A[k-1]),P(B[k-1]),P(B[k]),P(A[k]),TG):SP.quad(P(A[k-1]),P(B[k-1]),P(B[k]),P(A[k]),k<3?W:D)}}
 return R}
