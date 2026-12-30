/* ---------- pictures, squeezed on the card ----------
   Most pictures of the town are painted when it starts, four bytes a point: 1.6 GB on a computer. A card can read them in a form of one byte a point: sixteen points in a square share two colours, and each says
   how much of either it is. No file can bring that (the pictures are not known before), so the card squeezes them itself: a small program draws a picture whose every point is one finished block, and the card
   copies it from there into the squeezed picture, a few million points a frame. Nothing comes back to the page. ASTC on phones and tablets, BC7 where the card has that (computers): it also carries what is see-through.
   The rest of the page goes on using the old handle: where it is bound, the squeezed picture is bound instead (bindTexture below). Only pictures nobody will paint on again: leanTex (00c_memory.js) has emptied them. */
/* ASTC with what is see-through leaves room for 192 steps an end instead of 256: six plain bits and a digit of three, five such digits packed into eight bits. For every value 0..255: the step nearest to it (low half: digit*64+bits,
   high half: the value it stands for), two in each number; and for five digits the byte that holds them. Read backwards from the rule by which a card unpacks them */
const ASTC192=(()=>{const v=[];for(let t=0;t<3;t++)for(let b=0;b<64;b++){const A=b&1?511:0,f=b>>5&1,h=b>>1&31,B=h<<4|f,T=(t*5+B)^A;v.push([A&128|T>>2,t<<6|b])}
 const q=new Uint32Array(128);for(let x=0;x<256;x++){let e=1e9,o=null;for(const c of v)if(Math.abs(c[0]-x)<e){e=Math.abs(c[0]-x);o=c}q[x>>1]|=(o[1]|o[0]<<8)<<(x&1)*16}
 const d=new Uint32Array(61);for(let T=255;T>=0;T--){let C,t=[0,0,0,0,0];if((T>>2&7)===7){C=(T>>5&7)<<2|T&3;t[4]=t[3]=2}else{C=T&31;if((T>>5&3)===3){t[4]=2;t[3]=T>>7}else{t[4]=T>>7;t[3]=T>>5&3}}
  if((C&3)===3){t[2]=2;t[1]=C>>4;t[0]=(C>>3&1)<<1|(C>>2&1)&~(C>>3&1)}else if((C>>2&3)===3){t[2]=2;t[1]=2;t[0]=C&3}else{t[2]=C>>4;t[1]=C>>2&3;t[0]=(C>>1&1)<<1|(C&1)&~(C>>1&1)}
  const n=t[0]+t[1]*3+t[2]*9+t[3]*27+t[4]*81;d[n>>2]=d[n>>2]&~(255<<(n&3)*8)|T<<(n&3)*8}
 const w=a=>[...a].map(x=>(x>>>0)+'u').join(',');return`const uint Q[128]=uint[](${w(q)});const uint D5[61]=uint[](${w(d)});
uint stp(float v){uint x=uint(clamp(v,0.,255.)+.5);return Q[x>>1]>>((x&1u)*16u)&65535u;}vec4 snap(vec4 e){return vec4(stp(e.x)>>8,stp(e.y)>>8,stp(e.z)>>8,stp(e.w)>>8);}`})();
/* astc: 0 BC7, 1 ASTC, 2 ASTC with what is see-through */
const squeezeCode=(astc,arr)=>`#version 300 es
precision highp float;precision highp int;precision highp ${arr?'sampler2DArray':'sampler2D'};
uniform ${arr?'sampler2DArray':'sampler2D'} S;uniform int L,Z,O,G;uniform ivec2 D;out uvec4 o;
vec4 at(ivec2 p){p=min(p,D-1);vec4 c=texelFetch(S,${arr?'ivec3(p,Z)':'p'},L);if(G>0)c.rgb=mix(c.rgb*12.92,1.055*pow(max(c.rgb,vec3(1e-7)),vec3(1./2.4))-.055,step(.0031308,c.rgb));return clamp(c,0.,1.)*255.;}
uvec4 B=uvec4(0u);
void put(int at_,int n,uint v){v&=(1u<<uint(n))-1u;int w=at_>>5,b=at_&31;B[w]|=v<<uint(b);if(b+n>32)B[w+1]|=v>>uint(32-b);}
${astc===2?ASTC192:''}
void main(){ivec2 q=(ivec2(gl_FragCoord.xy)+ivec2(0,O))*4;vec4 c[16];vec4 m=vec4(0.);for(int i=0;i<16;i++){c[i]=at(q+ivec2(i&3,i>>2));${astc===1?'c[i].a=255.;':''}m+=c[i];}m*=.0625;${astc===1?'':` /* the colour of a point nobody sees is black in most pictures: it takes that of the points beside it, or it would darken the soft edge. Not where colours are written multiplied by how much is seen: there black is black */
 if(m.a<254.5){vec4 z=vec4(0.);bool un=false;for(int i=0;i<16;i++){z+=vec4(c[i].rgb*c[i].a,c[i].a);if(max(c[i].r,max(c[i].g,c[i].b))>c[i].a+1.5)un=true;}if(un&&z.a>0.){z.rgb/=z.a;m=vec4(0.);for(int i=0;i<16;i++){c[i].rgb=mix(z.rgb,c[i].rgb,min(1.,c[i].a/48.));m+=c[i];}m*=.0625;}}`}
 /* the line through the sixteen colours along which they differ most */
 mat4 K=mat4(0.);vec4 lo=c[0],hi=c[0];for(int i=0;i<16;i++){vec4 d=c[i]-m;K+=outerProduct(d,d);lo=min(lo,c[i]);hi=max(hi,c[i]);}
 vec4 a=hi-lo+vec4(1e-3,2e-3,1e-3,0.);{vec4 r=vec4(K[0][0],K[1][1],K[2][2],K[3][3]);int k=r.x>r.y?(r.x>r.z?0:2):(r.y>r.z?1:2);if(r.w>r[k])k=3;a=K[k]+vec4(1e-4);}
 for(int i=0;i<6;i++){a=K*a;float l=max(max(abs(a.x),abs(a.y)),max(abs(a.z),abs(a.w)));if(l<1e-6)break;a/=l;}
 float n=dot(a,a),t0=1e9,t1=-1e9;if(n<1e-9){a=vec4(1.,1.,1.,0.);n=3.;}for(int i=0;i<16;i++){float t=dot(c[i]-m,a)/n;t0=min(t0,t);t1=max(t1,t);}
 vec4 e0=clamp(m+a*t0,0.,255.),e1=clamp(m+a*t1,0.,255.);float w[16];
 for(int pass=0;pass<3;pass++){
  ${astc===2?'e0=snap(e0);e1=snap(e1);':astc?'e0=floor(e0+.5);e1=floor(e1+.5);':/* seven bits a channel and one that all four of an end share */'float p0,p1;{vec4 h0=clamp(floor(e0*.5+.25)*2.,0.,254.),h1=clamp(floor((e0-1.)*.5+.5)*2.+1.,1.,255.);p0=dot(e0-h0,e0-h0)<=dot(e0-h1,e0-h1)?0.:1.;e0=p0<.5?clamp(floor(e0*.5+.5)*2.,0.,254.):h1;h0=clamp(floor(e1*.5+.5)*2.,0.,254.);h1=clamp(floor((e1-1.)*.5+.5)*2.+1.,1.,255.);p1=dot(e1-h0,e1-h0)<=dot(e1-h1,e1-h1)?0.:1.;e1=p1<.5?h0:h1;}'}
  vec4 d=e1-e0;float l=max(dot(d,d),1e-6);const float N=${astc?'7.':'15.'};for(int i=0;i<16;i++)w[i]=clamp(floor(dot(c[i]-e0,d)/l*N+.5),0.,N);
  if(pass==2)break;/* given how much of either each point is: the two ends that fit best */
  float A=0.,C=0.,E=0.;vec4 x=vec4(0.),y=vec4(0.);for(int i=0;i<16;i++){float u=w[i]/N,v=1.-u;A+=v*v;C+=u*v;E+=u*u;x+=v*c[i];y+=u*c[i];}float j=A*E-C*C;if(abs(j)<1e-4)continue;e0=clamp((x*E-y*C)/j,0.,255.);e1=clamp((y*A-x*C)/j,0.,255.);}
 uvec4 u0=uvec4(e0+.5),u1=uvec4(e1+.5);uint W[16];for(int i=0;i<16;i++)W[i]=uint(w[i]+.5);
${astc?` /* 4x4 weights of three bits, two ends of eight bits a channel. The order of the ends is a sign of its own: the brighter one comes second */
 if(u1.r+u1.g+u1.b<u0.r+u0.g+u0.b){uvec4 t=u0;u0=u1;u1=t;for(int i=0;i<16;i++)W[i]=7u-W[i];}
 put(0,11,0x53u);${astc===2?`put(13,4,12u);{uint v[10];for(int k=0;k<4;k++){v[k*2]=stp(float(u0[k]))&255u;v[k*2+1]=stp(float(u1[k]))&255u;}v[8]=v[9]=0u;int a_=17;for(int g=0;g<2;g++){uint n=0u;for(int k=4;k>=0;k--)n=n*3u+(v[g*5+k]>>6);uint T=D5[n>>2]>>((n&3u)*8u)&255u;const int S_[5]=int[](0,2,4,5,7);const int N_[5]=int[](2,2,1,2,1);for(int k=0;k<(g==0?5:3);k++){put(a_,6,v[g*5+k]&63u);a_+=6;put(a_,N_[k],T>>uint(S_[k]));a_+=N_[k];}}}`:'put(13,4,8u);put(17,8,u0.r);put(25,8,u1.r);put(33,8,u0.g);put(41,8,u1.g);put(49,8,u0.b);put(57,8,u1.b);'}
 for(int i=0;i<16;i++){uint v=W[i];v=(v&1u)<<2|(v&2u)|v>>2;put(125-i*3,3,v);}`:` /* mode 6. The first point's highest bit is not written: it has to be nought */
 if(W[0]>7u){uvec4 t=u0;u0=u1;u1=t;for(int i=0;i<16;i++)W[i]=15u-W[i];}
 put(6,1,1u);for(int k=0;k<4;k++){put(7+k*14,7,u0[k]>>1);put(14+k*14,7,u1[k]>>1);}put(63,1,u0.r&1u);put(64,1,u1.r&1u);put(65,3,W[0]);for(int i=1;i<16;i++)put(64+i*4,4,W[i]);`}
 o=B;}`;
/* gl: the card. Returns a function that squeezes a part of one picture; made apart from the rest, so that it can be tried alone (source/tests/squeeze.mjs) */
const squeezer=gl=>{const bc=gl.getExtension('EXT_texture_compression_bptc'),as=gl.getExtension('WEBGL_compressed_texture_astc');if(!bc&&!as)return null;const P={},vs=gl.createShader(gl.VERTEX_SHADER);gl.shaderSource(vs,'#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}');gl.compileShader(vs);
 const prog=(arr,astc)=>{const k=+arr+astc*2;if(P[k])return P[k];const p=gl.createProgram(),f=gl.createShader(gl.FRAGMENT_SHADER);gl.shaderSource(f,squeezeCode(astc,arr));gl.compileShader(f);gl.attachShader(p,vs);gl.attachShader(p,f);gl.linkProgram(p);return P[k]={p,f,u:null}},
  ready=q=>{if(q.u)return true;const x=gl.getExtension('KHR_parallel_shader_compile');if(x&&!gl.getProgramParameter(q.p,x.COMPLETION_STATUS_KHR))return false;if(!gl.getProgramParameter(q.p,gl.LINK_STATUS)){q.bad=gl.getShaderInfoLog(q.f)||'does not link';return false}q.u={};for(const n of['S','L','Z','D','O','G'])q.u[n]=gl.getUniformLocation(q.p,n);return true};
 const FMT=(srgb,astc)=>astc?srgb?as.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:as.COMPRESSED_RGBA_ASTC_4x4_KHR:srgb?bc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:bc.COMPRESSED_RGBA_BPTC_UNORM_EXT;
 let fb=null,vao=null,tg=null,tw=0,th=0,pb=null,ps=0;
 return{prog,ready,FMT,
  /* which form for a picture of this size: BC7 wants sides that divide by four; ASTC takes any. null: leave it as it is */
  form:(W,H)=>bc&&!(W&3)&&!(H&3)?0:as?2:null,
  /* one piece of one level of one layer: x,y,w,h in blocks */
  piece(q,src,dst,arr,srgb,astc,L,Z,W,H,y,h){const w=W+3>>2,T=arr?gl.TEXTURE_2D_ARRAY:gl.TEXTURE_2D,n=w*h*16;if(!fb){fb=gl.createFramebuffer();vao=gl.createVertexArray();pb=gl.createBuffer()}
   gl.activeTexture(gl.TEXTURE0);if(w>tw||h>th){if(tg)gl.deleteTexture(tg);tw=Math.max(w,tw,256);th=Math.max(h,th,64);tg=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tg);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA32UI,tw,th)}
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tg,0);gl.drawBuffers([gl.COLOR_ATTACHMENT0]);for(const s of[gl.BLEND,gl.DEPTH_TEST,gl.CULL_FACE,gl.STENCIL_TEST,gl.SCISSOR_TEST,gl.POLYGON_OFFSET_FILL,gl.SAMPLE_ALPHA_TO_COVERAGE])gl.disable(s);gl.colorMask(true,true,true,true);
   gl.useProgram(q.p);gl.bindVertexArray(vao);gl.bindTexture(T,src);gl.uniform1i(q.u.S,0);gl.uniform1i(q.u.L,L);gl.uniform1i(q.u.Z,Z);gl.uniform2i(q.u.D,W,H);
   gl.uniform1i(q.u.O,y);gl.uniform1i(q.u.G,srgb?1:0);gl.viewport(0,0,w,h);gl.drawArrays(gl.TRIANGLES,0,3);
   gl.bindBuffer(gl.PIXEL_PACK_BUFFER,pb);if(n>ps){gl.bufferData(gl.PIXEL_PACK_BUFFER,ps=Math.max(n,1<<18),gl.STREAM_COPY)}gl.readPixels(0,0,w,h,gl.RGBA_INTEGER,gl.UNSIGNED_INT,0);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);
   gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER,pb);gl.bindTexture(T,dst);const Y=y*4,HH=Math.min(H-Y,h*4);if(arr)gl.compressedTexSubImage3D(T,L,0,Y,Z,W,HH,1,FMT(srgb,astc),n,0);else gl.compressedTexSubImage2D(T,L,0,Y,W,HH,FMT(srgb,astc),n,0);gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER,null)},
  done(){if(tg)gl.deleteTexture(tg);if(pb)gl.deleteBuffer(pb);if(fb)gl.deleteFramebuffer(fb);tg=pb=fb=null;tw=th=ps=0;for(const k in P){gl.deleteProgram(P[k].p);delete P[k]}}}};
/* === in the town === */
// On a software rasteriser the encoder competes with the drawing pass
// for the same CPU. Skipping it saved time but added 939 MiB to a
// desktop ride. A software renderer can also serve a touch screen.
// Only opt out when the browser reports enough RAM and the last load
// succeeded. After a graphics loss, or on the smallest town, conserve
// memory. Hardware GPUs and unknown memory budgets keep compression.
function skipCompression(){
 if(Q.has('nosq'))return true;
 if(Q.has('sq'))return false;
 if(SLO.full)return true;
 if(!SOFTWARE||FAILS>0||LITE>1)return false;
 try{return navigator.deviceMemory>=8}catch{return false}
}
/* The renderer can leave one picture in several texture units. Follow
   both kinds of binding so a swap visits GL only for units that change.
   Bindings from before this hook are read once, on demand. Raw binds
   inside the compressor and deletes must update the same list. */
function squeezeBindings(gl){
 const T=gl.TEXTURE0,T2=gl.TEXTURE_2D,TA=gl.TEXTURE_2D_ARRAY,
  n=gl.getParameter(gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
  flat=new Array(n),layers=new Array(n),list=k=>k===TA?layers:flat,
  select=gl.activeTexture,raw=gl.bindTexture,remove=gl.deleteTexture;
 let u=gl.getParameter(gl.ACTIVE_TEXTURE)-T;
 gl.activeTexture=k=>{select.call(gl,k);if(k>=T&&k<T+n)u=k-T};
 const bind=(k,t)=>{
  raw.call(gl,k,t);
  if(k===T2||k===TA)list(k)[u]=t
 },del=t=>{
  remove.call(gl,t);
  if(t)for(let i=0;i<n;i++){
   if(flat[i]===t)flat[i]=null;
   if(layers[i]===t)layers[i]=null
  }
 },cur=k=>{
  const a=list(k);
  if(a[u]===undefined)a[u]=gl.getParameter(k===TA?gl.TEXTURE_BINDING_2D_ARRAY:gl.TEXTURE_BINDING_2D);
  return a[u]
 },swap=(k,old,next)=>{
  const a=list(k);
  for(let i=0;i<n;i++){
   if(a[i]===undefined){gl.activeTexture(T+i);cur(k)}
   if(a[i]===old){if(u!==i)gl.activeTexture(T+i);bind(k,next)}
  }
  if(u!==0)gl.activeTexture(T)
 };
 return {bind,del,cur,swap,active:()=>T+u}
}
const SQUEEZE=(()=>{if(skipCompression())return null;const gl=renderer.getContext(),Z=squeezer(gl);if(!Z)return null;const I={q:[],on:null,mb:0,saved:0,n:0,back:0,left:0,log:[]},{bind,del,cur,swap,active}=squeezeBindings(gl),T2=gl.TEXTURE_2D,TA=gl.TEXTURE_2D_ARRAY;
 /* the page holds the old handle, the card is given the new picture */
 gl.bindTexture=(k,t)=>bind.call(gl,k,t&&t._sq||t);gl.deleteTexture=t=>{ALL.delete(t);const w=t&&W.get(t);if(w)w.gone=true;if(t&&t._sq){del.call(gl,t._sq);t._sq=null;return}del.call(gl,t)};
 const EN=[gl.BLEND,gl.DEPTH_TEST,gl.CULL_FACE,gl.STENCIL_TEST,gl.SCISSOR_TEST,gl.POLYGON_OFFSET_FILL,gl.SAMPLE_ALPHA_TO_COVERAGE];
 /* Nothing here may ask the card: the page would stand still until all that was sent before is drawn, 80 ms at worst. So the settings of each picture and the window drawn into are written down as they are set */
 const PV=new WeakMap(),VP=[...gl.getParameter(gl.VIEWPORT)],vp=gl.viewport;gl.viewport=(x,y,w,h)=>{VP[0]=x;VP[1]=y;VP[2]=w;VP[3]=h;vp.call(gl,x,y,w,h)};const CM=[...gl.getParameter(gl.COLOR_WRITEMASK)],cm=gl.colorMask;gl.colorMask=(a,b,c,d)=>{CM[0]=a;CM[1]=b;CM[2]=c;CM[3]=d;cm.call(gl,a,b,c,d)};
 for(const n of['texParameteri','texParameterf']){const f=gl[n];gl[n]=(k,p,v)=>{if(k===T2||k===TA){const t=cur(k);if(t){let m=PV.get(t);if(!m)PV.set(t,m=new Map());m.set(p,[f,v])}}f.call(gl,k,p,v)}}
 /* whatever is set on the card is as it was afterwards: three.js remembers what it has set and does not ask */
 const kept=f=>{const g=p=>gl.getParameter(p),a=active();gl.activeTexture(gl.TEXTURE0);const s=[cur(T2),cur(TA),g(gl.CURRENT_PROGRAM),g(gl.VERTEX_ARRAY_BINDING),g(gl.DRAW_FRAMEBUFFER_BINDING),g(gl.READ_FRAMEBUFFER_BINDING),g(gl.PIXEL_PACK_BUFFER_BINDING),g(gl.PIXEL_UNPACK_BUFFER_BINDING),VP.slice(),CM.slice()],e=EN.map(k=>gl.isEnabled(k));let sm=null;if(gl.bindSampler){sm=g(gl.SAMPLER_BINDING);if(sm)gl.bindSampler(0,null)}
  gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER,null);
  try{return f()}finally{gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,s[4]);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,s[5]);gl.useProgram(s[2]);gl.bindVertexArray(s[3]);bind.call(gl,T2,s[0]&&s[0]._sq||s[0]);bind.call(gl,TA,s[1]&&s[1]._sq||s[1]);if(sm)gl.bindSampler(0,sm);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,s[6]);gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER,s[7]);vp.call(gl,...s[8]);gl.colorMask(...s[9]);EN.forEach((k,i)=>e[i]?gl.enable(k):gl.disable(k));gl.activeTexture(a)}};
 /* what each picture was made as: written down when it is made, the card does not tell. at: when it was last painted on */
 const W=new WeakMap(),ALL=new Set(),note=(t,i)=>{W.set(t,i);if(i.f===gl.RGBA8||i.f===gl.SRGB8_ALPHA8)ALL.add(t)},s2=gl.texStorage2D,s3=gl.texStorage3D;
 gl.texStorage2D=(k,l,f,w,h)=>{s2.call(gl,k,l,f,w,h);if(k===T2&&w*h>=65536){const t=cur(k);if(t)note(t,{k,l:Math.floor(l)/* three.js asks for 10.06 of them */,f,w,h,d:1,at:performance.now()})}};gl.texStorage3D=(k,l,f,w,h,d)=>{s3.call(gl,k,l,f,w,h,d);if(k===TA&&w*h*d>=65536){const t=cur(k);if(t)note(t,{k,l:Math.floor(l),f,w,h,d,at:performance.now()})}};
 /* The scanned surfaces (01_renderer.js) are made before anything here listens, so nobody had written them down and they alone stayed at four bytes a point: 84 MB. Written down now, with the settings they have already.
    Not on phones: there one layer is a table of noise that is read as numbers */
 if(!PHONE){const v=U.tA.value,t=renderer.properties.get(v).__webglTexture,i=v.image;if(t){const b=cur(TA),m=new Map(),X=renderer.extensions.get('EXT_texture_filter_anisotropic');bind.call(gl,TA,t);
  for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])m.set(p,[gl.texParameteri,gl.getTexParameter(TA,p)]);for(const p of[gl.TEXTURE_MIN_LOD,...(X?[X.TEXTURE_MAX_ANISOTROPY_EXT]:[])])m.set(p,[gl.texParameterf,gl.getTexParameter(TA,p)]);
  PV.set(t,m);note(t,{k:TA,slow:true/* its sharper layers come later and are painted over these (tex2.js) */,l:Math.floor(Math.log2(i.width))+1,f:gl.RGBA8,w:i.width,h:i.height,d:i.depth,at:performance.now()});bind.call(gl,TA,b)}}
 /* somebody paints on it again after all: it is unpacked first, with all its sizes and layers, and stays so */
 const plain=(t,i)=>kept(()=>{const n=gl.createTexture(),A=i.k===TA,q=P2(A);bind.call(gl,i.k,n);(A?s3:s2).call(gl,i.k,i.l,i.f,i.w,i.h,...(A?[i.d]:[]));par(t,n,i.k);const fb=gl.createFramebuffer(),va=gl.createVertexArray();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.bindVertexArray(va);gl.useProgram(q.p);EN.forEach(k=>gl.disable(k));gl.colorMask(true,true,true,true);
   for(let l=0;l<i.l;l++)for(let z=0;z<i.d;z++){if(A)gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,n,l,z);else gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,T2,n,l);bind.call(gl,i.k,t._sq);gl.uniform1i(q.S,0);gl.uniform1i(q.L,l);gl.uniform1i(q.Z,z);gl.viewport(0,0,Math.max(1,i.w>>l),Math.max(1,i.h>>l));gl.drawArrays(gl.TRIANGLES,0,3)}
   gl.deleteFramebuffer(fb);gl.deleteVertexArray(va);const o=t._sq;t._sq=o._sq=n;swap(i.k,o,n);del.call(gl,o);i.no=true;I.back++;I.log.push('unpacked '+i.w+'x'+i.h+'x'+i.d);if(Q.has('sqdbg'))console.warn('squeezed too early '+i.w+'x'+i.h+'x'+i.d)}),Q2={},
  P2=A=>{if(Q2[A])return Q2[A];const p=gl.createProgram();for(const[k,c]of[[gl.VERTEX_SHADER,'#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}'],[gl.FRAGMENT_SHADER,`#version 300 es\nprecision highp float;precision highp sampler2DArray;uniform ${A?'sampler2DArray':'sampler2D'} S;uniform int L,Z;out vec4 o;void main(){ivec2 p=ivec2(gl_FragCoord.xy);o=texelFetch(S,${A?'ivec3(p,Z)':'p'},L);}`]]){const s=gl.createShader(k);gl.shaderSource(s,c);gl.compileShader(s);gl.attachShader(p,s)}gl.linkProgram(p);const u=n=>gl.getUniformLocation(p,n);return Q2[A]={p,S:u('S'),L:u('L'),Z:u('Z')}},
  par=(a,b,k)=>{const m=PV.get(a._sq||a);bind.call(gl,k,b);if(m){for(const[p,[f,v]]of m)f.call(gl,k,p,v);PV.set(b,new Map(m))}};
 /* the old handles, by the picture that stands for them now: whoever paints has bound the new one */
 const OWN=new WeakMap(),paint=(k)=>{const t=cur(k);if(!t)return;const o=OWN.get(t);if(o&&o._sq===t){const i=W.get(o);if(!i.no){plain(o,i);OWN.set(o._sq,o);bind.call(gl,k,o._sq)}i.at=performance.now();return}const i=W.get(t);if(i)i.at=performance.now()};
 for(const n of['texSubImage2D','texSubImage3D','copyTexSubImage2D','copyTexSubImage3D','generateMipmap']){const f=gl[n];gl[n]=function(k,...a){if(k===T2||k===TA)paint(k);return f.call(gl,k,...a)}}
 /* what the town itself is drawn into is never squeezed */
 const f2=gl.framebufferTexture2D,fL=gl.framebufferTextureLayer;gl.framebufferTexture2D=(a,b,c,t,l)=>{if(t)ALL.delete(t);f2.call(gl,a,b,c,t,l)};gl.framebufferTextureLayer=(a,b,t,l,z)=>{if(t)ALL.delete(t);fL.call(gl,a,b,t,l,z)};
 /* and every other picture nobody has painted on for a while, twice a second one look. Behind the opening picture and just after it a while is short: the town is made in one go there, and what is painted, is painted. Twelve seconds
    were right as long as one rode through a town still being made; they left 900 MB lying at full size when the ride began */
 let scan=0;const fresh=()=>HOLD.on||!window.RIDE||performance.now()-window.RIDE<12e3,look=()=>{const t=performance.now();if(t-scan<(HOLD.on?150:500))return;scan=t;const idle=fresh()?1200:12e3;for(const h of ALL){const i=W.get(h);if(i.ask||i.no||i.filling||t-i.at<(i.slow?12e3:idle))continue;i.ask=true;ALL.delete(h);I.q.push({h,i})}};
 /* wanted: this texture of three.js will not be painted on again */
 const ask=t=>{const h=renderer.properties.get(t).__webglTexture,i=h&&W.get(h);if(!i||i.ask||i.filling||h._sq||t.isRenderTargetTexture||t.type!==THREE.UnsignedByteType||t.format!==THREE.RGBAFormat)return;i.ask=true;I.q.push({h,i})};
 const start=j=>{const{h,i}=j,srgb=i.f===gl.SRGB8_ALPHA8,A=i.k===TA;if(i.f!==gl.RGBA8&&!srgb){I.left++;return false}
   const F=Z.form(i.w,i.h);if(F===null){I.left++;I.log.push('left '+i.w+'x'+i.h+'x'+i.d);return false}
   j.a=F;j.srgb=srgb;j.A=A;j.p=Z.prog(A,j.a);j.L=j.z=j.y=0;return true};
 // A layer upload may span a long frame while the player is loading.
 // The complete chain only exists after the last filter pass.
 I.filling=(t,on)=>{
  const h=renderer.properties.get(t).__webglTexture,i=h&&W.get(h);
  if(i)i.filling=on
 };
 I.ask=ask;
 /* The first drawing with a program takes 30 to 50 ms, whatever it draws: one block each, while the way in still lies over the picture. Asked for before all programs of the town: behind them they came when the ride had begun, and it stood still for that long, once */
 const f4=Z.form(4,4),WM=[[false,f4],[true,f4]];if(f4===0&&Z.form(5,5)===2)WM.push([false,2]);for(const w of WM)Z.prog(...w);const wt=setInterval(()=>I.warm(),40);I.warm=()=>{if(!WM.length){clearInterval(wt);return}const[A,a]=WM[0],q=Z.prog(A,a);if(!Z.ready(q)){if(q.bad)WM.length=0;return}WM.shift();kept(()=>{const k=A?TA:T2,mk=(f)=>{const t=gl.createTexture();bind.call(gl,k,t);if(A)s3.call(gl,k,1,f,4,4,1);else s2.call(gl,k,1,f,4,4);return t},x=mk(gl.RGBA8),y=mk(Z.FMT(false,a));Z.piece(q,x,y,A,false,a,0,0,4,4,0,1);del.call(gl,x);del.call(gl,y)})};
 /* a few million points a picture, while nobody waits for the card */
 I.step=(max=1.6e6)=>{if(fresh())look();if(!I.on&&!I.q.length){look();if(!I.q.length){/* its programs go after a while without work, not after each picture */if(I.n&&++I.rest===1800)Z.done();return}}kept(()=>{let left=max;while(left>0){let j=I.on;if(!j){j=I.q[0];if(!j)break;if(performance.now()-j.i.at<(fresh()?1200:2500)){I.q.push(I.q.shift());if(++I.idle>I.q.length){I.idle=0;break}continue}I.idle=0;I.q.shift();if(!W.get(j.h)||j.i.gone)continue;if(!start(j))continue;I.on=j}
   if(!Z.ready(j.p)){if(j.p.bad){console.warn('squeeze '+j.p.bad);I.q.length=0;I.on=null}break}const{h,i}=j;if(i.gone){if(j.n)del.call(gl,j.n);j.n=null;I.on=null;continue}
   if(!j.n){j.n=gl.createTexture();j.at=i.at;bind.call(gl,i.k,j.n);if(j.A)s3.call(gl,TA,i.l,Z.FMT(j.srgb,j.a),i.w,i.h,i.d);else s2.call(gl,T2,i.l,Z.FMT(j.srgb,j.a),i.w,i.h);left-=2e5}
   if(i.at!==j.at){/* painted on meanwhile: from the beginning, later */del.call(gl,j.n);j.n=null;I.on=null;I.q.push(j);continue}
   const w=Math.max(1,i.w>>j.L),e=Math.max(1,i.h>>j.L),R=e+3>>2,r=Math.min(R-j.y,Math.max(4,Math.floor(left/(w*4))||0,1));Z.piece(j.p,h,j.n,j.A,j.srgb,j.a,j.L,j.z,w,e,j.y,r);if(Q.has('sqdbg')){const er=gl.getError();if(er)console.warn('squeeze error '+er+' '+[i.w,i.h,i.d,'levels',i.l,'form',i.f.toString(16),j.a?'astc':'bc7','at',j.L,j.z,w,e,j.y,r].join(' '))}left-=w*r*4+2e4;j.y+=r;if(j.y>=R){j.y=0;if(++j.z>=i.d){j.z=0;j.L++}}
   if(j.L>=i.l){par(h,j.n,i.k);h._sq=j.n;OWN.set(j.n,h);swap(i.k,h,j.n);/* the big one goes: its handle lives on as a name */del.call(gl,h);const m=i.w*i.h*i.d*(i.l>1?4/3:1)/1e6;I.mb+=m*4;I.saved+=m*3;I.n++;I.on=null;W.set(h,i);j.n=null}}});I.rest=0};
 /* everything at once, for the tests that compare pictures (?shot&sq) */I.all=async()=>{for(const h of ALL){const i=W.get(h);if(!i.ask){i.ask=true;i.at=-1e9;I.q.push({h,i})}else i.at=-1e9}for(const j of I.q)j.i.at=-1e9;for(let n=0;n<4000&&(I.on||I.q.length);n++){I.step(6e6);if(n%4===0)await new Promise(r=>setTimeout(r))}return I};
 I.idle=I.rest=0;return I})();
window.SQZ=t=>{try{SQUEEZE?.ask(t)}catch(e){console.warn('squeeze',e.message)}};
