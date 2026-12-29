let GRATE=null;
/* ---------- street kit: everything that stands on Olympic Way, the concourse and Arena Square, built close up ----------
   One atlas, one material, three meshes (stadium front, Olympic Way, Arena Square), so the whole lot costs three draw calls.
   Words on things, and where they were read:
   THANKS FOR VISITING WEMBLEY, Wembley Park / Wembley Stadium / Wembley Central (totems, photographs p000 and p049);
   The Emirates FA Cup Final, Chelsea v Manchester City, 15:00 KO (wembleystadium.com, 11 May 2026); Hello Wembley Park (p037); POLICE and METROPOLITAN POLICE on the vans (p000);
   BOBBY MOORE on the statue's base (photographs on Wikimedia Commons). The musicians' pitch outside BOXPARK: wembleypark.com/news/busking-back-live-music-returns-wembley-park. */
tick('Dressing Olympic Way…');
const SK_PAINT=[.55,0,0,0],SK_CLOTH=[.9,0,0,0],SK_TIMB=[.72,0,0,0],SK_STL=[.30,1,0,0],SK_GAL=[.48,.85,0,0],SK_GLOSS=[.18,0,0,0],SK_LITE=[.5,0,1,0],SK_WAFT=[.9,0,0,.05],SK_WHITE=K('#ffffff');
const STREETKIT=(()=>{const S=2048,[c,g]=canv(S,S);let x=16,y=8,rh=0;g.fillStyle='#fff';g.fillRect(0,0,12,12);
 // pictures are queued, then packed tallest first
 const QU=[],art=(w,h,f)=>{const r=[0,0,0,0];QU.push([w,h,f,r]);return r},pack=()=>{QU.sort((a,b)=>b[1]-a[1]);for(const[w,h,f,r]of QU){if(x+w+8>S){x=8;y+=rh+8;rh=0}if(y+h>S)throw new Error('street atlas full');g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();f(g,w,h);g.restore();r[0]=x/S;r[1]=1-(y+h)/S;r[2]=(x+w)/S;r[3]=1-y/S;x+=w+8;rh=Math.max(rh,h)}sent(t)};
 const t=tex(c);const mat=cardM(0,t,.5);
 class Kit{constructor(){this.p=[];this.n=[];this.c=[];this.u=[];this.m=[]}
  tri(P,N,Uv,col,mt){for(let i=0;i<3;i++){this.p.push(P[i][0],P[i][1],P[i][2]);this.n.push(N[i][0],N[i][1],N[i][2]);this.c.push(col.r,col.g,col.b);this.u.push(Uv[i][0],Uv[i][1]);this.m.push(mt[0],mt[1],mt[2],mt[3]||0)}}
  mesh(){const G=new THREE.BufferGeometry(),A=(n,a,k)=>G.setAttribute(n,new THREE.Float32BufferAttribute(a,k));A('position',this.p,3);A('normal',this.n,3);A('color',this.c,3);A('uv',this.u,2);A('aM',this.m,4);const m=new THREE.Mesh(G,mat);m.castShadow=m.receiveShadow=true;m.userData.x='kit';this.p=this.n=this.c=this.u=this.m=null;scene.add(m);if(Q.has('shot'))console.info('kit triangles',G.attributes.position.count/3);return m}}
 const W0=[6/S,1-6/S],cache={},WU=[[0,0],[1,0],[1,1],[0,1]];
 const geo=(k,f)=>cache[k]||(cache[k]=(()=>{let q=f();if(q.index)q=q.toNonIndexed();return{p:q.attributes.position.array,n:q.attributes.normal.array,u:q.attributes.uv?.array}})());
 // a frame standing on the ground at (x,n): local x runs along the thing, y up, z towards whoever stands in front of it
 const at=(kit,x,n,r=0,y=hP(x,n))=>{const c_=Math.cos(r),s_=Math.sin(r),T=(a,b,d)=>[x+a*c_+d*s_,y+b,-n-a*s_+d*c_],R=(a,b,d)=>[a*c_+d*s_,b,-a*s_+d*c_];const f={x,n,y,r,
  q(a,b,c,d,col,mt,uv){const e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],z=d[0]===a[0]&&d[1]===a[1]&&d[2]===a[2]?c:d,h=[z[0]-a[0],z[1]-a[1],z[2]-a[2]];let N=[e[1]*h[2]-e[2]*h[1],e[2]*h[0]-e[0]*h[2],e[0]*h[1]-e[1]*h[0]];const L=Math.hypot(...N)||1;N=R(N[0]/L,N[1]/L,N[2]/L);const P=[a,b,c,d].map(p=>T(...p)),Q=uv?WU.map(([i,j])=>[uv[0]+(uv[2]-uv[0])*i,uv[1]+(uv[3]-uv[1])*j]):[W0,W0,W0,W0];for(const t of(d===a?[[0,1,2]]:[[0,1,2],[0,2,3]]))kit.tri(t.map(i=>P[i]),[N,N,N],t.map(i=>Q[i]),col,mt);return f},
  // box: centred in x and z, sitting on y0; o.b bevel, o.a turn, o.t tilt, o.uv picture on the front, o.top picture on top
  box(cx,y0,cz,w,h,d,col,mt=SK_PAINT,o={}){const b=o.b||0,W=w/2,D=d/2,ca=Math.cos(o.a||0),sa=Math.sin(o.a||0),tl=o.t||0,P=(a,y,z)=>{const y2=y*Math.cos(tl)-z*Math.sin(tl),z2=y*Math.sin(tl)+z*Math.cos(tl);return[cx+a*ca+z2*sa,y0+y2,cz-a*sa+z2*ca]},w1=W-b,d1=D-b;
   f.q(P(-w1,b,D),P(w1,b,D),P(w1,h-b,D),P(-w1,h-b,D),col,mt,o.uv);f.q(P(w1,b,-D),P(-w1,b,-D),P(-w1,h-b,-D),P(w1,h-b,-D),col,mt,o.uv2);f.q(P(W,b,d1),P(W,b,-d1),P(W,h-b,-d1),P(W,h-b,d1),col,mt);f.q(P(-W,b,-d1),P(-W,b,d1),P(-W,h-b,d1),P(-W,h-b,-d1),col,mt);f.q(P(-w1,h,d1),P(w1,h,d1),P(w1,h,-d1),P(-w1,h,-d1),col,mt,o.top);if(y0+(o.t?1:0)>.3)f.q(P(-w1,0,-d1),P(w1,0,-d1),P(w1,0,d1),P(-w1,0,d1),col,mt);
   if(b){for(const s of[1,-1]){f.q(P(s*w1,b,s*D),P(s*W,b,s*d1),P(s*W,h-b,s*d1),P(s*w1,h-b,s*D),col,mt);f.q(P(s*W,b,-s*d1),P(s*w1,b,-s*D),P(s*w1,h-b,-s*D),P(s*W,h-b,-s*d1),col,mt);f.q(P(-s*w1,h-b,s*D),P(s*w1,h-b,s*D),P(s*w1,h,s*d1),P(-s*w1,h,s*d1),col,mt);f.q(P(s*W,h-b,s*d1),P(s*W,h-b,-s*d1),P(s*w1,h,-s*d1),P(s*w1,h,s*d1),col,mt);
    // A chamfer meets the two end bevels at a triangle. Leaving it out
    // exposes the back of the block at eye height beside the crossing.
    if(o.cap)for(const t of[1,-1]){
     const A=P(s*w1,h-b,t*D),B=P(s*W,h-b,t*d1),C=P(s*w1,h,t*d1);
     f.q(A,s===t?B:C,s===t?C:B,A,col,mt);
    }
   }}return f},
  geo(k,mk,M4,col,mt,uv){const e=geo(k,mk),A=M4.elements,NM=new THREE.Matrix3().getNormalMatrix(M4).elements,L=e.p.length/3;for(let i=0;i<L;i+=3){const P=[],N=[],Q=[];for(let j=i;j<i+3;j++){const a=e.p[j*3],b=e.p[j*3+1],d=e.p[j*3+2],u=e.n[j*3],v_=e.n[j*3+1],w=e.n[j*3+2];P.push(T(A[0]*a+A[4]*b+A[8]*d+A[12],A[1]*a+A[5]*b+A[9]*d+A[13],A[2]*a+A[6]*b+A[10]*d+A[14]));const nx=NM[0]*u+NM[3]*v_+NM[6]*w,ny=NM[1]*u+NM[4]*v_+NM[7]*w,nz=NM[2]*u+NM[5]*v_+NM[8]*w,l=Math.hypot(nx,ny,nz)||1;N.push(R(nx/l,ny/l,nz/l));Q.push(uv&&e.u?[uv[0]+(uv[2]-uv[0])*e.u[j*2],uv[1]+(uv[3]-uv[1])*e.u[j*2+1]]:W0)}kit.tri(P,N,Q,col,mt)}return f},
  cyl(a,b,r0,col,mt=SK_PAINT,o={}){const p=new V3(...a),q=new V3(...b),d=q.clone().sub(p),L=d.length(),sg=o.s||8,tp=o.r1===undefined?1:o.r1/r0,M4=new THREE.Matrix4().compose(p.clone().add(q).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),d.divideScalar(L||1)),new V3(r0,L,r0));return f.geo('c'+sg+'_'+tp.toFixed(3)+(o.o?'o':''),()=>new THREE.CylinderGeometry(tp,1,1,sg,1,!!o.o),M4,col,mt,o.uv)},
  ball(a,rx,ry,rz,col,mt=SK_PAINT,s=8,uv){return f.geo('s'+s,()=>new THREE.SphereGeometry(1,s,Math.max(4,s*.7|0)),new THREE.Matrix4().compose(new V3(...a),new THREE.Quaternion(),new V3(rx,ry,rz)),col,mt,uv)},
  ring(a,R0,r,col,mt=SK_PAINT,rx=0,sg=14){return f.geo('t'+(r/R0).toFixed(3)+sg,()=>new THREE.TorusGeometry(1,r/R0,6,sg),new THREE.Matrix4().compose(new V3(...a),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,0,0)),new V3(R0,R0,R0)),col,mt)},
  // flat picture facing z, optional turn and lean
  pic(cx,cy,cz,w,h,uv,col=SK_WHITE,mt=SK_CLOTH,a=0,l=0){const ca=Math.cos(a),sa=Math.sin(a),cl=Math.cos(l),sl=Math.sin(l),P=(i,j)=>{const z=-j*sl;return[cx+i*ca+z*sa,cy+j*cl,cz-i*sa+z*ca]};return f.q(P(-w/2,-h/2),P(w/2,-h/2),P(w/2,h/2),P(-w/2,h/2),col,mt,uv)},
  // solid to the bike: circles at (local x, local z, radius)
  ob(...a){for(const[u,w,r_]of a){const p=T(u,0,w);PLOB.push([p[0],-p[2],r_])}return f},
  who(...a){for(const[u,w]of a){const p=T(u,0,w);PLP.push([p[0],-p[2]])}return f},pos:T};return f};
 return{art,pack,Kit,at,mat,tex:t}})();
/* the bronze on the terrace: stone H high, half as wide as b0 below and b1 above, the slab, the figure's scale; tone: how worn (0 to 1), and which way the weather went there */
const STATUE={H:2.22,b0:1.06,b1:.86,sl:.73,k:2.01,M:[.55,.22,0,0],/* the same five colours stand in pipeline/statue/picture.py */tone:(()=>{const D=K('#1c1916'),B=K('#4a4a42'),G=K('#838f8c'),W=K('#ccd5d2'),T=K('#6a8f89');return(v,n)=>{const c=new THREE.Color().copy(D).lerp(B,clamp(v/.36,0,1)).lerp(G,sst(.30,.56,v)).lerp(W,sst(.60,1.02,v)*.85);return c.lerp(n>0?T:B,clamp(Math.abs(n)*.30,0,.34))}})()};
const FAMEROW=i=>[-158.9+i*.235,212.5+i*1.55,Math.PI/2-.15],DRYJETS=[],WAY_SEATS=[];/* seats on the timber tree beds and in the grove: 14b_c_walks */
{const{art,Kit,at}=STREETKIT,INX=K('#a4a6a6'),ALU=K('#c9cdcf'),CON=K('#aaa69c'),BLK=K('#17181a'),TIM=K('#8d6d4c'),TIM2=K('#6f5237'),TEAL=K('#0f8f8a'),A={};
 /* ---- artwork ---- */
 A.leaf=art(256,256,(g,w,h)=>{const cs=['#2f4a22','#3f6129','#557a33','#274020','#6c8b3e'];for(let i=0;i<120;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*w*.42;g.save();g.translate(w/2+Math.cos(a)*r,h*.54+Math.sin(a)*r*.86);g.rotate(rnd()*6.28);g.fillStyle=cs[i%5];g.beginPath();g.ellipse(0,0,15+rnd()*9,5.5+rnd()*4,0,0,7);g.fill();g.strokeStyle='rgba(190,210,140,.35)';g.lineWidth=1;g.beginPath();g.moveTo(-14,0);g.lineTo(14,0);g.stroke();g.restore()}});
 A.flow=art(256,256,(g,w,h)=>{for(let i=0;i<46;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*w*.36,X=w/2+Math.cos(a)*r,Y=h*.42+Math.sin(a)*r*.8;g.strokeStyle='#4c6b32';g.lineWidth=3;g.beginPath();g.moveTo(w/2,h);g.quadraticCurveTo(w/2,h*.7,X,Y);g.stroke()}for(let i=0;i<46;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*w*.37,X=w/2+Math.cos(a)*r,Y=h*.38+Math.sin(a)*r*.8,k=9+rnd()*9;g.fillStyle=['#e7d6df','#c43f62','#e9b04a','#f3efe6','#8a5aa8'][i%5];for(let q=0;q<6;q++){g.beginPath();g.ellipse(X+Math.cos(q*1.05)*k*.7,Y+Math.sin(q*1.05)*k*.7,k*.6,k*.42,q*1.05,0,7);g.fill()}g.fillStyle='#6d5320';g.beginPath();g.arc(X,Y,k*.3,0,7);g.fill()}});
 A.grille=art(256,256,(g,w,h)=>{g.fillStyle='#6d6a66';g.fillRect(0,0,w,h);g.fillStyle='#26272a';g.fillRect(8,8,w-16,h-16);g.fillStyle='#0a0a0b';for(let r=0;r<5;r++){const R=46+r*19,n=16+r*8;for(let i=0;i<n;i++){const a=(i+.5*(r&1))/n*6.283;if(Math.max(Math.abs(Math.cos(a)*R),Math.abs(Math.sin(a)*R))>w/2-18)continue;g.save();g.translate(w/2+Math.cos(a)*R,h/2+Math.sin(a)*R);g.rotate(a);g.beginPath();g.roundRect(-7,-2.6,14,5.2,2.6);g.fill();g.restore()}}g.fillStyle='#4a3d2c';g.beginPath();g.arc(w/2,h/2,34,0,7);g.fill();g.fillStyle='#5d4d38';for(let i=0;i<70;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*32;g.fillRect(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r,3,2)}g.strokeStyle='#3c3d40';g.lineWidth=2;g.beginPath();g.moveTo(w/2,8);g.lineTo(w/2,h/2-34);g.moveTo(w/2,h/2+34);g.lineTo(w/2,h-8);g.stroke()});
 A.drain=art(512,40,(g,w,h)=>{g.fillStyle='#5b5a57';g.fillRect(0,0,w,h);g.fillStyle='#2b2c2e';g.fillRect(0,4,w,h-8);g.fillStyle='#070708';for(let i=0;i<64;i++)for(const r of[0,1]){g.save();g.translate(i*8+4,r?26:14);g.transform(1,0,r?-.5:.5,1,0,0);g.fillRect(-2.4,-5,4.6,10);g.restore()}g.fillStyle='#4b4c4e';g.fillRect(0,18,w,3);for(let i=0;i<5;i++)g.fillRect(i*128,4,2,h-8)});
 A.cover=art(128,128,(g,w,h)=>{g.fillStyle='#4a4846';g.fillRect(0,0,w,h);g.fillStyle='#323234';g.fillRect(5,5,w-10,h-10);g.strokeStyle='#5b5a58';g.lineWidth=3;for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.beginPath();const X=12+i*15,Y=12+j*15;if((i+j)&1){g.moveTo(X-5,Y);g.lineTo(X+5,Y)}else{g.moveTo(X,Y-5);g.lineTo(X,Y+5)}g.stroke()}g.fillStyle='#0c0c0d';g.fillRect(12,58,16,9);g.fillRect(100,58,16,9)});
 A.slat=art(256,128,(g,w,h)=>{for(let i=0;i<5;i++){g.fillStyle=['#8b6c4b','#7e5f40','#97775a','#84664a','#8f7050'][i];g.fillRect(0,i*26+1,w,23);g.strokeStyle='rgba(50,32,18,.35)';g.lineWidth=1;for(let q=0;q<9;q++){const y=i*26+3+rnd()*20;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+rnd()*4-2,w*.6,y+rnd()*4-2,w,y+rnd()*3-1);g.stroke()}g.fillStyle='#2b2520';g.fillRect(0,i*26+24,w,3);g.fillStyle='#b9b9b6';for(const X of[14,w-16])g.fillRect(X,i*26+11,3,3)}});
 // The cases on Engineers Way and the freestanding map at the station end
 // show the actual streets and building outlines. +n is towards the station.
 const districtMap=n=>art(254,630,(g,w,h)=>{
  g.fillStyle='#f3f1e6';g.fillRect(0,0,w,h);
  const ink='#123438',teal='#007575',pink='#c12744',X=x=>142+x*.325,Y=n=>393-n*.325;
  const text=(t,x,y,s,c=ink,a='left')=>{g.fillStyle=c;LOGO.txt(g,t,x,y,s,700,a)};
  const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
  g.fillStyle=ink;g.fillRect(0,0,w,73);
  text('Wembley Park',13,27,28,'#f7fcf9');text('OLYMPIC WAY',14,55,13,'#b8ebe1');
  text('STATION ↑',w-12,55,12,'#b8ebe1','right');
  g.save();g.beginPath();g.rect(9,85,w-18,364);g.clip();g.fillStyle='#bae2d4';g.fillRect(0,85,w,364);
  const path=p=>{g.moveTo(X(p[0]),Y(p[1]));for(let i=2;i<p.length;i+=2)g.lineTo(X(p[i]),Y(p[i+1]))};
  g.lineJoin=g.lineCap='round';
  for(const l of D.lines){
   if(l.c==='water'||l.c==='service'||!l.p.length)continue;
   g.strokeStyle=l.nm==='Olympic Way'?teal:'#f8fbf6';
   g.lineWidth=l.nm==='Olympic Way'?6:Math.max(l.w*.40,1);
   g.beginPath();path(l.p);g.stroke();
  }
  g.fillStyle='#79a69e';g.beginPath();
  for(const b of D.B){const p=b.p;if(!p.length||p[0]<-485||p[0]>435||p[1]<-305||p[1]>985)continue;path(p);g.closePath()}
  g.fill();g.fillStyle='#477679';g.beginPath();g.ellipse(X(-3),Y(0),58,42,0,0,7);g.fill();
  g.fillStyle='#cae8da';g.fillRect(X(-3)-19,Y(0)-12,38,24);
  const sites=[['Wembley Park station',-37,770],['BOXPARK',-54,556],['Brent Civic Centre',-135,322],['OVO Arena Wembley',-227,164],['London Designer Outlet',-216,35],['Wembley Stadium',-4,0]];
  for(const [,x,s]of sites){dot(X(x),Y(s),8,'#fff');dot(X(x),Y(s),7,ink)}
  const u=X(owX(n)),v=Y(n);
  dot(u,v,7,'#fff');dot(u,v,5,pink);text('You are here',u+9,v+1,11,pink);
  g.restore();
  for(const [i,[t,x,r]]of sites.entries()){
   const y=471+20*i;dot(23,y,8,ink);
   for(const [u,v]of [[23,y],[X(x),Y(r)]])text(''+(i+1),u,v+1,10,'#fff','center');
   text(t,39,y+1,14);
  }
  g.fillStyle=teal;g.fillRect(0,593,w,37);text('wembleypark.com',13,612,15,'#fff');
  if(n<350){g.fillStyle='rgba(56,56,50,.11)';for(let i=0;i<92;i++)g.fillRect(rnd()*w,rnd()*h,1.5,1.5)}
 });
 A.street=art(208,48,(g,w,h)=>{
  g.fillStyle='#dbdddb';g.fillRect(0,0,w,h);g.fillStyle='#293337';
  LOGO.txt(g,'OLYMPIC WAY',w*.5,h*.5+1,21,700,'center',1);
 });
 A.map=districtMap(302);A.mapNorth=districtMap(690);
 // Approach to the Olympic Steps, looking south. Colours, headings and main
 // direction arrows from the London Travel Geek photograph of the Steps.
 A.zone=['GREEN','','YELLOW','RED','PURPLE','HELP'].map((title,i)=>art(222,630,(g,w,h)=>{
  const half=w*.5,paper='#f7f7f4',ink='#171926',col=i===2?ink:paper;
  const txt=(s,y,f,c=col,W=w-22,x=half)=>{
   g.fillStyle=c;g.font='900 '+f+'px "Arial Narrow","Arial Black",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';
   g.save();g.translate(x,y);g.scale(.68,1);g.fillText(s,0,0,W/.68);g.restore();
  };
  const card=(y,H)=>{g.fillStyle=paper;g.beginPath();g.roundRect(10,y,w-20,H,8);g.fill()};
  const bg=['#10835b','#007594','#f1d72a','#be2639','#5b3680','#a92840'][i];
  g.fillStyle=bg;g.fillRect(0,0,w,h);
  if(i===1||i===5){
   LOGO.ws(g,20,55,37,paper);
   const words=i===1?['PLEASE HAVE','YOUR TICKETS','READY FOR','INSPECTION']:['HERE TO','HELP'];
   words.forEach((s,j)=>txt(s,153+j*42,43));
   if(i===5){txt('ASK A MEMBER OF',285,25);txt('THE WEMBLEY TEAM',311,25)}
   txt('wembleystadium.com',466,22);
  }else{
   txt(title,54,56);txt('ZONE',112,56);
   g.save();g.translate(half,202);g.rotate(i===3?.785:0);g.fillStyle=col;
   g.beginPath();g.moveTo(0,-50);for(const [x,y]of [[38,-12],[38,14],[10,-15],[10,48],[-10,48],[-10,-15],[-38,14],[-38,-12]])g.lineTo(x,y);
   g.fill();g.restore();
   const lines=[['TURNSTILES','D / E / F / G','BOBBY MOORE','ACCESSIBLE ROUTE'],[],['TURNSTILES','H / J / K / L'],['TURNSTILES','M / N / P','LEVEL TWO WEST'],['ACCESSIBLE ROUTE']][i];
   lines.forEach((s,j)=>txt(s,281+j*25,25));
   card(421,91);txt('BAG RESTRICTIONS',436,20,ink);
   g.fillStyle=ink;g.fillRect(33,469,28,24);g.strokeStyle=ink;g.lineWidth=4;
   g.beginPath();g.arc(47,469,8,Math.PI,0);g.stroke();
   g.strokeStyle='#b51f2d';g.beginPath();g.arc(47,478,25,0,7);g.moveTo(30,461);g.lineTo(65,495);g.stroke();
   txt('MAXIMUM SIZE',462,16,ink,114,142);txt('A4',488,28,ink,114,142);
   card(521,91);txt('WARNING',540,23,ink);txt('NO LARGE BAGS',567,16,ink);txt('INSIDE THE STADIUM',586,16,ink);
  }
  g.fillStyle='rgba(255,255,255,.095)';g.fillRect(0,0,4,h);
  g.fillStyle='rgba(0,0,0,.11)';g.fillRect(w-5,0,5,h);
 }));
 A.thanks=art(200,560,(g,w,h)=>{g.fillStyle='#24b3a4';g.fillRect(0,0,w,h);g.strokeStyle='#eafaf7';g.lineWidth=9;g.beginPath();g.ellipse(62,74,30,40,0,Math.PI,0);g.lineTo(92,88);g.moveTo(32,74);g.lineTo(32,88);g.stroke();g.fillStyle='#eafaf7';LOGO.txt(g,'WEMBLEY',26,104,15,800);LOGO.ee(g,128,72,24);g.fillStyle='#eafaf7';['THANKS FOR','VISITING','WEMBLEY'].forEach((t,i)=>LOGO.txt(g,t,18,176+i*38,25,900,'left',-1,'"Arial Black",Arial'));['Wembley Park','Wembley Stadium','Wembley Central'].forEach((t,i)=>{g.fillStyle='#eafaf7';LOGO.txt(g,t,18,330+i*56,16,800);if(i!==1){g.strokeStyle='#dc241f';g.lineWidth=4;g.beginPath();g.arc(28,353+i*56,7,0,7);g.stroke();g.fillStyle='#0019a8';g.fillRect(17,351+i*56,22,4)}if(i!==0){g.fillStyle='#dc241f';const X=i===1?18:46,Y=347+i*56;g.fillRect(X,Y,20,3);g.fillRect(X,Y+7,20,3)}g.strokeStyle='#eafaf7';g.lineWidth=4;g.beginPath();const X=176,Y=332+i*56;if(i===0){g.moveTo(X,Y+10);g.lineTo(X,Y-9);g.moveTo(X-7,Y-2);g.lineTo(X,Y-9);g.lineTo(X+7,Y-2)}else{g.moveTo(X-10,Y);g.lineTo(X+9,Y);g.moveTo(X+2,Y-7);g.lineTo(X+9,Y);g.lineTo(X+2,Y+7)}g.stroke()})});
 A.stad=art(120,330,(g,w,h)=>{fillG(g,w,h,['#0f8f8a','#0b7b78'],1);g.save();g.translate(w/2+4,h-26);g.rotate(-Math.PI/2);g.fillStyle='#eafaf7';LOGO.ws(g,0,-2,66);g.restore()});
 /* the carrier's words stand without a ground of their own */const pol=(W_,H_,c)=>art(W_,H_,(g,w,h)=>{g.fillStyle=c;g.save();g.translate(w/2,h/2);g.scale(w/330,h/64);LOGO.txt(g,'POLICE',0,3,74,900,'center',1,'"Arial Black",Arial');g.restore()});STREETKIT.police=A.police=pol(640,104,'#1b3f9e');STREETKIT.polred=pol(300,66,'#c4161c');
  for(const[k,c]of[['plf','#efefe9'],['plb','#e9bf14']])STREETKIT[k]=art(260,56,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.fillStyle='#0d0d0d';LOGO.txt(g,'QX00 WPK',w/2,h/2+3,46,700,'center',1,'"Arial Narrow","Helvetica Neue",Arial')});
  /* half of the chevrons, from the middle of the doors outwards: up to the belt, higher along the edge */STREETKIT.chev=art(236,288,(g,w,h)=>{const X=v=>v*w,Y=v=>h-(v-.80)/.96*h;g.beginPath();g.moveTo(0,h);g.lineTo(w,h);g.lineTo(w,0);g.lineTo(X(.965),0);g.quadraticCurveTo(X(.95),Y(1.47),X(.70),Y(1.38));g.lineTo(0,Y(1.365));g.closePath();g.clip();g.fillStyle='#d3ec1e';g.fillRect(0,0,w,h);g.fillStyle='#e8481f';const p=w*.42;for(let i=-1;i<7;i++){const y=Y(.80)+p*.6-i*p*1.0;g.beginPath();g.moveTo(0,y);g.lineTo(w,y+w*.95);g.lineTo(w,y+w*.95-p*.5);g.lineTo(0,y-p*.5);g.fill()}});A.bm=art(300,34,(g,w,h)=>{g.fillStyle='#75827f';g.fillRect(0,0,w,h);for(const[x,y,c]of[[1.4,2.8,'#232724'],[-.7,.4,'#c3cdca'],[0,1.4,'#899693']]){g.fillStyle=c;LOGO.txt(g,'BOBBY MOORE',w/2+x,h/2+y,27,500,'center',2.5,'"Times New Roman",serif')}});A.grave=art(128,78,(g,w,h)=>{g.fillStyle='#2c3a40';g.fillRect(0,0,w,h);g.fillStyle='#1b2326';g.fillRect(0,0,2,h);g.fillStyle='rgba(168,186,188,.55)';for(const[y,l]of[[16,60],[32,84],[47,70],[62,40]])for(let x=w/2-l/2;x<w/2+l/2;){const q=2+rnd()*6;g.fillRect(x,y-3+rnd()*2,q,4);x+=q+2}});STREETKIT.met=art(400,104,(g,w,h)=>{g.scale(2,2);w/=2;h/=2;g.strokeStyle='#e9eef6';g.lineWidth=2.4;for(let i=0;i<4;i++){g.beginPath();g.arc(28,h/2,5+i*4,0,7);g.stroke()}g.fillStyle='#fff';LOGO.txt(g,'METROPOLITAN',58,17,16,700);LOGO.txt(g,'POLICE',58,36,18,800)});
 A.cctv=art(120,120,(g,w,h)=>{g.fillStyle='#1c2238';g.fillRect(0,0,w,h);g.strokeStyle='#e8ecf0';g.lineWidth=5;g.beginPath();g.arc(60,64,36,0,7);g.stroke();g.fillStyle='#e8ecf0';g.fillRect(40,66,10,16);g.fillRect(54,56,10,26);g.fillRect(68,46,10,36)});
 A.hello=art(640,430,(g,w,h)=>{const T_=(t,x,y,f,c,sk)=>{g.save();g.translate(x,y);g.transform(1,sk,sk?-.12:0,1,0,0);g.font=f;g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';g.fillStyle=g.strokeStyle='#141416';g.lineWidth=16;for(let i=0;i<14;i++){g.strokeText(t,i*1.7,i*1.5);g.fillText(t,i*1.7,i*1.5)}g.fillStyle=c;g.fillText(t,0,0);g.restore()};T_('Hello',300,146,'800 170px "Brush Script MT","Snell Roundhand",cursive','#e2352b',-.10);T_('Wembley',302,268,'800 122px "Avenir Next",Arial','#f4f4f2',0);T_('Park',302,382,'800 122px "Avenir Next",Arial','#f4f4f2',0)});
 A.stg=art(150,90,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#ce1126';g.fillRect(w/2-9,0,18,h);g.fillRect(0,h/2-9,w,18)});
 A.gaz=art(256,220,(g,w,h)=>{fillG(g,w,h,['#9fbcc4','#c9d8da','#8fadb6'],1);g.fillStyle='rgba(30,44,50,.8)';g.fillRect(0,0,8,h);g.fillRect(w/2-4,0,8,h);g.fillRect(w-8,0,8,h);g.fillRect(0,56,w,6);g.fillRect(0,h-16,w,16)});
 /* plaques of the Square of Fame: a name and a pair of hands pressed into bronze ("imprinted with her name and handprints", wembleypark.com). Only names given there and in reports of the unveilings; the hands are nobody's */
 /* what one sees through the doors under the board: lamps in rows, dark posts, a warm hall, the ticket gates */A.foy=art(528,122,(g,w,h)=>{const G=g.createLinearGradient(0,0,0,h);G.addColorStop(0,'#2a2c2b');G.addColorStop(.35,'#57513f');G.addColorStop(.75,'#6f6650');G.addColorStop(1,'#35322b');g.fillStyle=G;g.fillRect(0,0,w,h);for(let r=0;r<3;r++)for(let i=0;i<22-r*4;i++){g.fillStyle=`rgba(255,240,205,${.95-r*.22})`;g.fillRect(6+r*22+i*(24+r*2),7+r*9,9-r*2,3-r*.6)}g.fillStyle='#1d1f1f';for(const x of[70,196,322,448])g.fillRect(x,0,15,h);g.fillStyle='#8f969a';for(let i=0;i<13;i++){if(i%4===3)continue;g.fillRect(30+i*38,h*.60,7,h*.40);g.fillRect(24+i*38,h*.58,19,4)}g.fillStyle='rgba(150,190,205,.10)';for(let i=0;i<6;i++)g.fillRect(i*88+44,0,44,h);g.fillStyle='rgba(20,21,22,.8)';for(const[x,s]of[[118,1],[133,.93],[262,1],[395,.96],[486,1]]){g.beginPath();g.arc(x,h-60*s*1.3,5.4,0,7);g.fill();g.fillRect(x-9,h-54*s*1.3,18,40);g.fillRect(x-7,h-36,6,36);g.fillRect(x+1,h-36,6,36)}});
 /* the two prints on the concrete block beside the statue (4d, March 2025), drawn anew: teal, a lighter wedge, the letters of WEMBLEY running down with a white spike through them */
 A.blkf=art(150,350,(g,w,h)=>{g.fillStyle='#14807f';g.fillRect(0,0,w,h);g.save();g.translate(w*.52,h*.5);g.rotate(Math.PI/2);g.scale(.78,1);g.fillStyle='#79cfdc';LOGO.txt(g,'WEMBLEY',0,0,86,900,'center',0,'"Arial Black",Arial');g.restore();g.globalCompositeOperation='source-atop';g.fillStyle='#eef6f6';g.beginPath();g.moveTo(w*.5,h*.03);g.lineTo(w*.60,h*.97);g.lineTo(w*.42,h*.97);g.fill()});
 A.blks=art(480,118,(g,w,h)=>{g.fillStyle='#14807f';g.fillRect(0,0,w,h);g.fillStyle='#2b9a98';g.beginPath();g.moveTo(w*.52,h);g.lineTo(w*.80,0);g.lineTo(w,h*.7);g.lineTo(w,h);g.fill();g.fillStyle='#f2f5f5';g.save();g.translate(w*.5,0);g.scale(.72,1);for(const[t,y]of[['WELCOME TO',h*.30],['WEMBLEY STADIUM',h*.70]])LOGO.txt(g,t,0,y,44,900,'center',0,'"Arial Black",Arial');g.restore()});
 A.bme=art(528,60,(g,w,h)=>{g.fillStyle='#15181a';g.fillRect(0,0,w,h);g.fillStyle=g.strokeStyle='#f2f3f3';for(const[t,y]of[['BOBBY MOORE',h*.29],['ENTRANCE',h*.73]]){g.save();g.translate(w*.62,y);g.scale(.62,1);LOGO.txt(g,t,0,0,23,900,'center',0,'"Arial Black",Arial');g.restore()}/* a cap in one line */g.lineWidth=1.6;g.beginPath();g.moveTo(w*.08,h*.60);g.quadraticCurveTo(w*.10,h*.20,w*.135,h*.52);g.quadraticCurveTo(w*.10,h*.60,w*.08,h*.60);g.quadraticCurveTo(w*.13,h*.70,w*.16,h*.62);g.lineTo(w*.135,h*.52);g.stroke()});
 A.fame=['MADONNA','CLIFF RICHARD','STATUS QUO','KYLIE MINOGUE','DOLLY PARTON','GEORGE MICHAEL','LIONEL RICHIE','BRYAN ADAMS','WESTLIFE','ALICE COOPER','TORVILL & DEAN','SHIRLEY BASSEY'].map((nm,j)=>art(148,148,(g,w,h)=>{let q=j*7919+13;const r=()=>(q=q*48271%2147483647)/2147483647,G=g.createLinearGradient(0,0,w,h);G.addColorStop(0,'#5d4a33');G.addColorStop(.5,'#4b3a27');G.addColorStop(1,'#3c2e20');g.fillStyle=G;g.fillRect(0,0,w,h);for(let i=0;i<420;i++){g.fillStyle=r()<.5?'rgba(214,170,112,.10)':'rgba(40,26,14,.12)';g.beginPath();g.arc(r()*w,r()*h,1+r()*5,0,7);g.fill()}g.strokeStyle='#8a7048';g.lineWidth=1.2;g.strokeRect(6,6,w-12,h-12);
  const hand=(s,o,c)=>{g.save();g.translate(w/2+s*32+o,70+o);g.rotate(s*.13+(r()-.5)*.06);g.scale(s,1);g.strokeStyle=g.fillStyle=c;g.lineCap='round';g.beginPath();g.ellipse(0,13,16,18,0,0,7);g.fill();for(const[x,y,X,Y,l]of[[-11,2,-16,-22,8],[-4,-1,-6,-33,8.5],[4,-1,5,-34,8.5],[11,3,15,-26,7.5],[-13,16,-27,2,9]]){g.lineWidth=l;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}g.restore()};const d=r();for(const s of[-1,1]){r();const k=q;hand(s,1.3,'#8a7048');q=k;hand(s,-1.1,'#1c130b');q=k;hand(s,0,'#a07f4c')}
  g.font='600 '+(nm.length>12?14:16)+'px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1c130b';g.fillText(nm,w/2-.7,125.3,w-22);g.fillStyle='#b4925c';g.fillText(nm,w/2,126,w-22)}));
 STREETKIT.pack();
 /* ---- pieces ---- */
 const flat=(kit,x,n,w,d,a,uv,cl=SK_WHITE,mt=SK_PAINT,lift=.02)=>{const c=Math.cos(a),s=Math.sin(a),P=(u,v_)=>{const X=x+u*c-v_*s,N=n+u*s+v_*c;return[X,hP(X,N)+lift,-N]},p=[P(-w/2,-d/2),P(w/2,-d/2),P(w/2,d/2),P(-w/2,d/2)],N=[0,1,0],Q=[[uv[0],uv[1]],[uv[2],uv[1]],[uv[2],uv[3]],[uv[0],uv[3]]];for(const t of[[0,1,2],[0,2,3]])kit.tri(t.map(i=>p[i]),[N,N,N],t.map(i=>Q[i]),cl,mt)};
 const barrier=f=>{const s=SK_GAL,c=INX,o={s:6};for(const y of[.12,1.08])f.cyl([-1.12,y,0],[1.12,y,0],.019,c,s,o);for(const x of[-1.12,1.12])f.cyl([x,.0,0],[x,1.10,0],.021,c,s,o);for(let i=1;i<16;i++)f.cyl([-1.12+i*.14,.12,0],[-1.12+i*.14,1.08,0],.0065,c,s,{s:4,o:1});for(const x of[-.86,.86]){f.cyl([x,.03,-.30],[x,.03,.30],.017,c,s,{s:5});f.cyl([x,.03,0],[x,.13,0],.017,c,s,{s:5})}f.ob([-.9,0,.3],[-.3,0,.3],[.3,0,.3],[.9,0,.3])};
 const planter=(f,w=1.8,d=.75,h=.62,fl)=>{const c=K('#3b3a38');f.box(0,.03,0,w,h,d,c,[.6,.4,0,0],{b:.015});f.box(0,h-.02,0,w-.08,.055,d-.08,K('#2c231a'),SK_CLOTH);const N=Math.round(w*7);for(let i=0;i<N;i++){const x=(rnd()-.5)*(w-.1),z=(rnd()-.5)*(d-.05),s=.42+rnd()*.34,a=rnd()*3.14;f.pic(x,h+s*.34,z,s,s,fl&&i%3===0?A.flow:A.leaf,K(['#ffffff','#e6eed8','#cfdcc0'][i%3]),SK_WAFT,a,(rnd()-.5)*.5)}for(let i=0;i<N*.5;i++){const e=rnd()<.5?1:-1;f.pic((rnd()-.5)*w,h-.02,e*(d/2+.03),.38,.40,A.leaf,K('#d9e4c8'),SK_WAFT,0,e*.3)}for(let u=-w/2+.35;u<w/2;u+=.7)f.ob([u,0,d*.6])};
 const bench=(f,l=2.4)=>{f.box(0,0,0,l,.44,.62,CON,[.85,0,0,0],{b:.02});f.box(0,.445,0,l+.06,.055,.70,SK_WHITE,SK_TIMB,{top:A.slat,b:.004});for(let u=-l/2+.3;u<l/2;u+=.7)f.ob([u,0,.42])};
 const bin=f=>{f.cyl([0,.03,0],[0,.92,0],.27,K('#2a2d30'),[.45,.5,0,0],{s:18});f.cyl([0,.92,0],[0,1.0,0],.285,INX,SK_STL,{s:18});f.cyl([0,1.0,0],[0,1.05,0],.285,K('#1c1e20'),SK_PAINT,{s:18,r1:.18});f.box(0,.70,.262,.26,.13,.03,BLK,SK_PAINT);f.ob([0,0,.36])};
 /* ---- 1. the stadium front ---- */
 const KA=new Kit();
 // The paired displays at Engineers Way stand on the outside of their
 // adjacent light columns. Their street maps are recessed behind cover glass.
 const wayScreens=[[-20.15,302.35],[-.25,302.35]];
 for(const[x,n]of wayScreens){
  const f=at(KA,x,n,0),stone=K('#b6b0a7'),cm=[.77,0,0,0];
  f.box(0,-.08,0,2.52,3.23,.49,K('#706d66'),cm);
  for(const e of [-1,1]){
   f.box(e*.866,-.08,0,.802,3.23,.63,stone,cm,{b:.012});
   f.box(0,.53,e*.25,.946,2.32,.038,INX,SK_STL);
   f.pic(0,1.69,e*.275,.90,2.27,A.map,SK_WHITE,[.14,0,.36,0],e>0?0:Math.PI);
  }
  f.box(0,3.15,0,2.57,7.0,.66,K('#191b1e'),SK_PAINT,{b:.023});
  f.box(0,3.08,0,2.55,.07,.75,INX,SK_STL);
  for(const u of[-.94,-.47,0,.47,.94])f.ob([u,0,.34]);
 }
 {const leaves=(g,w,h)=>{fillG(g,w,h,['#e9eef0','#cfc79a','#4a4a28','#15150e'],1);for(let i=0;i<900;i++){const y=Math.pow(rnd(),.8)*h,X=rnd()*w,k=5+rnd()*13;g.save();g.translate(X,y);g.rotate(rnd()*6.28);g.fillStyle=['#e8b92c','#b98a1c','#f2d25a','#3b3a1c','#7a6a22','#22220f'][(i+(y/h*4|0))%6];g.globalAlpha=.55+rnd()*.45;g.beginPath();g.ellipse(0,0,k,k*.5,0,0,7);g.fill();g.restore()}g.globalAlpha=1},thx=(g,w,h)=>{g.fillStyle='#24b3a4';g.fillRect(0,0,w,h);g.fillStyle='#eafaf7';['THANKS FOR','VISITING','WEMBLEY'].forEach((t,i)=>LOGO.txt(g,t,w/2,h*(.20+i*.075),w*.125,900,'center',-1,'"Arial Black",Arial'));LOGO.ws(g,w*.17,h*.62,w*.19,'#eafaf7')},cup=(g,w,h,reverse)=>{
   pour(g,0,0,w,h,21,.5);
   const red='#ce1634',paper='#fffdf4',dark='#70132a',ink=paper;
   const band=(y0,y1,c,s)=>{g.beginPath();g.moveTo(0,h*y0);g.lineTo(w,(y0+s)*h);g.lineTo(w,y1*h);g.lineTo(0,h*(y1-s));g.closePath();g.fillStyle=c;g.fill()};
   band(.055,.893,reverse?dark:'#aa1230',-.044);
   if(reverse){
    band(.052,.267,'#d72f48',-.095);
    band(.737,.942,'#c32843',-.09);
   }
   band(.318,.454,reverse?red:'#e22437',.021);
   const txt=(t,y,size,c=ink)=>{g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font='900 '+w*size+'px Arial,sans-serif';g.fillText(t,w*.5,h*y,w*.876)};
   LOGO.facup(g,w*.5,h*.17,w*.56,true,paper,dark);
   txt('THE EMIRATES',.359,.12,paper);txt('FA CUP FINAL',.414,.146,paper);
   txt('CHELSEA',.519,.182);
   g.fillStyle=paper;g.beginPath();g.arc(w*.5,h*.59,w*.070,0,7);g.fill();
   txt('v',.588,.108,dark);txt('MANCHESTER',.664,.158);txt('CITY',.731,.158);
   g.fillStyle=ink;g.fillRect(w*.15,h*.79,w*.70,2);txt('15:00 KO',.849,.137);
  };
  // Two exposure levels of the same event artwork.
  const cup1=(g,w,h)=>cup(g,w,h,false),cup2=(g,w,h)=>cup(g,w,h,true);
  const sh=sheetS(256,620,8,1,[leaves,thx,leaves,thx,cup1,cup2,cup1,cup2]),P=[],Uv=[];for(const[x,n]of wayScreens){const y=hP(x,n)+3.22;for(const e of[-1,1]){const z=-n+e*.337,a=[x-e*1.215,y,z],b=[x+e*1.215,y,z],c=[x+e*1.215,y+6.86,z],d=[x-e*1.215,y+6.86,z];P.push(...a,...b,...c,...a,...c,...d);Uv.push(0,0,1,0,1,1,0,0,1,1,0,1)}}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(Uv,2));const m=new THREE.Mesh(G,ledMat(sh,8,1,240,580,13,0,1));ledExtra.push(m);scene.add(m)}
 // Coloured, weighted signs in the second row of bollards. The reverse
 // faces people leaving the stadium, with the three station directions.
 for(const[x,k,n=280.2]of [...ZONE_SIGNS,[-30.2,4,261],[20,4,261],[-26.3,5,261]]){
  const f=at(KA,x,n,0);
  f.box(0,.035,0,1.28,.085,.62,BLK);
  f.box(0,.12,0,1.19,.31,.53,INX,SK_GAL,{b:.015});
  for(const u of [-.565,0,.565])f.box(u,.1,0,.04,.34,.57,ALU,SK_STL);
  f.box(0,.43,0,1.195,3.18,.155,ALU,SK_PAINT,{b:.007});
  f.pic(0,2.02,.08,1.17,3.16,A.thanks,SK_WHITE,[.57,0,.1,0]);
  f.pic(0,2.02,-.08,1.17,3.16,A.zone[k],SK_WHITE,[.57,0,.1,0],Math.PI);
  f.ob([-.33,0,.31],[.33,0,.31]);
 }
 for(const[x,n]of HVM){
  const f=at(KA,x,n,0);
  // Geograph 8166086. Shoulders either side of the raised, exposed
  // aggregate end face. The foot, plaque and collision extents stay put.
  const cast=[.89,0,0,-2-f.y],stone=K('#c0bcb3').multiplyScalar(.93+.12*hash(x+'hvm'+n));
  f.box(0,-.086,.027,.76,1.064,1.396,stone,cast,{b:.009,cap:1});
  f.box(0,-.086,-.688,.736,1.076,.074,stone,cast,{b:.004,cap:1});
  f.box(0,.38,-.73,.625,.56,.021,K('#cbc7c2'),[.74,.16,0,0],{b:.005});
  if(n<290)f.pic(0,.776,-.748,.666,.156,A.street,SK_WHITE,SK_PAINT,Math.PI);
  f.ob([0,-.39,.39],[0,.39,.39]);
 }
 {const f=at(KA,2.75,303.5,0),g=K('#4d5154');f.cyl([0,0,0],[0,3.4,0],.10,g,SK_PAINT,{s:14});f.cyl([0,3.4,0],[0,4.15,0],.075,K('#26282a'),SK_PAINT,{s:12});f.cyl([0,4.15,0],[0,4.45,0],.11,K('#26282a'),SK_PAINT,{s:12});f.ring([0,4.66,0],.16,.045,BLK,SK_PAINT,0,20);f.ball([0,4.62,.05],.10,.10,.10,K('#101216'),SK_GLOSS,10);f.box(0,3.28,0,.76,.76,.26,K('#1c2238'),SK_PAINT);for(const e of[-1,1])f.pic(0,3.66,e*.14,.74,.74,A.cctv,SK_WHITE,SK_PAINT,e>0?0:Math.PI);f.box(0,2.5,.11,.30,.42,.03,K('#d9dcdc'),SK_PAINT);f.ob([0,0,.24])}
 // the entrance under the edge of the terrace: the case of the ribbon, columns, soffit lights, doors in the glass
 {const y=ST1,[x0,x1,nb,nf]=HALL,H=POD-1.2-y,f0=at(KA,0,0,Math.PI,y),ng=a=>[-a[0],a[1],-a[2]],f={box:(x,yy,z,...k)=>f0.box(-x,yy,-z,...k),cyl:(a,b,...k)=>f0.cyl(ng(a),ng(b),...k),pic:(x,yy,z,...k)=>f0.pic(-x,yy,-z,...k)};
  f.box((GATE[0]+GATE[1])/2,19.56-y,-GATE[2]+.155,GATE[1]-GATE[0]+.04,2.08,.30,K('#1d2021'),SK_PAINT);
  for(const[x,n,r,c]of[[-10.3,184.4,.45,'#77746d'],[2.3,184.4,.45,'#77746d'],[10,178.8,.3,'#d9d7d0'],[1.2,178.8,.3,'#d9d7d0'],[-9.6,178.8,.3,'#d9d7d0'],[-18.4,178.8,.3,'#d9d7d0']]){f.cyl([x,0,-n],[x,H,-n],r,K(c),[.8,0,0,0],{s:22});f.cyl([x,0,-n],[x,.12,-n],r+.03,K('#55534f'),SK_PAINT,{s:22});PLOB.push([x,n,r+.1,undefined,0,ST1])}
  /* the hall behind the glass, after 4c: pale walls, over the middle a ceiling of slats between two beams, rows of lamps from front to back, an escalator on either side that climbs outwards with a blue lit edge, two dark kiosks */
  {const q=(a,b,c,d,...k)=>f0.q(ng(a),ng(b),ng(c),ng(d),...k),nr=168.3,c=(GATE[0]+GATE[1])/2,WL=K('#7b7a72'),CE=K('#86837a'),w=[.85,0,.40,0]/* dark by day, and by night the lamps make up for it */,DK_=K('#1c1f20'),BM=[c-6.3,c+6.3];
   q([x0,0,-nr],[x1,0,-nr],[x1,H,-nr],[x0,H,-nr],WL,w);q([x0,0,-nb],[x0,0,-nr],[x0,H,-nr],[x0,H,-nb],WL,w);q([x1,0,-nr],[x1,0,-nb],[x1,H,-nb],[x1,H,-nr],WL,w);
   for(const[a,b]of[[x0,BM[0]],[BM[1],x1]])q([a,H-.03,-nr],[b,H-.03,-nr],[b,H-.03,-nf+.1],[a,H-.03,-nf+.1],CE,[.85,0,.22,0]);q([BM[0],H-.03,-nr],[BM[1],H-.03,-nr],[BM[1],H-.03,-nf+.1],[BM[0],H-.03,-nf+.1],K('#25282a'),[.85,0,.05,0]);
   for(const x of BM)f.box(x,H-.5,-(nr+184)/2,.8,.5,184-nr,CE,[.8,0,.34,0]);for(let n=nr+.5;n<nf-.4;n+=.95)f.box(c,H-.22,-n,12,.2,.14,K('#4a4a46'),[.8,0,.16,0]);
   for(const x of[c-13.2,c-9.6,c-4.6,c-1.6,c+1.6,c+4.6,c+9.6,c+13.2])for(let n=nr+.9;n<nf-.6;n+=1.9)f.box(x,H-(Math.abs(x-c)<6?.27:.06),-n,.20,.05,.34,K('#fff0d2'),SK_LITE);
   for(const s of[-1,1]){const X=u=>c+s*u,bar=(u0,y0,u1,y1,h,z0,z1,k,m)=>{const A=[X(u0),y0,-z1],B=[X(u1),y1,-z1],C_=[X(u0),y0,-z0],D_=[X(u1),y1,-z0],U=p=>[p[0],p[1]+h,p[2]];q(A,B,U(B),U(A),k,m);q(D_,C_,U(C_),U(D_),k,m);q(U(A),U(B),U(D_),U(C_),k,m);q(C_,D_,B,A,k,m)};
    bar(5.8,-.35,14.9,4.9,.62,171.2,172.6,K('#55564f'),[.6,0,.16,0]);for(const n of[171.2,172.6]){bar(5.8,.27,14.9,5.52,.78,n-.02,n+.02,K('#3b4649'),[.2,0,.06,0]);bar(5.8,1.03,14.9,6.28,.10,n-.06,n+.06,K('#12a6ee'),[.5,0,1.1,0])}
    f.box(c+s*9.7,0,-177,2.6,2.55,1.4,DK_,SK_PAINT,{b:.03});f.box(c+s*9.7,2.57,-177,2.3,.05,1.1,K('#fff0d2'),SK_LITE)}
   // the glass: its bars, and a black rail before it
   for(let x=x0;x<=x1+.1;x+=(x1-x0)/13)f.box(x,0,-nb,.07,H,.14,DK_,SK_PAINT);f.box(c,2.95,-nb,x1-x0,.08,.10,DK_,SK_PAINT);for(const h of[.12,1.12])f.box(c,h,-nb-.35,x1-x0,.05,.05,DK_,SK_PAINT);for(let x=x0+.8;x<x1;x+=1.6)f.box(x,0,-nb-.35,.05,1.15,.05,DK_,SK_PAINT)}
  // tall teal markers on the podium and at the doors, from p005
  for(const[x,yy,n]of[[-13.8,POD-y,180.5],[3.8,POD-y,180.5],[-13.6,0,174.5],[3.7,0,174.5]]){const t=at(KA,x,n,0,y+yy);const h=yy?3.4:5.6;/* those in the hall reach its ceiling */t.box(0,.06,0,1.45,h,1.45,TEAL,yy?SK_PAINT:[.6,0,.10,0],{b:.02});t.box(0,0,0,1.3,.08,1.3,BLK,SK_PAINT);for(let k=0;k<4;k++){const a=k*1.5708;t.pic(Math.sin(a)*.733,h/2+.08,Math.cos(a)*.733,yy?1.18:1.36,h-.3,A.stad,SK_WHITE,[.5,0,yy?.10:.18,0],a)}if(!yy)for(const u of[-.4,.4])for(const w_ of[-.4,.4])PLOB.push([x+u,n+w_,.45,undefined,0,ST1]);else PLOB.push([x,n,.9,undefined,0,POD])}
  /* the entrance behind him, in the glass of the bowl: a black board over a row of doors (4d, March 2025) */
  {const e=at(KA,-3.5,140.5,Math.PI,POD),K_=K('#15181a');e.box(0,2.5,.22,11,1.25,.44,K_,SK_PAINT);e.pic(0,3.12,.446,11,1.25,A.bme,SK_WHITE,[.5,0,.42,0]);e.pic(0,1.25,.05,10.8,2.5,A.foy,SK_WHITE,[.25,0,.62,-1]);for(let i=0;i<=12;i++)e.box(-5.4+i*.9,0,.12,i%2?.05:.11,2.5,i%2?.08:.24,i%2?K('#9aa1a4'):K_,SK_PAINT);e.box(0,2.12,.11,10.8,.06,.07,K('#9aa1a4'),SK_PAINT);
   /* in front of it three security gates one walks through, grey, with a dark display in the head, and belts between black posts (4d) */
   const GT=K('#aeb4bb'),LB=K('#cfd3d6'),SO=(u,z,r,h)=>{const X=-3.5-u,N=140.5+z;PLOB.push([X,N,r+.12,undefined,0,POD]);SOLQ.push([X,N,X,N,r,POD-.6,POD+h])};
   for(const u of[-3.7,-.9,1.9]){for(const s of[-1,1]){e.box(u+s*.45,.03,6,.12,2.14,.62,GT,SK_PAINT,{b:.03});e.box(u+s*.45,0,6,.2,.05,.74,LB,SK_PAINT);SO(u+s*.45,6,.24,2.2)}e.box(u,1.98,6,1.02,.24,.62,GT,SK_PAINT,{b:.03});e.box(u,2.03,6.315,.62,.13,.02,K('#101416'),SK_PAINT);e.box(u-.2,2.07,6.33,.14,.05,.01,K('#ff5a3c'),SK_LITE);e.box(u+.18,2.07,6.33,.14,.05,.01,K('#58e07a'),SK_LITE)}
   {const PB=[[-6.6,8.6],[-4.8,8.6],[-3,8.6],[-1.2,8.6],[1,8.6],[2.8,8.6],[4.6,8.6],[4.6,7],[-6.6,7]],bk=K('#17191b');for(const[u,z]of PB){e.cyl([u,0,z],[u,.03,z],.17,bk,SK_PAINT,{s:20});e.cyl([u,.03,z],[u,.96,z],.032,bk,SK_PAINT,{s:12});e.cyl([u,.96,z],[u,1.01,z],.045,LB,[.25,.7,0,0],{s:12});SO(u,z,.12,1.05)}
    for(const[a,b]of[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[0,8]]){const p=PB[a],q=PB[b];e.box((p[0]+q[0])/2,.88,(p[1]+q[1])/2,Math.abs(q[0]-p[0])||.012,.05,Math.abs(q[1]-p[1])||.012,K('#22262a'),SK_PAINT)}}}
  /* right of him a block of concrete with two teal prints (4d; its place from the photograph's solved camera, about two metres either way). What lies behind it is not to be seen there and is not built */
  {const X=-12.24,N_=159.49,a=Math.PI-.2,e=at(KA,X,N_,a,POD),CN=K('#a39d92');e.box(0,-.02,0,1.7,4.02,6.9,CN,[.9,0,0,0],{b:.03});e.pic(0,1.98,3.456,1.56,3.72,A.blkf,SK_WHITE,[.7,0,.06,0]);e.pic(-.856,3.18,.05,5.9,1.45,A.blks,SK_WHITE,[.7,0,.06,0],-Math.PI/2);
   const p=z=>[X+Math.sin(a)*z,N_-Math.cos(a)*z],[x0,n0]=p(-2.6),[x1,n1]=p(2.6);SOLQ.push([x0,n0,x1,n1,.88,POD-.6,POD+4]);for(let z=-2.9;z<3;z+=.97)PLOB.push([...p(z),1.05,undefined,0,POD])}
  // Bobby Moore by Philip Jackson: arms folded, left foot on the ball, on a tapering stone plinth with the 1966 team in relief on the front and an England cap on the side
  {/* 6.1 m in all (philipjacksonsculptures.co.uk): 2.22 stone, .18 slab, 3.70 figure; widths off four photographs. The figure, the men in relief and the caps: 12b_z_statue.js */
   const s=at(KA,MOORE[0],MOORE[1],Math.PI,POD),ST_=[.85,0,0,0],PC=K('#bdbcb7'),{H,b0,b1,sl}=STATUE,side=(y0,y1,a,e,c)=>{for(let k=0;k<4;k++){const u=Math.cos(k*1.5708),d=Math.sin(k*1.5708),P=(x,y,r)=>[x*u+r*d,y,-x*d+r*u];s.q(P(-a,y0,a),P(a,y0,a),P(e,y1,e),P(-e,y1,e),c,ST_)}},w=y=>lerp(b0,b1,y/H);
   side(0,.297,w(0),w(.297),PC);side(.297,.309,w(.297)-.012,w(.309)-.012,K('#4a4a47'));side(.309,H-.05,w(.309),w(H-.05),PC);side(H-.05,H,w(H-.05),b1-.045,PC);s.q([-b1,H,b1],[b1,H,b1],[b1,H,-b1],[-b1,H,-b1],PC,ST_);
   s.box(0,H,0,sl*2,.18,sl*2,STATUE.tone(.52,0),STATUE.M,{b:.012});s.pic(0,H+.09,sl+.004,1.34,.152,A.bm,SK_WHITE,STATUE.M);
   // round it a strip of setts and a ring of dark engraved stones; what is written on those is private, so here there are only strokes
   s.box(0,0,0,3.1,.012,3.1,K('#55585a'),ST_);for(let k=0;k<4;k++){const u=Math.cos(k*1.5708),d=Math.sin(k*1.5708),P=(x,r)=>[x*u+r*d,.016,-x*d+r*u];for(let i=0;i<4;i++){const x=-2.1+i*.9125;s.q(P(x,2.1),P(x+.9,2.1),P(x+.9,1.55),P(x,1.55),SK_WHITE,[.8,0,0,0],A.grave)}s.q(P(1.55,2.1),P(2.1,2.1),P(2.1,1.55),P(1.55,1.55),K('#2c3a40'),[.8,0,0,0])}}
  for(const x of[-10.4,2.2]){const n=183,q=at(KA,x,n,Math.PI,POD),c=K('#4c5054');q.cyl([0,0,0],[0,9.2,0],.075,c,SK_PAINT,{s:10,r1:.055});q.box(0,9.1,0,1.25,.05,.05,c,SK_PAINT);q.box(0,4.6,0,1.7,.05,.05,c,SK_PAINT);for(const e of[-1,1]){q.box(e*.30,4.95,0,.62,.07,.12,K('#d9dcd9'),[.4,0,.6,0],{a:0,b:.01});q.cyl([e*.06,4.62,0],[e*.55,5.15,0],.03,c,SK_PAINT,{s:6});q.box(e*.5,9.14,.05,.22,.14,.12,K('#dfe2df'),[.4,0,.6,0],{b:.02})}}
  PLOB.push([-4.6,158.5,.25,undefined,0,POD],[-10.4,183,.3,undefined,0,POD],[2.2,183,.3,undefined,0,POD]);SOLQ.push([MOORE[0]-.7,MOORE[1],MOORE[0]+.7,MOORE[1],1.4,POD-.6,POD+3]);
  {const q=at(KA,-4.6,158.5,Math.PI,POD);q.cyl([0,0,0],[0,10.9,0],.045,K('#e6e8e8'),[.3,.3,0,0],{s:8,r1:.03});q.pic(-.0,9.5,.02,1.9,.95,A.stg,SK_WHITE,[.9,0,0,.16],1.25)}}
 for(const[x,n]of[[-29.5,271],[16.5,271]])bin(at(KA,x,n,0));
 KA.mesh();
 /* ---- 2. Olympic Way ---- */
 /* tree grilles for the rest of the map: laid flush, each corner on the paving */
 GRATE=()=>{const k=new Kit();return{add:(x,n,a)=>flat(k,x,n,1.6,1.6,a,A.grille,SK_WHITE,[.6,.3,0,0],.02),end:()=>{const m=k.mesh();m.castShadow=false;return m}}};
 const KB=new Kit();
 for(let i=0;i<D.T.length;i+=3){const x=D.T[i],n=D.T[i+1];if(n>305&&n<726&&Math.abs(x-owX(n))<16){flat(KB,x,n,1.7,1.7,0,A.grille,SK_WHITE,[.6,.3,0,0],.024);PLOB.push([x,n,.28])}}
 for(const s of[-1,1])for(let n=301;n<720;n+=2.6){const a=owX(n)+s*9.78,b=owX(n+2.6)+s*9.78,w=.10,P=[[a-w,hP(a,n)+.021,-n],[a+w,hP(a,n)+.021,-n],[b+w,hP(b,n+2.6)+.021,-n-2.6],[b-w,hP(b,n+2.6)+.021,-n-2.6]],u=A.drain,Q=[[u[0],u[1]],[u[0],u[3]],[u[2],u[3]],[u[2],u[1]]],N=[0,1,0];for(const t of[[0,1,2],[0,2,3]])KB.tri(t.map(i=>P[i]),[N,N,N],t.map(i=>Q[i]),SK_WHITE,[.55,.3,0,0])}
 for(let n=316,i=0;n<712;n+=23.7,i++)for(const s of[-1,1]){rnd();OWCOV.push([owX(n)+s*(i&1?4.3:7.6),n+s*3,OWCOV.length])}/* laid by 16b_street.js */
 for(const[n,s]of[[690,1]]){const f=at(KB,owX(n)+s*12.4,n,-s*Math.PI/2);f.box(0,0,0,.95,2.55,.16,K('#ded9cc'),SK_PAINT,{b:.015});f.pic(0,1.30,.083,.80,2.10,A.mapNorth,SK_WHITE,[.12,0,.25,0]);f.pic(0,1.30,-.083,.80,2.10,A.mapNorth,SK_WHITE,[.12,0,.25,0],Math.PI);f.ob([-.3,0,.28],[.3,0,.28])}
 // the musicians' spot outside BOXPARK: amp, mic, stool, guitar, open case
 {const n=505,f=at(KB,owX(n)-7.4,n,Math.PI/2),w=K('#b5712c');f.box(-.95,.02,-.15,.52,.46,.30,K('#1b1b1d'),SK_CLOTH,{b:.03,t:-.18});f.box(-.95,.06,.02,.44,.32,.02,K('#3a372f'),SK_CLOTH,{t:-.18});for(const a of[0,2.1,4.2])f.cyl([0,.10,.35],[Math.cos(a)*.28,.01,.35+Math.sin(a)*.28],.010,BLK,SK_PAINT,{s:5});f.cyl([0,.08,.35],[0,1.42,.35],.011,BLK,SK_PAINT,{s:6});f.cyl([0,1.42,.35],[.10,1.50,.24],.009,BLK,SK_PAINT,{s:5});f.ball([.115,1.51,.22],.028,.028,.038,K('#5a5d60'),SK_GAL,8);f.cyl([.75,.0,-.1],[.75,.02,-.1],.24,BLK,SK_PAINT,{s:14});f.cyl([.75,.02,-.1],[.75,.62,-.1],.022,INX,SK_STL,{s:7});f.cyl([.75,.62,-.1],[.75,.68,-.1],.17,K('#23201d'),SK_CLOTH,{s:16});f.ball([1.45,.42,-.05],.20,.21,.06,w,SK_GLOSS,14);f.ball([1.45,.66,-.07],.145,.14,.055,w,SK_GLOSS,12);f.cyl([1.45,.46,.006],[1.45,.46,.014],.05,BLK,SK_PAINT,{s:12});f.box(1.45,.74,-.08,.055,.56,.025,K('#2b1d14'),SK_PAINT);f.box(1.45,1.28,-.09,.08,.16,.022,K('#1c130d'),SK_PAINT);f.box(-.1,.01,1.0,1.10,.07,.40,K('#121214'),SK_CLOTH,{b:.03});f.box(-.1,.075,1.0,1.02,.012,.32,K('#7c1f2c'),SK_CLOTH);f.box(-.1,.08,.79,1.10,.36,.05,K('#121214'),SK_CLOTH,{t:-.35});for(let i=0;i<14;i++){const u=-.5+rnd()*.8,z=.90+rnd()*.2;f.cyl([u,.087,z],[u,.091,z],.013,K(i%3?'#c9a24a':'#c7cbce'),SK_STL,{s:8})}f.ob([-.95,0,.36],[0,.35,.3],[.75,0,.3],[1.45,0,.3],[-.4,1,.3],[.2,1,.3]);f.who([-.8,3.6],[.6,3.9],[1.9,3.2],[-2,3])}
 KB.mesh();
 /* ---- 3. Arena Square ---- */
 const KC=new Kit(),ux=.608,un=.794,rowR=Math.atan2(-un,-ux);
 /* the benches and planters that stood here are gone (p141, p142): the dice are thrown as before and nothing of it is kept */
 const KN=new Kit(),PL_=PLOB.length;for(const[x,n,r]of[[-104,263.5,0],[-96,263.6,0],[-88,263.6,0],[-80,263.6,0],[-112,263.5,0]]){if(!free(x,n,1.6)||lineGap(x,n,true)<1.3)continue;bench(at(KN,x,n,r),2.0);planter(at(KN,x+Math.cos(r)*2.3,n+Math.sin(r)*2.3,r),2.0,1.0,.55,0);PLP.push([x,n-1.5])}
 PLOB.length=PL_;
 // Hello Wembley Park (p037), on its dark plinth
 {const f=at(KC,-147,235.6,-1.05);f.box(0,0,0,4.4,.20,1.9,K('#4b5054'),[.5,.3,0,0],{b:.02});f.box(0,0,0,4.5,.10,2.0,BLK,SK_PAINT);for(let i=0;i<7;i++)f.pic(0,1.86,-.16+i*.045,4.0,2.69,A.hello,i===6?SK_WHITE:K('#101012'),i===6?[.3,0,.10,0]:SK_PAINT);for(const u of[-1.35,-.45,.45,1.35]){f.cyl([u,.2,-.12],[u,1.3,-.12],.035,INX,SK_GAL,{s:7});f.cyl([u,.2,-.75],[u,1.1,-.14],.028,INX,SK_GAL,{s:6})}for(let u=-2;u<2.1;u+=.7)f.ob([u,-.5,.45],[u,.5,.45])}
 /* the Square of Fame, on the doorstep of the arena: bronze plaques let into the paving. How they lie exactly is not known; here in one row, as one meets them walking up to the doors */
 A.fame.forEach((uv,i)=>{const[x,n,a]=FAMEROW(i);flat(KC,x,n,.66,.66,a,uv,SK_WHITE,[.36,.62,0,0],.016)});
 /* the eight lamp posts in the green strips of the Spanish Steps: dark, 6.5 m, two rings of small spotlights near the top */
 for(const[x,n,y]of SPAN.L){const f=at(KC,x,n,.6,y),c=K('#5a5e61');f.cyl([0,-.1,0],[0,6.5,0],.07,c,SK_PAINT,{s:10,r1:.055});f.cyl([0,0,0],[0,.03,0],.17,c,SK_PAINT,{s:10});for(const[h,m]of[[6.2,3],[5.6,2]])for(let i=0;i<m;i++){const a=i*6.283/m+h,X=Math.cos(a),Z=Math.sin(a);f.cyl([X*.05,h,Z*.05],[X*.24,h,Z*.24],.018,c,SK_PAINT,{s:5});f.cyl([X*.24,h+.09,Z*.24],[X*.33,h-.13,Z*.33],.065,c,SK_PAINT,{s:9});f.cyl([X*.331,h-.131,Z*.331],[X*.334,h-.139,Z*.334],.055,K('#fff0d6'),SK_LITE,{s:9})}}
 KC.mesh();
 // the entrance hall throws its own light: painted into the shared lamp map
 {const L=U.uLight.value,im=L.image,g=im.getContext('2d'),k=im.width/GW,pool=(x,n,r,c)=>{const X=(x-TR.x0)*k,Y=(TR.n0-n)*k,G=g.createRadialGradient(X,Y,0,X,Y,r*k);G.addColorStop(0,c);G.addColorStop(.35,c.replace(/[\d.]+\)$/,m=>parseFloat(m)*.5+')'));G.addColorStop(1,c.replace(/[\d.]+\)$/,'0)'));g.fillStyle=G;g.fillRect(X-r*k,Y-r*k,2*r*k,2*r*k)};g.save();g.globalCompositeOperation='lighter';for(const x of[-15,-4,7])for(const n of[172,182])pool(x,n,8,'rgba(255,236,208,.55)');/* and the light columns of Arena Square and of the kerb beside it (17c_life.js): each stands in a weak pool of its own, violet at the foot */for(const[x,n,r]of[[-146,263,13],[-130.5,263,13],[-115,263,13],[-98,263,13],[-79.5,263.5,11],[-150.3,227.2,13],[-95.7,248.3,11],[-139,277.2,10],[-125,277.2,10],[-111,277.2,10],[-97,277.2,10],[-83,277.2,10]]){pool(x,n,r,'rgba(255,200,140,.52)');pool(x,n,3,'rgba(48,28,255,.24)')}for(const[x,n]of SPAN.L)pool(x,n,7,'rgba(255,232,204,.20)');/* the strip before the arena's doors, where the queue stands (x -160.4 to -161.1, n 205 to 228) */for(let n=205;n<240;n+=7)pool(-159.8,n,8,'rgba(255,206,150,.36)');g.restore();L.needsUpdate=true}}
/* leaves and litter on the wind, moved on the graphics card */
{ const L=mobile?160:620,P=new Float32Array(L*18),B=new Float32Array(L*24),Cc=new Float32Array(L*18),cs=['#a5702a','#7a4a1e','#b98d2c','#5c4a22','#8c5a20','#e6e2d8'].map(c=>K(c));for(let i=0;i<L;i++){let x,n;if(i%5){n=302+rnd()*415;const s=rnd()<.5?-1:1;x=owX(n)+s*(rnd()<.75?8.2+rnd()*6:rnd()*8)}else{x=-150+rnd()*46;n=210+rnd()*55}const y=hP(x,n)+.018,s=.035+rnd()*.035,k=i%23===0?5:rnd()*5|0,ph=rnd()*99;[[-1,-.55],[1,-.55],[1,.55],[-1,-.55],[1,.55],[-1,.55]].forEach(([u,w],j)=>{P.set([x,y,-n],(i*6+j)*3);B.set([u*s,w*s,ph,k===5?1.6:1],(i*6+j)*4);Cc.set([cs[k].r,cs[k].g,cs[k].b],(i*6+j)*3)})}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aL',new THREE.BufferAttribute(B,4));g.setAttribute('color',new THREE.BufferAttribute(Cc,3));const nn=new Float32Array(L*18);for(let i=1;i<nn.length;i+=3)nn[i]=1;g.setAttribute('normal',new THREE.BufferAttribute(nn,3));
 const m=patch(M(0xffffff,.8,0,{vertexColors:true,side:2}),'attribute vec4 aL;uniform float uTime;varying vec3 vW;',`{float ph=aL.z,cy=uTime*.11+ph,sg=fract(cy),gu=smoothstep(.0,.08,sg)*smoothstep(.34,.12,sg);float a=ph*7.+gu*3.;vec2 of=vec2(cos(ph*3.),sin(ph*3.))*.5+vec2(1.3,.5)*(smoothstep(0.,.3,sg)-smoothstep(.55,.95,sg))*(.4+fract(ph)*1.2);float ti=gu*sin(uTime*9.+ph)*1.3+.12;vec2 q=vec2(aL.x*cos(a)-aL.y*sin(a),aL.x*sin(a)+aL.y*cos(a))*aL.w;transformed.xz+=q*vec2(1.,cos(ti))+of;transformed.y+=abs(q.y*sin(ti))+gu*.16*fract(ph*5.)+.002;vW=transformed;}`,'varying vec3 vW;'+LMG,{'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz)*uNight*.4;'});const o=new THREE.Mesh(g,m);o.receiveShadow=true;o.frustumCulled=false;scene.add(o)}
