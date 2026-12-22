/* ---------- people: Rocketbox avatars on motion-captured skeletons. One bone texture holds every pose of every body, so any person can do anything ---------- */
await tick('Bringing in the crowd…');
const PD=window.WPPL,AV=[],CLIP={},PB={KB:[3,4,5,9,13,16,20]};window.WPPL=PD.av;
{const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,NB=22,BN=52,PAR=PD.par,nA=PD.av.length;
 let F=0;for(const g in PD.an){CLIP[g]={};for(const[k,f0,n,dur,st]of PD.an[g].c){CLIP[g][k]={k,f0,n,dur,st};F=Math.max(F,f0+n)}}
 const mul=(o,a,b,c,d,e,f,g,h,i)=>{o[i]=a*h+d*e+b*g-c*f;o[i+1]=b*h+d*f+c*e-a*g;o[i+2]=c*h+d*g+a*f-b*e;o[i+3]=d*h-a*e-b*f-c*g};
 /* poses: turn the shared skeleton into skinning rotations and joint positions for each body */
 const COL=8,W=BN*2*COL,H=Math.ceil(nA/COL)*(F+1),TB_=new Uint16Array(W*H*4),hf=THREE.DataUtils.toHalfFloat;
 for(const g in PD.an){const A=PD.an[g];A.Q=new Int16Array(b64(A.q));A.H=new Int16Array(b64(A.h));A.F=new Int16Array(b64(A.f));A.W=new Float32Array(F*BN*4);
  A.c.forEach(([k,f0,n],ci)=>{for(let f=f0;f<f0+n;f++)for(let b=0;b<BN;b++){const o=(f*BN+b)*4;if(b<NB){const q=(f*NB+b)*4;A.W[o]=A.Q[q+1]/32767;A.W[o+1]=A.Q[q+2]/32767;A.W[o+2]=A.Q[q+3]/32767;A.W[o+3]=A.Q[q]/32767}else{const p=(f*BN+PAR[b])*4,q=(ci*30+b-NB)*4,w=A.W;mul(w,w[p],w[p+1],w[p+2],w[p+3],A.F[q+1]/32767,A.F[q+2]/32767,A.F[q+3]/32767,A.F[q]/32767,o)}}})}
 PD.av.forEach((a,ai)=>{const A=PD.an[a.g],B=new Float32Array(b64(a.b)),Hd=new Float32Array(b64(a.h)),Y=new Int16Array(b64(a.y)),sc=Hd[1]/A.hip,S=new Float32Array(BN*4),P=new Float32Array(BN*3),K=PB.KB,bp=new Float32Array(F*K.length*7),X=(ai%COL)*BN*2,Y0=(ai/COL|0)*(F+1);
  for(let f=0;f<F;f++){const gy_=Y[f]/1e4;for(let b=0;b<BN;b++){const o=(f*BN+b)*4,w=A.W;mul(S,w[o],w[o+1],w[o+2],w[o+3],-B[b*4+1],-B[b*4+2],-B[b*4+3],B[b*4],b*4);
    if(!b){P[0]=A.H[f*3]/1e4*sc;P[1]=A.H[f*3+1]/1e4*sc-gy_;P[2]=A.H[f*3+2]/1e4*sc}else{const p=PAR[b],x=Hd[b*3]-Hd[p*3],y=Hd[b*3+1]-Hd[p*3+1],z=Hd[b*3+2]-Hd[p*3+2],qx=S[p*4],qy=S[p*4+1],qz=S[p*4+2],qw=S[p*4+3],tx=2*(qy*z-qz*y),ty=2*(qz*x-qx*z),tz=2*(qx*y-qy*x);P[b*3]=P[p*3]+x+qw*tx+qy*tz-qz*ty;P[b*3+1]=P[p*3+1]+y+qw*ty+qz*tx-qx*tz;P[b*3+2]=P[p*3+2]+z+qw*tz+qx*ty-qy*tx}
    const t=((Y0+f)*W+X+b*2)*4;for(let q=0;q<4;q++)TB_[t+q]=hf(S[b*4+q]);TB_[t+4]=hf(P[b*3]);TB_[t+5]=hf(P[b*3+1]-.9);TB_[t+6]=hf(P[b*3+2])}
   K.forEach((b,j)=>{const o=(f*K.length+j)*7;for(let q=0;q<4;q++)bp[o+q]=S[b*4+q];for(let q=0;q<3;q++)bp[o+4+q]=P[b*3+q]})}
  for(let b=0;b<BN;b++){const t=((Y0+F)*W+X+b*2)*4;for(let q=0;q<3;q++)TB_[t+q]=hf(Hd[b*3+q])}
  const C=CLIP[a.g];AV.push({n:a.n,g:a.g,bp,hd:Hd,sc,F,cl:C,stride:C.w1.st*sc,dur:C.w1.dur,M:[],ct:[0,0]})});
 const tB=new THREE.DataTexture(TB_,W,H,THREE.RGBAFormat,THREE.HalfFloatType);tB.needsUpdate=true;for(const g in PD.an)delete PD.an[g].W;
 /* pictures: colour, fine normals, and which texels are skin or dyeable cloth */
 const mk=mobile?.5:1,I3=await Promise.all(PD.av.map(a=>Promise.all([a.tex,a.nrm,a.msk].map(loadImg)))),CW=mobile?96:192,CH=mobile?64:128,GX=6,GY=Math.ceil(nA/6),[fc_,fg]=canv(CW*GX,CH*GY),[fm_,fh]=canv(CW*GX/2,CH*GY/2);fg.clearRect(0,0,fc_.width,fc_.height);
 I3.forEach(([a,,m],i)=>{fg.drawImage(a,i%GX*CW,(i/GX|0)*CH,CW,CH);fh.drawImage(m,i%GX*CW/2,(i/GX|0)*CH/2,CW/2,CH/2)});
 const ct_=(c,s)=>{const t=new THREE.Texture(c);if(s)t.colorSpace=THREE.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true;return t},FC=ct_(fc_,1),FM=ct_(fm_);FC.anisotropy=2;
 const px=(im,w,h)=>{const[c,g]=canv(w,h);g.setTransform(1,0,0,-1,0,h);g.drawImage(im,0,0,w,h);return g.getImageData(0,0,w,h).data};
 I3.forEach(([a,n,m],i)=>{let im=a;if(mobile){const[c,g]=canv(576,384);g.clearRect(0,0,576,384);g.drawImage(a,0,0,576,384);im=c}const t=new THREE.Texture(im);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;AV[i].map=t;const w=576*mk,h=384*mk,N=px(n,w,h),K=px(m,w,h),d=new Uint8Array(w*h*4);for(let q=0;q<d.length;q+=4){d[q]=N[q];d[q+1]=N[q+1];d[q+2]=K[q];d[q+3]=K[q+1]}const u=new THREE.DataTexture(d,w,h);u.generateMipmaps=true;u.minFilter=THREE.LinearMipmapLinearFilter;u.magFilter=THREE.LinearFilter;u.anisotropy=4;u.needsUpdate=true;AV[i].nm=u;
  // how bright this person's own top, trousers and hair are, so that dyeing them lands on the chosen colour
  const D_=px(a,144,96),Q_=px(m,144,96),lin=v=>Math.pow(v/255,2.2),A_=[[],[],[]];for(let y=0;y<96;y++)for(let x=0;x<144;x++){const o=(y*144+x)*4;if(Q_[o+1]<200)continue;A_[x<96?0:2].push(lin(D_[o])*.3+lin(D_[o+1])*.6+lin(D_[o+2])*.1)}AV[i].lh=A_[2].sort((p,q)=>p-q)[A_[2].length>>1]||.05});
 /* prints for match days: names and numbers, crests, and the words on the back of a vest */
 const[pc,pg]=canv(1024,1024);{pg.clearRect(0,0,1024,1024);pg.textAlign='center';pg.fillStyle='#fff';const NM=[['SAKA','7'],['RICE','41'],['ØDEGAARD','8'],['SALIBA','2'],['PALMER','10'],['JAMES','24'],['CAICEDO','25'],['ENZO','8']];NM.forEach(([a,b],i)=>{const x=i%4*256+128,y=(i>>2)*256;pg.font='700 38px Arial Narrow, Arial, sans-serif';pg.fillText(a,x,y+44,220);pg.font='800 178px Arial Narrow, Arial, sans-serif';pg.fillText(b,x,y+204,210)});
  pg.font='800 44px Arial, sans-serif';pg.fillText('STEWARD',128,512+100,230);pg.fillText('SAFETY',256+128,512+80,230);pg.fillText('TEAM',256+128,512+130,230);
  // front: crest, maker's mark, shirt sponsor
  for(const k of[0,1]){const x=512+k*256;pg.beginPath();if(k){pg.arc(x+176,512+66,25,0,7)}else{pg.moveTo(x+152,512+42);pg.lineTo(x+200,512+42);pg.lineTo(x+198,512+80);pg.quadraticCurveTo(x+176,512+106,x+154,512+80);pg.closePath()}pg.lineWidth=5;pg.strokeStyle='#fff';pg.stroke();pg.beginPath();if(k)pg.arc(x+176,512+66,9,0,7);else pg.rect(x+162,512+62,28,8);pg.fill();
   if(k){pg.lineWidth=7;pg.beginPath();pg.moveTo(x+62,512+66);pg.quadraticCurveTo(x+70,512+86,x+102,512+56);pg.stroke()}else for(let i=0;i<3;i++){pg.beginPath();pg.moveTo(x+64+i*13,512+82);pg.lineTo(x+74+i*13,512+82);pg.lineTo(x+66+i*13,512+66-i*7);pg.lineTo(x+60+i*13,512+70-i*7);pg.fill()}
   if(!k){pg.font='600 46px Georgia, serif';pg.fillText('Emirates',x+128,512+158,200);pg.font='800 27px Arial, sans-serif';pg.fillText('FLY BETTER',x+128,512+192,200)}}}
 const PR=ct_(pc);PR.anisotropy=4;
 /* shaders */
 const VD=`attribute vec4 aI,aT,aB;varying vec4 vT,vB,vR;varying vec3 vPw;varying float vC,vA;uniform highp sampler2D tB;
void bone(int b,int a,int fa,int fb,float fr,vec3 v,vec3 n,float w,inout vec3 P,inout vec3 N){ivec2 o=ivec2((a%${COL})*${BN*2}+b*2,(a/${COL})*${F+1});vec4 q=texelFetch(tB,o+ivec2(0,fa),0),r=texelFetch(tB,o+ivec2(0,fb),0);vec3 p=mix(texelFetch(tB,o+ivec2(1,fa),0).xyz,texelFetch(tB,o+ivec2(1,fb),0).xyz,fr);q=normalize(mix(q,dot(q,r)<0.?-r:r,fr));vec3 h=texelFetch(tB,o+ivec2(0,${F}),0).xyz;
 v-=h;vec3 t=2.*cross(q.xyz,v);v+=q.w*t+cross(q.xyz,t);t=2.*cross(q.xyz,n);n+=q.w*t+cross(q.xyz,t);if(b==4||b==5){float A=b==5?aI.z:aI.z*.4,c=cos(A),s=sin(A);v=vec3(v.x*c+v.z*s,v.y,v.z*c-v.x*s);n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s);}
 P+=w*(v+p+vec3(0.,.9,0.));N+=w*n;}
`,BODYV=`vT=aT;vB=aB;vR=vec4(rp,rn.x);vA=aI.w;int fa=int(aI.x),av=int(aI.w+.5);float fr=fract(aI.x);{float k=smoothstep(.95,1.12,rp.y)*smoothstep(1.5,1.32,rp.y)*step(abs(rp.z),.19)*step(.5,vC)*step(vC,1.5);rp+=rn*k*(fract(aB.w*13.7)-.42)*.030;}vec3 PP=vec3(0.),NN=vec3(0.);`;
 const vsN=u=>s=>{Object.assign(s.uniforms,U,u);s.vertexShader='attribute vec4 skI,skW;attribute float aC;\n'+VD+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
vec3 rp=position,rn=normal;vC=aC;${BODYV}for(int i=0;i<4;i++)if(skW[i]>.02)bone(int(skI[i]+.5),av,fa,int(aI.y),fr,rp,rn,skW[i],PP,NN);PP/=dot(skW,step(vec4(.0201),skW));`).replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(NN);').replace('#include <begin_vertex>','vec3 transformed=PP;vPw=(instanceMatrix*vec4(PP,1.)).xyz;')};
 const vsF=u=>s=>{Object.assign(s.uniforms,U,u);s.vertexShader='uniform highp sampler2D tF;\n'+VD+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
vec4 f0=texelFetch(tF,ivec2(gl_VertexID*2,int(aI.w+.5)),0),f1=texelFetch(tF,ivec2(gl_VertexID*2+1,int(aI.w+.5)),0);vec3 rp=f0.xyz;int fb=int(f0.w);vC=float(fb%8);vec3 rn=vec3(f1.z,1.-abs(f1.z)-abs(f1.w),f1.w);if(rn.y<0.)rn.xz=(1.-abs(rn.zx))*sign(rn.xz);rn=normalize(rn);${BODYV}if(fr>.5)fa=int(aI.y);bone(fb/8,av,fa,fa,0.,rp,rn,1.,PP,NN);
 #ifdef USE_MAP
 {vec4 u_=texelFetch(tF,ivec2(gl_VertexID*2+1,int(aI.w+.5)),0);float a_=floor(aI.w+.5);vMapUv=vec2((mod(a_,${GX}.)+clamp(u_.x,.01,.99))/${GX}.,1.-(floor(a_/${GX}.)+1.-clamp(u_.y,.015,.985))/${GY}.);}
 #endif`).replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(NN);').replace('#include <begin_vertex>','vec3 transformed=PP;vPw=(instanceMatrix*vec4(PP,1.)).xyz;')};
 const FD=near=>`varying vec4 vT,vB,vR;varying vec3 vPw;varying float vC,vA;uniform sampler2D tM,tPr;uniform vec4 uLm[${nA}];float gSk,gHr,gCl,gEy;\n`+LMG,
 COLR=near=>`#include <color_fragment>
 {vec4 nm=texture2D(tM,vMapUv);vec2 k_=${near?'nm.ba':'nm.rg'};gSk=smoothstep(.3,.7,k_.x);float rec=smoothstep(.3,.75,k_.y),hd=step(2.5,vC);gHr=hd*rec*(1.-gSk);gCl=(1.-hd)*(1.-gSk);gEy=step(2.5,vC)*step(vC,3.5)*(1.-gSk)*(1.-gHr)*step(vMapUv.y,.185)*step(vMapUv.x,.79);vec4 Lm=uLm[int(vA+.5)];
 vec3 c=diffuseColor.rgb;float l=dot(c,vec3(.3,.6,.1)),md0=floor(vT.w+.001),kt=step(4.5,md0),md=md0-kt*3.,top=step(.5,vC)*step(vC,1.5),bot=step(1.5,vC)*step(vC,2.5);
 float lt=(l+.012)/(Lm.x+.012),lb=(l+.012)/(Lm.y+.012);
 if(md>.5){vec3 t=vT.rgb;float w=rec*top;vec4 r=vR;
  if(md>1.5&&md<3.5){// a football shirt: body, sleeves, collar, side panel, print
   float sl=smoothstep(.185,.20,abs(r.z)),bk=step(r.w,0.);vec3 b2=md<2.5?vec3(.80,.80,.78):vec3(.86,.86,.84);t=mix(t,b2,md<2.5?sl:0.);t=mix(t,b2,smoothstep(.008,.004,abs(abs(r.z)-.178))*(1.-sl)*.8);w=max(w,top*(1.-gSk)*step(${'1.02'},r.y));
   ${near?`vec2 q=vec2(bk>.5?r.z:-r.z,r.y-${'1.17'})/.34,gx_=dFdx(vR.zy)*vec2(.735,.735),gy_=dFdy(vR.zy)*vec2(.735,.735);if(abs(q.x)<.48&&q.y>-.5&&q.y<.75){q=q+.5;vec2 cell=bk>.5?vec2(mod(floor(vB.w*37.),4.),md-2.):vec2(md<2.5?2.:3.,2.);q.y=(q.y-.12);if(q.y>.015&&q.y<.985){float a=textureGrad(tPr,vec2((cell.x+q.x)*.25,1.-(cell.y+1.-q.y)*.25),gx_,gy_).a;t=mix(t,dot(t,vec3(.33))>.4?vec3(.03,.04,.10):b2,a*.94);}}`:''}
   lt=mix(1.,lt,.55);}
  c=mix(c,t*clamp(lt,.12,1.6),w);
  if(md>3.5){float vst=smoothstep(.215,.205,abs(r.z))*smoothstep(.98,.99,r.y)*(1.-gSk)*(1.-hd)*step(vC,2.5);float bd=step(abs(r.y-1.10),.026)+step(abs(r.y-1.24),.026)+step(abs(abs(r.z)-.125),.022)*step(1.24,r.y);vec3 hv=vT.rgb*(.62+.38*clamp(lt,.3,1.6));hv=mix(hv,vec3(.55,.57,.58),min(bd,1.));
   ${near?`if(r.w<0.){vec2 q=vec2(r.z,r.y-1.36)/.30+.5;if(q.x>0.&&q.x<1.&&q.y>.2&&q.y<.8){float a=texture2D(tPr,vec2((step(.5,fract(vB.w*7.))+q.x)*.25,1.-(2.9-q.y)*.25)).a;hv=mix(hv,vec3(.02,.03,.05),a*.95);}}`:''}
   c=mix(c,hv,vst);}}
 if(vB.x>=0.){vec3 t=vec3(floor(vB.x/65536.),mod(floor(vB.x/256.),256.),mod(vB.x,256.))/255.;t*=t;c=mix(c,t*clamp(lb,.15,2.1),rec*bot);
  if(kt>.5&&bot>.5){vec3 sk_=vec3(.42,.24,.16)*mix(vec3(1.),vec3(.40,.30,.24),vB.y);c=mix(c,vR.y<.44?(md<2.5?vec3(.70):vT.rgb)*clamp(lb,.5,1.3):sk_*clamp(lb,.7,1.2),step(vR.y,.53));}}
 if(vB.z>0.){float lh=clamp((l+.004)/(Lm.w+.004),.1,3.2);vec3 t=vB.z<1.5?vec3(.013,.010,.009):vB.z<2.5?vec3(.055,.030,.018):vB.z<3.5?vec3(.16,.092,.045):vec3(.13,.128,.122);c=mix(c,t*min(lh,2.2),gHr);}
 c=mix(c,pow(max(c,vec3(0.)),vec3(1.06))*mix(vec3(1.),vec3(.52,.42,.35),vB.y),gSk);
 ${near?`float fd=smoothstep(7.,1.5,vViewPosition.z);c*=1.+fd*gCl*(vn(vMapUv*vec2(1100.,760.))-.5)*.22;`:''}
 diffuseColor.rgb=c;}`,
 LIT=`#if NUM_DIR_LIGHTS>0
 {float nl=dot(normal,directionalLights[0].direction);vec3 sc_=directLight.color;reflectedLight.directDiffuse+=diffuseColor.rgb*sc_*gSk*vec3(.34,.10,.05)*.32*smoothstep(-.45,.05,nl)*(1.-smoothstep(.05,.6,nl));}
 #endif
 {float nv=saturate(dot(normal,normalize(vViewPosition)));reflectedLight.directDiffuse*=1.+gCl*.28*pow(1.-nv,3.);reflectedLight.indirectDiffuse*=1.+gCl*.4*pow(1.-nv,3.)+gSk*vec3(.16,.03,.0);reflectedLight.directSpecular*=mix(1.,.55,max(gCl,gHr));reflectedLight.indirectSpecular*=1.-.6*gHr;}
 `;
 const mat=(kind,u,map)=>{const near=kind!=='far',m=M(0xffffff,.8,0,{map,alphaTest:.42,side:2});m.alphaToCoverage=false;m.customProgramCacheKey=()=>'ppl3'+kind;const vs=near?vsN(u):vsF(u);m.onBeforeCompile=s=>{vs(s);s.fragmentShader=FD(near)+s.fragmentShader.replace('#include <color_fragment>',COLR(near)).replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(mix(.86,.50,gSk),.58,gHr);roughnessFactor=mix(roughnessFactor,.16,gEy);')
   .replace('#include <normal_fragment_maps>',near?`if(vC>3.5&&!gl_FrontFacing)normal=-normal;
{vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vMapUv),s1=dFdy(vMapUv);vec3 N=normal,p1=cross(q1,N),p0=cross(N,q0);vec3 T=p1*s0.x+p0*s1.x,B=p1*s0.y+p0*s1.y;float d_=max(dot(T,T),dot(B,B)),sc_=d_==0.?0.:inversesqrt(d_);vec2 n2=(texture2D(tM,vMapUv).rg*2.-1.)*vec2(1.,NYS)*mix(1.25,.8,gSk);normal=normalize((T*n2.x+B*n2.y)*sc_*(gl_FrontFacing||vC>3.5?1.:-1.)+N);}`.replace('NYS',PD.ny||'1.'):'')
   .replace('#include <lights_fragment_end>',LIT+'#include <lights_fragment_end>').replace('#include <aomap_fragment>','float gh=vR.y;float gvis=texture2D(uVis,gUV(vPw.xz)).r*mix(.5,1.,smoothstep(-.1,1.15,gh));'+VIS).replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*(lampAt(vPw.xz)*.75+.02)*uNight;')};
  const d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:2});d.onBeforeCompile=vs;d.customProgramCacheKey=()=>'pplD3'+kind;return[m,d]};
 const inst=(g,md,cap)=>{const m=new THREE.InstancedMesh(g,md[0],cap);for(const k of['aI','aT','aB'])g.setAttribute(k,new THREE.InstancedBufferAttribute(new Float32Array(cap*4),4).setUsage(THREE.DynamicDrawUsage));m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.customDepthMaterial=md[1];m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.count=0;m.userData.x='ppl';m.userData.live=1;scene.add(m);return m};
 const uLm={value:AV.map(()=>new THREE.Vector4(.2,.1,0,.03))},com={tB:{value:tB},uLm,tPr:{value:PR}};
 const TF=[400,150].map(T=>new Float32Array(T*6*nA*4)),dv=(q)=>{const u=new Uint8Array(b64(q.v)),d=new DataView(u.buffer),n=q.n,o={n,p:new Float32Array(n*3),nr:new Float32Array(n*3),uv:new Float32Array(n*2),si:new Uint8Array(n*4),sw:new Uint8Array(n*4),c:new Float32Array(n),oc:new Float32Array(n*2),i:new Uint16Array(b64(q.t))};for(let i=0;i<n;i++){const k=i*20;for(let j=0;j<3;j++)o.p[i*3+j]=d.getInt16(k+j*2,true)/16000;o.uv[i*2]=d.getUint16(k+6,true)/65535;o.uv[i*2+1]=d.getUint16(k+8,true)/65535;const x=d.getInt8(k+10)/127,z=d.getInt8(k+11)/127;o.oc[i*2]=x;o.oc[i*2+1]=z;let y=1-Math.abs(x)-Math.abs(z),X=x,Z=z;if(y<0){X=(1-Math.abs(z))*(x<0?-1:1);Z=(1-Math.abs(x))*(z<0?-1:1)}const L=Math.hypot(X,y,Z);o.nr[i*3]=X/L;o.nr[i*3+1]=y/L;o.nr[i*3+2]=Z/L;let w=255;for(let j=0;j<4;j++)o.si[i*4+j]=u[k+12+j];for(let j=0;j<3;j++){o.sw[i*4+j]=u[k+16+j];w-=u[k+16+j]}o.sw[i*4+3]=Math.max(0,w);o.c[i]=u[k+19]}return o};
 PD.av.forEach((a,ai)=>{const u={...com,tM:{value:AV[ai].nm}},md=mat('near',u,AV[ai].map);
  ['md','lo'].forEach((k,l)=>{const q=dv(a[k]),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(q.p,3));g.setAttribute('normal',new THREE.BufferAttribute(q.nr,3));g.setAttribute('uv',new THREE.BufferAttribute(q.uv,2));g.setAttribute('skI',new THREE.BufferAttribute(q.si,4));g.setAttribute('skW',new THREE.BufferAttribute(q.sw,4,true));g.setAttribute('aC',new THREE.BufferAttribute(q.c,1));g.setIndex(new THREE.BufferAttribute(q.i,1));AV[ai].M.push(inst(g,md,l?(mobile?14:60):(mobile?6:16)));
   if(l){// typical brightness of the two garments, and where the middle of the chest is
    const im=I3[ai],D_=px(im[0],288,192),Q_=px(im[2],288,192),S=[[],[]],xs=[];for(let i=0;i<q.n;i++){const c=q.c[i];if(q.p[i*3+1]>1.15&&q.p[i*3+1]<1.3&&Math.abs(q.p[i*3+2])<.1)xs.push(q.p[i*3]);if(c!==1&&c!==2)continue;const o=((Math.min(191,q.uv[i*2+1]*192|0))*288+Math.min(287,q.uv[i*2]*288|0))*4;if(Q_[o+1]<200)continue;const L=v=>Math.pow(v/255,2.2);S[c-1].push(L(D_[o])*.3+L(D_[o+1])*.6+L(D_[o+2])*.1)}const me_=s=>s.length?s.sort((x,y)=>x-y)[s.length>>1]:.15;xs.sort((x,y)=>x-y);uLm.value[ai].set(me_(S[0]),me_(S[1]),xs.length?(xs[0]+xs[xs.length-1])/2:0,AV[ai].lh)}});
  ['xl','xx'].forEach((k,l)=>{const q=dv(a[k]),T=TF[l],w=[400,150][l]*6;for(let j=0;j<q.i.length;j++){const i=q.i[j],o=(ai*w+j*2)*4;T[o]=q.p[i*3];T[o+1]=q.p[i*3+1];T[o+2]=q.p[i*3+2];T[o+3]=q.si[i*4]*8+q.c[i];T[o+4]=q.uv[i*2];T[o+5]=q.uv[i*2+1];T[o+6]=q.oc[i*2];T[o+7]=q.oc[i*2+1]}})});
 PB.far=[400,150].map((T,l)=>{const t=new THREE.DataTexture(TF[l],T*6,nA,THREE.RGBAFormat,THREE.FloatType);t.needsUpdate=true;const g=new THREE.BufferGeometry(),z=new Float32Array(T*9);g.setAttribute('position',new THREE.BufferAttribute(z,3));g.setAttribute('normal',new THREE.BufferAttribute(z,3));const u={...com,tM:{value:FM},tF:{value:t}};return inst(g,mat('far',u,FC),l?(mobile?1000:3200):(mobile?500:1400))});PB.n=[0,0];
 for(const a of AV){renderer.initTexture(a.map);renderer.initTexture(a.nm)}renderer.initTexture(tB);
 for(const a of PD.av){a.tex=a.nrm=a.msk=null;for(const k of['md','lo','xl','xx'])a[k]=null}}
