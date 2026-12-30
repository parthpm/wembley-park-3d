/* ---------- textures & ground ---------- */
/* in the shader: Olympic Steps: solid granite, 1.86 m to a stone and the next step half a stone further; the front edge worn pale, dirt where tread meets riser, corduroy at both ends of every landing (p007, p003) */
/* in the shader: the share of a point f wide that lies in a joint (half width w) d away. Exact: an estimate gave points wider than the joint a quarter of it, and a pale ring went along with the rider, 5 to 20 m off */
/* in the shader: the square before the steps: long grey granite in a half bond; two rows of paler flags on the axis and in line with either edge of the street; corduroy at the foot of the steps; the road across it in dark block (p007, p089, p091) */
/* in the shader: pavements. In Wembley Park itself: small pale blocks behind a wide flush granite edge (seen on Engineers Way and Fulton Road, October 2026; photographs p046, p050). In the older streets round it: council slabs. xz is the place, w the direction the courses run in */
/* in the shader: Arena Square, strips of pale granite 0.35 m wide: one from every fin of the arena, 3.465 m apart, to a long one 7.4 m in front of them, and one beside Engineers Way, 2.3 m from its columns (p006 measured through its camera, p141, p142). The setts between them are the next layer */
/* Software graphics and the 2D canvas otherwise share a command queue.
   A readback of a single label can then wait behind the whole stadium. */
const canv=(w,h,cpu=false,solid=false)=>{cpu=cpu||SOFTWARE;const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',cpu||solid?{willReadFrequently:cpu,alpha:!solid}:undefined)]};// cpu: a sheet that is read back, kept off the graphics card
function tex(c,srgb=true,rep){const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t}
await tick('Painting streets and paving…');
// masks softened once on the GPU: a smooth ramp whose half-way line is the true edge, which the shader then cuts sharp
/* one program for both ways and both maps: how far, and whether to turn it over, are numbers it is given. With each written into the text it was four programs, and the page waited for every one */
let softM=new THREE.ShaderMaterial({uniforms:{t:{value:null},d:{value:new THREE.Vector2()},centre:{value:0},up:{value:0}},vertexShader:'uniform float up;varying vec2 v;void main(){v=vec2(uv.x,mix(uv.y,1.-uv.y,up));gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;uniform sampler2D t;uniform vec2 d;uniform float centre;
 /* Group the two neighbours on either side with bilinear filtering.
    The effective weights of 1,4,6,4,1 are preserved for both spacings. */
 void main(){gl_FragColor=vec4(texture2D(t,v).rgb*centre+(texture2D(t,v+d).rgb+texture2D(t,v-d).rgb)*(.5-.5*centre),1.);}`}),softQuad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),softM),
 softScene=new THREE.Scene(),softCamera=new THREE.Camera();
softQuad.frustumCulled=false;softScene.add(softQuad);
// Start linking before painting the ground. Match both mask draws
// with a linear offscreen target, no tone mapping and no lights.
{
 const old=renderer.getRenderTarget(),tm=renderer.toneMapping;
 renderer.setRenderTarget(PRE.rt);renderer.toneMapping=THREE.NoToneMapping;
 try{renderer.compile(softScene,softCamera)}
 finally{renderer.setRenderTarget(old);renderer.toneMapping=tm}
}
const softMask=(t0,w,h,px)=>{const o={type:LITE?THREE.UnsignedShort5551Type:THREE.UnsignedByteType,depthBuffer:false},a=new THREE.WebGLRenderTarget(w,h,o),b=new THREE.WebGLRenderTarget(w,h,{...o,generateMipmaps:false,minFilter:THREE.LinearMipmapLinearFilter,anisotropy:4}),m=softM;
 const s=softScene,cm=softCamera,tm=renderer.toneMapping;
 renderer.toneMapping=THREE.NoToneMapping;
 for(const[src,dst,x,y,up]of[[t0,a,1,0,1],[a.texture,b,0,1,0]]){
  m.uniforms.t.value=src;
  const a=1+(2*px-1)/(4*px+1);
  m.uniforms.d.value.set(x/w*a,y/h*a);
  m.uniforms.centre.value=(14-8*px)/16;m.uniforms.up.value=up;
  renderer.setRenderTarget(dst);
  // Three filters a target when allocating it and again after drawing.
  // Only the finished vertical pass needs a mip chain.
  if(dst===b)b.texture.generateMipmaps=true;
  renderer.render(s,cm);
  if(src===t0)t0.dispose()
 }
 m.uniforms.t.value=null;renderer.setRenderTarget(null);renderer.toneMapping=tm;
 a.dispose();return b.texture
};
U.uCls={value:null};U.uCls2={value:null};// filled by layLand (03a_land.js), once everything is painted
// albedo tints; and a class mask: R asphalt, G grass, B dark setts (none = paving)
const COL={base:'#8d897c',resi:'#7a7d5c',comm:'#8a8780',grass:'#66783f',bed:'#5d6a35',wood:'#4c5c30',water:'#40545a',pitch:'#58863c',play:'#9d7355',ped:'#a59f95',rail:'#776d60',park:'#5a5a59',apron:'#5d5a56'};
const CLS={base:'#707',resi:'#0f0',comm:'#707',grass:'#0f0',bed:'#0f0',wood:'#0f0',water:'#000',pitch:'#0f0',play:'#707',ped:'#000',rail:'#770',park:'#f00',apron:'#f00'};
function paintGround(x0,n0,x1,n1,s,cls=false){
 const W=Math.round((x1-x0)*s),H=Math.round((n1-n0)*s),[c,g]=canv(W,H,cls,cls),X=x=>(x-x0)*s,Y=n=>(n1-n)*s,CO=cls?CLS:COL,k=(a,b)=>cls?b:a;
 g.fillStyle=CO.base;g.fillRect(0,0,W,H);g.fillStyle=CO.comm;g.fillRect(X(-335),Y(700),765*s,960*s);
 const path=(a,cl)=>{for(let i=0;i<a.length;i+=2)g[i?'lineTo':'moveTo'](X(a[i]),Y(a[i+1]));cl&&g.closePath()};
 const ord={resi:0,comm:1,rail:2,grass:3,wood:4,park:4,pitch:5,play:5,ped:6,apron:6.5,bed:7,water:8};
 for(const a of[...D.areas].sort((p,q)=>(ord[p.c]-ord[q.c])||q.A-p.A)){g.fillStyle=CO[a.c];g.beginPath();path(a.p,1);a.h.forEach(h=>path(h,1));g.fill('evenodd');if(a.c==='pitch'&&!cls){g.strokeStyle='#dfe8d6';g.lineWidth=.15*s;g.stroke()}}
 g.lineCap=g.lineJoin='round';const road=['primary','secondary','tertiary','unclassified','residential','service','primary_link','tertiary_link'];
 const st=(l,w,col)=>{g.strokeStyle=col;g.lineWidth=w*s;g.beginPath();path(l.p);g.stroke()};
 for(const c of D.chains){g.strokeStyle=CO.rail;g.lineWidth=5.4*s;g.beginPath();for(let i=0;i<c.length;i+=3)g[i?'lineTo':'moveTo'](X(c[i]),Y(c[i+1]));g.stroke()}
 for(const l of D.lines)if(l.c==='water')st(l,l.w,CO.water);
 const rd=D.lines.filter(l=>road.includes(l.c)&&l.c!=='service');
 for(const l of rd)st(l,l.w+4.6,k('#a19c92','#000'));const GA=D.areas.filter(a=>['grass','wood','pitch'].includes(a.c)).concat(PLK('park'));
 for(const l of D.lines)if(['footway','path','cycleway','pedestrian'].includes(l.c)&&!/Olympic/.test(l.nm))st(l,l.w,l.c==='cycleway'?k('#7d6a62','#f00'):k('#a29c92','#000'));
 // paths through parks are bound gravel
 if(cls){g.save();g.beginPath();for(const a of GA)path(a.p,1);g.clip();for(const l of D.lines)if(['footway','path'].includes(l.c))st(l,l.w,'#00f');g.restore()}
 for(const l of D.lines)if(l.c==='service')st(l,l.w,k('#626160','#f00'));for(const l of rd)st(l,l.w,k('#545557','#f00'));
 {const ar=(k,c,m)=>{for(const o of PLK(k)){if(o.k==='play'&&areaOf(o)>2500)continue;g.fillStyle=cls?m:c;g.beginPath();path(o.p,1);g.fill()}};ar('dog','#8a7a5c','#770');ar('bed','#4a4030','#770');ar('site','#7d6a54','#770');ar('cars','#57575a','#f00');ar('scrub','#4f5a34','#0f0');ar('muga','#2f6a4d','#707');ar('padel','#8f8a80','#000');ar('gym','#7f4a3a','#707');ar('seats','#9a9388','#000');
  // wet earth and reeds round the water
  for(const o of PONDS){if(o.basin)continue;g.fillStyle=g.strokeStyle=k('#4a4a33','#770');g.lineWidth=2.2*s;g.beginPath();path(o.p,1);g.fill();g.stroke()}g.lineCap='butt'}
 const band=(w0,w1,a,b,col)=>{g.fillStyle=col;g.beginPath();const N=80;for(let i=0;i<=N;i++){const n=lerp(a,b,i/N);g[i?'lineTo':'moveTo'](X(owX(n)+w0),Y(n))}for(let i=N;i>=0;i--){const n=lerp(a,b,i/N);g.lineTo(X(owX(n)+w1),Y(n))}g.fill()};
 // Olympic Way: pale margins, dark setts, pale granite cross bands (from the 2024 photographs)
 band(-19,19,268,722,k('#a39c91','#000'));band(-15,14,716,766,k('#989186','#00f'));band(-10.4,10.4,300,722,k('#6f6a65','#00f'));
 for(let n=300;n<722;n+=13.5)band(-10.4,10.4,n,n+.9,k('#c6c0b5','#000'));band(-10.9,-10,300,722,k('#c6c0b5','#000'));band(10,10.9,300,722,k('#c6c0b5','#000'));
 band(-60,48,281,296,k('#63615f','#00f'));band(-60,48,280.2,281,k('#cfc9be','#000'));band(-60,48,296,296.8,k('#cfc9be','#000'));
 // Arena Square: dark setts with two pale strips (p006, p142), as the little map and the far view show it. The class sheet keeps its old outline, a diagonal included: what stands on the square was placed by it
 if(!cls){g.fillStyle='#6d6966';g.beginPath();path([-162.5,205,-163.8,268,-150,278,-78,278,-62,266,-62,205,-98,176,-128,199,-156,203],1);g.fill();g.strokeStyle='#c6c0b5';g.lineWidth=.8*s;for(const q of[[-155.2,205,-156.6,274.4],[-150,274.4,-77,274.4]]){g.beginPath();path(q);g.stroke()}}else{
 g.fillStyle=k('#6d6966','#00f');g.beginPath();path([-160,268,-62,266,-62,205,-98,176,-128,199,-160,240],1);g.fill();g.strokeStyle=k('#c6c0b5','#000');g.lineWidth=1*s;g.beginPath();path([-152,262,-100,190]);g.stroke();g.beginPath();path([-66,262,-150,262]);g.stroke();}
 const t=tex(c,!cls);if(cls)t.flipY=false;/* only softMask reads it, and turns it over there: the picture then goes up as it lies in memory */return[t,c]}
const maxT=renderer.capabilities.maxTextureSize,CR=[-330,140,240,860],gs=Math.min(mobile?2:3,maxT/1000,maxT/720),X1=TR.x0+GW,NB=TR.n0-GH;
const[tBig,cBig]=paintGround(TR.x0,NB,X1,TR.n0,mobile?1.3:2.4),[tCore,cCore]=paintGround(CR[0],CR[1],CR[2],CR[3],gs),[tCls,cCls]=paintGround(TR.x0,NB,X1,TR.n0,mobile?1.3:2.6,true),[tCls2,cCls2]=paintGround(CR[0],CR[1],CR[2],CR[3],mobile?2:4,true);
if(LITE){tBig.userData.cap=.5;tCore.userData.cap=.7}
/* The class sheets are read back in four places (what grows, lies or rolls here?), 95 MB a time. One copy serves them all: it is brought up to date in place, and only when something has been painted since.
   When the town is finished the sheets themselves go. */
for(const c of[cCls,cCls2]){
 const g=c.getContext('2d'),read=g.getImageData.bind(g);
 let all=null,old=true,tab=null,painted=0,whole=true,local=false;
 // After the first read, only planted areas, holes and railway paths
 // change these sheets. Mark the 128-pixel squares touched by each.
 // Any other painting, transform or filter requires a complete refresh.
 const cols=Math.ceil(c.width/128),dirty=new Uint8Array(cols*Math.ceil(c.height/128));
 const touch=(x,y,u,v,r=0)=>{
  if(whole)return;
  if(!Number.isFinite(x+y+u+v+r)){whole=true;return}
  const p=r+2, // round cap or join, with room for antialiasing
   x0=Math.max(0,Math.floor((Math.min(x,u)-p)/128)),x1=Math.min(cols,Math.floor((Math.max(x,u)+p)/128)+1),
   y0=Math.max(0,Math.floor((Math.min(y,v)-p)/128)),y1=Math.min(dirty.length/cols,Math.floor((Math.max(y,v)+p)/128)+1);
  if(x0<x1)for(let j=y0;j<y1;j++)dirty.fill(1,j*cols+x0,j*cols+x1)
 };
 c.paths=draw=>{
  if(!g.getTransform?.().isIdentity||g.globalCompositeOperation!=='source-over'||
    g.filter&&g.filter!=='none'||g.shadowBlur||g.shadowOffsetX||g.shadowOffsetY)whole=true;
  local=true;
  try{draw(touch)}finally{local=false}
 };
 for(const k of['fill','stroke','fillRect','strokeRect','clearRect','drawImage','putImageData','fillText','strokeText']){
  const f=g[k];
  if(f)g[k]=function(...a){old=true;painted++;if(!local)whole=true;return f.apply(g,a)}
 }
 // Point queries on the outer sheet keep the placement survey until
 // the late neighbourhoods have finished. A changed row doubles as
 // storage for the old colours. Shared by all its dirty squares.
 let prior=null;
 c.hold=()=>{if(!LEAN.keep)prior=new Array(dirty.length)};
 c.publish=()=>{
  if(prior){
   let last;
   for(const p of prior)if(p&&p!==last){gone(p.row);last=p}
   prior=null
  }
 };
 c.rgb=(i,j,G)=>{
  const p=prior?.[(j>>7)*cols+(i>>7)];
  const d=p?p.row:G.d,k=p?((j&127)*p.w+i-p.x)*4:G.at(i,j);
  return [d[k],d[k+1],d[k+2]]
 };
 // Merge neighbouring squares in each row. Keep the original ImageData
 // and its typed array so all users see the latest complete read.
 const refresh=function*(im){
  const W=im.width,H=im.height,D=im.data;
  for(let y=0,t=0;y<H;y+=128,t+=cols){
   const h=Math.min(128,H-y);let any=false;
   for(let i=0;i<cols;){
    if(!whole&&!dirty[t+i]){i++;continue}
    const x=i++*128;
    while(i<cols&&(whole||dirty[t+i]))i++;
    const w=Math.min(W,i*128)-x,row=read(x,y,w,h).data;
    if(prior){
     // The last paint is complete. Exchange whole RGBA pixels so
     // both readings are exact, including antialiased edges.
     const a=new Uint32Array(D.buffer,D.byteOffset,D.length/4),b=new Uint32Array(row.buffer,row.byteOffset,row.length/4);
     for(let j=0,k=0;j<h;j++)for(let p=(y+j)*W+x,end=p+w;p<end;p++,k++){
      const v=a[p];a[p]=b[k];b[k]=v
     }
     prior.fill({row,x,w},t+(x>>7),t+i)
    }else{
     if(w===W)D.set(row,y*W*4);
     else for(let j=0,k=0;j<h;j++,k+=w*4)D.set(row.subarray(k,k+w*4),((y+j)*W+x)*4);
     gone(row)
    }
    any=true
   }
   if(any)yield y
  }
 },clean=()=>{old=whole=false;tab=null;dirty.fill(0)};
 g.getImageData=(x,y,w,h)=>{
  if(x||y||w!==c.width||h!==c.height)return c.width?read(x,y,w,h):null;
  if(old){
   if(!all)all=read(0,0,w,h);
   else for(const _ of refresh(all)){}
   clean()
  }
  return all
 };
 /* the sheet as it was last read, for questions about single places. One for all who ask */const flat=w=>(i,j)=>(j*w+i)*4;
 c.table=()=>{if(!tab){const im=all||g.getImageData(0,0,c.width,c.height);tab={d:im.data,at:flat(im.width),w:im.width,h:im.height}}return tab};
 /* On slow software graphics one street frame can take seconds. These reads
    are from CPU canvases. Yield in short tasks so both sheets can be
    released while the graphics queue is still busy. */
 c.done=async()=>{
  if(LEAN.keep)return;
  const W=c.width,H=c.height,rest=()=>SOFTWARE?new Promise(r=>setTimeout(r,0)):frames(1);
  if(old||!all){
   const n=painted,im=all||new ImageData(W,H);
   for(const y of refresh(im))if(!SOFTWARE||window.READY||y%512===384)await rest();
   if(n!==painted||all&&all!==im)return c.done();
   all=im;clean()
  }
  const pass=painted,go=thinGo(all.data,W,H,4);
  let r,s=performance.now();
  while(!(r=go.next()).done)if(performance.now()-s>3){await rest();s=performance.now()}
  if(old||pass!==painted)return c.done();
  const t=tab={...r.value,w:W,h:H};
  if(t.d.buffer!==all.data.buffer)gone(all.data);
  all=null;
  c.width=c.height=0;
  for(const[k,v]of[['width',W],['height',H]])Object.defineProperty(c,k,{value:v});
  g.getImageData=()=>{
   const im=new ImageData(W,H);
   for(let j=0,k=0;j<H;j++)for(let i=0;i<W;i++,k+=4){
    const e=t.at(i,j);
    for(let q=0;q<4;q++)im.data[k+q]=t.d[e+q]
   }
   return im
  }
 }
}
// The only later repaint (layLand with again=1) is for colour, never
// ground type. Run beside the rest of the build. At this point tyres
// and footsteps only read through the live table accessor.
const finishSheets=async()=>{
 cCls.hold();
 for(const c of[cCls,cCls2])await c.done()
};
// city height map (absolute height) + facade colour map, 1 m
{const W=GW,H=GH,[h,g]=canv(W,H,true),[c,q]=canv(W,H),X=x=>x-TR.x0,Y=n=>TR.n0-n,hs=y=>`rgb(${clamp(Math.round((y+10)/HMAX*255),0,255)},0,0)`;
 {const im=g.createImageData(W,H),d=new Uint32Array(im.data.buffer),s=TR.s;/* each survey point fills the 4 m square round it */for(let j=0;j<TR.nz;j++)for(let i=0;i<TR.nx;i++){const v=0xff000000|clamp(Math.round((th[j*TR.nx+i]/100-.6+10)/HMAX*255),0,255),a=Math.max(0,i*s-2),b=Math.min(W,i*s+2),e=Math.min(H,j*s+2);for(let y=Math.max(0,j*s-2);y<e;y++)d.fill(v,y*W+a,y*W+b)}g.putImageData(im,0,0)}q.fillStyle='#8a867c';q.fillRect(0,0,W,H);
 const poly=(ctx,p,f)=>{ctx.fillStyle=f;ctx.beginPath();for(let i=0;i<p.length;i+=2)ctx[i?'lineTo':'moveTo'](X(p[i]),Y(p[i+1]));ctx.fill()};
 for(const t of[0]){for(let i=0;i<D.T.length;i+=3){const x=D.T[i],n=D.T[i+1],z=D.T[i+2];g.fillStyle=hs(hT(x,n)+z*.72);g.beginPath();g.arc(X(x),Y(n),z*.27,0,7);g.fill();q.fillStyle='#4d5a30';q.beginPath();q.arc(X(x),Y(n),z*.3,0,7);q.fill()}}
 for(const b of[...D.B].sort((a,b)=>a.t-b.t)){if(b.k==='canopy')continue;poly(g,b.p,hs(b.t+(b.rf?1.5:0)));const s=styleOf(b);poly(q,b.p,s.pal?s.pal[0]:s.t===1?s.c2:s.c)}
 const ci=(ctx,x,n,r,f)=>{ctx.fillStyle=f;ctx.beginPath();ctx.arc(X(x),Y(n),r,0,7);ctx.fill()};ci(g,0,10,146,hs(47));ci(q,0,10,150,'#aeb4b6');ci(g,0,-3,126,hs(66));g.fillStyle=hs(15);g.fillRect(X(-66),Y(42),132,94);
 /* roofs one walks under that are not among the buildings: the station's hall and the canopy over the head of its steps, and the deck of Bobby Moore Bridge. Without them the light below was that of the open street */
 {const S=(s,t)=>[STN.a[0]+STN.un*s+STN.ux*t,STN.a[1]-STN.ux*s+STN.un*t];poly(g,D.station.hall[0],hs(14.7));poly(g,STN.roof.flat(),hs(15.1));poly(g,[-34,722,-23.2,731,-13.5,739.8,-21,768,-32.1,758.6,-43,748.9],hs(6.4))}
 for(let[ctx,t]of[[h,'uH'],[c,'uHC']]){if(t==='uHC'&&mobile){/* only tints reflections and far light: 4 m cells do */const[o,r]=canv(W>>2,H>>2);r.drawImage(c,0,0,o.width,o.height);c.width=c.height=0;ctx=o}const T=new THREE.CanvasTexture(ctx);if(t==='uH'){T.format=THREE.RedFormat;T.unpackAlignment=1}/* heights are in red alone */T.colorSpace=THREE.NoColorSpace;T.generateMipmaps=false;T.minFilter=T.magFilter=THREE.LinearFilter;if(t==='uH'&&!mobile)T.userData.live=1;/* read again by 18a_citymap.js, which phones leave out */U[t].value=T}}
// lamp light map + lamp list
const lamps=[];{const RQ=D.lines.filter(l=>/^(primary|secondary|tertiary|unclassified|residential)/.test(l.c)),inRoad=onLines(RQ,.5);const LMs=.65,x0=TR.x0,W=GW,H=GH,[c,g]=canv(W*LMs,H*LMs);g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='lighter';
 const spot=(x,n,r,col)=>{const X=(x-x0)*LMs,Y=(TR.n0-n)*LMs,G=g.createRadialGradient(X,Y,0,X,Y,r*LMs);G.addColorStop(0,col);G.addColorStop(.35,col.replace(/[\d.]+\)$/,m=>parseFloat(m)*.42+')'));G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(X-r*LMs,Y-r*LMs,2*r*LMs,2*r*LMs)};
 for(const l of D.lines){const main=['primary','secondary','tertiary','unclassified','residential'].includes(l.c);if(!main&&!(l.c==='footway'||l.c==='pedestrian'))continue;let acc=main?8:14,sd=1;
  for(let i=2;i<l.p.length;i+=2){const ax=l.p[i-2],an=l.p[i-1],dx=l.p[i]-ax,dn=l.p[i+1]-an,L=Math.hypot(dx,dn);if(!L)continue;while(acc<L){const t=acc/L,o=(main?l.w/2+1.2:1.6)*sd,x0_=ax+dx*t-dn/L*o,n0_=an+dn*t+dx/L*o,ps=postAt(x0_,n0_,-dn/L*sd,dx/L*sd,.45),x=ps?ps[0]:x0_,n=ps?ps[1]:n0_;
    if((Math.abs(x-owX(n))>22||n<270||n>770)&&ps&&!inRoad(x,n)&&!lamps.some(q=>Math.abs(q[0]-x)<11&&Math.abs(q[1]-n)<11)){lamps.push([x,n,main?8:4.6,-(-dn/L*sd),-(dx/L*sd),main]);spot(x+dn/L*sd*1.4,n-dx/L*sd*1.4,main?17:10,main?'rgba(188,200,222,.80)':'rgba(190,202,224,.55)')}
    acc+=main?31:34;sd*=main?-1:1}acc-=L}}
 /* before the stadium the ground is dark and warm, what light there is falls in pools under the masts (photograph 4c; the pools: 12_olympic_way_furniture.js) */
 for(const[x,n,c]of[[-6,275,'230,216,198,.24'],[-30,285,'230,216,198,.30'],[18,285,'230,216,198,.30'],[-6,250,'230,216,198,.34'],[-6,215,'230,216,198,.20'],[-36,772,'204,216,238,.9'],[-30,745,'204,216,238,.9']])spot(x,n,26,`rgba(${c})`);
 for(let a=0;a<360;a+=9){const r=162,N=a>50&&a<130;spot(Math.cos(a*Math.PI/180)*r,10+Math.sin(a*Math.PI/180)*r,16,N?'rgba(230,216,198,.12)':'rgba(190,215,255,.55)')}
 U.uLight.value=tex(c)}
/* sky visibility at ground level, integrated once on the GPU from the height map. Under the Royal Route bridge (12d_royal_route.js) hardly any sky is seen: a patch with five corners, east and north, taken off here.
   Drawing it later, in the middle of the build, made the page wait 0.8 s for the card */
{const Q5=[[-311,4.6],[-264,5.2],[-264,3],[-277.6,-8.4],[-311,-9]],ROOF_=`{vec2 w=vec2(${TR.x0}.+v.x*${GW}.,${TR.n0}.-(1.-v.y)*${GH}.);if(${Q5.map(([x,n],i)=>{const[X,N]=Q5[(i+1)%5];return`(${(X-x).toFixed(2)})*(w.y-(${n.toFixed(2)}))-(${(N-n).toFixed(2)})*(w.x-(${x.toFixed(2)}))<=0.`}).join('&&')}){o*=.2;s=min(s,o*1.6);}}`,
 /* the way under Bobby Moore Bridge is lit by rows of lights in its ceiling, by day as well: never darker than this */B4=[[-34,722],[-13.5,739.8],[-21,768],[-43,748.9]],BRI_=`{vec2 w=vec2(${TR.x0}.+v.x*${GW}.,${TR.n0}.-(1.-v.y)*${GH}.);float d=9.;${B4.map(([x,n],i)=>{const[X,N]=B4[(i+1)%4],l=Math.hypot(X-x,N-n);return`d=min(d,(${((X-x)/l).toFixed(4)})*(w.y-(${n.toFixed(1)}))-(${((N-n)/l).toFixed(4)})*(w.x-(${x.toFixed(1)})));`}).join('')}float k=.54*smoothstep(-1.5,2.,d);o=max(o,k);s=max(s,k);}`;
 const rt=new THREE.WebGLRenderTarget(GW/2,GH/2,{depthBuffer:false,format:THREE.RGFormat}),m=new THREE.ShaderMaterial({uniforms:{uH:U.uH},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;uniform sampler2D uH;float h(vec2 u){return texture2D(uH,u).r*${HMAX}.-10.;}void main(){float b=h(v)+1.2,o=0.,s=0.;for(int k=0;k<20;k++){float a=float(k)*.314159;vec2 d=vec2(cos(a)/${GW}.,sin(a)/${GH}.);float m=0.,e=0.;for(int i=1;i<13;i++){float r=float(i*i)*.9+1.,q=h(v+d*r)-b;m=max(m,q/r);if(e<=0.&&q<-3.7)e=25./(25.+r*r);${/* the edge of the roof: five metres of opening below it */''}}o+=1./(1.+m*m);s+=e;}o/=20.;s/=20.;${ROOF_}${BRI_}gl_FragColor=vec4(o,s,0.,1.);}`});
 const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),s=new THREE.Scene();q.frustumCulled=false;s.add(q);const tm=renderer.toneMapping;renderer.toneMapping=THREE.NoToneMapping;renderer.setRenderTarget(rt);renderer.render(s,new THREE.Camera());renderer.setRenderTarget(null);renderer.toneMapping=tm;U.uVis.value=rt.texture;U.uVis.rt=rt}
function patch(m,vp,vb,fp,rep){m._own=Object.keys(rep).join()+(m._own||'');m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,m.userData.u||{});s.vertexShader=vp+'\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+vb);s.fragmentShader=fp+'\n'+s.fragmentShader;for(const k in rep)s.fragmentShader=s.fragmentShader.replace(`#include <${k}>`,rep[k])};m.customProgramCacheKey=()=>vb.length+fp.length+Object.values(rep).join('').length+'k'+(m.userData.k||'');return m}
const M=(c,r=.8,m=0,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
const VIS='reflectedLight.indirectDiffuse*=mix(mix(.10,.28,uNight),1.,gvis);reflectedLight.indirectDiffuse+=diffuseColor.rgb*uSunC*.010*gvis*(1.-uNight);reflectedLight.indirectSpecular*=mix(mix(.12,.35,uNight),1.,gvis);';
/* the ground itself: scanned aggregate and grass, with paving laid stone by stone so that no pattern repeats */
const GSH=`uniform sampler2D uRF,uOW,uCls,uCls2,uCore,uBig;uniform float uDeck;
float owA(float z){float u=clamp((z-150.)*1.5984375,0.,1022.99);int i=int(u);return mix(texelFetch(uOW,ivec2(i,0),0).r,texelFetch(uOW,ivec2(i+1,0),0).r,fract(u));}
vec3 gC,gN;float gR,gP,gJ,gL;${/* gL, phones: which size of a picture suits this point, one number for all reads (a read by slopes costs several) */''}vec2 gT;vec2 gFw,gX,gY;float gD;
float hi(vec2 p){uvec2 q=uvec2(ivec2(p))*uvec2(1597334677u,3812015801u);uint n=(q.x^q.y)*1597334677u;return float(n>>8)*5.9604645e-8;}
void scn(float l,vec2 u,float k,out vec3 a,out vec3 n){a=pow(${PHONE?'textureLod(tA,vec3(u*k,l),gL+log2(k))':'textureGrad(tA,vec3(u*k,l),gX*k,gY*k)'}.rgb,vec3(2.2))*4.;n=${PHONE?'vec3(.502,.502,1.)'/* phones never load the relief (stage.cjs): it is flat there */:'textureGrad(tN,vec3(u*k,l),gX*k,gY*k).rgb'};n.xy=n.xy*2.-1.;}
vec3 scA(float l,vec2 u,float k){u=mat2(.8,.6,-.6,.8)*u;${PHONE?'return pow(textureLod(tA,vec3(u*k,l),gL+log2(k)).rgb,vec3(2.2))*4.;':''}vec2 a=mat2(.8,.6,-.6,.8)*gX,b=mat2(.8,.6,-.6,.8)*gY;return pow(textureGrad(tA,vec3(u*k,l),a*k,b*k).rgb,vec3(2.2))*4.;}
${/* dirt over any hard ground: k strength, vi sky seen from here (low against walls and under trees), tr coordinates the tracks follow */''}
void grime(vec2 w,float k,float vi,vec2 tr){vec2 f1=mat2(.94,.34,-.34,.94)*w;const mat2 m1=mat2(.94,.34,-.34,.94);vec3 a=${PHONE?`textureLod(tA,vec3(f1/8.,${WEAR.near}.),gL-3.)`:`textureGrad(tA,vec3(f1/8.,${WEAR.near}.),m1*gX/8.,m1*gY/8.)`}.rgb;vec2 f2=mat2(.80,-.60,.60,.80)*w;const mat2 m2=mat2(.80,-.60,.60,.80);
 vec3 b=${PHONE?`textureLod(tA,vec3(f2/48.,${WEAR.far}.),gL-5.6)`:`textureGrad(tA,vec3(f2/48.,${WEAR.far}.),m2*gX/48.,m2*gY/48.)`}.rgb,b2=${PHONE?`textureLod(tA,vec3(w/171.+.31,${WEAR.far}.),1.).rgb,c=a.gbr*vec3(2.2,.7,.6)`:`textureGrad(tA,vec3(w/171.+.31,${WEAR.far}.),gX/171.,gY/171.).rgb,c=textureGrad(tA,vec3(w.yx/21.+.17,${WEAR.near}.),gX.yx/21.,gY.yx/21.).rgb`};float t=${PHONE?`b.g`:`textureGrad(tA,vec3(tr/vec2(37.,96.),${WEAR.far}.),gX/60.,gY/60.).g`};
 float nk=1.-.8*gJ,edge=smoothstep(.80,.42,vi),busy=mix(.55,1.35,smoothstep(.15,.55,b2.r+.4*b.r));float st=a.r*.95*busy+c.r*.60+b.r*.95+b2.r*.55;
 vec3 m=vec3(1.);m*=1.-min(st,.72)*vec3(.62,.66,.72);m*=1.+(b.b*.55+b2.b*.50+c.b*.30)*vec3(1.05,1.,.90);m*=1.-t*.42;m*=1.-.62*a.g*busy*nk;m+=a.b*.62*nk;
 m*=1.-edge*(.10+.34*smoothstep(.25,.65,vn(w*.9)*.6+a.r+b.r*.5));gC*=mix(vec3(1.),m,k);
 float du=k*(.10*b.b+.34*edge*smoothstep(.42,.75,vn(w*.55+31.)*.7+c.b*.8));gC=mix(gC,vec3(.205,.186,.150)*(.8+.4*c.r),du);
 gR=clamp(gR-k*(.10*st+.10*t)+.05*b.b,.38,1.);gP+=k*(.10*(b.r-.18)+.05*t);}

float jc(float d,float w,float f){return clamp((min(w,d+.5*f)-max(-w,d-.5*f))/f,0.,1.);}
float aj(float u,float p,float w,float f){return jc(.5*p-abs(fract(u/p)-.5)*p,w,f);}
${/* running-bond units: x joint cover, y unit number 0..1, zw slope of the worn arris. Seen at a slant the courses blur long before the upright joints do, so each direction is filtered on its own;
   once the courses have run together a half bond shows its upright joints twice as close and half as strong (Olympic Way, p000) */''}
vec4 blk(vec2 u,vec2 s,float bond,float w,float ch,vec2 f){float r=floor(u.y/s.y);u.x+=r*bond*s.x;float sm=smoothstep(.35,.18,s.x),v;f=max(f*mix(1.,1.25,sm),1e-4);vec2 k=smoothstep(vec2(.32),vec2(.95),f/s),g=2.*w/s;v=1.-.92*max(k.x,k.y);
 float jx=aj(u.x,s.x,w,f.x);if(bond>.4&&k.y>.0)jx=mix(jx,mix(aj(u.x,s.x*.5,w,f.x)*.5,g.x,smoothstep(.16,.48,f.x/s.x)),k.y);float j=max(mix(jx,g.x,k.x),mix(aj(u.y,s.y,w,f.y),g.y,k.y));vec2 q=(fract(u/s)-.5)*s,h=.5*s;return vec4(j,mix(.5,hi(vec2(floor(u.x/s.x),r)),v),sign(q)*smoothstep(h-w-ch,h-w,abs(q))*min(vec2(1.),ch/f)*(1.-k)*(1.-j));}
${/* 90 degree herringbone of 2:1 blocks, a the short side; same answers as blk. Far off every block has the mean tone and the joints their mean share */''}
${/* how dark and wide the sand in the joints stands (photographs 1a, 1b): black at the wheel, faint where a dot is coarser, for there black lines would glitter. In the stored floor (20y) a dot is 1, 2, 4, 13 mm from layer to layer */''}float jn(float l){return 1.-smoothstep(.001,.0045,l);}
vec4 hbn(vec2 u,float a,float w,float ch,vec2 f){vec2 p=u/a,c=floor(p);float m=mod(c.x-c.y,4.);bool h=m<1.5;vec2 o=m<.5?c:m<1.5?c-vec2(1.,0.):m<2.5?c-vec2(0.,1.):c;vec2 s=h?vec2(2.,1.):vec2(1.,2.),q=(p-o-s*.5)*a,hs=.5*s*a,e=hs-abs(q);
 // Each sett is bedded separately. Vary the exposed edge by fractions
 // of a millimetre. Round off a small piece of the most vulnerable corner.
 float id=hi(o+vec2(900.,1700.)),wear=1.-smoothstep(.004,.018,max(f.x,f.y));
 if(wear>0.){
  vec2 side=step(vec2(.0),q);
  vec2 shim=fract(vec2(13.71,51.23)*id+side*.41)-.5;
  vec2 split=(e.yx-.5*hs.yx)*shim*.014;
  float chip=max(0.,.011+.006*shim.x-e.x-e.y);
  e+=wear*(shim*.00156+split-chip*(.15+.42*step(.83,fract(id*99.))));
 }
 f=max(f,1e-4);float k=smoothstep(.5,1.,max(f.x,f.y)/a),x=jc(e.x,w,f.x),y=jc(e.y,w,f.y),j=mix(x+y-x*y,2.9*w/a,k);
 return vec4(j,mix(id,.5,k),sign(q)*smoothstep(vec2(-w-ch),vec2(-w),-e)*min(vec2(1.),ch/f)*(1.-k)*(1.-j));}
${/* The bodies: eleven kinds of ground, each written out once. The card's compiler copies a function in wherever it is called, and laid out as calls this file had over thirty of them,
   one and a half seconds of a first visit. So the layers first say what lies here (lK which kind, lU where, and its numbers), and one loop lays them. */''}
int lK;vec2 lU,lS;vec3 l0,l1,l2;float lB,lW,lH,lA,lM;bool lX;vec4 lT,lN;${/* lT scan and scale, second scan and scale; lN broad mottling, and a second one */''}
${/* where water lies: a few broad shallow dips with soft outlines, no crumbs */''}
float pf(vec2 w){return .47+(vn(w*.42+8.)*.68+vn(w*1.3+3.)*.24+vn(w*4.1)*.08-.5)*.74;}
void kind(int k,vec2 w,vec4 t,vec4 n){lK=k;lU=w;lT=t;lN=n;}
void stone(vec2 w,vec2 s,float bond,float jw,float ch,vec3 c0,vec3 c1,vec3 c2,float jt,float mot){kind(0,w,vec4(0.,0.,4.,.62),vec4(.45,3.,0.,0.));lS=s;lB=bond;lW=jw;lH=ch;l0=c0;l1=c1;l2=c2;lA=jt;lM=mot;}
void pavers(vec2 w,vec2 s,float bond,vec3 c0,vec3 c1,vec3 c2,float jt){stone(w,s,bond,.0026,.0045,c0,c1,c2,jt,1.);}
void slabs(vec2 w,vec2 s,float bond,vec3 c){kind(1,w,vec4(10.,.45,0.,0.),vec4(.6,11.,.8,8.));lS=s;lB=bond;l0=c;lW=.0035;lH=.006;lA=0.;}
void granite(vec2 w,vec2 s,vec3 c){kind(2,w,vec4(10.,.8,0.,0.),vec4(.6,0.,0.,0.));lS=s;lB=.5;l0=c;lW=.003;lH=.005;}
void asphalt(vec2 w,float f,float g,float age){kind(3,w,vec4(4.,.5,4.,.37),vec4(.55,0.,.52,4.));lS=vec2(f,g);lB=age;lA=0.;}
void lawn(vec2 w,vec3 tint,float ed){kind(4,w,vec4(7.,.55,7.,.41),vec4(.42,0.,.23,40.));l0=tint;lB=ed;}
${/* dark corduroy flags that warn of steps: rounded ribs 50 mm apart, across the way you walk; v is the measure across the ribs */''}
void cord(vec2 w,float v){slabs(w,vec2(.4,.4),.5,vec3(.118,.122,.127));lA=1.;lM=v;}
${/* Olympic Way: 200 x 100 clay blocks in herringbone at 45 degrees, so that the zigzags run across the street (p000, p009, p015). Blue-grey with little difference from block to block and narrow black joints.
   The two arms of the zigzag stand in upright columns, 141 mm each: far away they are what is left of the pattern, as long pale and dark threads down the street */''}
void herring(vec2 o){kind(9,o,vec4(0.,0.,4.,.62),vec4(.45,3.,0.,0.));}
${/* paving that lies askew: p is the place as (x, n), t the way its courses run. How large a point is has to be turned with it, or it is blurred the wrong way; pave() turns it back */''}
bool lQ;vec2 rot(vec2 p,vec2 t){lQ=true;vec2 a=vec2(gX.x,-gX.y),b=vec2(gY.x,-gY.y),m=vec2(-t.y,t.x);gX=vec2(dot(a,t),dot(a,m));gY=vec2(dot(b,t),dot(b,m));gFw=vec2(length(vec2(gX.x,gY.x)),length(vec2(gX.y,gY.y)));return vec2(dot(p,t),dot(p,m));}
${/* Arena Square: long narrow setts, 300 x 100, charcoal (p006, p141, p142) */''}
void sett(vec2 p,vec2 t){pavers(rot(p-vec2(-156.4,203.4),t),vec2(.30,.10),.5,vec3(.132,.134,.139),vec3(.114,.116,.121),vec3(.156,.156,.157),.055);}
${/* Olympic Square and the floor under Bobby Moore Bridge, in the station steps' own axes: s along their foot, o out from it (p046, taken apart by its 100 mm setts; colours by day from p045).
   Grey flags 400 x 400. Thin lines 2.86 m apart run along the steps, a pale inlay between two rows of narrow setts; a broader one crosses them at the steps' west end, and beyond it a panel of small pale setts leans on every line.
   Sand-coloured ribbed flags warn before the lowest step. lO says that lines lie here (how far off either): they are drawn over the flags after these are laid */''}
vec3 lO;
void osq(vec2 p){vec2 g=rot(p-vec2(${STN.a[0].toFixed(2)},${STN.a[1].toFixed(2)}),vec2(${STN.un.toFixed(4)},${(-STN.ux).toFixed(4)}));float s=g.x,o=-g.y,l=mod(o-1.57,2.86)-1.43;
 if(abs(s)<11.4&&o>0.&&o<1.1){if(o>.3){slabs(vec2(s,o-.3),vec2(.4,.4),0.,vec3(.385,.300,.205));lA=1.;lM=o;}else stone(vec2(s,o),vec2(.1,.1),.5,.004,.006,vec3(.190,.170,.135),vec3(.165,.148,.118),vec3(.215,.195,.160),.05,.5);}
 else if(o<-.15&&s<-11.7)stone(g,vec2(.12,.12),.5,.006,.008,vec3(.158,.130,.098),vec3(.135,.112,.086),vec3(.185,.155,.120),.05,.8);
 else if(s<-11.9&&s>-14.4&&l<-.065&&l>-1.365&&o>1.5&&o<9.)stone(vec2(s+11.9,l+.065),vec2(.1,.1),0.,.0045,.006,vec3(.246,.237,.212),vec3(.222,.214,.192),vec3(.272,.262,.236),.06,.5);
 else{slabs(g,vec2(.4,.4),0.,vec3(.176,.174,.163));if(dot(p-vec2(-40.6,751.1),vec2(-.664,.748))>0.&&o>-.15&&s>-24.)lO=vec3(o>1.5&&o<13.?l:9.,s+11.7,1.);}}
${/* Wembley Park Boulevard along the Outlet: small brown-grey setts, 210 x 140, in courses across the street; pale bands 6.3 m apart, and 1.6 m outside them again; now and then a thin pale line from side to side; darker setts beyond the bands
   (photograph of June 2019, taken apart through its lines and an eye 1.6 m up; how often the cross lines come is a guess). It runs straight, within half a metre, and 2.3 m nearer the garden than the line on the map (measured from the shop fronts), from the bridge to the Outlet's own street. lO.z 2 */''}
${/* blvW: this street under rain. Its photograph is a wet one: the blocks darken less and mirror less of the sky than the paving elsewhere */''}
float blvW(vec2 p){p-=vec2(-281.97,6.);float d=dot(p,vec2(.795,-.606)),s=dot(p,vec2(.606,.795));return d>-15.&&d<8.&&s>-1.&&s<126.?1.:0.;}
bool blv(vec2 p){p-=vec2(-281.97,6.);float d=dot(p,vec2(.795,-.606)),s=dot(p,vec2(.606,.795));if(s<-1.||s>126.||d<-15.||d>8.)return false;
 bool o=abs(d)>3.13;vec3 c=o?vec3(.096,.084,.075):vec3(.178,.146,.124);pavers(rot(p,vec2(.795,-.606)),vec2(.21,.14),.5,c,c*.84,c*1.2,.03);lO=vec3(d,s,2.);return true;}
void blvLines(){float x=abs(lO.x),a=max(jc(x-3.13,.16,max(gFw.x,1e-3)),jc(x-4.8,.14,max(gFw.x,1e-3)));if(x<4.8)a=max(a,.8*jc(mod(lO.y-4.5,15.)-7.5,.09,max(gFw.y,1e-3)));gC=mix(gC,vec3(.30,.28,.25)*(.85+.15*gC/.13),a);}
void osqLines(){float fx=max(gFw.x,1e-3),fy=max(gFw.y,1e-3),x=abs(lO.x),y=abs(lO.y),a=jc(x,.065,fy),b=jc(y,.2,fx);
 gC*=mix(vec3(1.),vec3(1.10,1.02,.88),max(a,b));${/* the rows of setts */''}gC*=1.-.55*max(max(jc(abs(x-.065),.004,fy),a*aj(lU.x,.2,.004,fx)),max(max(jc(abs(y-.2),.005,fx),jc(y,.004,fx)),b*aj(lU.y,.2,.004,fy)));gC=mix(gC,vec3(.40,.39,.36),jc(x,.014,fy)*(1.-b));}
void lay(){vec2 w=lU,s=lS;if(lX){gX=gX.yx;gY=gY.yx;gFw=gFw.yx;}const float r=.70710678;vec3 tn=vec3(0.);vec4 b=vec4(0.);
 ${/* Seen from the saddle a point of the screen covers a long thin piece of the street: 1 by 4 cm at 8 m, 1 by 10 at 12 m. Blurred evenly the zigzags broke up into crawling crumbs there. So a long point is looked at in several places
    along its length, each with a narrow blur: the pattern stays whole up to 18 m and lies still (against the true mean: error at 8 m 8.0 -> 1.0 of 255). One look for every 4 cm: one up to 8 m, two to four up to 20 m;
    from there a point covers whole blocks, nothing can be told apart, and it gets the mean of them without any looking */''}
 if(lK==9){vec2 u=vec2(w.x+w.y,w.y-w.x)*r,mj=vec2(gX.x-gX.y,-gX.y-gX.x)*r,mn=vec2(gY.x-gY.y,-gY.y-gY.x)*r;if(dot(mj,mj)<dot(mn,mn)){vec2 t=mj;mj=mn;mn=t;}float l=length(mj),far=smoothstep(.12,.24,l),n=far<1.?clamp(ceil(l*25.-.15),1.,4.):0.,h=.5,nj=jn(l);vec2 f=sqrt(mn*mn+mj*mj/max(n*n,1.));
  for(float i=0.;i<n;i++){vec4 d=hbn(u+mj*((i+.5)/n-.5),.10,mix(.0034,.0042,nj),mix(.007,.008,nj),f);float y=d.y,vv=1.-smoothstep(.5,1.,max(f.x,f.y)*10.);if(i==floor(n*.5))h=y;
   vec3 t=mix(vec3(.145,.150,.157),vec3(.196,.196,.198),smoothstep(.2,.8,y));t=mix(t,vec3(.119,.115,.114),step(.86,fract(y*17.))*.8*vv);t=mix(t,vec3(.236,.225,.206),step(.95,fract(y*43.))*.7*vv);t*=1.+(.225*fract(y*29.)-.1125)*vv;tn+=t*(1.-.30*max(abs(d.z),abs(d.w)))*(1.-.95*d.x);b+=d;}
  if(n>0.){tn/=n;b/=n;b.y=h;}tn=mix(tn,vec3(.152,.154,.158),far);b=mix(b,vec4(.0986,.5,0.,0.),far);}else if(lK<3)b=blk(w,s,lB,lW,lH,gFw);
 vec3 a=vec3(0.),n=vec3(0.),a2=vec3(1.),c;if(lT.y>0.)scn(lT.x,w,lT.y,a,n);if(lT.w>0.)a2=scA(lT.z,w+(lK==0||lK==9?b.y*3.:lK==6?41.:0.),lT.w);
 float q=fbm(w*lN.x+lN.y),p=.4,h=b.y;if(lN.z>0.){if(lK>3||uWet>.01)p=fbm(w*lN.z+lN.w);}else if(uWet>.01)p=pf(w);
 if(lK==0||lK==9){float vv,nr=1.-smoothstep(4.,22.,gD);vec2 e;
  if(lK==0){vv=1.-smoothstep(.10,.38,max(gFw.x,gFw.y)/min(s.x,.16));
   c=mix(l0,l1,smoothstep(.25,.75,h));c=mix(c,l2,step(.86,fract(h*17.))*.8*vv);c=mix(c,vec3(.31,.30,.275),step(.986,fract(h*43.))*step(.2,l0.g)*.8*vv);c*=1.+(.26*fract(h*29.)-.13)*vv;c*=mix(vec3(1.),a2,.45)*mix(1.,.80+.40*q,lM);c=mix(c,vec3(lA)*(.7+.6*q),b.x*.9);
   {float ry=floor(w.y/s.y),cx=floor(w.x/s.x+ry*lB);vec2 cl=floor(vec2(cx,ry)/vec2(9.,11.));float z=hi(cl+900.);vec2 lc=floor(vec2(cx,ry)-cl*vec2(9.,11.));float in_=step(lc.x,3.+floor(z*71.)-floor(z*71./6.)*6.)*step(lc.y,4.+floor(fract(z*37.)*6.));if(z<.022)c*=mix(1.,1.13,in_);else if(z>.975)c*=mix(1.,.84,in_);}
   gT=(vec2(h,fract(h*13.7))-.5)*vv;e=b.zw*mix(.16,.34,smoothstep(.15,.3,min(s.x,s.y)))+gT*.016;}
  else{vv=1.-smoothstep(.3,1.,max(gFw.x,gFw.y)*10.);c=tn*mix(vec3(1.),a2,.55)*(.80+.40*q);
   // Pale quartz in the hard surface, warm grit in the low joints. Use
   // the stone scan itself to break the edge without another texture read.
   float grit=clamp(a2.g*1.35-.6,0.,1.)*vv;
   c+=b.x*vec3(.028,.023,.017)*grit*grit*(.5+.9*fract(h*121.));
   c*=1.+.055*cos(22.2144*w.x-.7854)*(1.-smoothstep(.04,.13,gFw.x))+.13*(vn(vec2(w.x*2.3,w.y*.07))-.5);c+=vec3(mix(.018,.004,jn(max(gFw.x,gFw.y))))*(.7+.6*q)*b.x*.95;
   gT=(vec2(h,fract(h*13.7))-.5)*vv;e=b.zw*(.19-.075*grit)+gT*.021;e=vec2(e.x-e.y,e.x+e.y)*r;}
  gC=c;gN=vec3(e+(a2.xy-1.)*.06*nr,0.);gR=clamp(.84+.10*(h-.5)+.14*(q-.5),.7,1.);gJ=b.x;gP=p*.86-.045+.12*(vn(w*.11)-.5)+b.x*.05;}
 else if(lK==1){float q2=vn(w*.09+2.);a=mix(a,vec3(a.g),.6);c=l0*(1.+(h-.5)*.22);c*=mix(vec3(.985,1.,1.02),vec3(1.05,1.,.94),fract(h*7.3));c*=mix(1.,.80,step(.965,h));c*=mix(vec3(1.),a,.62)*(.86+.28*q)*(.90+.2*q2);
  c*=1.-.62*b.x;
  {vec2 cl=floor(vec2(floor(w.x/s.x+floor(w.y/s.y)*lB),floor(w.y/s.y))/vec2(5.,4.));float z=hi(cl+500.);c*=mix(vec3(1.),z<.055?vec3(1.20,1.17,1.10):vec3(.80,.82,.85),step(min(z,1.-z),.055));}
  gC=c;gJ=b.x;gN=vec3(n.xy*.5+b.zw*.30,0.);gR=clamp(.78+.2*(n.z-.6)-.10*q,.45,.95);gP=p*.86-.035+.10*(vn(w*.09)-.5)+b.x*.04;gT=(vec2(h,fract(h*13.7))-.5)*.5;
  if(lA>.5){float v=fract(lM*20.)-.5,k=1.-smoothstep(.25,.8,gFw.y*20.);gC*=1.+k*(smoothstep(.36,.22,abs(v))*.55-.30);gN.y+=k*sign(v)*smoothstep(.10,.30,abs(v))*.30;}}
 else if(lK==2){float sp=hi(floor(w*260.)),v=1.-smoothstep(.002,.006,max(gFw.x,gFw.y));c=l0*(1.+(sp-.5)*.55*v);c*=(1.+(h-.5)*.16)*mix(vec3(1.),a,.4)*(.86+.28*q);gC=c*(1.-.6*b.x);gN=vec3(b.zw*.4,0.);gR=.80;gJ=b.x;gP=p*.86-.07;gT=(vec2(h,fract(h*13.7))-.5)*.4;}
 else if(lK==3){float f=s.x,g=s.y,big=vn(w*.043+3.),mx=smoothstep(.3,.7,vn(w*.41+9.));a=mix(a,a2,mx);a=mix(vec3(1.),a,mix(1.05,.62,smoothstep(1.5,14.,gD)));if(lA>.5)a=pow(max(a,.05),vec3(1.92));
  float t=0.,oil=0.,gut=0.;
#ifdef DECKS
  if(lA>-.5)
#endif
  {float e=-g,on=smoothstep(.2,.6,e);t=on*(exp(-pow((e-.95)/.30,2.))+exp(-pow((e-2.5)/.34,2.)));oil=on*exp(-pow((e-1.72)/.26,2.))*smoothstep(.3,.62,vn(w*.23));gut=smoothstep(.55,.02,-f)*step(f,.3);
  c=mix(vec3(.098,.099,.102),vec3(.152,.148,.140),clamp(big*1.1-.05+lB,0.,1.));c*=.76+.48*q;c*=.90+.22*vn(w*.19+70.);c*=1.+.17*t*(.6+.8*q);c*=1.-.36*oil;c*=1.-.22*smoothstep(.55,.72,vn(w*vec2(.8,.8)+60.))*on;{float gm=vn(w*.9+30.);c=mix(c,vec3(.165,.148,.120),gut*(.22+.5*smoothstep(.35,.65,q)));c*=1.-.45*smoothstep(.95,.05,-f)*step(f,.3)*smoothstep(.40,.72,gm);}
  if(lA>.5)c*=vec3(.90,.855,.75)*(.88+.24*a);}
  ${/* the decks round the stadium (4d): dark mastic asphalt, laid in lanes round the bowl and closed with sealed joints; tyre marks where the service cars go round, a slotted drain along the foot of the glass, damp and dirt on the edge of it, here and there a bay renewed. Only in the program that draws decks: the painter of the stored floor (20y_floor.js) would wait longer for its own */''}
#ifdef DECKS
  else{vec2 v=vec2(w.x,-w.y-10.);float R=length(v);vec2 er=v/max(R,1.),X=vec2(gX.x,-gX.y),Y=vec2(gY.x,-gY.y);float fr=max(abs(dot(X,er))+abs(dot(Y,er)),1e-4),fs=max(abs(X.x*er.y-X.y*er.x)+abs(Y.x*er.y-Y.y*er.x),1e-4),S=atan(v.x,v.y)*150.,ln=floor((R-145.6)/4.2),sf=S+hi(vec2(ln,77.))*9.,bay=hi(vec2(ln+50.,floor(sf/9.)+90.)),near=smoothstep(190.,175.,R);
   float j=max(aj(R-145.6,4.2,.011,fr),aj(sf,9.,.011,fs)*.4),bd=max(aj(R-145.6,4.2,.055,fr),aj(sf,9.,.055,fs)*.3);
   c=mix(vec3(.083,.084,.087),vec3(.108,.106,.101),q)*(.95+.10*big);c*=mix(1.,.95+.10*bay,near);c*=1.-.22*step(.93,bay)*near;c*=1.+.10*(vn(vec2(R*2.1,S*.05))-.5);
   float wb=151.8+.8*sin(S*.031)+.35*sin(S*.083),t2=min(abs(abs(R-wb)-.82),abs(abs(R-wb-3.6-.5*sin(S*.047))-.82));c*=1.-near*.26*exp(-t2*t2/.030)*(.45+.75*vn(vec2(S*.11,ln)));
   float ed=smoothstep(1.7,.0,R-144.4);c*=1.-.34*smoothstep(.42,.60,q+.30*ed-.12)*max(ed,.35*smoothstep(.62,.70,vn(w*.31+17.)));
   c*=1.-near*(.30*bd+.45*j);c=mix(c,vec3(.030),aj(clamp(R-145.05,-.5,.5),9.,.055,fr)*near);a=mix(vec3(1.),a,.75);}
#endif
  gC=c*a;gN=vec3(n.xy*1.25*(1.-.35*t),0.);gR=clamp(n.z*1.02-.10*t-.12*oil,.42,1.);gP=p*.80+.22*gut+.07*t-.035+.10*(vn(w*.07+2.)-.5);}
 else if(lK==4){float mx=smoothstep(.3,.7,vn(w*.47+2.));a=mix(a,a2,mx);float d2=vn(w*.06+7.),nr=1.-smoothstep(5.,38.,gD);
  c=mix(l0,vec3(dot(l0,vec3(.33)))*vec3(.74,1.16,.23),.75)*.86;c=mix(c,c*vec3(1.42,1.12,.9),smoothstep(.48,.80,q)*.7);c=mix(c,c*vec3(.72,.86,.80),smoothstep(.55,.35,q)*.7);
  c*=1.+.075*smoothstep(-.25,.25,sin((w.x*.96+w.y*.28)*3.4))-.037;c*=.88+.26*d2;
  float bare=max(smoothstep(.66,.80,p),smoothstep(.16,.0,lB+(q-.5)*.22)*.8);
  if(gD<26.){float cl=smoothstep(.56,.66,vn(w*.75+51.))*nr;vec2 k=mat2(.8,.6,-.6,.8)*w/.034,ic=floor(k);float h=hi(ic+7000.),d=length(fract(k)-.5-(vec2(fract(h*71.),fract(h*31.))-.5)*.45);float lf=smoothstep(.44,.30,d);c=mix(c,vec3(.075,.135,.045)*(.7+.6*h),cl*.55*lf);c*=1.-.30*cl*(1.-lf);
   vec2 kk=w/.24;ic=floor(kk);h=hi(ic+12000.);d=length((fract(kk)-.5-(vec2(fract(h*71.),fract(h*31.))-.5)*.8)*.24);float da=step(.84,h)*step(.45,vn(w*.33+20.))*(1.-smoothstep(9.,16.,gD));c=mix(c,mix(vec3(.62,.60,.55),vec3(.55,.38,.04),step(d,.0055)),da*smoothstep(.0145,.0115,d));}
  a=pow(a,vec3(1.+.45*nr));c*=a;c=mix(c,vec3(.115,.088,.058)*(.55+.45*a.g),bare*.85);gC=c;gN=vec3(n.xy*1.6*(1.-mx*.4),0.);gR=.93;gP=.12+bare*.35*q;}
 else if(lK==5){gC=l0*(.35+.65*a2)*(.55+.45*a.g)*(.7+.6*q);gN=vec3(n.xy*1.5,0.);gR=.96;gP=p*.9;}
 else if(lK==6){a=mix(a,a2,smoothstep(.3,.7,vn(w*.16+3.)));float j=max(aj(w.x,4.5,.006,max(gFw.x,1e-4)),aj(w.y,4.5,.006,max(gFw.y,1e-4)));gC=l0*a*(.68+.6*q)*(1.-.45*j)*(1.-.3*smoothstep(.55,.75,p));gN=vec3(n.xy*.7,0.);gR=.86;gP=q*.74;}
 else if(lK==7){gC=l0*mix(vec3(1.),a,.8)*(.76+.45*q);gN=vec3(n.xy*1.1,0.);gR=.92;gP=q*.8;}
 else if(lK==8){gC=l0*a*(.86+.24*fbm(w*.21))*(1.-.16*smoothstep(.52,.72,q));gN=vec3(n.xy,0.);gR=clamp(n.z*1.05,.3,1.);gP=p*.86;}
 else{${/* a stone of the Olympic Steps: l1 along it, up from the back of its tread (or its foot), and which course; lB tread, lA past the last tread of the flight */''}
  float x=l1.x,u=l1.y,j=aj(x,1.86,.003,max(gFw.x,1e-4)),e=1.-smoothstep(.025,.05+gFw.y,u);c=l0*(.94+.12*hi(vec2(floor(x/1.86)+40.,l1.z)))*mix(vec3(1.),a,.55)*(.86+.28*q)*(1.-.62*j);
  c*=lB>.5?(1.+.16*e)*(1.-.34*smoothstep(lM-.16,lM,u)*step(lA,0.)):1.-.38*smoothstep(.06,.0,u)*(.6+.8*q);gC=c;gN=vec3(n.xy*.5,0.);gR=.82;gP=p*.8;gJ=j;}
 if(lX){gX=gX.yx;gY=gY.yx;gFw=gFw.yx;}}

bool inPark(vec2 xz){return xz.x>-212.&&xz.x<335.&&-xz.y>168.&&-xz.y<700.;}
void parkStone(vec2 w){pavers(w,vec2(.24,.16),.5,vec3(.325,.312,.285),vec3(.283,.272,.249),vec3(.372,.356,.322),.095);}
${/* the carriageway of Engineers Way between Empire Way's end and Rutherford Way is dark blue-grey block, laid in courses across the road */''}
bool settRoad(vec2 w){float z=-w.y;return w.x>-205.&&w.x<48.&&abs(z-(283.1+(w.x+266.2)*.0303))<7.;}
${/* the grass bank on Brook Avenue: laid by its colour (03a_land.js); k metres behind the kerb, its edge a little ragged */''}bool bankG(vec2 w,vec3 c,float k){return w.x<-240.&&w.y<-890.&&w.x>-362.&&w.y>-992.&&k>.9&&c.g>c.r*(1.10+.17*vn(w*3.1)+.14*vn(w*11.));}
bool ostep;vec2 gX2,gY2;void gSetup(vec2 w,vec3 p){ostep=false;gX2=dFdx(p.xz);gY2=dFdy(p.xz);gT=vec2(0.);gJ=0.;gX=dFdx(w);gY=dFdy(w);gFw=vec2(length(vec2(gX.x,gY.x)),length(vec2(gX.y,gY.y)));gD=length(cameraPosition-p);${PHONE?'{float a=length(gX),b=length(gY),j=max(a,b);gL=log2(512.*max(sqrt(a*b),j*.5)+1e-6);}':''}}
${/* everything that is walked and ridden on. md 0 the ground, 1 decks and steps (w is the place on the slab, N how it faces), 2 kerbs (vK: along, out from the road, room to the next crossing, strip) */''}
void pave(int md,vec2 w,vec3 tint,vec3 N){vec2 xz=vW.xz,trk=w,rf=vec2(0.);float rd=1.,lf=0.,so=0.,wy=0.,wg=0.,wa=0.,wv=0.,wp=0.,px=max(gFw.x,gFw.y),rag=0.,ed=0.,pvk=0.,z=-w.y,ox=0.,bk=0.,cv=-1.,dk=.85,dv=.8;vec3 b0=vec3(0.);bool ow=false,tb=false,st=false,pz=false,way=false,fore=false,ub=false;vec2 fa=vec2(0.),wd_=vec2(9.);
 if(md==0){vec2 uv=vec2((w.x-(${TR.x0}.))/${GW}.,1.-(w.y+${TR.n0}.)/${GH}.),cu=vec2((w.x-(${CR[0]}.))/${CR[2]-CR[0]}.,(-w.y-${CR[1]}.)/${CR[3]-CR[1]}.);bool co=cu.x>.002&&cu.x<.998&&cu.y>.002&&cu.y<.998;
  float aa=clamp(px*.9,.03,.5);const vec2 s1=vec2(${(1/GW).toFixed(9)},${(-1/GH).toFixed(9)}),s2=vec2(${(1/(CR[2]-CR[0])).toFixed(9)},${(-1/(CR[3]-CR[1])).toFixed(9)});vec3 k=co?textureGrad(uCls2,cu,gX*s2,gY*s2).rgb:textureGrad(uCls,uv,gX*s1,gY*s1).rgb;if(!co&&k.g>.08&&k.g<.92&&px<.25){rag=1.;k.g+=(fbm(w*1.9)*.62+vn(w*9.)*.30+vn(w*31.)*.22-.55)*.62*(1.-px*4.);}rf=texture2D(uRF,vec2((w.x-(${TR.x0}.)+.5)/${RFW}.,(w.y+${TR.n0}.+.5)/${RFH}.)).rg;
  b0=co?textureGrad(uCore,cu,gX*s2,gY*s2).rgb:textureGrad(uBig,uv,gX*s1,gY*s1).rgb;
  rd=1.-smoothstep(-max(px*.55,.004),max(px*.55,.004),rf.x);so=smoothstep(.25-aa*.4,.25+aa*.4,min(k.r,k.g));wy=smoothstep(.25-aa*.4,.25+aa*.4,min(k.r,k.b))*(1.-so);wy*=max(smoothstep(7.4,7.4+max(px,.02),rf.y),smoothstep(1.7,2.,b0.g/max(b0.r,.01))${/* a green play floor stays one beside a road */''});float n0=(1.-so)*(1.-wy);wg=smoothstep(.5-aa,.5+aa,k.g)*n0;wa=smoothstep(.5-aa,.5+aa,k.r)*n0*(1.-wg);wv=smoothstep(.5-aa,.5+aa,k.b)*n0*(1.-wg)*(1.-wa);
  ed=(k.g-.5)*.62;lf=1.-rd;wp=clamp(1.-wg*step(.02,wg)-so-wa-wy-wv,0.,1.);
  ox=w.x-owA(z);ow=z>268.&&z<722.&&abs(ox)<19.;tb=!ow&&z>280.2&&z<296.8&&ox>-60.&&ox<48.;st=z>716.&&z<766.&&ox>-15.&&ox<14.;pz=z>264.9&&z<298.7&&(abs(ox)<19.||z<284.3&&w.x>-52.&&w.x<38.&&k.g<.3);
  ${/* under Bobby Moore Bridge, north of the edge of its deck and between its two walls: wd_ how far off either wall */''}
  if(z>722.&&z<772.&&w.x>-56.&&w.x<-8.&&dot(vec2(w.x+32.3,z-722.5),vec2(-.6765,.7365))>0.){wd_=vec2(dot(vec2(w.x+32.3,z-722.5),vec2(.960,.279)),dot(vec2(w.x+15.1,z-738.3),vec2(-.991,-.135)));ub=st||min(wd_.x,wd_.y)>-.4;}
  way=!pz&&(ow||tb||st||ub);
  ${/* Arena Square, both levels: from the feet of the arena's fins (x -162.3 at n 194, leaning 2 cm a metre) and the edge of Engineers Way to the trees */''}
  fa=vec2(w.x+162.3+.0205*(z-194.),(w.x+158.25)*.7975-(z-202.56)*.6033);
  float ft=(w.x+158.25)*.6033+(z-202.56)*.7975;${/* along the steps between the two levels */''}
  fore=!pz&&!way&&z<284.&&z>176.&&w.x<-62.&&(fa.x>-1.6&&fa.y<0.&&z>205.||w.x>-165.&&z>262.||fa.y>=0.&&fa.y<15.&&ft>-8.&&ft<68.||z<268.&&w.x>-160.&&dot(vec2(w.x+160.,z-240.),vec2(-.788,-.615))<0.&&dot(vec2(w.x+128.,z-199.),vec2(-.608,-.794))<0.&&dot(vec2(w.x+98.,z-176.),vec2(.627,-.779))<0.);
  ${/* Olympic Way, cream bands: each edge blends over the width of a pixel, so that a hundred metres of them do not crawl; herringbone is the layer after them */''}
  if(way&&!tb&&!ub&&(st||abs(ox)<=9.8||abs(ox)>=10.&&abs(ox)<14.6)){float a=abs(ox),f=max(gFw.y,1e-3);cv=st?0.:a>10.||z<300.7?1.:clamp((1.-abs(mod(z-292.95,13.5)-6.75))/f+.5,0.,1.)*min(1.,2./f);cv=cv<=.01?0.:cv>=.99?1.:cv;}
  
  if(fore){float e=abs(z-274.4),f=max(abs(gX.y)+abs(gY.y),1e-3);if(w.x>-77.||w.x<-150.||e>2.)e=9.;
   if(fa.x<7.6&&z<274.4){e=abs(fa.x-7.37);f=max(abs(gX.x)+abs(gY.x),1e-3);float g=abs(mod(z-212.143-.107*fa.x,3.465)-1.7325),h=max(abs(gX.y)+abs(gY.y),1e-3);if(z<266.4&&(fa.x<7.37&&g/h<e/f||fa.x<7.2&&g<.18)){e=g;f=h;}}
   cv=clamp((.175-e)/f+.5,0.,1.)*min(1.,.35/f);cv=cv<=.01?0.:cv>=.99?1.:cv;}
  if(lf>.004){if(pz||way){pvk=pz?.6:ow||st?.76:.85;trk=vec2(ox,z);}else pvk=fore?1.:max(wp,wy)+wv*.25;}}
 vec2 mT=vec2(0.);vec3 mC=vec3(0.),mN=vec3(0.);float mR=0.,mP=0.,mW=0.,mJ=0.;
 for(int i=md==0?0:6+md,e=md==0?7:7+md;i<e;i++){float k=1.;if(i<7){if(i>1&&(pz||way||fore)&&(cv<0.||i>2))break;k=i==0?rd:cv>=0.?(i==1?cv:1.-cv):i>1||!(pz||way||fore)?(i==1?wg:i==2?so:i==3?wa:i==4?wy:i==5?wv:wp):1.;if(k<=.004||i>0&&lf<=.004)continue;if(i>0)k*=lf;}
  lX=false;lQ=false;lO=vec3(0.);vec2 sX=gX,sY=gY,sF=gFw;gT=vec2(0.);gJ=0.;
  if(i==0){
   // The Novotel loading court continues the buff block paving across
   // the drive. The same OSM line still carries the service traffic.
   if(z>539.96&&z<607.75&&abs(w.x-5.3+.03002*(z-542.2))<2.52){
    lX=true;
    pavers(vec2(z-.03002*w.x,w.x+.03002*z),vec2(.20,.10),.5,vec3(.257,.236,.208),vec3(.216,.199,.174),vec3(.291,.270,.241),.06);
   }else if(settRoad(w)){lX=true;pavers(w.yx,vec2(.20,.10),.5,vec3(.092,.096,.105),vec3(.078,.082,.092),vec3(.108,.110,.116),.040);}else asphalt(w,rf.x,rf.y,rf.y>0.?.25:0.);}
  else if(i==1){
   if(pz){
    float t=abs(w.x+6.8),s0=min(t,abs(t-9.9)),ln_=abs(z-(283.1+(w.x+266.2)*.0303));
    if(ln_<4.)pavers(vec2(ox,z),vec2(.2,.1),.5,vec3(.112,.116,.126),vec3(.098,.102,.112),vec3(.128,.130,.136),.040);else if(ln_<4.3)granite(vec2(w.x,z-(w.x+266.2)*.0303),vec2(.9,.6),vec3(.40,.395,.375));else if(abs(z-266.35)<.4&&t<20.2&&s0>.45)cord(vec2(w.x+6.8,z-265.95),z);else if(s0>.45&&min(abs(z-279.9),abs(z-296.5))<.5)stone(vec2(ox,z),vec2(.1,.1),.5,.0035,.006,vec3(.215,.212,.208),vec3(.185,.183,.181),vec3(.25,.246,.24),.05,.5);${/* the bollards stand in a band of small setts */''}else if(s0<.45)slabs(vec2(w.x+6.8,z),vec2(.45,1.2),0.,vec3(.43,.426,.41));else slabs(vec2(w.x+7.25,z-266.75),vec2(.9,.5),.5,vec3(.330,.336,.333));}
   else if(ub){${/* flags 400 x 400 in a plain grid, square to the walls; along each wall a narrow row and a slotted drain (p013, p058: sized by the 100 mm tiles of the mural) */''}
    float d=min(wd_.x,wd_.y);bool e=wd_.x<wd_.y;vec2 t=e?vec2(-.279,.960):vec2(-.135,.991),v=vec2(w.x+24.,z-740.);bool wl=z<(e?751.1:769.9);
    if(wl&&d<.42&&d>.31)stone(vec2(dot(v,t),d-.31),vec2(.03,.11),0.,.0085,.002,vec3(.105,.105,.107),vec3(.09,.09,.092),vec3(.12,.12,.12),.012,.4);
    else if(wl&&d<=.31)slabs(vec2(dot(v,t),d+.09),vec2(.4,.4),0.,vec3(.186,.183,.170));else osq(vec2(w.x,z));}
   else if(way){float a=abs(ox);vec2 o=vec2(ox,z);if(tb){float e=min(z-280.2,296.8-z);float ln_=abs(z-(283.1+(w.x+266.2)*.0303));if(abs(ox)>19.&&ln_>4.){if(ln_<4.46)granite(w,vec2(.9,.31),vec3(.40,.385,.35));else parkStone(w);}else if(e<.6)granite(w,vec2(.9,.6),vec3(.36,.35,.325));else pavers(w,vec2(.2,.1),.5,vec3(.100,.098,.102),vec3(.086,.085,.090),vec3(.118,.108,.101),.045);}
    else if(!st&&a<10.&&a>9.8)stone(o,vec2(.10,.20),0.,.0026,.0035,vec3(.105,.088,.082),vec3(.090,.076,.072),vec3(.12,.098,.090),.03,.35);
    else if(cv>=0.){float nj=jn(max(gFw.x,gFw.y));stone(o,vec2(.20,.10),.5,mix(.0026,.0036,nj),.0035,vec3(.415,.398,.355),vec3(.385,.369,.329),vec3(.450,.434,.392),mix(.07,.022,nj),.35);}
    else{lX=true;pavers(o.yx,vec2(.2,.1),.5,vec3(.285,.257,.228),vec3(.255,.230,.203),vec3(.315,.285,.253),.07);}}
   else if(fore){bool y=fa.x<7.2&&z<266.4;vec2 g=vec2(fa.x-7.37,z);granite(y?vec2(fa.x,mod(z-212.143-.107*fa.x,3.465)-1.7325+.3):fa.x<7.6&&z<274.2?g.yx+vec2(0.,.3):vec2(w.x,z-274.4+.3),vec2(1.,.6),vec3(.328,.316,.296));}
   else lawn(w,b0,ed);}
  else if(cv>=0.&&fore){${/* long narrow setts, 300 x 100, charcoal: at the arena's doors in line with the strips, everywhere else in line with the steps between the two levels */''}
   bool y=fa.x<7.37&&z<266.4;sett(vec2(w.x,z),y?vec2(.9943,.1064):vec2(.6033,.7975));}
  else if(cv>=0.)herring(vec2(ox,z));
  else if(i==2){kind(5,w,vec4(7.,.8,4.,.31),vec4(.8,0.,.5,0.));l0=b0;}
  else if(i==3){asphalt(w,9.,9.,.35);if(w.x>140.&&w.x<232.&&z>362.&&z<516.){lA=1.;lT=vec4(4.,.66,4.,.49);}${/* the yard before the Pixar hall: an old car park, the bitumen worn off and warm stone showing (photographs, October 2026) */''}}
  else if(i==4){if(bankG(w,b0,rf.x))lawn(w,b0,9.);else if(inPark(w)&&w.x>-150.&&b0.g<b0.r*1.8)slabs(w,vec2(.90,.60),.5,vec3(.205,.198,.185));else{kind(6,w,vec4(10.,.27,10.,.19),vec4(.24,13.,.7,0.));l0=b0*.92;}}
  else if(i==5){kind(7,w,vec4(4.,.95,0.,0.),vec4(.5,5.,0.,0.));l0=w.x>108.&&w.x<138.&&z>212.&&z<244.?vec3(.47,.315,.185)${/* before the nursery: warm sand to pale orange (its photograph) */''}:vec3(.37,.305,.215);}
  else if(i==6){if(inPark(w))parkStone(w);else if(w.x>-76.&&w.x<-36.&&z>738.&&z<790.)osq(vec2(w.x,z));else if(w.x<-190.&&z<112.&&z>-2.&&blv(vec2(w.x,z))){}else if(bankG(w,b0,rf.x))lawn(w,b0,9.);else slabs(w,vec2(.60,.45),.5,vec3(.262,.252,.232));}
  else if(i==7){
   if(uPv>.5&&uPv<1.5&&vW.z<-233.4&&vW.z>-265.7&&abs(vW.x+5.85)<19.07&&vW.y>5.04&&vW.y<13.8&&abs(N.x)<.5){
    
    const float R_=${ST_R.toFixed(6)},T_=${((SN0-SN1-3*ST_L)/44).toFixed(6)};ostep=true;dk=.7;dv=.85;bool tr=abs(N.y)>.45;float y=(vW.y-${ST0})/R_,k=floor(tr?y+.5:y+.98),t=mod(${SN0}+vW.z,T_*11.+${ST_L.toFixed(2)}),l=t-T_*11.;
    if(tr&&l>0.&&abs(abs(l-${(ST_L/2).toFixed(2)})-${(ST_L/2-.45).toFixed(2)})<.2)cord(vec2(vW.x,l+.05),l);else{kind(10,w,vec4(10.,.8,0.,0.),vec4(.7,31.,.27,8.));l0=tr?vec3(.405,.40,.385):vec3(.335,.325,.305);l1=vec3(vW.x+5.85+.93*mod(k,2.),tr?l>0.?l:mod(t,T_):fract(y+.02)*R_,k);lB=tr?1.:0.;lA=l;lM=T_;}}
   else if(uPv>.5&&uPv<1.5&&vW.z< -763.2&&vW.z> -781.&&abs(vW.x+33.95)<11.36&&vW.y>2.14&&vW.y<9.21){
    ${/* The station's 42 steps. Lay the stones across the stair axis.
        Dark runoff is concentrated on the face, under the worn lip. */''}
    const float R_=${STN.RI.toFixed(7)},T_=${(STN.run/14).toFixed(7)};
    vec2 p=vW.xz-vec2(-33.4,-764.);
    float s=dot(p,vec2(.99768,-.06816)),t=dot(p,vec2(-.06816,-.99768));
    float y=(vW.y-2.15)/R_,k=ceil(y-.032),l=mod(t+.001,14.*T_+1.6);
    bool tread=abs(N.y)>.45;
    kind(10,w,vec4(10.,.8,0.,0.),vec4(.7,31.,.27,8.));
    // The deck material multiplies everything by warm paving stone.
    // Counter that cast on the station's pale, exposed granite.
    l0=tint*(tread?vec3(.72,.79,.905):vec3(.865,.97,1.195));
    if(!tread){
     ${/* Geograph 7991766. The darkest marks run down a small part
         of a joint, with a ragged edge in the exposed aggregate. */''}
     ${/* Use the fixed stair axis for the size of a pixel on a riser.
         Differentiating the projected normal a second time is undefined.
         The resulting widths can expand a joint across a whole slab. */''}
     vec2 stairX=vec2(.99768,-.06816);
     gFw.x=length(vec2(dot(gX2,stairX),dot(gY2,stairX)));
     float footprint=clamp(gFw.x,.001,.050);
     float tile=(s*1.52+.93*mod(k,2.))/1.86+.5;
     vec2 at=vec2(floor(tile),k);
     float which=hi(at),u=fract(tile)-.5;
     // Rotate the mineral grain off the slab axes. Use metres for
     // both components so that the aggregate is the same size
     // along and up each riser, around four millimetres.
     vec2 faceMetres=vec2(s,vW.y-2.15);
     float grain=vn(mat2(224.,97.,-97.,224.)*faceMetres);
     float coarse=vn(mat2(29.,-7.,7.,29.)*faceMetres);
     float width=(.005+.052*which*which)*(.66+.65*coarse);
     float d=abs(u+.021*(grain-.5)+.022*(coarse-.5))+.024*(1.-fract(y));
     float streak=(1.-smoothstep(width,width+.022+footprint,d))*smoothstep(.39,.76,which);
     float close=1.-smoothstep(.0026,.0077,footprint);
     // Dense quartz and dark inclusions break up the joint marks
     // near the foot of the steps. Average them out up the flight.
     float fleck=clamp((grain-.5)*1.55,-.54,.68);
     l0*=(1.-.48*streak)*(.86+.28*coarse+fleck*close);
    }
    l1=vec3(s*1.52+.93*mod(k,2.),tread?mod(l,T_):fract(y)*R_,k);
    lB=tread?1.:0.;lA=l-13.*T_;lM=T_;dk=.77;dv=.87;}
   else if(uPv<1.5&&uPv>.5&&abs(N.y)>.9&&tint.r>.1${/* not the dark strips in the nosings; this mesh is tinted beige as a whole */''}&&abs(vW.x+137.5)<26.5&&abs(vW.z+227.)<30.&&vW.y<7.8&&abs((vW.x+158.25)*.7975+(vW.z+202.56)*.6033-1.)<8.1&&min((vW.x+158.25)*.6033-(vW.z+202.56)*.7975-64.05,(vW.x+116.6)*.9907-(vW.z+252.6)*.1369)<0.){${/* the stair of Arena Square: pale grey granite, a course to a tread; the short flights along the arena have theirs square to its wall */''}
    fa=rot(vec2(vW.x+158.25,-vW.z-202.56),vec2(.6033,.7975));if(vW.x<-149.&&fa.y>-5.2&&vW.y>5.2+max(floor(-fa.y/.371)+1.,0.)/6.)fa=vec2(vW.x+163.9,(vW.z+206.5)*1.1242);granite(fa,vec2(1.5,.371),vec3(.222,.220,.214));}
   else if(uPv<1.5&&uPv>.5&&tint.b>tint.r*1.3&&abs(N.y)>.9&&vW.z<-85.&&vW.z>-205.&&abs(vW.x)<152.){${/* the landings of the Spanish Steps: small blue-grey setts, 230 x 120, their long side along the steps (photograph of March 2016). 08s asks for them with a blue tint */''}
     fa=rot(vec2(vW.x+131.04,-vW.z-188.14),vec2(.5988,.8009));pavers(fa,vec2(.23,.12),.5,vec3(.158,.164,.174),vec3(.140,.146,.156),vec3(.182,.186,.194),.055);}
   else if(uPv>1.5||tint.g>tint.r*1.35){dk=0.;lawn(w,tint,9.);}else if(uPv>.5&&tint.r<=.09){dk=0.;asphalt(w,9.,9.,.1);lA=abs(N.y)>.45&&cameraPosition.y>vW.y?-1.:0.;}else{kind(8,w,vec4(6.,.4167,0.,0.),vec4(.55,31.,.27,8.));l0=tint;}}
  else if(vK.w>2.5)granite(vec2(w.x,w.y+.25),vec2(.914,.9),vec3(.315,.305,.285));
  else{bk=(vK.z<1.25&&vK.w>.5)?smoothstep(.96,.95,w.y):0.;if(bk>.5)slabs(w-vec2(0.,.15),vec2(.4,.4),0.,vK.w>1.5?vec3(.40,.33,.20):vec3(.30,.105,.075));else if(!inPark(xz))slabs(w-vec2(0.,.15),vec2(.75,.60),.5,vec3(.262,.252,.232));else if(w.y<.46)granite(w,vec2(.9,.31),vec3(.40,.385,.35));else if(xz.x>-165.&&xz.x<-66.&&xz.y<-262.&&xz.y>-284.){gX=gX2;gY=gY2;sett(vec2(xz.x,-xz.y),vec2(.6289,.7775));}${/* Arena Square runs up to the kerb of Engineers Way (p142) */''}else parkStone(w);}
  lay();if(lO.z>1.5)blvLines();else if(lO.z>.5)osqLines();if(lQ){gX=sX;gY=sY;gFw=sF;}
  if(i==0&&lX){float e_=-rf.y,tk=exp(-pow((e_-.95)/.34,2.))+exp(-pow((e_-2.5)/.38,2.));gC*=1.+.16*tk;gR=max(gR-.10*tk,.5);}
  else if(ostep){if(tint.r<.08)gC=vec3(abs(N.y)>.45?.13:.022);${/* the dark strips let into every nosing */''}}
  else if(i==8){if(vK.w>2.5){gC*=.86+.28*hi(vec2(floor(w.x/.914),3.));if(vK.w>3.5)gC*=mix(.62,.92,smoothstep(.0,.03,w.y))*(.8+.3*vn(vec2(w.x*1.3,2.)));gN*=.3;}else if(bk>.5){vec2 q=fract((w-vec2(0.,.15))/.0667)-.5;float d=length(q),v=1.-smoothstep(.015,.045,max(gFw.x,gFw.y));gC*=1.+v*(smoothstep(.40,.30,d)*.22-.12);gN+=vec3(q*smoothstep(.40,.30,d)*(1.-smoothstep(.22,.12,d))*1.6*v,0.);}}
  mT+=gT*k;mJ+=gJ*k;mC+=gC*k;mN+=gN*k;mR+=gR*k;mP+=gP*k;mW+=k;}
 if(md==0&&!pz&&!way&&!fore&&lf>.004){float ek=smoothstep(.004+px*.5,-px*.5,ed)*smoothstep(-.066-px*.5,-.058+px*.5,ed)*lf*(1.-so)*(1.-rag);if(ek>.01&&gD<120.){vec3 c=vec3(.27,.26,.24)*(.8+.4*vn(w*3.))*(1.-.5*max(aj(w.x,.914,.004,max(gFw.x,1e-4)),0.)*.6);float m=max(mW,.01);mC=mix(mC/m,c,ek);mN=mix(mN/m,vec3(0.),ek);mR=mix(mR/m,.85,ek);mP=mix(mP/m,.2,ek);mW=1.;}}
 mW=max(mW,.01);gC=mC/mW;gN=mN/mW;gR=mR/mW;gP=mP/mW;gT=mT/mW;gJ=mJ/mW;
 float gk_=md==0?gD<420.?pvk*lf+rd*.42:0.:md==1?dk:.9;if(gk_>.01){if(md==2){gX=gX2;gY=gY2;trk=w.yx;}grime(md==1?w:xz,gk_,md==1?dv:texture2D(uVis,gUV(xz)).r,trk);}
 if(md==0&&bankG(w,b0,rf.x)){gP=0.;gR=1.;}${/* no water stands on a slope, and no film of it shines there */''}}
`;
const G_OUT=`float gvis=skyAt(vW,uDeck);float dist=gD;float pud=uWet*smoothstep(.55-.0022*min(gD,30.),.60+.003*min(gD,30.),gP)*(1.-smoothstep(12.,42.,gD));{float wl=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb*=1.-uWet*mix(mix(.72,.90,smoothstep(.14,.40,wl)),.22,smoothstep(.0,.03,diffuseColor.g-diffuseColor.r))*mix(1.,.8,uNight)*(1.-.30*blvW(vec2(vW.x,-vW.z)));}diffuseColor.rgb*=1.-.35*pud;`;
/* phones on a grey day: worn setts shine like silver, most towards the sun behind the cloud. The same words for the ground's own program and for the stored floor (20y_floor.js), so nothing changes when one takes over from the other */
const GREYSHINE=to=>`if(uSK.w>.5&&uNight<.5&&uWet<.5){vec3 v_=normalize(vW-cameraPosition);float s_=max(dot(normalize(v_.xz+1e-4),normalize(uSunD.xz+1e-4)),0.);s_*=s_*s_;${to}+=uAmb*(min(.03+.72*pow(1.-min(abs(v_.y),1.),4.2),.5)*(.10+.36*s_)+.22*s_)*clamp(dot(diffuseColor.rgb,vec3(2.3)),.35,1.6)*gvis;}`;

// A rain impact sends a steep crest across a thin film of water, with
// a shallower wave behind. The slope, rather than a painted white ring,
// bends the reflection. Centre and phase belong to the street, even
// while the camera moves. An impact dies before it reaches its tile.
// One footprint can cover both crests at grazing incidence. Filter them
// by that footprint and retain the coarser movement of the surface.
const PUDDLE_RIPPLE=`
 float wave=0.;
 float resolved=1.-smoothstep(.005,.024,max(length(gX2),length(gY2)));
 if(resolved>0.){
  vec2 field=mat2(2.24,-1.68,1.68,2.24)*vW.xz;
  vec2 cell=floor(field);
  float age=uTime*1.86+h21(cell+17.3);
  float phase=fract(age);
  vec2 seat=cell+floor(age)*vec2(.823,-.915);
  vec2 centre=vec2(h21(seat),h21(seat+42.));
  vec2 off=fract(field)-.5-(centre-.5)*.27;
  float r=length(off),x=r-(.318*phase+.006);
  float lead=max(0.,1.-abs(x)*26.);
  float tail=max(0.,1.-abs(x+.062)*22.);
  float amp=smoothstep(.0,.054,phase)*(1.-smoothstep(.28,.99,phase));
  wave=(lead*lead-.58*tail*tail)*amp*resolved;
  vec2 disp=mat2(.8,.6,-.6,.8)*off;
  rp+=.096*wave*disp/max(.027,r);
 }
`;
const paveRep=body=>({'color_fragment':'#include <color_fragment>\n'+body+G_OUT,'roughnessmap_fragment':'float roughnessFactor=mix(gR,gR>.92?.78:.33-.05*gT.x,uWet);roughnessFactor=mix(roughnessFactor,.10,pud);',
 'normal_fragment_maps':'vec2 nx=gN.xy*(1.-pud)*(1.-.55*uWet*smoothstep(3.,14.,dist))*clamp(1.15-dist*.016,0.,1.);normal=normalize(normal+(viewMatrix*vec4(nx.x,0.,-nx.y,0.)).xyz);','aomap_fragment':VIS+'reflectedLight.indirectSpecular*=(1.-.80*uWet)*(1.-pud);',
 'emissivemap_fragment':`vec3 lightOnStone=lampAt(vW.xz)*mix(1.05,.36,uWet);
 if(ostep&&uNight>.0){
  // Light beneath each handrail falls across the pale granite. The
  // ninth strip is at the other edge. The black inserts stay dark.
  float rail=abs(fract((vW.x-(${STRIP.toFixed(2)}))/4.52+.5)-.5)*4.52;
  float d=max(0.,rail-.29);
  float wash=.425+.402/(1.+d*d*3.);
  float row=(vW.y-${ST0})/${ST_R.toFixed(6)};
  float lip=fract(row+.005);
  float face=mix(1.10,.84,smoothstep(.2,.85,abs(fN.y)));
  // Slightly less light at the back where two stones meet.
  float seam=1.-.18*(1.-smoothstep(.01,.22,lip))*(1.-abs(fN.y));
  lightOnStone=.13*lightOnStone+vec3(1.,.455,.116)*wash*face*seam*(1.-.15*uWet);
 }
 totalEmissiveRadiance+=diffuseColor.rgb*lightOnStone*uNight;`,
 'opaque_fragment':(PHONE?`if(uDeck<.5){${GREYSHINE('outgoingLight')}}`:'')+`if((uWet>.5${PHONE?'':'||uSK.w>.5&&uNight<.5&&uDeck<.5'})&&dist<240.){vec3 V0=normalize(cameraPosition-vW);vec2 dh=-normalize(V0.xz+1e-4);float nv=clamp(V0.y,0.,1.),e0=V0.y/max(length(V0.xz),.05);
 ${/* the film of water on stone: what stands along the line of sight, smeared up and down and never sharp. Each block leans a little, so the edges break up stone by stone */''}
 float fa_=1.-smoothstep(10.,34.,dist),w1=vn(vW.xz*.7)-.5,w2=vn(vW.xz*vec2(5.,5.))-.5,lean=(gT.x+gT.y)*mix(.10,.010,uNight)*fa_+w1*.03+w2*.012*uNight,${/* by night every stone looks for the houses a little nearer or farther than the next: at the same few distances for all, their outline lay on the ground as a jagged edge. What is finer than a dot of the picture fades out, or it would glitter while one rides */''}far_=1.+uNight*((vn(vW.xz*.11)-.5)*.55+w1*.60*(1.-smoothstep(25.,70.,dist))+(w2*.30+gT.x*.28)*fa_);vec2 d1=dh*mat2(cos(lean),-sin(lean),sin(lean),cos(lean));vec3 fc=vec3(0.);float ac=0.;vec3 lk=vec3(0.);for(int k=-1;k<=1;k+=2){vec2 d2=normalize(d1+vec2(-d1.y,d1.x)*float(k)*.045);float r=(6.+2.*float(k))*far_,am=0.;for(int i=0;i<4;i++){vec2 q=vW.xz+d2*r;float a=smoothstep(e0-.22,e0+.48,(hAt(q)-vW.y)/r)*(1.-am);vec3 c=textureLod(uHC,gUV(q),0.).rgb;c*=c;fc+=mix(c,vec3(dot(c,vec3(.33))),mix(.78,.30,uNight))${/* by day the film is thin and grey: with the full colour of its front the paving before the Novotel looked like red brick in the rain */''}*a*.5;am+=a;if(i<2&&uNight>0.)lk+=lampAt(q);r*=2.35;}ac+=am*.5;}
 vec3 film=fc*(uAmb*.85+uSunC*.04)+vec3(1.,.78,.55)*uNight*(.009+.019*ac)+mix(1.-mix(.55,.80,uWet)*ac,(1.-ac)*(1.-ac),uNight)*min(skyCol(normalize(vec3(d1.x,.30+e0*.5,d1.y)))*.60,uAmb*.62)${/* wet stone is darker than dry: only a soft sheen of sky, and no hard edge where a roof begins to hide it */''}+lk*uNight*.022;${/* dark block shines, pale bands stay dull: p009 */''}float kf=min(.018+mix(.78,.70,uNight)*pow(1.-nv,mix(5.4,4.6,uNight)),.50)*(gR>.92?.25:1.)*mix(1.,.32+.40*smoothstep(.25,.70,gP),blvW(vec2(vW.x,-vW.z)))*mix(1.,.55,smoothstep(.16,.34,gC.g))*(1.-.75*gJ)*mix(.78+.44*(gT.x+.5),1.,max(uNight*.75,smoothstep(8.,30.,dist)));float wd=uWet*(1.-uNight);${/* by day every wet stone shines a little otherwise than the next, and its rough skin glints */''}kf*=mix(1.,(.58+.84*clamp(gT.x+.5,0.,1.))*mix(1.,.62+.76*vn(vW.xz*mat2(15.,6.1,-6.1,15.)),1.-smoothstep(3.,11.,dist)),wd*(1.-smoothstep(5.,26.,dist)));outgoingLight*=1.-.5*gJ*wd*(1.-smoothstep(4.,18.,dist));film*=mix(1.,smoothstep(-.25,1.,gvis),wd);${/* under trees and walls it mirrors them, not the sky */''}
 float oz=-vW.z;if(oz>280.&&oz<730.&&abs(vW.x+16.)<42.){float sg=dh.y<0.?1.:-1.,k0=ceil(sg*(oz-310.)/27.),st=0.,left=1.;vec3 ban=vec3(0.);for(int i=0;i<4;i++){float ln=310.+27.*sg*(k0+float(i));if(ln<309.||ln>721.)continue;float cx=owA(ln);for(int s=0;s<2;s++){vec3 D=vec3(cx+(s==0?-10.6:10.6),vW.y+12.,-ln)-vW;float l=length(D.xz),da=(D.x*d1.y-D.z*d1.x)/l,de=D.y/l-e0,wa=.030+1.5/l;if(dot(D.xz,d1)<0.)continue;st+=exp(-da*da/(wa*wa))*exp(-de*de*3.2)*.23;${/* and the banner that hangs from it, 3.4 to 12.1 m up */''}float bd=abs(da+(s==0?2.2:-2.2)*d1.y/l),bh=1.1*abs(d1.y)/l,bw=.045+.6/l,bc=smoothstep(bh+bw,max(bh-bw,0.),bd)*smoothstep(3.4/l-.10,3.4/l+.04,e0)*smoothstep(12.1/l+.16,12.1/l-.06,e0)*left*.30;ban+=mix(vec3(.22,.010,.045),vec3(.17,.022,.060),step(ln,520.))*bc;left-=bc;}}film=mix(ban*(uAmb*1.1+vec3(.34,.28,.20)*uNight),film,left)+vec3(1.10,.95,.76)*uNight*st;}
 ${/* by day the stadium's front lies on the stone in upright stripes: pale under its masts and columns, dark between, turquoise under the ribbon over the entrance, a breath of blue under the screen */''}if(uNight<.5&&vW.z<-190.&&vW.z>-520.&&dh.y>.5){float t=(-151.-vW.z)/dh.y,X=vW.x+dh.x*t+6.,x=abs(X),y=vW.y+e0*t,f=t*.03,o=smoothstep(46.,34.,x),nr=1.-smoothstep(395.,470.,-cameraPosition.z);${/* only a little way off do the screens reach the stone at one's feet */''}film*=mix(1.,.38+.90*smoothstep(.22,.78,vn(vec2(X*.23+9.,.5))),o*nr);film=mix(film,vec3(.02,.24,.62)*1.3,smoothstep(30.+f,26.-f,x)*smoothstep(26.,40.,y)*smoothstep(62.,42.,y)*mix(.30,.10,uWet)*nr);film=mix(film,vec3(.01,.62,.58)*1.3,smoothstep(17.+f,10.-f,x)*(.35+.65*smoothstep(.35,.65,vn(vec2(X*.31+40.,.5))))*smoothstep(4.,20.,y)*smoothstep(58.,19.,y)*mix(.42,.16,uWet)*nr);}
 if(uWet<.5){${/* a grey day: worn setts and granite shine a little too, most towards the sun behind the cloud; laid over the stone, so its pattern stays */''}float s_=max(dot(dh,normalize(uSunD.xz+1e-4)),0.);outgoingLight+=film*kf*(.06+.25*s_*s_*s_)*clamp(dot(diffuseColor.rgb,vec3(2.3)),.35,1.5);}else outgoingLight=mix(outgoingLight,film,kf);
 ${/* standing water: the only true mirror, broken by rings from the rain */''}
 if(pud>.01){float t=uTime*1.1;vec2 rp=(vec2(vn(vW.xz*7.+t),vn(vW.xz.yx*7.7-t))-.5)*.05;
 ${PHONE?`rp+=(vec2(vn(vW.xz*23.+t*2.3),vn(vW.zx*21.-t*2.))-.5)*.035;`:PUDDLE_RIPPLE}
 vec3 R0=reflect(-V0,normalize(vec3(rp.x,1.,rp.y)));R0.y=abs(R0.y)+.01;vec3 rc=envRay(vW+vec3(0.,.3,0.),normalize(R0),.5);rc=mix(vec3(dot(rc,vec3(.33))),rc,mix(.40,1.,uNight));rc=mix(rc,film,.35+.6*smoothstep(8.,34.,dist));rc=min(rc,film*1.7+.02)*.86;
 ${PHONE?'':`rc*=1.+wave*.86;`}
 float kp=clamp(.03+.97*pow(1.-nv,5.),0.,.50);outgoingLight=mix(outgoingLight,mix(outgoingLight,rc,kp),pud);}}
 #include <opaque_fragment>`});
// decks, bridges and podiums: cls picks the surface: 0 slabs tinted by vertex colour, 1 asphalt where that colour is dark, 2 grass
/* the ground and the decks in one program: uPv -1 is the ground itself. uHole: a class colour nothing else uses means 'no ground here' (ponds and play pits have edges of their own) */
const PAVE=paveRep(`int md=uPv>2.5?vK.w>4.5?0:2${/* kerbs and pavements, 16b_street.js */''}:uPv<-.5?0:1;if(uPv<-.5&&uHole>.5){vec2 cu=vec2((vW.x-(${CR[0]}.))/${CR[2]-CR[0]}.,(-vW.z-${CR[1]}.)/${CR[3]-CR[1]}.);bool co=cu.x>0.&&cu.x<1.&&cu.y>0.&&cu.y<1.;vec3 hc=co?textureLod(uCls2,cu,0.).rgb:textureLod(uCls,vec2((vW.x-(${TR.x0}.))/${GW}.,1.-(vW.z+${TR.n0}.)/${GH}.),0.).rgb;if(hc.r>.6&&hc.b>.6&&hc.g<.4)discard;}
 vec2 gw=vW.xz;vec3 fN=vec3(0.,1.,0.);if(md==1){fN=normalize(cross(dFdx(vW),dFdy(vW)));if(abs(fN.y)<.45)gw=vec2(vW.x*abs(fN.z)+vW.z*abs(fN.x),vW.y)+7.;}else if(md==2)gw=vK.xy;gSetup(gw,vW);
 pave(md,gw,diffuseColor.rgb,fN);diffuseColor.rgb=gC;`),paveM=(m,deck,cls)=>{m.userData.k='pave';m.userData.u={uDeck:{value:deck},uPv:{value:cls},uHole:{value:0},uCore:{value:tCore},uBig:{value:tBig}};return patch(m,'attribute vec4 aK;varying vec4 vK;varying vec3 vW;','vW=(modelMatrix*vec4(transformed,1.)).xyz;vK=aK;','#define DECKS\nuniform float uPv,uHole;varying vec4 vK;varying vec3 vW;'+LMG+GSH,PAVE)},
 mPave=(c,cls=0)=>paveM(M(c,.88,0,{side:2,vertexColors:true}),1,cls),groundMat=()=>paveM(M(0xffffff,.92,0,{vertexColors:true}),0,-1);
/* The ground in tiles of 128 m, each in four versions that share the same corners: every bump, and three coarser ones for farther away (01e_cut.js picks by distance).
   A triangle is halved only where the coarse one would be off by more than its version allows; it may lie lower than the truth, hardly higher, so it never comes through a road or a kerb.
   Computers begin the coarser ones so far out that what is off is less than half a point of the picture there: 7 cm from 130 m, 18 cm from 330 m, 45 cm from 800 m (GTILE).
   The rim of a tile always keeps every corner: neighbours of different versions meet without a crack. */
// Terrain planes have up to 160,000 points. Write straight to the final arrays
// in PlaneGeometry order, including the same diagonals, UVs and float rounding.
/* tiles: the triangles written in squares of 8 by 8 cells and not row by row, so that a run of them is a place and not a line through half of London (01e_cut.js leaves out what is not in view) */
function terrainSheet(width,height,sx,sy,tiles){
 const g=new THREE.PlaneGeometry(width,height),nx=sx+1,n=nx*(sy+1),dx=width/sx,dy=height/sy,
  p=new Float32Array(n*3),u=new Float32Array(n*2),d=new Float32Array(n*3),I=n>65535?new Uint32Array(sx*sy*6):new Uint16Array(sx*sy*6);
 for(let j=0,k=0;j<=sy;j++)for(let i=0;i<=sx;i++){
  const a=j*nx+i,b=a+nx;
  p[a*3]=i*dx-width/2;p[a*3+1]=-(j*dy-height/2);d[a*3+2]=1;u[a*2]=i/sx;u[a*2+1]=1-j/sy;
  if(!tiles&&i<sx&&j<sy){I[k++]=a;I[k++]=b;I[k++]=a+1;I[k++]=b;I[k++]=b+1;I[k++]=a+1}
 }
 if(tiles){
  const step=8,st=g.userData.sheet=new Int32Array(Math.ceil(sx/step)*Math.ceil(sy/step)+1);
  let h=0,k=0;
  for(let t=0;t<sy;t+=step)for(let l=0;l<sx;l+=step){
   st[h++]=k;
   for(let j=t;j<sy&&j<t+step;j++)for(let i=l;i<sx&&i<l+step;i++){
    const a=j*nx+i,b=a+nx;
    I[k++]=a;I[k++]=b;I[k++]=a+1;I[k++]=b;I[k++]=b+1;I[k++]=a+1
   }
  }
  st[h]=k
 }
 g.parameters.widthSegments=sx;g.parameters.heightSegments=sy;
 g.setIndex(new THREE.BufferAttribute(I,1));g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(d,3));g.setAttribute('uv',new THREE.BufferAttribute(u,2));return g
}
// The local grid lies flat in world XZ. Set all three coordinates
// directly, keeping PlaneGeometry's Float32 intermediates. Add face
// normals in index order before yard cuts remove any of the triangles.
function terrainSurface(TR,th){
 const width=(TR.nx-1)*TR.s,height=(TR.nz-1)*TR.s;
 const g=terrainSheet(width,height,TR.nx-1,TR.nz-1);
 const P=g.attributes.position.array,N=g.attributes.normal.array,I=g.index.array;
 const x=TR.x0+width/2,z=height/2-TR.n0;
 for(let i=0,k=0;i<th.length;i++,k+=3){
  P[k]+=x;P[k+2]=z-P[k+1];P[k+1]=th[i]/100
 }
 N.fill(0);
 for(let i=0;i<I.length;i+=3){
  const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3;
  const u=P[c]-P[b],v=P[c+1]-P[b+1],w=P[c+2]-P[b+2];
  const r=P[a]-P[b],s=P[a+1]-P[b+1],t=P[a+2]-P[b+2];
  const nx=v*t-w*s,ny=w*r-u*t,nz=u*s-v*r;
  N[a]+=nx;N[a+1]+=ny;N[a+2]+=nz;
  N[b]+=nx;N[b+1]+=ny;N[b+2]+=nz;
  N[c]+=nx;N[c+1]+=ny;N[c+2]+=nz
 }
 for(let i=0;i<N.length;i+=3){
  const u=N[i],v=N[i+1],w=N[i+2],r=1/(Math.sqrt(u*u+v*v+w*w)||1);
  N[i]=u*r;N[i+1]=v*r;N[i+2]=w*r
 }
 return g
}
const GTILE=PHONE||{fine:[130,330,800],bump:[7,18,45],over:2.5};
// Every full terrain tile has the same binary triangle tree. Build
// its relative indices once. Errors travel from each depth to the next
// coarser one. A draw visits the two children or skips their whole run.
function tileSplits(B,NX){
 const S=B+1,levels=[],order=[],at=(x,y)=>y*NX+x;
 const split=(ax,ay,bx,by,cx,cy,depth)=>{
  const mx=(ax+bx)>>1,my=(ay+by)>>1,a=at(ax,ay),b=at(bx,by),c=at(cx,cy);
  const leaf=Math.abs(ax-cx)+Math.abs(ay-cy)<=1,m=leaf?-1:my*S+mx;
  const p=order.length;
  order.push(m,a,b,c,0); // both children inherit the parent winding
  if(!leaf){
   const l=split(cx,cy,ax,ay,mx,my,depth+1),r=split(bx,by,cx,cy,mx,my,depth+1);
   (levels[depth]??=[]).push(a,b,at(mx,my),m,l,r)
  }
  order[p+4]=order.length;
  return m
 };
 split(0,0,B,B,B,0,0);split(B,B,0,0,0,B,0);
 return {edges:new Int32Array(levels.reverse().flat()),draw:new Int32Array(order)}
}
const groundTiles=(g,fine)=>{const NX=TR.nx,CX=NX-1,CZ=TR.nz-1,B=16,I=g.index.array,has=new Uint8Array(CX*CZ),S=B+1,E=new Float32Array(S*S),KL=fine.length+1,out=Array.from({length:KL},(_,i)=>new Grow(i?I.length>>1:0,Uint32Array)),T=[];
 const {edges,draw}=tileSplits(B,NX);
 out[0].a=I; // after the occupancy pass the original index can hold the same cells in tile order
 for(let c=0;c<I.length;c+=6){const a=I[c],i=a%NX,j=(a-i)/NX;has[j*CX+i]=1}
 for(let tj=0;tj<CZ;tj+=B)for(let ti=0;ti<CX;ti+=B){
  const w=Math.min(B,CX-ti),d=Math.min(B,CZ-tj),at=out.map(o=>o.length),base=tj*NX+ti;
  let all=w===B&&d===B,lo=1e9,hi=-1e9,end=at[0];
  // Include both far edges in the height bounds. These vertices are
  // shared with the next tile and also belong to this one.
  for(let y=0;y<=d;y++)for(let x=0;x<=w;x++){
   const a=base+y*NX+x,h=th[a];
   if(h<lo)lo=h;if(h>hi)hi=h;
   if(x===w||y===d)continue;
   if(!has[(tj+y)*CX+ti+x]){all=false;continue}
   const b=a+NX;
   I[end++]=a;I[end++]=b;I[end++]=a+1;I[end++]=b;I[end++]=b+1;I[end++]=a+1
  }
  out[0].length=end;
  if(!all){
   const list=I.subarray(at[0],end);
   for(let l=1;l<KL;l++){
    const o=out[l];o.room(list.length);o.a.set(list,o.length);o.length+=list.length
   }
  }else{
   E.fill(0);
   for(let k=0;k<S;k++)E[k]=E[B*S+k]=E[k*S]=E[k*S+B]=1e6;
   for(let k=0;k<edges.length;k+=6){
    const q=(th[base+edges[k]]+th[base+edges[k+1]])/2-th[base+edges[k+2]],m=edges[k+3],left=edges[k+4];
    let e=q>0?q*GTILE.over:-q;
    if(left>=0)e=Math.max(e,E[left],E[edges[k+5]]);
    if(e>E[m])E[m]=e
   }
   for(let l=1;l<KL;l++){
    const o=out[l],tol=GTILE.bump[l-1];
    o.room(B*B*6);
    const A=o.a;let n=o.length;
    for(let k=0;k<draw.length;){
     const m=draw[k];
     if(m>=0&&E[m]>tol){k+=5;continue}
     A[n++]=base+draw[k+1];A[n++]=base+draw[k+2];A[n++]=base+draw[k+3];
     k=draw[k+4]
    }
    o.length=n
   }
  }
  const s=TR.s;if(out[0].length>at[0])T.push({b:[TR.x0+(ti+w/2)*s,(lo+hi)/200,-(TR.n0-(tj+d/2)*s),Math.hypot(w*s/2,d*s/2,(hi-lo)/200)],size:[w*s/2,(hi-lo)/200,d*s/2],r:out.map((o,l)=>[at[l],o.length-at[l]])})}
 if(!CUT.off&&!Q.has('noridges')&&GTILE.bump.every(h=>h<1e5))CUT.ridges=groundSight(TR,th,has,B,fine[0]);
 const n0=out[0].length,A=new Uint32Array(out.reduce((a,o)=>a+o.length,0));let o0=0;out.forEach((o,l)=>{A.set(o.a.subarray(0,o.length),o0);for(const t of T)t.r[l][0]+=o0;o0+=o.length});g.setIndex(new THREE.BufferAttribute(A,1));g.setDrawRange(0,n0);/* whoever knows nothing of versions draws the first */g.userData.lod={T,at:fine}};
{ // terrain mesh
 const g=terrainSurface(TR,th);
 // cells the yard wall runs through are cut fine and laid level on either side of it, so the face can be sheer
 if(YARD.length){const I=g.index.array,P=new Grow(65536),F=14,S_=TR.s;let keep=0;for(let c=0;c<I.length;c+=6){const k=(c/6)|0,i=k%(TR.nx-1),j=(k/(TR.nx-1))|0,x=TR.x0+i*S_,n=TR.n0-j*S_;
   if(ASQ.cut(i,j)){/* the steps of Arena Square: exact pieces. Along the rim the height of the neighbour's edge, so that no light comes through */const rim=(X,N)=>X-x<1e-4&&!ASQ.cut(i-1,j)||x+S_-X<1e-4&&!ASQ.cut(i+1,j)||n-N<1e-4&&!ASQ.cut(i,j-1)||N-n+S_<1e-4&&!ASQ.cut(i,j+1);
    const flat=(X,N)=>ASQ.raw(clamp(X,x+1e-6,x+S_-1e-6),clamp(N,n-S_+1e-6,n-1e-6));ASQ.fill((X,y,z,e)=>{const f=flat(X,-z);P.add3(X,(e||Math.abs(f-y)<.04)&&rim(X,-z)?f:y,z)},x,n,flat);continue}
   let lo=0,hi=0,q0=null;for(let k=0;k<4;k++){const q=YARD.near(x+(k&1)*S_,n-(k>>1)*S_);if(q){q0=q;q.s<0?lo++:hi++}}
   if(!lo||!hi){for(let z=0;z<6;z++)I[keep++]=I[c+z];continue}
   let s=S_/F;const big=[];if(PHONE)/* phones: a quarter of a cell that lies well away from the wall stays in one piece */for(let a=0;a<2;a++)for(let b=0;b<2;b++){let sg=0,ok=true;for(const e of[0,.5,1])for(const h of[0,.5,1]){const q=YARD.near(x+(a+e)*S_/2,n-(b+h)*S_/2);if(!q||Math.abs(q.s)<s*1.6||sg&&sg!==Math.sign(q.s))ok=false;else sg=Math.sign(q.s)}big.push(ok)}for(let u=0;u<F;u++)for(let w=0;w<F;w++){s=S_/F;if(PHONE&&big[(u>=F/2?2:0)+(w>=F/2?1:0)]){if(u%7||w%7)continue;s=S_/2}const X=x+u*S_/F,N=n-w*S_/F,q=YARD.near(X+s/2,N-s/2)||q0,lv=q.s<-s*.75?[q.lo]:q.s>s*.75?[q.hi]:[q.lo,q.hi];for(const y of lv){const f=q.L?y===q.lo?q.L:q.H:null;for(let k=0;k<6;k++){const a=k===2||k===3||k===5?1:0,b=k===1||k>=4?1:0;P.add3(X+a*s,f?f(X+a*s,N-b*s):y,-(N-b*s))}}}}
  const e=new THREE.BufferGeometry(),nr_=new Float32Array(P.length);for(let i=1;i<nr_.length;i+=3)nr_[i]=1;e.setAttribute('position',P.attr(3));e.setAttribute('normal',new THREE.BufferAttribute(nr_,3));e.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex(new THREE.BufferAttribute(I.subarray(0,keep),1));const t=new THREE.Mesh(e,groundMat());t.receiveShadow=true;t.userData.x='ground';t.userData.yard=1;scene.add(t)}
 if(PHONE||!Q.has('nothin'))groundTiles(g,GTILE.fine);
 const m=groundMat();
 const t=CUT.surface=new THREE.Mesh(whiteOn(g),m);t.receiveShadow=true;t.userData.x='ground';scene.add(t)}
