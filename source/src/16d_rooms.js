/* ---------- behind the glass, part 1: real rooms ----------
   A photograph behind a window has one depth, so it cannot slide past the frame as you ride by. Here every shop has a room: floor, walls, ceiling, lamps, furniture, goods.
   How it is drawn: (1) before anything else but the sky, the rooms and everybody in the town, as ordinary geometry, so the perspective is right from everywhere; (2) a lid that
   writes nothing but depth closes each window, so the whole wall drawn later stays hidden behind it (no holes need cutting in any building); (3) the glass comes last, a reflection of the street laid over the room.
   Rooms are built when you come within reach and thrown away when you leave: a plain one within 210 m, the small things (packets, bottles, hangers, cups) within 36 m.
   Light: worked out in every pixel from the positions of that room's own lamps, daylight through its own window, and the sun when it shines straight in. */
await SLO.file('data/rooms.js');await tick('Furnishing the shops…');
if(RO.L.length)(()=>{
 const N=RO.L.length,TW=16,DT=new Float32Array(TW*N*4),dT=new THREE.DataTexture(DT,TW,N,THREE.RGBAFormat,THREE.FloatType);dT.minFilter=dT.magFilter=THREE.NearestFilter;dT.needsUpdate=true;
 const tx=(i,k,a,b,c,d)=>{const o=(i*TW+k)*4;DT[o]=a;DT[o+1]=b;DT[o+2]=c;DT[o+3]=d};
 RO.tx=tx;RO.touch=()=>{dT.needsUpdate=true};
 /* one row has changed: 256 bytes. The library can only send the whole table again (62 KB), and did so in every frame while a room came in behind its glass */
 const row=i=>{const p=renderer.properties.get(dT);if(!p.__webglTexture||p.__version!==dT.version){dT.needsUpdate=true;return}const gl=renderer.getContext();renderer.state.bindTexture(gl.TEXTURE_2D,p.__webglTexture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  gl.texSubImage2D(gl.TEXTURE_2D,0,0,i,TW,1,gl.RGBA,gl.FLOAT,DT,i*TW*4);renderer.state.unbindTexture()};
 /* rows of the table: 0 origin, width | 1 right and outward directions | 2 ceiling, depth, sun reaches the front, built (0 to 1) | 3 pane left, right, sill, head | 4 lamp colour, strength
    5 colour thrown about by the walls, awning reach | 6 to 15 lamps: across, up, in, strength */
 for(const r of RO.L){const a=[1e9,-1e9,1e9,-1e9];for(const p of r.P){a[0]=Math.min(a[0],p[0]);a[1]=Math.max(a[1],p[1]);a[3]=Math.max(a[3],p[3])}a[2]=r.P[0][2];r.pane=a;r.H=a[3]+(a[3]<3?.12:.30);r.dg=r.P[0][4];
  tx(r.i,0,r.x,r.y,-r.n,r.W);tx(r.i,1,r.rx,-r.rn,r.ox,-r.on);tx(r.i,2,r.H,8,0,0);tx(r.i,3,...a);tx(r.i,4,1,.9,.78,1);tx(r.i,5,.42,.39,.35,0)}
 const uRm={value:dT},uA={value:null},uS={value:null},uRo={value:new THREE.Vector4(RO.NEAR,RO.FAR,0,0)};RO.uA=uA;RO.uS=uS;
 const RD=`uniform highp sampler2D uRm;vec4 rm(int i,int k){return texelFetch(uRm,ivec2(k,i),0);}`;
 /* --- the glass --- */
 {const p=[],q=[],e=[];
  // The metal screen sits above the glazed shop window.
  // Only the real aperture belongs to the room and its depth mask.
  for(const r of RO.L){
   const profile=r.s.mall?1:r.s.glassProfile||0;
   const panes=r.s.spandrel?[...r.P,r.s.spandrel]:r.P;
   for(const[u0,u1,h0,h1,d,k=profile]of panes){
    for(const[u,h]of[[u0,h0],[u1,h0],[u1,h1],[u0,h0],[u1,h1],[u0,h1]]){
     p.push(r.x+r.rx*u+r.ox*d,r.y+h,-(r.n+r.rn*u+r.on*d));
     q.push(u,h,k);e.push(r.i);
    }
   }
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('aP',new THREE.Float32BufferAttribute(q,3));g.setAttribute('aR',new THREE.Float32BufferAttribute(e,1));
  // (2) the lid
  const hm=new THREE.ShaderMaterial({uniforms:{uRm,uRo},colorWrite:false,vertexShader:RD+`attribute float aR;attribute vec3 aP;uniform vec4 uRo;void main(){int i=int(aR+.5);vec4 o=rm(i,0),a=rm(i,1);bool on=aP.z> -3.5&&rm(i,2).w>.0&&distance(o.xz,cameraPosition.xz)<uRo.y;gl_Position=on?projectionMatrix*viewMatrix*vec4(position-vec3(a.z,0.,a.w)*(.010+distance(position,cameraPosition)*.0006),1.):vec4(2.,2.,2.,1.);}`,fragmentShader:'void main(){gl_FragColor=vec4(0.);}'});
  const lid=new THREE.Mesh(g,hm);lid.renderOrder=-7;lid.userData.x='room0';lid.frustumCulled=false;lid.raycast=()=>{};scene.add(lid);RO.hole=lid;
  // (3) the pane: what it mirrors, plus its own dirt. The room shows through by what is left
  const m=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor});m.userData.u={uRm,uRo,uSprays:{value:natT.leaf}};
  const vd='varying vec2 vP;flat varying float vProfile;varying vec3 vW;flat varying int vI;varying vec3 vNw;';
  patch(m,RD+'attribute vec3 aP;attribute float aR;'+vd,'vP=aP.xy;vProfile=aP.z;vI=int(aR+.5);vW=transformed;{vec4 a=rm(vI,1);vNw=vec3(a.z,0.,a.w);}',vd+RD+'uniform vec4 uRo;uniform sampler2D uSprays;'+LMG+GREF,{'opaque_fragment':`float gA;{
   vec3 N=vNw,rd=vW-cameraPosition;float dist=length(rd);rd/=dist;vec3 Tg=vec3(N.z,0.,-N.x);vec4 a2=rm(vI,2),a3=rm(vI,3);float sd=h21(vec2(float(vI),3.7));
   ${/* sheets of glass are never quite flat, and each hangs at its own slight angle */''}
   float pane=floor(vProfile< -3.5?(vP.x+10.3)*(42./20.6):(vP.x+20.)/1.75);
   // Individual sheets are set at very slightly different angles. The
   // smaller bow within each one is lost a few dozen metres away.
   vec2 lean=vec2((h21(vec2(pane,sd*9.))-.5)*.008,0.);
   if(dist<68.)lean+=(vec2(vn(vP*.9+sd*31.),vn(vP.yx*.8+sd*17.))-.5)*(.010*(1.-smoothstep(35.,68.,dist)));
   vec3 Ng=normalize(N+Tg*lean.x+vec3(0.,lean.y,0.)),R=reflect(rd,Ng);
   float nv=clamp(-dot(rd,Ng),0.,1.),F=.085+.915*pow(1.-nv,5.);
   if(vProfile< -3.5){
    // East End. Sky and blue-backed steel show through a dark diamond
    // mesh. The photograph at full resolution shows about five diamonds
    // across a narrow bay. Resolve their mean coverage beyond a pixel.
    float t=h21(vec2(pane,44.));
    float lit=smoothstep(-7.6,-4.35,vP.x+6.4*dot(R,Tg)+6.3*R.y);
    vec3 sky=skyWhite(skyCol(R));
    vec3 refl=mix(uAmb*.27,sky,.17+.79*lit);
    vec3 coat=mix(vec3(.55,.83,1.08),vec3(.77,.95,1.14),t);
    float dose=(.78+.42*t)*mix(.9,1.1,smoothstep(7.,10.6,vP.y));
    vec3 behind=F*dose*coat*refl*2.43+uAmb*vec3(.010,.014,.021);
    vec2 q=vec2(vP.x*10.5+vP.y*16.,vP.x*10.5-vP.y*16.);
    vec2 spread=max(fwidth(q),vec2(.0001));
    vec2 d=abs(fract(q+.5)-.5);
    vec2 holes=mix(smoothstep(vec2(.119)-spread*.5,vec2(.119)+spread*.5,d),vec2(.762),smoothstep(.32,.93,spread));
    vec3 metal=uAmb*vec3(.033,.042,.051)+refl*.016;
    outgoingLight=mix(metal,behind,holes.x*holes.y)*(1.-.50*uNight);
    gA=1.;
   }else{
   vec3 rf=dist<260.?glassRef(vW+N*1.2,R,dist):skyCol(R)*.7;rf*=1.-.5*uNight;
   // Tinted transom panes reflect the outside much more strongly than
   // the clear entrance glass. Keep the occupied ground floor readable.
   float transom=smoothstep(2.31,2.87,vP.y)*(1.-uNight);
   if(vProfile>.5&&vProfile<1.5){
    // Level 1 is covered. A reflected ray first meets the opposite
    // frontage, the floor, or the soffit. Only the two open ends have
    // the bright exterior reflection of an ordinary street window.
    float grade=.031;
    float floorY=13.28-grade*(vW.x+336.);
    float fh=4.12;
    float dy=R.y+grade*R.x;
    float ty=(dy>0.?floorY+fh-vW.y:vW.y-floorY)/max(abs(dy),.001);
    float tw=7.94/max(abs(R.z+grade*R.x),.001);
    vec3 p=vW+R*min(ty,tw);
    float east=-278.68+.743*(-p.z-33.7);
    if(p.x> -336.1&&p.x<east){
     float h=p.y-(13.28-grade*(p.x+336.));
     float glow=smoothstep(.16,.44,h)*(1.-smoothstep(2.48,2.95,h));
     float spread=clamp(.003*dist,.015,.26);
     if(ty<tw){
      float a=abs(fract((p.x+336.)/2.6)-.5)*2.6,b=abs(abs(-p.z-31.8-grade*(p.x+340.))-2.69);
      float lamp=1.-smoothstep(.095-spread,.13+spread,max(a,b));
      rf=dy>0.?vec3(.185,.16,.134)+lamp*vec3(1.5,1.37,1.24):vec3(.055,.051,.046);
     }else{
      float strip=abs(fract(p.x/1.61+.5)-.5)*1.61;
      float panel=h21(vec2(floor(p.x/1.61),sign(p.z+33.)));
      rf=mix(vec3(.036,.034,.029),vec3(.34,.302,.274)*(.35+panel),glow*smoothstep(.012,.057+spread,strip));
     }
     transom*=.32;
    }else rf*=.53;
   }
   // Clear food hall with daylight beyond it, coated bakery windows,
   // and darker solar-control glass on the Civic Centre grocery.
   float transmit=.94;
   if(vProfile<-.5||vProfile>1.5){
    float day=1.-uNight;
    if(vProfile> -2.5){
     // The east-facing Civic shop sees the row across the Splay. The
     // city height texture carries a solid crown. Resolve its open
     // underside, trunk and sprays here. Rays farther north meet the
     // next two trees, nine metres behind the row. The near kerb and
     // the bollards are projected independently at their actual depth.
     // The bakery looks back onto the opposite line of trees on
     // Olympic Way. Its raised glass faces a different street.
     bool bakery=vProfile< -1.5,terrace=vProfile>1.5;
     float incidence=terrace?nv:R.x;
     if(day>.02&&incidence>.35&&dist<(terrace?42.:28.)){
      float radius=terrace?1.5:1.;
      float gain=(1.-smoothstep(16.*radius,28.*radius,dist))*day*smoothstep(.35,.58,incidence);
      vec3 sky=uAmb*.85+uSunC*.28;
      float centre;
      vec2 q;
      if(terrace){
       // Along and perpendicular to the play park's diagonal corner.
       // Four plane trees on the opposite walk are staggered in depth.
       vec3 org=vec3(-202.2,8.13,-92.3);
       vec3 ray=R/incidence;
       vec3 point=vW-org-ray*dot(vW-org,N);
       float strip=dot(point+ray*22.,Tg);
       vec2 row=strip< -12.35?vec2(-15.87,18.86):strip< -6.01?vec2(-8.81,21.95):
                strip<.085?vec2(-3.21,22.76):vec2(3.38,26.56);
       centre=row.x;
       point+=ray*row.y;
       q=vec2(dot(point,Tg)-centre,point.y*(row.y<19.?1.02:row.y<23.?1.46:1.08));
      }else{
       vec3 P=vW+R*(((bakery?-22.9:-50.3)-vW.x)/R.x);
       float n=-P.z;
       if(!bakery&&n>346.75){P+=R*(7.2/R.x);n=-P.z;}
       centre=n>356.15?358.4:n>349.?353.9:n>339.35?341.3:n>335.25?337.4:n>330.?333.1:327.;
       if(bakery)centre=n<387.25?381.:n>399.5?405.5:393.5;
       q=vec2(n-centre,P.y-(bakery?2.85:3.67));
      }
      vec3 view=rf;
      float ground=1.-smoothstep(-.15,.25,q.y);
      float road=1.-smoothstep(-.124,-.062,R.y);
      vec3 pavement=mix(vec3(.41,.392,.34),vec3(.166,.163,.157),road);
      view=mix(view,sky*pavement,ground);
      float trunk=1.-smoothstep(.075,.16,abs(q.x+.009*q.y));
      view=mix(view,sky*vec3(.17,.134,.109),trunk*smoothstep(0.,.2,q.y)*(1.-smoothstep(4.,5.,q.y)));
      vec2 rel=(q-vec2(0.,5.3))*vec2(.36,.302);
      float outside=dot(rel,rel);
      if(outside<1.55){
       // The same CC0 leaf sprays as the trees. Two scales of
       // branchwork, in different directions, break up the silhouette.
       vec2 uv=q*.906+vec2(.52,centre*.813);
       float level=max(.5,log2((dist+37.)*.113));
       vec4 a=textureLod(uSprays,vec2(.506,.256)+fract(uv)*.238,level);
       vec4 b=textureLod(uSprays,vec2(.756,.256)+fract(mat2(.69,-.38,.38,.69)*uv)*.238,level);
       float shade=smoothstep(.064,1.32,a.a+b.a*.96);
       float leaf=(.29+.66*shade)*(1.-smoothstep(.32,1.54,outside+.37-.37*shade));
       vec3 green=vec3(.115,.143,.091)+mix(b.rgb,a.rgb,a.a)*.82;
       view=mix(view,sky*green*(.76+.63*shade),leaf);
      }
      if(bakery||terrace)rf=mix(rf,view,gain);
      else{
       vec3 kerb=vW+R*((-81.32-vW.x)/R.x);
       float y=kerb.y-4.92,d=1.55*(fract((kerb.z+341.46)/1.55+.5)-.5);
       float steel=(1.-smoothstep(.057,.093,abs(d)))*smoothstep(-.03,.03,y)*(1.-smoothstep(.977,1.021,y));
       vec3 post=sky*(.29+.37*smoothstep(-.08,.065,d)+.33*(1.-smoothstep(.018,.041,abs(y-.885))));
       rf=mix(rf,mix(view,post,steel),gain);
      }
     }
    }
    if(vProfile>1.5){
     // Recessed shop glazing under the dark metal louvre.
     // The pane over the kitchen is particularly dark by day.
     bool kitchen=vProfile>2.5;
     transmit=mix(.69,kitchen?.146:.203,day);
     F+=.205*day*(1.-F);
     transom*=.49;
     rf*=kitchen?vec3(.218,.284,.356):vec3(.408,.565,.624);
    }else if(vProfile> -1.5){
     float side=step(.995,abs(vP.x));
     transmit=.65-day*(.18+.09*side);
     F+=(.061+.205*side)*day*(1.-F);
     rf*=vec3(.87,1.,.96);
    }else if(vProfile> -2.5){
     transmit=.88;
     transom*=.62;
     F+=.087*day*(1.-F);
     rf*=vec3(.88,1.,.96);
    }else{
     // The transom picks up the skylights in the gap between each
     // pair of roof ribs. The iron canopy shades the entrance below.
     float high=smoothstep(3.62,4.76,vP.y)*day;
     rf+=uAmb*vec3(.184,.225,.279)*high*nv;
     transom*=.85;
    }
   }
   F=mix(F,.31+.69*F,transom);
   rf*=mix(vec3(1.),vec3(.95,1.06,1.11),transom);
   ${/* breath of dust: heavier along the sill and in the corners, streaks where rain ran, smears from hands by the door */''}
   float hand=(vP.y-1.15)*2.2,h=(vP.y-a3.z)/(a3.w-a3.z),ed=min(vP.x-a3.x,a3.y-vP.x);float dt=.016;
   if(dist<66.){
    float smears=.012+.030*exp(-h*9.)+.020*exp(-ed*7.)+.016*smoothstep(.55,.95,vn(vec2(vP.x*9.+sd*40.,vP.y*.5)))*(1.-h)+.022*smoothstep(.62,.9,vn(vP*7.+sd*23.))*exp(-hand*hand);
    dt=mix(smears,dt,smoothstep(35.,66.,dist));
   }
   dt*=(.5+sd)*(1.-smoothstep(25.,70.,dist)*.6);
   float gvis=texture2D(uVis,gUV(vW.xz+N.xz*1.4)).r;vec3 dirt=(uAmb*.42*gvis+uSunC*.30*max(dot(N,uSunD),0.)*a2.z+lampAt(vW.xz+N.xz)*uNight*.25);
   ${/* rain: beads and slow runs on the outside */''}
   if(uWet>.5&&dist<14.&&vProfile!=1.){vec2 c=vP*vec2(38.,26.);vec2 ci=floor(c);float hh=h21(ci+sd*50.);vec2 f=fract(c)-.5-(vec2(h21(ci+3.),h21(ci+5.))-.5)*.5;float b=(1.-smoothstep(0.,.20*hh+.04,length(f*vec2(1.,.8))))*step(.55,hh)*(1.-smoothstep(6.,14.,dist));rf=mix(rf,skyCol(normalize(vec3(rd.x+f.x*2.,f.y*2.5+.2,rd.z)))*.8,b);F=mix(F,.40,b);}
   gA=1.-(1.-F)*(1.-dt)*transmit;outgoingLight=rf*F+dirt*dt;
   ${/* out of reach (or not furnished yet): the room as one tone, the average of what it would show */''}
   float far=max(smoothstep(uRo.y-45.,uRo.y-8.,distance(rm(vI,0).xz,cameraPosition.xz)),1.-a2.w);
   if(far>0.){vec4 L=rm(vI,4),b=rm(vI,5);vec3 rm_=b.rgb*L.rgb*L.w*(.30+.24*h+.10*vn(vP*vec2(1.3,2.1)+sd*60.))*mix(.62,1.15,uNight)+b.rgb*uAmb*.05;outgoingLight+=rm_*(1.-gA)*far;gA=mix(gA,1.,far);}
   }
   }
   #include <opaque_fragment>
   gl_FragColor=vec4(outgoingLight,gA);`,'fog_fragment':'gl_FragColor.rgb/=max(gA,1e-3);\n#include <fog_fragment>\ngl_FragColor.rgb*=gA;'});
  const pane=new THREE.Mesh(g,m);pane.renderOrder=1;pane.userData.x='shopg';pane.frustumCulled=false;pane.raycast=()=>{};scene.add(pane);RO.pane=pane}
 /* The lightest restart shows the same plain panes as before. With nothing
    to furnish, leave no work for the room kit, plans or people in the shops. */
 if(!RO.on){RO.L.length=0;window.ROOMS=RO;return}
 /* --- (1) the rooms: one buffer, one draw; every room gets the pages it needs. 28 bytes a corner: place in millimetres inside the room, where in the pictures, direction, colour, material --- */
 const VB=12000,IB=22000,VD_=42000,ID_=84000,PG=512,NP_=mobile?500:1300,NV=NP_*PG,PI_=1024,NI_=mobile?500:1300;
 // The geometry is a cache of furnished rooms. Nobody reads its old
 // vertex pages on the CPU. Once Three has uploaded a page store, copy
 // each new room from its work arrays straight into the same GL buffer.
 // A COPY_WRITE binding leaves the renderer's vertex array undisturbed.
 // Keep ordinary update ranges on phones and the sources for exports.
 const roomPages=(g,NV)=>{
  const gl=renderer.getContext(),target=gl.COPY_WRITE_BUFFER;
  const make=(name,T)=>{
   const a=new THREE.BufferAttribute(new T(NV*4),4,true);
   a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(name,a);
   if(!LITE&&!LEAN.keep)a.onUpload(()=>{
    const b=uploadBuffer(false);if(!b)return;
    a.page=b;a.clearUpdateRanges();
    const old=a.array;a.array=new T(0);
    LEAN.mb+=old.byteLength/1e6;gone(old)
   });
   return a
  };
  const attrs=[make('position',Int16Array),make('aT',Int16Array),make('aN',Int8Array),make('aC',Uint8Array),make('aE',Uint8Array)];
  return (offset,count,...data)=>{
   if(!count)return;
   let sent=false;
   for(let i=0;i<attrs.length;i++){
    const a=attrs[i],s=data[i];
    if(a.page){
     gl.bindBuffer(target,a.page);sent=true;
     gl.bufferSubData(target,offset*s.BYTES_PER_ELEMENT,s,0,count)
    }else{
     a.array.set(s.subarray(0,count),offset);
     a.addUpdateRange(offset,count);a.needsUpdate=true
    }
   }
   if(sent)gl.bindBuffer(target,null)
  }
 };
 // Keep indices beside their vertex pages. Rotating the camera or
 // furnishing a single shop used to repack every visible room into a
 // second index array, then upload the whole list again. Draw order
 // now lives in a list of offsets. Only new room pages are uploaded.
 const roomIndices=(ia,linear)=>{
  const gl=renderer.getContext();
  const ix=linear?new Uint32Array(ia.count):null;
  if(!linear&&!LITE)ia.onUpload(()=>{
   const page=uploadBuffer(true);
   if(!page)return;
   ia.page=page;ia.clearUpdateRanges();
   const old=ia.array;ia.array=new Uint32Array(0);
   LEAN.mb+=old.byteLength/1e6;gone(old)
  });
  return {
   write(s,src){
    if(!s.n)return;
    // This is the disposable scratch list for one room. It is fully
    // overwritten at the start of every new furnishing operation.
    for(let i=0;i<s.n;i++)src[i]+=s.v;
    if(linear){ix.set(src.subarray(0,s.n),s.i);return}
    if(!ia.page){
     ia.array.set(src.subarray(0,s.n),s.i);
     ia.addUpdateRange(s.i,s.n);ia.needsUpdate=true;
     return
    }
    gl.bindBuffer(gl.COPY_WRITE_BUFFER,ia.page);
    gl.bufferSubData(gl.COPY_WRITE_BUFFER,s.i*4,src,0,s.n);
    gl.bindBuffer(gl.COPY_WRITE_BUFFER,null)
   },
   order(list,order){
    let n=0;order.length=0;
    for(const s of list){
     if(!s.n)continue;
     order.push(s);
     if(linear)ia.array.set(ix.subarray(s.i,s.i+s.n),n);
     n+=s.n
    }
    if(linear&&n){ia.clearUpdateRanges();ia.addUpdateRange(0,n);ia.needsUpdate=true}
    return n
   }
  }
 };
 const g=new THREE.BufferGeometry(),putRoom=roomPages(g,NV);
 const ia=new THREE.BufferAttribute(new Uint32Array(NI_*PI_),1);ia.setUsage(THREE.DynamicDrawUsage);g.setIndex(ia);g.setDrawRange(0,0);g.boundingSphere=new THREE.Sphere(new V3(),1e6);
 const vd='varying vec3 vL,vN;varying vec2 vU;varying vec4 vC;varying vec4 vE;flat varying int vI;varying float vF;',m=new THREE.MeshBasicMaterial({color:0xffffff});m.userData.u={uRm,uRo,uA,uS};
 patch(m,RD+'attribute vec4 aT,aN,aC,aE;uniform vec4 uRo;'+vd,`{vec4 E=floor(aE*255.+.5);vL=position*32.767;vI=int(aT.z*32767.+.5);vec4 a=rm(vI,0),b=rm(vI,1);vU=E.x<15.5?aT.xy:aT.xy*31.99902;vN=aN.xyz;vC=aC;vE=vec4(E.xyz,aN.w);
  transformed=a.xyz+vec3(b.x,0.,b.y)*vL.x+vec3(0.,vL.y,0.)-vec3(b.z,0.,b.w)*vL.z;float d=distance(a.xz,cameraPosition.xz),k=smoothstep(uRo.x-7.,uRo.x-1.,d);vF=E.z<.5?1.:E.z<1.5?1.-k:-k;if(abs(vF)<.002)transformed=vec3(0.,-9e4,0.);}`,
 vd+RD+'uniform highp sampler2DArray uA,uS;'+LMG,{'opaque_fragment':`{
  if(vF<.999){float z=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(vF>0.?z>vF:z>=-vF)discard;} ${/* small things come and go grain by grain, never at a stroke */''}
  vec4 a0=rm(vI,0),a1=rm(vI,1),a2=rm(vI,2),a3=rm(vI,3);vec3 q=vL,cl=cameraPosition-a0.xyz;cl=vec3(dot(cl.xz,a1.xy),cl.y,-dot(cl.xz,a1.zw));
  ${/* only what can be seen through this window is worked out */''}
  {vec2 e=cl.xy+(q.xy-cl.xy)*((-.20-cl.z)/(q.z-cl.z));if(cl.z>-.2||e.x<a3.x-.1||e.x>a3.y+.1||e.y<-.06||e.y>a3.w+.08)discard;}
  vec4 a4=rm(vI,4),a5=rm(vI,5);vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;
  vec3 alb=vC.rgb*vC.rgb;float lay=floor(vE.x+.5),gl=clamp(vE.w,0.,1.);
  if(lay<15.5){vec4 t=texture(uA,vec3(vU,lay));alb*=t.rgb*t.rgb;if(lay<.5&&t.g<.05&&t.g>=t.r&&vU.x>.37&&vU.x<.51&&vU.y>.49&&vU.y<.76&&t.r<.03)discard;}
  else if(lay<99.){vec3 t=texture(uS,vec3(vU,lay-16.)).rgb;alb*=t*t;gl*=.6+.8*t.g;}
  vec3 V=normalize(cl-q);vec3 R=reflect(-V,N);float fr=.04+.55*gl*pow(1.-max(dot(N,V),0.),4.);
  // lamps
  vec3 lc=a4.rgb*mix(vec3(1.),vec3(1.,.93,.82),uNight);float E=0.,S=0.,sh=mix(14.,220.,gl*gl);
  for(int i=6;i<16;i++){vec4 l=rm(vI,i);if(l.w<=0.)break;vec3 d=l.xyz-q;float r2=dot(d,d)+.05,ir=inversesqrt(r2);d*=ir;float c=smoothstep(-.12,.75,d.y);float e=l.w*(.12+.88*c)/(r2+.12);E+=e*max(dot(N,d)*.92+.08,0.);S+=e*pow(max(dot(R,d),0.),sh)*(sh+8.)*.040;}
  ${/* corners hold less light */''}
  float cr=min(min(q.x+a0.w*.5,a0.w*.5-q.x),min(a2.y-q.z,min(q.y,a2.x-q.y)));float ao=vC.a*(1.-.34*exp(-max(cr,0.)*4.5));
  ${/* the sky through the window: strong at the glass, gone a few metres in */''}
  vec2 wc=clamp(q.xy,a3.xz,a3.yw);vec3 wd=vec3(mix(wc,vec2((a3.x+a3.y)*.5,(a3.z+a3.w)*.5),.45)-q.xy,-q.z-.15);float w2=dot(wd,wd);vec3 wn=wd*inversesqrt(w2);float A=min((a3.y-a3.x)*(a3.w-a3.z),18.);
  float gvis=texture2D(uVis,gUV(a0.xz+a1.zw*2.)).r;float day=A*max(-wn.z,.05)*(max(dot(N,wn),0.)*.85+.15)/(3.1416*w2+A*.9);
  vec3 lit=lc*a4.w*(E+.0)*ao+a5.rgb*lc*a4.w*(.42+.06*N.y)*ao+uAmb*day*.55*gvis*ao*(1.-uNight*.9);
  ${/* the sun, when it reaches in: the shape of the window falls on the floor */''}
  if(a2.z>.01){vec3 s=vec3(dot(uSunD.xz,a1.xy),uSunD.y,-dot(uSunD.xz,a1.zw));if(s.z<-.03){float t=(q.z+.2)/-s.z;vec2 p=q.xy+s.xy*t;float aw=a5.w>.1?step(p.y+s.y/-s.z*a5.w,a3.w):1.;vec2 b=vec2(.015+t*.004);float k=smoothstep(a3.x-b.x,a3.x+b.x,p.x)*smoothstep(a3.y+b.x,a3.y-b.x,p.x)*smoothstep(a3.z-b.x,a3.z+b.x,p.y)*smoothstep(a3.w+b.x,a3.w-b.x,p.y);k*=smoothstep(.03,.045+t*.004,abs(fract((p.x-a3.x)/1.75+.5)-.5)*1.75);lit+=uSunC*.34*max(dot(N,s),0.)*k*aw*a2.z*mix(ao,1.,.5);lit+=uSunC*.010*a2.z*a5.rgb*ao*exp(-q.z*.18);}}
  vec3 col=alb*lit*mix(1.,.86,uNight)+(lc*a4.w*S+uAmb*day*.35*pow(max(dot(R,wn),0.),6.)*(1.-uNight*.9))*fr*ao+a5.rgb*lc*a4.w*fr*gl*.35*ao;
  col+=alb*vE.y/255.*vec3(1.,.97,.92)*mix(1.9,1.35,uNight);
  outgoingLight=col*mix(.80,1.02,uNight)*mix(1.,.72,uWet*(1.-uNight));}
 #include <opaque_fragment>`});
 const mesh=new THREE.Mesh(g,m);mesh.renderOrder=-9;mesh.frustumCulled=false;mesh.raycast=()=>{};mesh.userData.x='room';scene.add(mesh);RO.mesh=mesh;
 const linearRooms=LEAN.keep||CUT.off||Q.has('linearrooms');
 const roomsInOrder=CUT.windows(mesh,2*N,!linearRooms),indices=roomIndices(ia,linearRooms);
 /* --- the pen: every part is written through here, in metres: x across to the viewer's right, h up, z into the shop --- */
 const SV=VD_+VB,SP=new Int16Array(SV*4),ST_=new Int16Array(SV*4),SN=new Int8Array(SV*4),SC=new Uint8Array(SV*4),SE=new Uint8Array(SV*4),SI=new Uint32Array(ID_+IB);
 const B={nv:0,ni:0,room:0,x:0,y:0,z:0,c:1,s:0,lay:255,r:255,g:255,b:255,gl:40,em:0,fl:0,rep:1,R:[0,0,1,1],over:0,cap:VD_,capI:ID_};RO.B=B;B.SE=SE;
 const sq=v=>Math.round(Math.sqrt(clamp(v,0,1))*255),KQ=new Map();
 B.start=(i,cap,capI)=>{B.nv=B.ni=0;B.room=i;B.cap=cap;B.capI=capI;B.x=B.y=B.z=0;B.c=1;B.s=0;B.fl=0;B.em=0;B.over=0};
 // material: layer (0 to 15 pictures, 16 up surfaces that repeat, 255 plain), colour, polish 0 to 1, glow 0 to 1
 B.m=(lay,col='#ffffff',gl=.25,em=0)=>{let c=KQ.get(col);if(!c){const k=K(col);KQ.set(col,c=[sq(k.r),sq(k.g),sq(k.b)])}B.lay=lay;B.r=c[0];B.g=c[1];B.b=c[2];B.gl=Math.round(gl*127);B.em=Math.round(em*255);if(lay>15&&lay<255)B.rep=RO.rep[lay-16]||1;return B};
 B.rect=r=>{B.R=r;return B};
 B.at=(x,z,a,f,y=0)=>{const o=[B.x,B.y,B.z,B.c,B.s],c=Math.cos(a),s=Math.sin(a);B.x=o[0]+x*o[3]-z*o[4];B.z=o[2]+x*o[4]+z*o[3];B.y=o[1]+y;B.c=o[3]*c-o[4]*s;B.s=o[4]*c+o[3]*s;f();[B.x,B.y,B.z,B.c,B.s]=o};
 B.wx=(x,z)=>[B.x+x*B.c-z*B.s,B.z+x*B.s+z*B.c];
 const v=(x,h,z,nx,nh,nz,u,w,ao)=>{const i=B.nv++,o=i*4;SP[o]=(B.x+x*B.c-z*B.s)*1000;SP[o+1]=(B.y+h)*1000;SP[o+2]=(B.z+x*B.s+z*B.c)*1000;const sc=B.lay<16?32767:1024;ST_[o]=u*sc;ST_[o+1]=w*sc;ST_[o+2]=B.room;SN[o]=(nx*B.c-nz*B.s)*127;SN[o+1]=nh*127;SN[o+2]=(nx*B.s+nz*B.c)*127;SN[o+3]=B.gl;SC[o]=B.r;SC[o+1]=B.g;SC[o+2]=B.b;SC[o+3]=ao*255;SE[o]=B.lay;SE[o+1]=B.em;SE[o+2]=B.fl;return i};B.v=v;
 const room_=(a,b)=>{if(B.nv+a>B.cap||B.ni+b>B.capI){B.over++;return false}return true};B.fits=room_;
 // a flat four-cornered piece, corners round the edge; textured by metres (surfaces) or by the chosen picture
 B.quad=(p,nx,nh,nz,uv,a0=1,a1=a0,a2=a1,a3=a0)=>{if(!room_(4,6))return;const[a,b,c,d]=p,A=[a0,a1,a2,a3];let U=uv;if(!U){if(B.lay>15&&B.lay<255){const f=1/B.rep;U=p.map(q=>Math.abs(nh)>.6?[(B.x+q[0]*B.c-q[2]*B.s)*f,(B.z+q[0]*B.s+q[2]*B.c)*f]:Math.abs(nx)>Math.abs(nz)?[q[2]*f,q[1]*f]:[q[0]*f,q[1]*f])}else{const R=B.R;U=[[R[0],R[1]],[R[2],R[1]],[R[2],R[3]],[R[0],R[3]]]}}
  const i=B.nv;for(let k=0;k<4;k++)v(p[k][0],p[k][1],p[k][2],nx,nh,nz,U[k][0],U[k][1],A[k]);const e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e2=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],t=(e1[1]*e2[2]-e1[2]*e2[1])*nx+(e1[2]*e2[0]-e1[0]*e2[2])*nh+(e1[0]*e2[1]-e1[1]*e2[0])*nz;
  const o=t<0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(const k of o)SI[B.ni++]=i+k};
 // a box; f lists the sides that can be seen: f front (towards the street), k back, l left, r right, t top, u under
 B.box=(x0,x1,h0,h1,z0,z1,f='flrt',ao=h0+B.y<.12?.55:.9)=>{const t=1;
  if(f.includes('f'))B.quad([[x0,h0,z0],[x1,h0,z0],[x1,h1,z0],[x0,h1,z0]],0,0,-1,null,ao,ao,t,t);if(f.includes('k'))B.quad([[x1,h0,z1],[x0,h0,z1],[x0,h1,z1],[x1,h1,z1]],0,0,1,null,ao,ao,t,t);
  if(f.includes('l'))B.quad([[x0,h0,z1],[x0,h0,z0],[x0,h1,z0],[x0,h1,z1]],-1,0,0,null,ao,ao,t,t);if(f.includes('r'))B.quad([[x1,h0,z0],[x1,h0,z1],[x1,h1,z1],[x1,h1,z0]],1,0,0,null,ao,ao,t,t);
  if(f.includes('t'))B.quad([[x0,h1,z0],[x1,h1,z0],[x1,h1,z1],[x0,h1,z1]],0,1,0,null,t);if(f.includes('u'))B.quad([[x0,h0,z0],[x1,h0,z0],[x1,h0,z1],[x0,h0,z1]],0,-1,0,null,.7)};
 // turned shapes: P is [radius, height] from the bottom up. uvf: 'wrap' the picture round it, 'face' lay it on the side towards the street
 B.turn=(x,z,P,n=8,uvf='',hs=1)=>{const m_=P.length;if(!room_((n+1)*m_,n*(m_-1)*6))return;const i0=B.nv,R=B.R,H0=P[0][1],H1=P[m_-1][1];let rm_=0;for(const p of P)rm_=Math.max(rm_,p[0]);
  for(let j=0;j<m_;j++){const a=P[Math.max(0,j-1)],b=P[Math.min(m_-1,j+1)],dr=b[0]-a[0],dh=(b[1]-a[1])||1e-4,l=Math.hypot(dr,dh),nr=dh/l,nh=-dr/l;for(let k=0;k<=n;k++){const t=k/n*6.2832-1.5708,c=Math.cos(t),s=Math.sin(t),w=(P[j][1]-H0)/(H1-H0||1),u=uvf==='face'?(P[j][0]*c/rm_*.5+.5):k/n;v(x+c*P[j][0],P[j][1]*hs,z+s*P[j][0],c*nr,nh,s*nr,R[0]+(R[2]-R[0])*u,R[1]+(R[3]-R[1])*w,1)}}
  for(let j=0;j<m_-1;j++)for(let k=0;k<n;k++){const a=i0+j*(n+1)+k,b=a+1,c=a+n+1,d=c+1;SI[B.ni++]=a;SI[B.ni++]=b;SI[B.ni++]=d;SI[B.ni++]=a;SI[B.ni++]=d;SI[B.ni++]=c}};
 B.tri=(a,b,c)=>{SI[B.ni++]=a;SI[B.ni++]=b;SI[B.ni++]=c};
 B.disc=(x,h,z,r,n=10,up=1)=>{if(!room_(n+1,n*3))return;const i0=v(x,h,z,0,up,0,.5,.5,1),R=B.R;for(let k=0;k<n;k++){const t=k/n*6.2832;v(x+Math.cos(t)*r,h,z+Math.sin(t)*r,0,up,0,R[0]+(R[2]-R[0])*(.5+.5*Math.cos(t)),R[1]+(R[3]-R[1])*(.5+.5*Math.sin(t)),1)}for(let k=0;k<n;k++){const a=i0+1+k,b=i0+1+(k+1)%n;SI[B.ni++]=i0;if(up>0){SI[B.ni++]=b;SI[B.ni++]=a}else{SI[B.ni++]=a;SI[B.ni++]=b}}};
 // a rod between two points
 B.rod=(a,b,r,n=5)=>{if(!room_(n*2+2,n*6))return;const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)||1,w=d.map(q=>q/l),t=Math.abs(w[1])<.9?[0,1,0]:[1,0,0],p=[w[1]*t[2]-w[2]*t[1],w[2]*t[0]-w[0]*t[2],w[0]*t[1]-w[1]*t[0]],pl=Math.hypot(...p),P=p.map(q=>q/pl),q=[w[1]*P[2]-w[2]*P[1],w[2]*P[0]-w[0]*P[2],w[0]*P[1]-w[1]*P[0]],i0=B.nv;
  for(let k=0;k<=n;k++){const c=Math.cos(k/n*6.2832),s=Math.sin(k/n*6.2832),e=[0,1,2].map(j=>P[j]*c+q[j]*s);v(a[0]+e[0]*r,a[1]+e[1]*r,a[2]+e[2]*r,...e,.5,.5,1);v(b[0]+e[0]*r,b[1]+e[1]*r,b[2]+e[2]*r,...e,.5,.5,1)}for(let k=0;k<n;k++){const o=i0+k*2;SI[B.ni++]=o;SI[B.ni++]=o+1;SI[B.ni++]=o+3;SI[B.ni++]=o;SI[B.ni++]=o+3;SI[B.ni++]=o+2}};
 // rings of points joined into a skin: bodies, garments, shoes. Each ring: [height or z, centre x, centre z, half width, half depth]
 B.skin=(rings,n,f)=>{const m_=rings.length;if(!room_((n+1)*m_,n*(m_-1)*6))return;const i0=B.nv,Pp=[];for(let j=0;j<m_;j++)for(let k=0;k<=n;k++)Pp.push(f(rings[j],k/n*6.2832,j));
  for(let j=0;j<m_;j++)for(let k=0;k<=n;k++){const A=Pp[j*(n+1)+(k===0?n-1:k-1)],C_=Pp[j*(n+1)+(k===n?1:k+1)],D_=Pp[Math.max(0,j-1)*(n+1)+k],E=Pp[Math.min(m_-1,j+1)*(n+1)+k],a=[C_[0]-A[0],C_[1]-A[1],C_[2]-A[2]],b=[E[0]-D_[0],E[1]-D_[1],E[2]-D_[2]],x=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],l=Math.hypot(...x)||1,p=Pp[j*(n+1)+k],r=rings[j],o=(p[0]-r[1])*x[0]+(p[2]-r[2])*x[2]<0?-1:1;v(p[0],p[1],p[2],x[0]/l*o,x[1]/l*o,x[2]/l*o,.5,.5,1)}
  for(let j=0;j<m_-1;j++)for(let k=0;k<n;k++){const a=i0+j*(n+1)+k,b=a+1,c=a+n+1,d=c+1;SI[B.ni++]=a;SI[B.ni++]=b;SI[B.ni++]=d;SI[B.ni++]=a;SI[B.ni++]=d;SI[B.ni++]=c}};
 // a scanned model. col tints it; glow lights the parts marked as bulbs
 B.mdl=(k,x,h,z,a=0,sc=1,col='#ffffff',gl=.3,glow=0,sy=1)=>{const M_=RO.M[k];if(!M_||!room_(M_.n,M_.ix.length))return;B.m(0,col,gl);const c=Math.cos(a),s=Math.sin(a),i0=B.nv,P=M_.p,Nn=M_.nn,T=M_.t,bx=B.lay;for(let i=0;i<M_.n;i++){const X=P[i*3]*sc,Y=P[i*3+1]*sc*sy,Z=-P[i*3+2]*sc,nx=Nn[i*3]/127,nz=-Nn[i*3+2]/127;if(M_.f&&M_.f[i]){B.lay=255;B.em=glow*255}v(x+X*c-Z*s,h+Y,z+X*s+Z*c,nx*c-nz*s,Nn[i*3+1]/127,nx*s+nz*c,T[i*2],T[i*2+1],.75+.25*Math.min(1,(h+Y+B.y)*2));B.lay=bx;B.em=0}const ix=M_.ix;for(let i=0;i<ix.length;i+=3){SI[B.ni++]=i0+ix[i];SI[B.ni++]=i0+ix[i+1];SI[B.ni++]=i0+ix[i+2]}};
 /* --- slots --- */
 const SL=[],PV=new Uint8Array(NP_),PI2=new Uint8Array(NI_),find=(P,n)=>{let c=0;for(let i=0;i<P.length;i++){c=P[i]?0:c+1;if(c===n){const a=i-n+1;P.fill(1,a,i+1);return a}}return-1};
 const build=(r,k)=>{B.start(r.i,k?VD_:VB,k?ID_:IB);if(!r.plan)RO.plan(r);RO.furnish(r,k);const n=B.nv,nv=Math.ceil(n/PG),ni=Math.ceil(B.ni/PI_);let a=-1,c=-1;for(let t=0;t<40;t++){if(a<0)a=find(PV,nv);if(c<0)c=find(PI2,ni);if(a>=0&&c>=0)break;let w=null;for(const s of SL)if(s.r!==r&&(!w||s.r.d>w.r.d))w=s;if(!w||w.r.d<=r.d){if(a>=0)PV.fill(0,a,a+nv);if(c>=0)PI2.fill(0,c,c+ni);return false}drop(w)}if(a<0||c<0)return false;
  const best={v:a*PG,i:c*PI_,k,r,n:B.ni,pv:nv,pi:ni},o=best.v*4;putRoom(o,n*4,SP,ST_,SN,SC,SE);
  best.detail=!!k;best.protrudes=false;
  for(let i=2;i<n*4;i+=4){if(SE[i]!==1)best.detail=false;if(SP[i]<-200)best.protrudes=true}
  indices.write(best,SI);SL.push(best);r.sl[k]=best;if(B.over){RO.over=(RO.over||0)+1;if(RO.over<=128)(RO.ov??=[]).push([r.s.nm,k,B.over])}r.tri=r.tri||[0,0,0,0];r.tri[k]=B.ni/3;r.tri[k+2]=n;dirty=true;return true};
 const drop=s=>{s.r.sl[s.k]=null;if(!s.k){DT[(s.r.i*TW+2)*4+3]=0;row(s.r.i)}PV.fill(0,s.v/PG,s.v/PG+s.pv);PI2.fill(0,s.i/PI_,s.i/PI_+s.pi);SL.splice(SL.indexOf(s),1);s.r=null;s.n=0;dirty=true};let dirty=false;
 for(const r of RO.L){r.sl=[null,null];r.d=1e9;r.up=0}
 /* --- each frame: who is near, build at most one room, redo the draw list when it changes --- */
 let lx=null,lz=0,fr=0,su=9;const sig=[];
 /* fill: still behind the film, so as many as fit, there at once. True while more are wanted */
 RO.tick=fill=>{if(!RO.ready||!RO.on)return false;const cx=cam.position.x,cz=cam.position.z,cy=cam.position.y,cut=lx!==null&&(cx-lx)**2+(cz-lz)**2>400;lx=cx;lz=cz;fr++;if(OCC.bare?.(cam.position))return false;/* nobody in the ground sees into a shop */
  // the sun reaches a front only if nothing stands in its way; looked at again as the sun moves
  const S_=U.uSunD.value,sk=S_.x*3+S_.y*7+S_.z*5;if(Math.abs(sk-su)>.012){su=sk;for(const r of RO.L)r.su=0}
  let bn=null,bd=null,nb=1e9,nd=1e9,vis=0;const t0=performance.now();
  for(const r of RO.L){const dx=cx-r.x,dn=-cz-r.n,f=dx*r.ox+dn*r.on,d=hyp3(dx,dn,(cy-r.y)*.6);r.d=d;const see=f>-.3;r.see=see;if(d<RO.FAR&&see){if(!r.sl[0]&&d<nb){nb=d;bn=r}if(d<RO.NEAR&&!r.sl[1]&&d<nd){nd=d;bd=r}
    if(!r.su&&d<120){r.su=1;let k=0;const h=S_.y,l=Math.hypot(S_.x,S_.z),fc=S_.x*r.ox-S_.z*r.on;if(fc>.03&&h>.02){k=1;for(let t=1.5;t<140;t*=1.25){const X=r.x+r.ox*.4+S_.x/l*t,Y=r.n+r.on*.4-S_.z/l*t,Z=r.y+1.4+h/l*t;if(Z>r.y+75)break;if(bldTop(X,Y)>Z){k=0;break}}}DT[(r.i*TW+2)*4+2]=k;row(r.i)}}
   if(r.sl[0]&&(d>RO.FAR+25))drop(r.sl[0]);if(r.sl[1]&&(d>RO.NEAR+6))drop(r.sl[1])}
  const big=fill||cut||Q.has('shot');let k=0,more=false;while(k++<(big?400:1)){const r=bd||bn;if(!r)break;if(!build(r,bd?1:0))break;if(!big||performance.now()-t0>(Q.has('shot')?4000:22)){more=true;break}bn=bd=null;nb=nd=1e9;for(const q of RO.L){if(!q.see||q.d>=RO.FAR)continue;if(!q.sl[0]&&q.d<nb){nb=q.d;bn=q}if(q.d<RO.NEAR&&!q.sl[1]&&q.d<nd){nd=q.d;bd=q}}}
  // a new room eases in behind its glass
  for(const s of SL)if(!s.k){const o=(s.r.i*TW+2)*4+3;if(DT[o]<1){DT[o]=big?1:Math.min(1,DT[o]+.05);row(s.r.i)}}
  // rooms whose front faces away show nothing: they are left out of the draw list
  let h=0;for(const s of SL)if(s.r&&s.r.see)h=(h*31+s.r.i*2+s.k+7)|0;if(h!==sig[0])dirty=true;sig[0]=h;
  if(dirty){dirty=false;const L=SL.filter(s=>s.r&&s.r.see).sort((a,b)=>a.r.d-b.r.d);const o=indices.order(L,roomsInOrder);g.setDrawRange(0,o);RO.tris=o/3;RO.n=[L.filter(s=>!s.k).length,L.filter(s=>s.k).length]}
  const e=performance.now()-t0;RO.ms=Math.max((RO.ms||0)*.98,e);return more};
 window.ROOMS=RO;
})();
