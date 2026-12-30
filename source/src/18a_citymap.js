/* ---------- city map for reflections: exact ground, distance to the nearest tall thing, and the nearest wall as a true plane ---------- */
/* one row, one tree or one wall at a time: the build pauses between the calls, and each is a plain function the browser can compile */
{const cv=U.uH.value.image,W=cv.width,H=cv.height,g0=cv.getContext('2d'),N=W*H,h=new Float32Array(N),ds=new Float32Array(N),
 F=THREE.DataUtils.toHalfFloat,d=new Uint16Array(N*4),empty=F(-1),sx=GW/W,sn=GH/H;
 // The height and distance sweeps need float precision. The wall plane
 // and offset are only written, so put them in the final half-float map
 // immediately, retaining the original float32 rounding before conversion.
 // Reuse a narrow strip of the canvas. One read per scanline meant
 // over 1,600 allocations and as many trips across the canvas boundary.
 let strip;
 const first=j=>{
  const row=j%64;
  if(!row){if(strip)gone(strip);strip=g0.getImageData(0,j,W,Math.min(H-j,64)).data}
  const n=TR.n0-(j+.5)*sn;
  for(let i=0,k=j*W,p=row*W*4;i<W;i++,k++,p+=4){
   const g=hT(TR.x0+(i+.5)*sx,n)-.6,c=strip[p]/255*HMAX-10;
   h[k]=Math.abs(c-g)<1.2?g:c;ds[k]=c-g>2.2?0:60;d[k*4+1]=empty
  }
 };
 for(let j=0;j<H;j++)first(j);
 gone(strip);strip=null;
 // tree crowns are domes, not drums, so their reflections have a tree's outline
 const dome=q=>{const x=D.T[q],n=D.T[q+1],z=D.T[q+2],r=z*.3,g=hT(x,n);for(let j=Math.floor((TR.n0-n-r)/sn);j<=(TR.n0-n+r)/sn;j++)for(let i=Math.floor((x-r-TR.x0)/sx);i<=(x+r-TR.x0)/sx;i++){if(i<0||j<0||i>=W||j>=H)continue;const e=Math.hypot(TR.x0+(i+.5)*sx-x,TR.n0-(j+.5)*sn-n)/r,k=j*W+i;if(e<1&&h[k]<g+z*.75&&h[k]>g+.5){h[k]=g+z*(.42+.52*Math.sqrt(1-e*e));d[((H-1-j)*W+i)*4+1]=F(Math.fround(-20-(g+z*(.42-.12*Math.sqrt(1-e*e)))))}}},some=(q,e)=>{for(;q<e;q+=3)dome(q)};for(let q=0;q<D.T.length;q+=300)some(q,Math.min(D.T.length,q+300));
 // two-sweep distance transform
 const a=sx,b=sx*1.4142;const down=j=>{for(let i=0,k=j*W;i<W;i++,k++){let d=ds[k];if(!d)continue;if(i)d=Math.min(d,ds[k-1]+a);if(j){d=Math.min(d,ds[k-W]+a);if(i)d=Math.min(d,ds[k-W-1]+b);if(i<W-1)d=Math.min(d,ds[k-W+1]+b)}ds[k]=d}},up=j=>{for(let i=W-1,k=j*W+i;i>=0;i--,k--){let d=ds[k];if(!d)continue;if(i<W-1)d=Math.min(d,ds[k+1]+a);if(j<H-1){d=Math.min(d,ds[k+W]+a);if(i<W-1)d=Math.min(d,ds[k+W+1]+b);if(i)d=Math.min(d,ds[k+W-1]+b)}ds[k]=d}};for(let j=0;j<H;j++)down(j);for(let j=H-1;j>=0;j--)up(j);
 // Once the distance transform is complete its workspace is free for
 // nearest-wall comparisons. Keep the original order and tie breaking.
 const pack=j=>{
  for(let i=0;i<W;i++){
   const k=j*W+i,o=((H-1-j)*W+i)*4;
   d[o]=F((h[k]+10)/HMAX);d[o+3]=F(ds[k])
  }
 };
 for(let j=0;j<H;j++)pack(j);
 gone(h);
 const best=ds.fill(1e9);
 const wall=w=>{const[ax,an,bx,bn,y0,y1,st]=w,dx=bx-ax,dn=bn-an,L=Math.hypot(dx,dn);if(L<1.2||y1-y0<2.4)return;const nx=dn/L,nz=dx/L,ux=dx/L,un=dn/L;let ang=Math.atan2(nz,nx);if(ang<0)ang+=6.283185;const code=F(Math.fround(ang+((st.gf||0)>2.5?10:0)));
  const R=2.6,i0=Math.max(0,Math.floor((Math.min(ax,bx)-R-TR.x0)/sx)),i1=Math.min(W-1,Math.ceil((Math.max(ax,bx)+R-TR.x0)/sx)),j0=Math.max(0,Math.floor((TR.n0-Math.max(an,bn)-R)/sn)),j1=Math.min(H-1,Math.ceil((TR.n0-Math.min(an,bn)+R)/sn));
  for(let j=j0;j<=j1;j++){const n=TR.n0-(j+.5)*sn;for(let i=i0;i<=i1;i++){const x=TR.x0+(i+.5)*sx,s=(ax-x)*nx-(an-n)*nz;/* metres from the cell centre to the wall along its normal */if(s>R||s<-R)continue;const t=(x-ax)*ux+(n-an)*un,o=Math.max(0,-t,t-L),q=Math.hypot(s,o)-Math.min(y1-y0,30)*.004,k=j*W+i;if(q<best[k]&&o<R){best[k]=q;const u=((H-1-j)*W+i)*4;d[u+1]=code;d[u+2]=F(Math.fround(s))}}}};for(const w of WALLS)wall(w);
 gone(best);
 const t=new THREE.DataTexture(d,W,H,THREE.RGBAFormat,THREE.HalfFloatType);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;if(SLO.on){await breathe(12);
  /* to the card in strips of a quarter of a million points, one a frame: all at once it was a stop of 40 to 100 ms in the first ride */
  const gl=renderer.getContext(),S=Math.max(1,Math.floor(262144/W));t.source.dataReady=false;renderer.initTexture(t);t.source.dataReady=true;const g=renderer.properties.get(t).__webglTexture;
  for(let y=0;y<H;y+=S){renderer.state.bindTexture(gl.TEXTURE_2D,g);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texSubImage2D(gl.TEXTURE_2D,0,0,y,W,Math.min(S,H-y),gl.RGBA,gl.HALF_FLOAT,d,y*W*4);renderer.state.unbindTexture();await frames(1)}
  if(!LEAN.keep){
   t.source.data={width:W,height:H,depth:1,data:null};
   LEAN.mb+=d.byteLength/1e6;gone(d)
  }
 }
 U.uH.value.dispose();U.uH.value=t;cv.width=cv.height=0}
