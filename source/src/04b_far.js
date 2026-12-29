/* ---------- wider city, house by house: OS footprints split into roofs, laser heights and laser tree canopy out to 3 km, real hills beyond ---------- */
const blob=(r,x,y,z)=>{const g=new THREE.IcosahedronGeometry(r,0);g.setAttribute('normal',new THREE.BufferAttribute(g.attributes.position.array.map((v,i)=>v/r),3));return g.scale(1,.95,1).translate(x,y,z)};
// Distant crowns use world coordinates and local position, never UVs.
// The stock polyhedra split every corner for their panorama seam. Share
// equal positions and normals so thousands of copies transform six
// vertices per octahedron and twelve per icosahedron.
function indexCrown(g){
 const {position:P,normal:N}=g.attributes,rows=new Map(),X=[],Y=[],I=[];
 for(let i=0;i<P.array.length;i+=3){
  const x=P.array[i],y=P.array[i+1],z=P.array[i+2],u=N.array[i],v=N.array[i+1],w=N.array[i+2];
  const id=[x,y,z,u,v,w].join(',');
  let k=rows.get(id);
  if(k===undefined){k=rows.size;rows.set(id,k);X.push(x,y,z);Y.push(u,v,w)}
  I.push(k)
 }
 const q=new THREE.BufferGeometry();
 q.setAttribute('position',new THREE.Float32BufferAttribute(X,3));
 q.setAttribute('normal',new THREE.Float32BufferAttribute(Y,3));
 q.setIndex(I);return q
}
await SLO.file('data/far.js');await tick('Drawing London to the horizon…');
/* Heavy loops stand in plain functions, called round by round from the top of the file. The top of the file is one long paused function that the browser
   never compiles fully: a number stored there is an object on the heap, so a million-round loop there made hundreds of megabytes of litter. */
const nums=(T=Float64Array,n=4096)=>{const o={a:new T(n),n:0,room(k){if(o.n+k>o.a.length){const b=new T(Math.max(o.a.length*2,o.n+k));b.set(o.a.subarray(0,o.n));o.a=b}return o.a}};return o};
const FARU=[],FARR=[];let farD;// houses and streets, reused by 18c_far_life.js
/* the lists of houses, streets and trees as the loops below read them, put together again from their fields. A record: `head` numbers, four more where the low byte of the second is not 0 (houses with a pitched roof),
   then as many corners as the first one says */
const farList=(get,head,size)=>{const sum=a=>{let v=0;for(let i=0;i<a.length;i++)a[i]=v+=a[i];return a},H=[0,0,1,0,0,1].slice(0,head).map(s=>s?sum(get()):get()),K=size?[1,1,0,0].map(s=>s?sum(get()):get()):null,X=sum(get()),Y=sum(get()),dx=get(),dy=get(),n=X.length,o=new Int16Array(n*(head+2)+(K?K[0].length*4:0)+dx.length*2);
 let at=0,k=0,d=0;for(let i=0;i<n;i++){for(let j=0;j<head;j++)o[at++]=H[j][i];if(K&&H[1][i]&255){for(let j=0;j<4;j++)o[at++]=K[j][k];k++}let x=X[i],y=Y[i];o[at++]=x;o[at++]=y;for(let m=(K?H[0][i]&255:H[0][i])-1;m>0;m--){x+=dx[d];y+=dy[d++];o[at++]=x;o[at++]=y}}return o},
 farTrees=(a,b,c)=>{const o=new Int16Array(a.length*3);for(let i=0,j=0;i<a.length;i++){o[j++]=a[i];o[j++]=b[i];o[j++]=c[i]}return o};
{const W=window.WEMBLEY_FAR,O=W.o,raw=bytes,b16=s=>new Int16Array(raw(s).buffer),get=await NUMS(W.z);W.z=null;const B=farList(get,6,true);const RD=farList(get,2);const T=farTrees(get(),get(),get());const ter=ungrid(get(),W.nx),OH=ungrid(get(),O.nx),GD=new Uint8Array(Int16Array.from(get()).buffer),OB=b16(O.b);
 const fT=(x,n)=>{const fx=clamp((x-W.x0)/W.s,0,W.nx-1.01),fz=clamp((W.n0-n)/W.s,0,W.nz-1.01),i=fx|0,j=fz|0,u=fx-i,v=fz-j,k=j*W.nx+i;return((ter[k]*(1-u)+ter[k+1]*u)*(1-v)+(ter[k+W.nx]*(1-u)+ter[k+W.nx+1]*u)*v)/50};farH=(x,n)=>fT(x,n);
 /* pictures are unpacked beside the main thread: an <img> to paint with, and one upside down, as the card wants it, to send. Otherwise they are unpacked in the frame that first uses them */
 const pic=async s=>{const i=await loadImg(s);try{await i.decode()}catch{}return i},sheet=async s=>{try{return await createImageBitmap(new Blob([bytes(s.slice(s.indexOf(',')+1))],{type:s.slice(5,s.indexOf(';'))}),{premultiplyAlpha:'none',colorSpaceConversion:'none',imageOrientation:'flipY'})}catch{return loadImg(s)}};
 const paint=async s=>{try{return await createImageBitmap(new Blob([bytes(s.slice(s.indexOf(',')+1))],{type:s.slice(5,s.indexOf(';'))}))}catch{return pic(s)}};
 let P3=[W.img,W.sdf,O.img],[fA,fS,fO,iA,iS,iO]=await Promise.all([...P3.map(sheet),paint(W.img),pic(W.sdf),pic(O.img)]),mkT=(i,srgb)=>{const t=new THREE.Texture(i);/* 28 MB each: let go as soon as the card has it */if(i.close)t.onUpdate=()=>{t.onUpdate=null;i.close()};t.flipY=i instanceof HTMLImageElement;t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.anisotropy=8;t.needsUpdate=true;return t},tA=mkT(fA,1),tS=mkT(fS,0),tO=mkT(fO,1);P3=fA=fS=fO=null;W.img=W.sdf=O.img=null;
 const E0=W.x0-10,N1=W.n0+10,PW=6200,PH=6500;U.uFarA={value:tA};U.uFarS={value:tS};U.uFarO={value:tO};
 {const[c,g]=canv(1550,1625,true),d=new Uint8Array(1550*1625),band=y=>{const h=Math.min(125,1625-y),q=g.getImageData(0,y,1550,h).data;for(let i=0,k=y*1550,n=1550*h;i<n;i++)d[k+i]=q[i*4]};g.drawImage(iS,0,0,1550,1625);if(SLO.on)await breathe(5);for(let y=0;y<1625;y+=125)band(y);c.width=c.height=0;iS=null;farD=(x,n)=>{const i=(x-E0)/4|0,j=(N1-n)/4|0;return i<0||j<0||i>1549||j>1624?99:d[j*1550+i]/8-8}}
 const gw=(W.nx-1)*W.s,gh=(W.nz-1)*W.s,g=terrainSheet(gw,gh,W.nx-1,W.nz-1,true);g.rotateX(-Math.PI/2);g.translate(W.x0+gw/2,0,-(W.n0-gh/2));const p=g.attributes.position;
 const inn=(x,z)=>x>TR.x0+4&&x<X1-4&&-z<TR.n0-4&&-z>NB+4;(()=>{for(let i=0;i<p.count;i++)p.setY(i,inn(p.getX(i),p.getZ(i))?-30:ter[i]/50-.3)})();sheetNormals(g);(()=>{for(let i=0;i<p.count;i++)if(inn(p.getX(i),p.getZ(i)))g.attributes.normal.setXYZ(i,0,1,0)})();
 const FG=`uniform sampler2D uFarA,uFarS,uFarO;
 vec3 farG(vec3 P,float dist){vec2 fu=vec2((P.x-(${E0}.))/${PW}.,1.-(${N1}.+P.z)/${PH}.);vec3 c=texture2D(uFarA,fu).rgb;float d=texture2D(uFarS,fu).r*31.875-8.,px=max(fwidth(P.x),fwidth(P.z)),nr=clamp(1.3-dist*.004,0.,1.),n=vn(P.xz*.35),gr=smoothstep(-.004,.02,c.g-c.r);
  vec2 q=mod(floor(P.xz*3.1),vec2(251.));c*=1.+nr*(.30*(h21(q)-.5)*(1.-smoothstep(.1,.4,px))+.45*(fbm(P.xz*1.7)-.47))*(.5+gr);c*=mix(vec3(1.),vec3(.80,.84,.84),gr);if(dist<260.){float nk=1.-dist/260.;vec3 sg=surfA(gr>.5?7.:4.,P.xz/(gr>.5?2.3:3.1));c*=mix(vec3(1.),mix(sg,vec3(dot(sg,vec3(.333))),.6),nk*.8);c*=1.-.30*nk*gr*smoothstep(.55,.75,fbm(P.xz*.9+40.));}
  float e=.18+px*.6;vec3 pv=vec3(.235,.225,.205)*(.86+.24*vn(P.xz*.8));pv=mix(pv,c*1.05,step(.70,vn(P.xz*.045+9.)));c=mix(c,pv,smoothstep(2.3+e,2.3-e,d));c=mix(c,vec3(.36,.345,.32),smoothstep(.22+e,.22-e,abs(d-.05))*.7);
  vec3 as=vec3(.066,.066,.069)*(.82+.28*n+.22*vn(P.xz*.09));as*=1.-.22*step(.80,h21(floor(P.xz*vec2(.13,.17))))*nr;c=mix(c,as,smoothstep(e,-e,d));return c;}\n`;
 const nightG='float rdN=texture2D(uFarS,vec2((vW.x-('+E0+'.))/'+PW+'.,1.-('+N1+'.+vW.z)/'+PH+'.)).r*31.875-8.;totalEmissiveRadiance+=diffuseColor.rgb*uNight*vec3(1.,.66,.34)*.55*smoothstep(9.,-1.,rdN)*(.35+.9*vn(vW.xz*.055));';
 const m=M(0xffffff,.95);patch(m,'varying vec3 vW;','vW=transformed;','varying vec3 vW;'+LMG+FG,{'color_fragment':'diffuseColor.rgb=farG(vW,length(cameraPosition-vW))*(1.-.35*uWet);','roughnessmap_fragment':'float wtr=smoothstep(.012,.03,diffuseColor.b-diffuseColor.r)*smoothstep(-.004,.004,diffuseColor.b-diffuseColor.g+.006);float roughnessFactor=mix(mix(.95,.45,uWet),.14,wtr);','emissivemap_fragment':nightG});const t=new THREE.Mesh(g,m);t.receiveShadow=false;scene.add(t);
 // paint the surveyed gardens, yards and verges into the outskirts of the detailed map, so one sheet runs under both
 {const c=cBig,x=c.getContext('2d',{willReadFrequently:true}),sx=c.width/GW,ir=iA.width/PW,X=v=>(v-TR.x0)*sx,Y=v=>(TR.n0-v)*sx,SH=246,k=canv(c.width,SH),q=k[1];q.imageSmoothingQuality='high';
  const band=y=>{q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='copy';q.setTransform(1,0,0,1,0,-y);q.drawImage(iA,(TR.x0-E0)*ir,(N1-TR.n0)*ir,GW*ir,GH*ir,0,0,c.width,c.height);q.globalCompositeOperation='destination-out';for(let i=0;i<14;i++){q.fillStyle='rgba(0,0,0,.24)';const g=70-i*5.4;q.fillRect(X(-430-g),Y(920+g),(900+g*2)*sx,(1200+g*2)*sx)}q.fillStyle='#000';q.fillRect(X(-430),Y(920),900*sx,1200*sx);x.drawImage(k[0],0,0,c.width,Math.min(SH,c.height-y),0,y,c.width,Math.min(SH,c.height-y))};
  for(let y=0;y<c.height;y+=SH)band(y);k[0].width=k[0].height=0;iA.close?.();iA=null;const was=tBig.version,beside=(()=>{layLand(1);const o=SLO.on&&!!renderer.properties.get(tBig).__webglTexture;if(o)tBig.version=was;return o})();
  if(beside){/* the sheet is on show. A fresh one is filled strip by strip beside it, and the two change places when it is complete: 28 MB in one frame is a visible stop */
   const t=new THREE.CanvasTexture(c);for(const a of['colorSpace','anisotropy','wrapS','wrapT','minFilter','magFilter','flipY','generateMipmaps','premultiplyAlpha'])t[a]=tBig[a];t.source.dataReady=false;renderer.initTexture(t);t.generateMipmaps=false;
   const[c2,g2]=canv(c.width,SH,true),gl=renderer.getContext(),strip=y=>{const h=Math.min(SH,c.height-y);if(h!==c2.height)c2.height=h;g2.globalCompositeOperation='copy';g2.drawImage(c,0,y,c.width,h,0,0,c.width,h);/* by hand: the library's own call asks the card five questions first, and each waits for all the work in the queue */renderer.state.activeTexture(gl.TEXTURE0);renderer.state.bindTexture(gl.TEXTURE_2D,renderer.properties.get(t).__webglTexture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,t.flipY);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha);gl.pixelStorei(gl.UNPACK_ALIGNMENT,t.unpackAlignment);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texSubImage2D(gl.TEXTURE_2D,0,0,t.flipY?c.height-y-h:y,gl.RGBA,gl.UNSIGNED_BYTE,c2);if(y+SH>=c.height&&tBig.generateMipmaps)gl.generateMipmap(gl.TEXTURE_2D);renderer.state.unbindTexture()};
   for(let y=0;y<c.height;y+=SH){strip(y);await breathe(4)}
   const a=renderer.properties.get(tBig),b=renderer.properties.get(t),h=a.__webglTexture;a.__webglTexture=b.__webglTexture;b.__webglTexture=h;t.dispose();c2.width=c2.height=0;if(tBig.version!==was)console.warn('ground sheet changed while it was being sent')}}
 // beyond 3 km: real relief (Harrow on the Hill, Horsenden, Hampstead Heath) under mapped roofs, woods and roads
 {const S=O.s,NX=O.nx,L=S*(NX-1),og=terrainSheet(L,L,NX-1,NX-1);og.rotateX(-Math.PI/2);og.translate(O.x0+L/2,0,-(O.n0-L/2));const q=og.attributes.position,xa=E0,xb=E0+PW,na=N1-PH,nb=N1;
  (()=>{for(let i=0;i<q.count;i++){const x=q.getX(i),n=-q.getZ(i),o=Math.max(xa-x,x-xb,na-n,n-nb),h=OH[i]/50;q.setY(i,o<-170?-60:o<0?fT(x,n)-2.5-(o<-90?20:0):lerp(fT(x,n)-1.5,h,sst(0,700,o)))}})();sheetNormals(og);
  const om=patch(M(0xffffff,1),'varying vec3 vW;','vW=transformed;','varying vec3 vW;uniform sampler2D uFarO;'+LMG,{'color_fragment':`vec2 ou=vec2((vW.x-(${O.x0}.))/14400.,1.-(${O.n0}.+vW.z)/14400.);vec3 oc=texture2D(uFarO,ou).rgb;vec2 oq=floor(vW.xz/vec2(16.,11.));diffuseColor.rgb=oc*(.72+.62*h21(oq)*vn(vW.xz*.021));`,'emissivemap_fragment':'totalEmissiveRadiance+=uNight*vec3(1.,.62,.3)*.30*smoothstep(.55,.9,h21(floor(vW.xz/13.)))*step(.60,h21(floor(vW.xz/vec2(170.,230.))))*(.3+.7*vn(vW.xz*.006));'});const om_=new THREE.Mesh(og,om);om_.frustumCulled=false;scene.add(om_);
  const oh=(x,n)=>{const i=clamp(Math.round((x-O.x0)/S),0,NX-1),j=clamp(Math.round((O.n0-n)/S),0,NX-1);return OH[j*NX+i]/50},s=new Soup(),cl=['#a49a8c','#8b6a58','#b9b4aa','#77716a','#94867a'].map(K);
  const hut=i=>{const x=OB[i],n=OB[i+1],A=OB[i+3]*OB[i+4],h=hash(i);if(A<3300&&h>.16)return;const H=A<3300&&h<.10?22+h*260:8+h*7;s.box(x,n,oh(x,n)-6,OB[i+3],OB[i+4],H+6,OB[i+2]/1e3,cl[h*4.99|0])};for(let i=0;i<OB.length&&i<6100*5;i+=5)hut(i);
  // St Mary's, Harrow on the Hill: the spire that marks the western skyline
  {const x=-4037,n=1925,y=oh(x,n);s.box(x,n,y,10,10,26,.2,K('#8d8a80'));for(let k=0;k<8;k++){const a=k*Math.PI/4,b=a+Math.PI/4;s.tri([x+Math.cos(a)*6,y+26,-n-Math.sin(a)*6],[x+Math.cos(b)*6,y+26,-n-Math.sin(b)*6],[x,y+58,-n],K('#6d7168'))}s.box(x+16,n+3,y,30,14,14,.2,K('#8d8a80'))}
  const q_=s.mesh(M(0xffffff,.95,0,{vertexColors:true,side:2}));q_.castShadow=q_.receiveShadow=false;scene.add(q_);
  const[c,cg]=canv(700,700);cg.drawImage(iO,0,0,700,700);/* read at once, the page stands still until the card has unpacked, painted and handed it back (20 to 75 ms): so a copy is asked for first, which the card makes in its own time. Not a canvas off the card: it scales a little differently, and the far woods would stand elsewhere */if(SLO.on)try{const b=await createImageBitmap(c);await frames(2);b.close()}catch{}const d=cg.getImageData(0,0,700,700).data;W.clump=[];let r_=11;const R1=()=>(r_=(r_*16807)%2147483647)/2147483647;const wood_=()=>{const x=O.x0+R1()*L,n=O.n0-R1()*L;if(x>xa&&x<xb&&n>na&&n<nb||Math.hypot(x,n)>7000)return;const k=((O.n0-n)/L*700|0)*2800+((x-O.x0)/L*700|0)*4,wood=d[k+1]>d[k]+4&&d[k+1]<96;if(!wood&&R1()>.05)return;W.clump.push(x,n,(wood?15:10)+R1()*8,oh(x,n))},woods=i=>{for(const e=i+500;i<e&&W.clump.length<4*2300;i++)wood_()};for(let i=0;i<60000;i+=500)woods(i);c.width=c.height=0;iO=null}
 // buildings. aW = metres (or houses) along, metres up; aK = kind, seed
 // GPU attributes need Float32 precision. Choose the exact square
 // before rounding the position, and carry its key as a separate value.
 // Reserve for 773k corners and 1.19M indices on this survey. Both
 // lists can still grow if a future survey needs more room.
 const V_=nums(Float32Array,B.length*20),I=nums(Uint32Array,B.length*3);let k=0,un=0;// V_: place 3, normal 3, aW 2, aK 2 for each corner
 const vert=(x,y,z,a,b,c,u,v,kd,sd)=>{const d=V_.room(11),i=V_.n;d[i]=x;d[i+1]=y;d[i+2]=z;d[i+3]=a;d[i+4]=b;d[i+5]=c;d[i+6]=u;d[i+7]=v;d[i+8]=kd;d[i+9]=sd;d[i+10]=Math.floor(x/900)*4096+Math.floor(z/900);V_.n=i+11},tri3=(a,b,c)=>{const d=I.room(3),i=I.n;d[i]=a;d[i+1]=b;d[i+2]=c;I.n=i+3};
 // Like the walls, each sloping roof is a triangle fan.
 const rake=(z,c,s,nx,ny,nz,ev,sl,l,kd,sd,nu,u0,cw,vm,hw)=>{
  const o=V_.n/11;
  for(let i=0;i<z.length;i++){
   const e=z[i],h=hw-Math.abs(e[1]-vm),u=nu?(e[0]-u0)/cw:e[0]/6.5;
   vert(e[0]*c-e[1]*s,ev+h*sl,-(e[0]*s+e[1]*c),nx,ny,nz,u,h*l,kd,sd)
  }
  for(let i=2;i<z.length;i++)tri3(o,o+i-1,o+i)
 };
 const hip=(z,c,s,nx,ny,nz,ev,sl,l,sd,start,v0,hw,um,hl)=>{
  const o=V_.n/11;
  for(let i=0;i<z.length;i++){
   const e=z[i],h=hl-Math.abs(e[0]-um),u=start+.2+.5*(e[1]-v0)/hw/2;
   vert(e[0]*c-e[1]*s,ev+h*sl,-(e[0]*s+e[1]*c),nx,ny,nz,u,h*l,1,sd)
  }
  for(let i=2;i<z.length;i++)tri3(o,o+i-1,o+i)
 };
 const clip=(q,f)=>{const o=[];for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],fa=f(a),fb=f(b);if(fa>=0)o.push(a);if(fa>=0!==fb>=0){const t=fa/(fa-fb);o.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t)])}}return o};
 // A wall is a strip of four corners. Work out each endpoint once.
 const wall=(g,h,y,Y,u,v,c,s,gr,dx,dz,kd,sd)=>{
  const x=g[0]*c-g[1]*s,z=-(g[0]*s+g[1]*c),X=h[0]*c-h[1]*s,Z=-(h[0]*s+h[1]*c),o=V_.n/11;
  vert(x,gr-2,z,dx,0,dz,u,-2,kd,sd);vert(X,gr-2,Z,dx,0,dz,v,-2,kd,sd);
  vert(X,Y,Z,dx,0,dz,v,Y-gr,kd,sd);vert(x,y,z,dx,0,dz,u,y-gr,kd,sd);
  tri3(o,o+1,o+2);tri3(o,o+2,o+3)
 };
 const house_=()=>{const n=B[k]&255,ty=B[k]>>8,fl=B[k+1],nu=fl&255,core=fl>>9&1,sg=fl>>8&1?1:-1,gr=B[k+2]/10,ev=B[k+3]/10+gr,rg=B[k+4]/10+gr,a=B[k+5]/1e4;k+=6;const c=Math.cos(a),s=Math.sin(a);
  if(nu){const cx=B[k]/10,cn=B[k+1]/10,L=B[k+2]/10,hw=B[k+3]/100,uw=L/nu,az=Math.atan2(c*sg,-s*sg);k+=4;for(let i=0;i<nu;i++){const t=((i+.5)/nu-.5)*L;FARU.push([cx+c*t,cn+s*t,az,uw,hw,GD[un*2]/6,GD[un*2+1]/6,gr,ev,rg,ty,i===0,i===nu-1,core]);un++}}
  if(core){k+=n*2;return}
  const q=[];for(let i=0;i<n;i++){const x=B[k+i*2]/10,m=B[k+i*2+1]/10;q.push([x*c+m*s,-x*s+m*c])}k+=n*2;if(ty>1){/* one outline of the far map also covers buildings drawn in detail on Fourth Way */let c_=false;const wx=700*c+165*s,wn=-700*s+165*c;for(let i=0,j=n-1;i<n;j=i++)if((q[i][1]>wn)!==(q[j][1]>wn)&&wx<(q[j][0]-q[i][0])*(wn-q[i][1])/(q[j][1]-q[i][1])+q[i][0])c_=!c_;if(c_)return}let ar=0;for(let i=0;i<n;i++){const e=q[i],f=q[(i+1)%n];ar+=e[0]*f[1]-f[0]*e[1]}if(ar<0)q.reverse();
  let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(const e of q){u0=Math.min(u0,e[0]);u1=Math.max(u1,e[0]);v0=Math.min(v0,e[1]);v1=Math.max(v1,e[1])}const um=(u0+u1)/2,vm=(v0+v1)/2,hl=(u1-u0)/2||1,hw=(v1-v0)/2||1,rise=rg-ev,sd=hash(k*7+n),cw=nu?(u1-u0)/nu:1e9,w=(e,y)=>[e[0]*c-e[1]*s,y,e[0]*s+e[1]*c],house=ty<2;
  const top=e=>ty===0?ev+rise*(1-Math.abs(e[1]-vm)/hw):ev;
  for(let i=0;i<n;i++){const e=q[i],f=q[(i+1)%n],L=Math.hypot(f[0]-e[0],f[1]-e[1]);if(L<.3)continue;const nx=(f[1]-e[1])/L,nv=-(f[0]-e[0])/L,dx=nx*c-nv*s,dz=-(nx*s+nv*c),
    al=Math.abs(nv)>.6&&nu,kd=house?(al?0:6):ty===2?2:ty===3?3:4,
    offset=kd===6?0:sd*40|0,u=al?(e[0]-u0)/cw:offset,v=al?(f[0]-u0)/cw:L+offset;
   if(ty===0&&(e[1]-vm)*(f[1]-vm)<-.01){
    const t=(vm-e[1])/(f[1]-e[1]),mid=[lerp(e[0],f[0],t),vm],ym=top(mid),
     m=al?(mid[0]-u0)/cw:Math.hypot(mid[0]-e[0],mid[1]-e[1])+offset;
    wall(e,mid,top(e),ym,u,m,c,s,gr,dx,dz,kd,sd);wall(mid,f,ym,top(f),m,v,c,s,gr,dx,dz,kd,sd)
   }else wall(e,f,top(e),top(f),u,v,c,s,gr,dx,dz,kd,sd)
  }
  if(house||ty===2){
   const ex=q.map(e=>[um+(e[0]-um)*(1+(house?.3:.1)/hl),vm+(e[1]-vm)*(1+(house?.38:.1)/hw)]),
    sl=rise/hw,l=Math.hypot(1,sl),hp=ty===1;
   for(const g of[1,-1]){
    const nv=g*sl/l;
    let z=clip(ex,e=>(e[1]-vm)*g);
    if(hp)for(const t of[1,-1])z=clip(z,e=>hl-(e[0]-um)*t-(hw-(e[1]-vm)*g));
    if(z.length>2)rake(z,c,s,-nv*s,1/l,-nv*c,ev,sl,l,house?1:5,sd,nu,u0,cw,vm,hw);
    if(hp){
     z=clip(ex,e=>(e[0]-um)*g);
     for(const t of[1,-1])z=clip(z,e=>hw-(e[1]-vm)*t-(hl-(e[0]-um)*g));
     if(z.length>2)hip(z,c,s,nv*c,1/l,-nv*s,ev,sl,l,sd,g>0?Math.max(0,nu-1):0,v0,hw,um,hl)
    }
   }
  }
  else{const V=q.map(e=>new THREE.Vector2(e[0],e[1])),tr=THREE.ShapeUtils.triangulateShape(V,[]),z=V_.n/11;for(const e of q){const g=w(e,ev);vert(g[0],g[1],-g[2],0,1,0,e[0],e[1],ty===4?7:5,sd)}for(const t of tr)tri3(z+t[0],z+t[1],z+t[2])}};
 while(k<B.length)house_();
 const fm=patch(M(0xffffff,.9,0,{side:2}),'attribute vec2 aW,aK;varying vec2 vQ,vK;varying vec3 vW,vNw;','vQ=aW;vK=aK;vW=transformed;vNw=normal;','varying vec2 vQ,vK;varying vec3 vW,vNw;'+LMG,{'color_fragment':`
 float kd=floor(vK.x+.5),sd=vK.y,dist=length(cameraPosition-vW),v=vQ.y,win=0.,sky=0.;vec2 fw=fwidth(vQ)+1e-4;vec3 c=vec3(.3);float nr=clamp(1.25-dist*.0022,0.,1.),id=floor(vQ.x);if(kd==6.)id=0.;float h=h21(vec2(id,sd*91.)),h2=h21(vec2(id+7.,sd*37.)),lit=0.;
 float mt=fbm(vW.xz*.7+v*.4);
 if(kd==1.){float hh=mix(sd,h,step(.55,h2));c=hh<.30?vec3(.165,.082,.060):hh<.55?vec3(.115,.077,.062):hh<.76?vec3(.112,.099,.088):hh<.91?vec3(.078,.077,.082):vec3(.215,.100,.066);
  c*=.72+.60*mt;c=mix(c,vec3(.12,.125,.06),.45*smoothstep(.52,.75,fbm(vW.xz*.33+sd*20.))*step(.5,h2));float cs=fract(v/.32);c*=1.-.30*nr*smoothstep(.72+fw.y*3.,1.,cs)*(1.-smoothstep(.15,.4,fw.y/.32));float jt=abs(fract(vQ.x)-.5);c*=1.-.35*smoothstep(.485-fw.x,.5,jt)*nr;c*=1.+.25*(h21(floor(vec2(vQ.x*22.,v/.32)))-.5)*nr;
  vec2 r=vec2(fract(vQ.x)-.5,v-2.4);if(h2<.20){win=step(abs(r.x-.12),.07)*step(abs(r.y),.55);}else if(h2>.93&&h>.4){float s=step(abs(r.x),.33)*step(abs(r.y),.95);c=mix(c,vec3(.022,.03,.055)+.05*step(.93,max(fract(vQ.x*9.),fract(v*1.05))),s);sky=s;}lit=.25;}
 else if(kd==5.||kd==7.){c=mix(vec3(.13,.127,.12),mix(vec3(.215,.215,.21),vec3(.085,.087,.092),step(.6,sd)),step(.35,sd));c*=.72+.55*mt;c*=1.-.25*smoothstep(.55,.72,fbm(vW.xz*.06+3.));if(kd==5.){vec2 g=vK.y>.3?vec2(fract(vQ.x*(1./1.)),fract(v/7.)):vec2(.5);vec2 p=abs(fract(vW.xz/vec2(9.,13.))-.5);c=mix(c,vec3(.30,.34,.35),step(.35,sd)*step(p.x,.07)*step(p.y,.30)*.6);vec2 rq=abs(fract(vW.xz/vec2(1.05,60.))-.5);c*=1.-.16*step(.44,rq.x)*nr;c*=.82+.36*h21(floor(vW.xz/vec2(23.,31.)));}}
 else if(kd==0.||kd==6.){float pick=h21(vec2(sd*55.,3.)),q=mix(pick,h,step(.45,pick)*.8);vec3 br=mix(vec3(.30,.135,.09),vec3(.24,.165,.12),step(.5,h21(vec2(sd,9.)))),rn=mix(vec3(.66,.64,.59),vec3(.60,.52,.40),step(.65,h2)),pb=vec3(.33,.28,.225);c=q<.30?br:q<.62?rn:q<.78?pb:mix(br,rn,smoothstep(2.62-fw.y,2.62+fw.y,v));
  bool bk=c.r<.32;c*=.80+.36*mt;if(bk)c*=1.-.22*nr*step(.8,fract(v/.075))*(1.-smoothstep(.02,.06,fw.y));vec2 f=vec2(fract(vQ.x),v);
  if(kd==0.){float mr=step(.5,h21(vec2(floor(id*.5),sd)));f.x=mod(id,2.)<1.?f.x:1.-f.x;vec2 a=abs(f-vec2(.30,4.05)),b=abs(f-vec2(.74,4.1)),g=abs(f-vec2(.32,1.45)),d=abs(f-vec2(.80,1.02));
   vec4 e=vec4(max(a.x*6.4-1.05,a.y-.68),max(b.x*6.4-.62,b.y-.60),max(g.x*6.4-1.2,g.y-.80),max(d.x*6.4-.47,d.y-1.03));float m=min(min(e.x,e.y),e.z);if(v>5.4)m=9.;float px=max(fw.y,fw.x*6.4);c=mix(c,vec3(.72,.71,.68),smoothstep(.10+px,.10,m)*smoothstep(-px,.0,m));win=smoothstep(px*.5,-px*.5,m);float ml=min(abs(fract(f.x*6.4/.78+.1)-.5)*.78,9.);c=mix(c,vec3(.7),0.);win*=1.-.75*smoothstep(.035+px,.03,ml)*nr;c=mix(c,h<.3?vec3(.06,.10,.17):h<.55?vec3(.28,.04,.035):h<.8?vec3(.70):vec3(.05,.12,.08),smoothstep(px,-px,e.w));}
  else{vec2 a=abs(vec2(vQ.x-4.2,v-4.1));win=step(max(a.x-.42,a.y-.5),0.)*step(.5,h21(vec2(sd,4.)));}
  c*=1.-.35*smoothstep(.8,-.2,v)*vn(vec2(vQ.x*4.,sd*9.));lit=.42;}
 else if(kd==4.){c=mix(vec3(.28,.17,.12),vec3(.5,.49,.46),step(.5,sd))*(.75+.4*mt);}
 else{float w=kd==2.?0.:1.;c=mix(vec3(.31,.22,.17),mix(vec3(.50,.49,.46),vec3(.36,.38,.40),step(.66,sd)),step(.33,sd));c*=.8+.35*mt;vec2 q=vec2(vQ.x/(kd==2.?6.:3.2),v/(kd==2.?4.2:2.9)),f=abs(fract(q)-.5);vec2 px=fw/vec2(kd==2.?6.:3.2,kd==2.?4.2:2.9);float fr=clamp(1.5-max(px.x,px.y)*2.2,0.,1.);win=mix(.30,smoothstep(.30+px.x,.30-px.x,f.x)*smoothstep(.27+px.y,.27-px.y,f.y),fr)*step(.6,v);if(kd==2.){win*=step(.55,sd)*step(f.x,.4);c*=1.-.12*step(.5,fract(vQ.x*1.6))*nr;}lit=.4;id=floor(q.x)+floor(q.y)*31.;}
 if(kd!=1.&&kd!=5.&&kd!=7.)c*=.80+.20*smoothstep(-.5,3.5,v);
 diffuseColor.rgb=mix(c,vec3(.035,.042,.05),win)*(1.-.25*uWet);float on=win*step(1.-lit,h21(vec2(id*3.+floor(v/2.8),sd*13.)));`,
  'roughnessmap_fragment':'float roughnessFactor=mix(kd==1.||kd==5.?mix(.86,.45,uWet):.88,.10,max(win,sky));',
  'emissivemap_fragment':'totalEmissiveRadiance+=on*mix(vec3(1.,.62,.32),vec3(1.,.85,.62),h2)*uNight*.62;if(kd!=1.&&kd!=5.)totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.66,.36)*uNight*.10*exp(-max(v,0.)*.25);'});
 {const P=V_.a,X=I.a,nt=I.n/3,tl=new Int32Array(nt),cn=[],ky=new Map(),seen=new Int32Array(V_.n/11).fill(-1),own=new Int32Array(V_.n/11);// one mesh for each square of 900 m
  const sort=(i,e)=>{for(;i<e;i++){const k=P[X[i*3]*11+10];let t=ky.get(k);if(t===undefined){ky.set(k,t=cn.length);cn.push(0)}tl[i]=t;cn[t]++}};
  for(let i=0;i<nt;i+=20000)sort(i,Math.min(nt,i+20000));
  const st=[0];for(const c of cn)st.push(st.at(-1)+c);const ord=new Int32Array(nt),at=st.slice();(()=>{for(let i=0;i<nt;i++)ord[at[tl[i]]++]=i})();
  const square=t=>{const n=cn[t]*3,ix=new Uint32Array(n),ks=new Int32Array(n);let c=0;for(let i=0;i<n;i++){const q=X[ord[st[t]+(i/3|0)]*3+i%3];if(own[q]!==t+1){own[q]=t+1;seen[q]=c;ks[c++]=q}ix[i]=seen[q]}
   const g=new THREE.BufferGeometry(),p=new Float32Array(c*3),nm=new Float32Array(c*3),w=new Float32Array(c*2),s=new Float32Array(c*2);
   for(let i=0;i<c;i++){
    const r=ks[i]*11,h=i*3,j=i*2;
    p[h]=P[r];p[h+1]=P[r+1];p[h+2]=P[r+2];
    nm[h]=P[r+3];nm[h+1]=P[r+4];nm[h+2]=P[r+5];
    w[j]=P[r+6];w[j+1]=P[r+7];s[j]=P[r+8];s[j+1]=P[r+9]
   }
   g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(nm,3));
   g.setAttribute('aW',new THREE.BufferAttribute(w,2));g.setAttribute('aK',new THREE.BufferAttribute(s,2));
   g.setIndex(new THREE.BufferAttribute(c>65535?ix:new Uint16Array(ix),1));const m=new THREE.Mesh(g,fm);m.userData.x='far';scene.add(m)};
  for(let t=0;t<cn.length;t++)square(t);V_.a=I.a=null}
 for(let i=0;i<RD.length;){const n=RD[i],w=RD[i+1]/10,q=[];i+=2;for(let j=0;j<n;j++)q.push([RD[i+j*2]/10,RD[i+j*2+1]/10]);i+=n*2;FARR.push({w,q})}
 // trees: every laser-surveyed crown, then garden and street trees between them, then woods on the skyline
 const GT_=nums(Float64Array,1<<18),gt=(x,n,h,y)=>{const d=GT_.room(4),i=GT_.n;d[i]=x;d[i+1]=n;d[i+2]=h;d[i+3]=y;GT_.n=i+4};(()=>{for(let i=0;i<T.length;i+=3)gt(T[i]/5,T[i+1]/5,T[i+2]/10,NaN)})();// no height of its own: stands on the ground
 FARU.forEach((u,i)=>{const h=hash(i*3+1);if(!u[13]&&h<.55&&u[5]>6){const d=u[4]+u[5]*(.40+h*.9);gt(u[0]-Math.cos(u[2])*d,u[1]-Math.sin(u[2])*d,3.4+(h*17%1)*7,u[7])}});for(let i=0;i<W.clump.length;i+=4)gt(W.clump[i],W.clump[i+1],W.clump[i+2],W.clump[i+3]);
 const n=GT_.n/4,tp=patch(M(0xffffff,.95),'varying vec3 vW,vL;','vW=(instanceMatrix*vec4(transformed,1.)).xyz;vL=transformed;','varying vec3 vW,vL;'+LMG,{'color_fragment':'#include <color_fragment>\nfloat tn=fbm(vW.xz*1.1+vW.y*.8);diffuseColor.rgb*=(.42+1.05*tn)*(.62+.5*smoothstep(-1.,.9,vL.y));float td=length(cameraPosition-vW);if(td<420.){float rim=abs(dot(normalize(vNormal),normalize(vViewPosition)));vec3 tq=floor(vW*(td<45.?13.:td<110.?7.:2.6));float th=h21(tq.xz+tq.y*7.3);if(th>rim*2.6+.12)discard;diffuseColor.rgb*=.62+.76*th;}'}),o=new THREE.Object3D(),cc=new C();
 for(const[g,x]of[[mergeGeometries([blob(1,0,0,0),blob(.74,.48,.42,.2),blob(.70,-.45,.32,-.35)]),'far'],[(()=>{const g=new THREE.OctahedronGeometry(1.22,0);g.setAttribute('normal',new THREE.BufferAttribute(g.attributes.position.array.map(v=>v/1.22),3));return g})(),'farL']]){const m=new THREE.InstancedMesh(indexCrown(g),tp,n);let r_=7,k_=0;const R1=()=>(r_=(r_*16807)%2147483647)/2147483647;const GT=GT_.a,crown=i=>{if(x==='farL'&&i>T.length/3&&GT[i*4+2]<8&&i%3)return;const x_=GT[i*4],z=GT[i*4+1],h=GT[i*4+2],y=GT[i*4+3],q=h*(.30+R1()*.12);o.position.set(x_,(y===y?y:fT(x_,z))+h*.56,-z);o.rotation.set(0,i,0);o.scale.set(q,h*.40,q*(.85+R1()*.3));o.updateMatrix();m.setMatrixAt(k_,o.matrix);const r=R1();m.setColorAt(k_++,r>.985?cc.setHSL(.99+R1()*.05,.28,.10):cc.setHSL(.19+R1()*.08,.26+R1()*.20,.085+R1()*.065))},some=(i,e)=>{for(;i<e;i++)crown(i)};for(let i=0;i<n;i+=1500)some(i,Math.min(n,i+1500));m.count=k_;m.userData.x=x;if(Q.has('notile'))scene.add(m);else if(x==='far')pool(m,200,900);else pool(m,260,0,900)}GT_.a=null;W.clump=null;window.WEMBLEY_FAR=null}
