/* ---------- people: Rocketbox avatars on motion-captured skeletons. One bone texture holds every pose of every body, so any person can do anything ---------- */
await tick('Bringing in the crowd…');
/* cloth, worked out where it was cut: q is the body standing in its rest pose, in metres, so folds, checks and prints stay on the garment whatever the pose.
   clothF: arm or trunk, distance down the sleeve. foldH: height of the creases in metres; bd is how sharply the joint under this point is bent right now */
const CLOTH=`float rdg(vec2 p){float v=1.-abs(2.*vn(p)-1.);return v*v;}
float cArm,cAl,cPr;void clothF(vec3 q){vec2 e=vec2(abs(q.z)-.21,1.43-q.y);cAl=(e.x+e.y)*.7071;cPr=(e.x-e.y)*.7071;cArm=smoothstep(.185,.235,abs(q.z))*step(.80,q.y);}
float foldH(vec3 q,float bd,float sd){float a=q.z+q.x*.8+sd*7.,y=q.y,w=vn(vec2(a*5.,y*4.+sd*3.));
 float tr=sqrt(rdg(vec2(a*8.+w*1.8,y*1.7+w)))*.0042+rdg(vec2(a*3.2+y*5.*sign(q.z+.001),y*12.+w*2.6))*.0062*(.35+.9*smoothstep(1.20,.98,y)+.7*smoothstep(1.26,1.38,y)*smoothstep(.08,.17,abs(q.z)));
 float ar=rdg(vec2(cAl*15.+w*2.2+cPr*5.,cPr*5.+q.x*6.+sd*9.))*.0060*(.40+1.3*bd+.5*smoothstep(.34,.46,cAl));
 float lg=rdg(vec2(a*5.+w,y*13.+w*2.4+q.x*5.))*.0060*(.28+1.3*bd+.9*smoothstep(.26,.10,y))+rdg(vec2(a*13.+w*2.,y*2.2))*.0022;
 return mix(mix(tr,lg,smoothstep(.95,.82,y)),ar,cArm);}
vec3 bumpN(vec3 vp,vec3 n,float h){vec3 a=dFdx(vp),b=dFdy(vp),r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-g);}
float bar_(float x,float duty,float w){x=fract(x);float e=max(w,.02);return mix(smoothstep(0.,e,x)*smoothstep(duty+e,duty,x),duty,smoothstep(.35,.8,w));}
vec3 unpk(float v){vec3 t=vec3(floor(v/65536.),mod(floor(v/256.),256.),mod(v,256.))/255.;return t*t;}
`;
const PD=window.WPPL,AV=[],CLIP={},PB={KB:[3,4,5,9,13,16,20]};window.WPPL=PD.av;
{const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,NB=22,BN=52,PAR=PD.par,nA=PD.av.length;
 let F=0;for(const g in PD.an){CLIP[g]={};for(const[k,f0,n,dur,st]of PD.an[g].c){CLIP[g][k]={k,f0,n,dur,st};F=Math.max(F,f0+n)}}
 const mul=(o,a,b,c,d,e,f,g,h,i)=>{o[i]=a*h+d*e+b*g-c*f;o[i+1]=b*h+d*f+c*e-a*g;o[i+2]=c*h+d*g+a*f-b*e;o[i+3]=d*h-a*e-b*f-c*g};
 /* poses: turn the shared skeleton into skinning rotations and joint positions for each body */
 const COL=8,W=BN*2*COL,H=Math.ceil(nA/COL)*(F+1),TB_=new Uint16Array(W*H*4),hf=THREE.DataUtils.toHalfFloat;
 for(const g in PD.an){const A=PD.an[g];A.Q=new Int16Array(b64(A.q));A.H=new Int16Array(b64(A.h));A.F=new Int16Array(b64(A.f));A.W=new Float32Array(F*BN*4);
  A.c.forEach(([k,f0,n],ci)=>{for(let f=f0;f<f0+n;f++)for(let b=0;b<BN;b++){const o=(f*BN+b)*4;if(b<NB){const q=(f*NB+b)*4;A.W[o]=A.Q[q+1]/32767;A.W[o+1]=A.Q[q+2]/32767;A.W[o+2]=A.Q[q+3]/32767;A.W[o+3]=A.Q[q]/32767}else{const p=(f*BN+PAR[b])*4,q=(ci*30+b-NB)*4,w=A.W;mul(w,w[p],w[p+1],w[p+2],w[p+3],A.F[q+1]/32767,A.F[q+2]/32767,A.F[q+3]/32767,A.F[q]/32767,o)}}})}
 PD.av.forEach((a,ai)=>{const A=PD.an[a.g],B=new Float32Array(b64(a.b)),Hd=new Float32Array(b64(a.h)),Y=new Int16Array(b64(a.y)),sc=Hd[1]/A.hip,S=new Float32Array(BN*4),P=new Float32Array(BN*3),K=PB.KB,bp=new Float32Array(F*K.length*7),bs=new Float32Array(F*4),X=(ai%COL)*BN*2,Y0=(ai/COL|0)*(F+1);
  for(let f=0;f<F;f++){const gy_=Y[f]/1e4;for(let b=0;b<BN;b++){const o=(f*BN+b)*4,w=A.W;mul(S,w[o],w[o+1],w[o+2],w[o+3],-B[b*4+1],-B[b*4+2],-B[b*4+3],B[b*4],b*4);
    if(!b){P[0]=A.H[f*3]/1e4*sc;P[1]=A.H[f*3+1]/1e4*sc-gy_;P[2]=A.H[f*3+2]/1e4*sc}else{const p=PAR[b],x=Hd[b*3]-Hd[p*3],y=Hd[b*3+1]-Hd[p*3+1],z=Hd[b*3+2]-Hd[p*3+2],qx=S[p*4],qy=S[p*4+1],qz=S[p*4+2],qw=S[p*4+3],tx=2*(qy*z-qz*y),ty=2*(qz*x-qx*z),tz=2*(qx*y-qy*x);P[b*3]=P[p*3]+x+qw*tx+qy*tz-qz*ty;P[b*3+1]=P[p*3+1]+y+qw*ty+qz*tx-qx*tz;P[b*3+2]=P[p*3+2]+z+qw*tz+qx*ty-qy*tx}
    const t=((Y0+f)*W+X+b*2)*4;for(let q=0;q<4;q++)TB_[t+q]=hf(S[b*4+q]);TB_[t+4]=hf(P[b*3]);TB_[t+5]=hf(P[b*3+1]-.9);TB_[t+6]=hf(P[b*3+2])}
   bs[f*4]=P[21];bs[f*4+1]=P[22];bs[f*4+2]=P[33];bs[f*4+3]=P[34];// shoulders
   K.forEach((b,j)=>{const o=(f*K.length+j)*7;for(let q=0;q<4;q++)bp[o+q]=S[b*4+q];for(let q=0;q<3;q++)bp[o+4+q]=P[b*3+q]})}
  for(let b=0;b<BN;b++){const t=((Y0+F)*W+X+b*2)*4;for(let q=0;q<3;q++)TB_[t+q]=hf(Hd[b*3+q])}
  const C=CLIP[a.g];AV.push({n:a.n,g:a.g,bp,bs,hd:Hd,sc,F,cl:C,stride:C.w1.st*sc,dur:C.w1.dur,M:[],ct:[0,0]})});
 const tB=new THREE.DataTexture(TB_,W,H,THREE.RGBAFormat,THREE.HalfFloatType);tB.needsUpdate=true;for(const g in PD.an)delete PD.an[g].W;
 /* pictures: colour, fine normals, and which texels are skin or dyeable cloth */
 const mk=mobile?.5:1,I3=await Promise.all(PD.av.map(a=>Promise.all([a.tex,a.nrm,a.msk].map(loadImg)))),CW=mobile?96:192,CH=mobile?64:128,GX=6,GY=Math.ceil(nA/6),[fc_,fg]=canv(CW*GX,CH*GY),[fm_,fh]=canv(CW*GX/2,CH*GY/2);fg.clearRect(0,0,fc_.width,fc_.height);
 I3.forEach(([a,,m],i)=>{fg.drawImage(a,i%GX*CW,(i/GX|0)*CH,CW,CH);fh.drawImage(m,i%GX*CW/2,(i/GX|0)*CH/2,CW/2,CH/2)});
 const ct_=(c,s)=>{const t=new THREE.Texture(c);if(s)t.colorSpace=THREE.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true;return t},FC=ct_(fc_,1),FM=ct_(fm_);FC.anisotropy=2;
 const px=(im,w,h)=>{const[c,g]=canv(w,h);g.setTransform(1,0,0,-1,0,h);g.drawImage(im,0,0,w,h);return g.getImageData(0,0,w,h).data};
 I3.forEach(([a,n,m],i)=>{let im=a;if(mobile){const[c,g]=canv(576,384);g.clearRect(0,0,576,384);g.drawImage(a,0,0,576,384);im=c}const t=new THREE.Texture(im);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;AV[i].map=t;const w=576*mk,h=384*mk,N=px(n,w,h),K=px(m,w,h),d=new Uint8Array(w*h*4);for(let q=0;q<d.length;q+=4){d[q]=N[q];d[q+1]=N[q+1];d[q+2]=K[q];d[q+3]=K[q+1]}const u=new THREE.DataTexture(d,w,h);u.generateMipmaps=true;u.minFilter=THREE.LinearMipmapLinearFilter;u.magFilter=THREE.LinearFilter;u.anisotropy=4;u.needsUpdate=true;AV[i].nm=u;
  // how bright this person's own top, trousers and hair are, so that dyeing them lands on the chosen colour
  const D_=px(a,144,96),Q_=px(m,144,96),lin=v=>Math.pow(v/255,2.2),A_=[[],[],[]];for(let y=0;y<96;y++)for(let x=0;x<144;x++){const o=(y*144+x)*4;if(Q_[o+1]<200)continue;A_[x<96?0:2].push(lin(D_[o])*.3+lin(D_[o+1])*.6+lin(D_[o+2])*.1)}AV[i].lh=A_[2].sort((p,q)=>p-q)[A_[2].length>>1]||.05});
 /* the one word on the back of a steward's vest. Supporters' tops are plain: nothing is printed that has not been checked */
 const[pc,pg]=canv(256,128);pg.textAlign='center';pg.fillStyle='#fff';pg.font='800 46px Arial, sans-serif';pg.fillText('STEWARD',128,80,232);const PR=ct_(pc);PR.anisotropy=4;
 /* shaders */
 const VD=`attribute vec4 aI,aT,aB,aX,aY;varying vec4 vT,vB,vR,vX;varying vec3 vPw,vN0;varying float vC,vA,vBd;uniform highp sampler2D tB;uniform float uTime;uniform vec4 uFc[${nA}];vec4 gQ=vec4(0.);
void bone(int b,int a,int fa,int fb,float fr,vec3 v,vec3 n,float w,inout vec3 P,inout vec3 N){ivec2 o=ivec2((a%${COL})*${BN*2}+b*2,(a/${COL})*${F+1});vec4 q=texelFetch(tB,o+ivec2(0,fa),0),r=texelFetch(tB,o+ivec2(0,fb),0);vec3 p=mix(texelFetch(tB,o+ivec2(1,fa),0).xyz,texelFetch(tB,o+ivec2(1,fb),0).xyz,fr);q=normalize(mix(q,dot(q,r)<0.?-r:r,fr));vec3 h=texelFetch(tB,o+ivec2(0,${F}),0).xyz;gQ+=w*(dot(q,gQ)<0.?-q:q);
 v-=h;vec3 t=2.*cross(q.xyz,v);v+=q.w*t+cross(q.xyz,t);t=2.*cross(q.xyz,n);n+=q.w*t+cross(q.xyz,t);if(b==4||b==5){float gp=(sin(uTime*.31+aB.w*41.)*.07+(fract(aB.w*17.3)-.45)*.16)*(b==5?1.:.35),cg=cos(gp),sg=sin(gp);v=vec3(v.x*cg-v.y*sg,v.x*sg+v.y*cg,v.z);n=vec3(n.x*cg-n.y*sg,n.x*sg+n.y*cg,n.z);float A=b==5?aI.z:aI.z*.4,c=cos(A),s=sin(A);v=vec3(v.x*c+v.z*s,v.y,v.z*c-v.x*s);n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s);}
 vec3 z=v+p;bool aL=b>=7&&b<=9||b>=22&&b<=36,aR=b>=11&&b<=13||b>=37;
 if(aL||aR){float A=aL?aX.z:aX.w;if(abs(A)>.003){ivec2 e=o+ivec2((aL?7:11)*2-b*2+1,0);vec2 S=mix(texelFetch(tB,e+ivec2(0,fa),0).xy,texelFetch(tB,e+ivec2(0,fb),0).xy,fr),d=z.xy-S;float c=cos(A),s=sin(A);z.xy=S+vec2(d.x*c-d.y*s,d.x*s+d.y*c);n=vec3(n.x*c-n.y*s,n.x*s+n.y*c,n.z);}z.z+=(aL?-1.:1.)*max(aX.y,-.2)*.030;}
 P+=w*(z+vec3(0.,.9,0.));N+=w*n;}
`,BODYV=`vT=aT;vB=aB;vR=vec4(rp,rn.x);vA=aI.w;int fa=int(aI.x),av=int(aI.w+.5);float fr=fract(aI.x);vN0=rn;{float q=fract(aT.w+.0005)-.0005;vX=vec4(aX.x,aY.x,q<.004?1.:q<.495?q/.49:-(q-.5)/.49,aX.y);}vBd=0.;
 {// build: narrow or broad, with a stomach. Moved by position, never by normal, so seams stay shut
  float S=uFc[av].w,b=aX.y;vec3 q=rp/S;float ar=smoothstep(.17,.25,abs(q.z))*step(.8,q.y),tw=smoothstep(.80,.98,q.y)*smoothstep(1.50,1.36,q.y)*(1.-ar),lw=smoothstep(.95,.80,q.y)*smoothstep(.12,.42,q.y),fb=max(b,0.);
  q.x+=fb*.068*exp(-(q.y-1.05)*(q.y-1.05)/.021)*smoothstep(0.,.12,q.x)*smoothstep(.20,.08,abs(q.z))*(1.-ar);
  q.x*=1.+(tw*.07+lw*.11)*b;q.z*=1.+tw*b*.08;float cz=clamp(q.z*3.,-.092,.092);q.z=cz+(q.z-cz)*(1.+lw*b*.13);
  if(ar>0.){float z=abs(q.z),l=((z-.21)+(1.43-q.y))*.7071,k=ar*b*.13*smoothstep(.52,.36,l);vec2 pr=vec2(z-.21-l*.7071,q.y-1.43+l*.7071)*k;q.z+=sign(q.z)*pr.x;q.y+=pr.y;q.x+=(q.x+.022)*k;}
  rp=q*S;}vec3 PP=vec3(0.),NN=vec3(0.);`;
 const vsN=u=>s=>{Object.assign(s.uniforms,U,u);s.vertexShader='attribute vec4 skI,skW;attribute float aC;\n'+VD+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
vec3 rp=position,rn=normal;vC=aC;${BODYV}for(int i=0;i<4;i++)if(skW[i]>.02)bone(int(skI[i]+.5),av,fa,int(aI.y),fr,rp,rn,skW[i],PP,NN);{float sw=dot(skW,step(vec4(.0201),skW));PP/=sw;vBd=clamp((1.-dot(gQ,gQ)/(sw*sw))*11.,0.,1.4);}{float k_=smoothstep(.80,1.60,PP.y/uFc[av].w);PP.x+=aY.z*k_*k_;PP.z+=aY.w*k_;}`).replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(NN);').replace('#include <begin_vertex>','vec3 transformed=PP;vPw=(instanceMatrix*vec4(PP,1.)).xyz;')};
 const vsF=u=>s=>{Object.assign(s.uniforms,U,u);s.vertexShader='uniform highp sampler2D tF;\n'+VD+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
vec4 f0=texelFetch(tF,ivec2(gl_VertexID*2,int(aI.w+.5)),0),f1=texelFetch(tF,ivec2(gl_VertexID*2+1,int(aI.w+.5)),0);vec3 rp=f0.xyz;int fb=int(f0.w);vC=float(fb%8);vec3 rn=vec3(f1.z,1.-abs(f1.z)-abs(f1.w),f1.w);if(rn.y<0.)rn.xz=(1.-abs(rn.zx))*sign(rn.xz);rn=normalize(rn);${BODYV}if(fr>.5)fa=int(aI.y);bone(fb/8,av,fa,fa,0.,rp,rn,1.,PP,NN);{float k_=smoothstep(.80,1.60,PP.y/uFc[av].w);PP.x+=aY.z*k_*k_;PP.z+=aY.w*k_;}
 #ifdef USE_MAP
 {vec4 u_=texelFetch(tF,ivec2(gl_VertexID*2+1,int(aI.w+.5)),0);float a_=floor(aI.w+.5);vMapUv=vec2((mod(a_,${GX}.)+clamp(u_.x,.01,.99))/${GX}.,1.-(floor(a_/${GX}.)+1.-clamp(u_.y,.015,.985))/${GY}.);}
 #endif`).replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(NN);').replace('#include <begin_vertex>','vec3 transformed=PP;vPw=(instanceMatrix*vec4(PP,1.)).xyz;')};
 const FD=near=>`varying vec4 vT,vB,vR,vX;varying vec3 vPw,vN0;varying float vC,vA,vBd;uniform sampler2D tM,tPr;uniform vec4 uLm[${nA}],uFc[${nA}];float gSk,gHr,gCl,gEy,gSy,gOc,gPx,gH,gSt;vec3 gQ0;\n`+LMG+CLOTH,
 COLR=near=>`#include <color_fragment>
 {vec4 nm=texture2D(tM,vMapUv);vec2 k_=${near?'nm.ba':'nm.rg'};gSk=smoothstep(.3,.7,k_.x);float rec=smoothstep(.3,.75,k_.y),hd=step(2.5,vC);gHr=hd*rec*(1.-gSk);gCl=(1.-hd)*(1.-gSk);gEy=step(2.5,vC)*step(vC,3.5)*(1.-gSk)*(1.-gHr)*step(vMapUv.y,.185)*step(vMapUv.x,.79);vec4 Lm=uLm[int(vA+.5)],Fc=uFc[int(vA+.5)];
 vec3 c=diffuseColor.rgb;float l=dot(c,vec3(.3,.6,.1)),md=floor(vT.w+.001),top=step(.5,vC)*step(vC,1.5),bot=step(1.5,vC)*step(vC,2.5);
 float lt=(l+.012)/(Lm.x+.012),lb=(l+.012)/(Lm.y+.012),sd=vB.w,g=vX.x;gQ0=vR.xyz/Fc.w;vec3 q=gQ0;gPx=max(length(dFdx(q)),length(dFdy(q)));gSy=0.;gH=0.;gOc=1.;gSt=.5;clothF(q);
 float fr=step(0.,vR.w),tk=1.-cArm,sl_=step(.205,abs(q.z))*step(.8,q.y),vv=mix(q.y,-cAl,sl_),uu=abs(vR.w)>.5?mix(q.z,cPr,sl_):q.x;
 if(md>.5){vec3 t=vT.rgb,t2=unpk(vX.y);float w=rec*top;vec4 r=vR;
  if(md>1.5&&md<3.5){// a football shirt: plain, with a thin line at the shoulder
   float sl=smoothstep(.185,.20,abs(r.z));t=mix(t,vec3(.80),smoothstep(.007,.004,abs(abs(r.z)-.178))*(1.-sl)*.55);w=max(w,top*(1.-gSk)*step(1.02,r.y));gSy=1.;
   lt=mix(1.,lt,.34);}
  else if(g>.5&&md<1.5){lt=mix(1.,lt,.72);
   if(g<1.5){t=mix(t,t2,bar_(vv/.043,.38,gPx/.043));}
   else if(g<2.5){float P=.058,a=bar_(vv/P,.5,gPx/P),b=bar_(uu/P+.2,.5,gPx/P),f=bar_(vv/P+.72,.07,gPx/P)+bar_(uu/P+.92,.07,gPx/P);t=mix(t,t2,(a+b)*.5);t=mix(t,vec3(.62,.58,.50),min(f,1.)*.55);}
   else if(g<3.5){// open shirt: a strip of T-shirt down the front, the placket throwing a line of shade on it
    float e=.030+.050*smoothstep(1.36,.98,q.y)+.010*sin(q.y*19.+sd*30.),d=abs(q.z+.006)-e;float k=fr*step(.25,vR.w)*tk*step(q.y,1.47);t=mix(t,t2,k*smoothstep(.002,-.002,d));lt*=1.-k*.55*smoothstep(-.022,-.001,d)*smoothstep(.003,-.001,d);gH+=k*.004*smoothstep(-.003,.003,d);}
   else if(g<4.5){vec2 z=vec2(uu,vv)/.052;vec2 i=floor(z),f=fract(z)-.5;float h=h21(i+sd*31.);f-=(vec2(h,fract(h*7.3))-.5)*.45;float a=atan(f.y,f.x),pt=length(f)/(.20+.13*abs(cos(a*2.5+h*6.)));float k=mix(smoothstep(1.+gPx*20.,.9,pt),.3,smoothstep(.02,.045,gPx));t=mix(t,mix(t2,vec3(.6,.55,.40),step(.72,fract(h*13.))),k*.9);t=mix(t,t*.4,smoothstep(.35,.25,pt)*step(gPx,.008));}
   else if(g<5.5){float k=fr*step(.3,vR.w)*tk,zp=smoothstep(.0035,.0015,abs(q.z)),pk=max(smoothstep(.0035,.0015,abs(abs(q.z)-.135+(q.y-1.)*.45)),0.)*step(.975,q.y)*step(q.y,1.115)+smoothstep(.0035,.0015,abs(q.y-1.115))*step(abs(q.z),.085),cd=smoothstep(.0045,.0025,abs(abs(q.z)-.034-.004*sin(q.y*40.)))*step(1.24,q.y)*step(q.y,1.40);float fz=smoothstep(.01,.004,gPx);t*=1.-k*fz*.45*min(1.,zp*step(fract(sd*7.),.5)+pk);t=mix(t,vec3(.55),k*fz*cd*.8);gH+=.004*tk*smoothstep(.985,.965,q.y);}
   else if(g<6.5){// padded gilet over a long sleeve
    float y=fract(q.y/.072),sm=smoothstep(.13,.0,min(y,1.-y));t=mix(t,t2,cArm);t*=1.-tk*sm*.42*smoothstep(.03,.01,gPx);gH+=tk*(.011*sin(y*3.1416)+.0022*vn(vec2(uu*60.,q.y*22.))*sm);gSy=tk;float zp=fr*step(.3,vR.w)*tk;t=mix(t,vec3(.03),zp*smoothstep(.006,.004,abs(q.z))*.8);lt=mix(lt,1.,.6);}
   else if(g<7.5){float k=smoothstep(1.235,1.240,q.y+abs(q.z)*.10);t=mix(t,t2,k*(1.-cArm)+cArm*smoothstep(.10,.095,cAl));gSy=1.;}
   else if(g<8.5){// a drawn shape on the chest, never words
    vec2 p=vec2(q.z,q.y-1.245)/.10;float k=fr*step(.35,vR.w)*tk*smoothstep(.012,.005,gPx),m=0.,kd=floor(fract(sd*9.7)*4.),e=gPx*9.+.01;if(kd<.5){float d=length(p);m=smoothstep(.72+e,.72,d)*(p.y<.1?step(.45,fract(p.y*6.)):1.);}else if(kd<1.5){m=smoothstep(e,-e,max(abs(p.x)*1.1+p.y-.55,-p.y-.55))-smoothstep(e,-e,max(abs(p.x-.12)*1.3+p.y-.12,-p.y-.55))*.7;}else if(kd<2.5){vec2 i=fract(p*2.6)-.5;m=smoothstep(.36+e,.36,length(i))*step(abs(p.x),.77)*step(abs(p.y),.77);}else{m=smoothstep(.05+e,.05,abs(abs(p.y+.18*sin(p.x*6.))-.22))*step(abs(p.x),.85);}t=mix(t,t2,m*k*(.80+.2*vn(q.zy*300.)));}
   else if(g<9.5){t=mix(t,t2,mix(smoothstep(.26+gPx*30.,.26,length(fract(vec2(uu,vv)/.021)-.5)),.21,smoothstep(.006,.016,gPx)));}
   else{t=mix(t,t2,bar_(uu/.021,.16,gPx/.021));}}
  c=mix(c,t*clamp(lt,.12,1.6),w);
  if(md>3.5){float vst=smoothstep(.215,.205,abs(r.z))*smoothstep(.98,.99,r.y)*(1.-gSk)*(1.-hd)*step(vC,2.5);float bd=step(abs(r.y-1.10),.026)+step(abs(r.y-1.24),.026)+step(abs(abs(r.z)-.125),.022)*step(1.24,r.y);vec3 hv=vT.rgb*(.62+.38*clamp(lt,.3,1.6));hv=mix(hv,vec3(.55,.57,.58),min(bd,1.));gSy=vst;
   ${near?`if(r.w<0.){vec2 q=vec2(r.z,r.y-1.36)/.30+.5;if(q.x>0.&&q.x<1.&&q.y>.27&&q.y<.73){float a=texture2D(tPr,vec2(q.x,(q.y-.25)*2.)).a;hv=mix(hv,vec3(.02,.03,.05),a*.95);}}`:''}
   c=mix(c,hv,vst);}}
 if(vB.x>=0.){vec3 t=unpk(vB.x);
  float dn=step(t.r*1.25,t.b);// jeans are paler where they rub: thigh, knee, seat, hem
  float wr=exp(-pow((q.y-.66)/.14,2.))*smoothstep(-.1,.7,vR.w)+.6*exp(-pow((q.y-.47)/.05,2.))*smoothstep(.2,.9,vR.w)+.5*exp(-pow((q.y-.84)/.06,2.))*smoothstep(-.2,-.8,vR.w)+.7*smoothstep(.10,.075,q.y);t=mix(t,t*1.7+vec3(.035,.045,.06),dn*wr*(.35+.5*fract(sd*23.))*(.6+.8*vn(vec2(uu*24.,q.y*70.))));
  c=mix(c,t*clamp(lb,.15,2.1),rec*bot);}
 {// shoes: trainers in a few colours with a pale sole; heels and sandals keep their picture
  float sh=step(q.y,.095)*(1.-gSk)*(1.-hd)*(1.-rec)*step(q.y+max(0.,-q.x)*.5,.10);if(sh>.5&&Fc.z>.5&&fract(sd*57.)<.62){float k=floor(fract(sd*91.)*5.);vec3 t=k<1.?vec3(.62,.61,.58):k<2.?vec3(.022,.022,.025):k<3.?vec3(.16,.17,.18):k<4.?vec3(.045,.06,.11):vec3(.33,.25,.17);c=t*clamp(.55+l*1.3,.5,1.25);c=mix(c,vec3(.52,.51,.48),smoothstep(.030,.026,q.y));}
  c=mix(c,vec3(.11,.10,.085),(1.-gSk)*(1.-hd)*smoothstep(.16,.0,q.y)*.30*vn(q.xz*40.+sd*9.));}
 if(gHr>.01){float up=smoothstep(.45,.85,vN0.y);gSt=mix(vn(vec2((q.z+q.x*.7)*520.,q.y*30.)),vn(vec2(q.z*520.,q.x*30.)),up);float s2=mix(vn(vec2((q.z+q.x*.7)*130.,q.y*14.)),vn(vec2(q.z*130.,q.x*14.)),up);
  float lh=clamp((l+.004)/(Lm.w+.004),.1,3.2);vec3 t=vB.z<1.5?vec3(.017,.013,.011):vB.z<2.5?vec3(.058,.034,.020):vB.z<3.5?vec3(.16,.098,.052):vec3(.15,.145,.135);
  lh=mix(lh,1.,.45*step(2.5,vB.z));c=vB.z>0.?mix(c,t*min(lh,2.2),gHr):mix(c,max(l,.006)*vec3(1.55,.90,.55)*mix(1.,.9,step(.12,Lm.w)),gHr*.75);// only colours that hair grows in
  float fz=smoothstep(.010,.003,gPx);c*=mix(1.,(.52+.75*gSt)*(.72+.56*s2),gHr*fz);c*=mix(1.,.62+.38*smoothstep(Fc.x-.05,Fc.x+.12,q.y),gHr);}
 if(hd>.5&&gEy<.5){c.g=min(c.g,c.r);c.b=min(c.b,c.g);}// nothing on a head is blue but the eyes
 if(gSk>.01){c=mix(c,pow(max(c,vec3(0.)),vec3(1.06))*mix(vec3(1.),vec3(.52,.42,.35),vB.y),gSk);float bl=vn(q.zy*38.+sd*11.)*.6+vn(q.xy*90.)*.4;c*=1.+gSk*(bl-.5)*vec3(.10,.17,.19);}
 {// the shade a face keeps in any light: under the brow, beside the nose, below lip and chin
  float hf=step(2.5,vC)*step(vC,3.5)*step(0.,q.x),dy=q.y-Fc.x,az=abs(q.z);float e=exp(-pow((az-.032)/.017,2.)-pow((dy-.043)/.011,2.)),b=exp(-pow((az-.034)/.020,2.)-pow((dy-.054)/.0045,2.)),lp=exp(-pow(az/.018,2.)-pow((dy+.043)/.006,2.)),nz=exp(-pow((az-.017)/.007,2.)-pow((dy-.002)/.010,2.));
  float k=hf*(gSk+gEy)*smoothstep(.02,.006,gPx);c*=1.-k*min(.62,.34*e+.40*b+.20*lp+.26*nz);c*=mix(vec3(1.),vec3(.60,.56,.54),gSk*hd*smoothstep(-.066,-.085,dy)*smoothstep(-.17,-.10,dy)*step(0.,q.x+.02)*.85);
  c*=1.-gEy*.38;
  if(Fc.z>.5&&fract(sd*37.)<.45){float st=hf*gSk*smoothstep(-.012,-.022,dy+az*.05)*smoothstep(-.10,-.07,dy)*smoothstep(.03,.05,q.x)*(1.-lp);c=mix(c,c*vec3(.46,.45,.47),st*(.45+.5*vn(q.zy*600.))*(.5+fract(sd*71.)));}
  gOc=mix(1.,mix(.50,1.,smoothstep(-.95,.30,vN0.y)),max(gSk,gHr));}
 if(gCl>.01){float f=${near?'gPx<.014?foldH(q,vBd,sd):.003':'.003+.004*(vn(vec2((q.z+q.x*.8)*7.+sd*9.,q.y*7.))-.5)'};gH+=f;c*=mix(1.,${near?'.70+f*100.':'.62+f*126.'},gCl*.75);gOc=min(gOc,mix(1.,mix(.55,1.,smoothstep(-.9,.2,vN0.y)),gCl));
  ${near?`float wv=smoothstep(.0022,.0007,gPx);if(wv>0.){vec2 z=vec2(uu,vv);float a=vn(z*vec2(900.,520.))*.5+vn(z*vec2(480.,1000.)+7.)*.5;c*=1.+wv*gCl*(a-.5)*(.62-.4*gSy);gH+=wv*a*.00022*(1.-gSy);}c*=1.+gCl*(vn(vec2(uu,vv)*46.+sd*5.)-.5)*.13;`:''}
  if(gSy<.5)gSy=step(.80,fract(sd*5.7))*top*.7;}
 ${near?'':'{float D=length(vViewPosition);c=mix(c,vec3(dot(c,vec3(.3,.6,.1))*.72+.030),smoothstep(45.,220.,D)*.42);}'}
 diffuseColor.rgb=c;}`,
 // edges: hair ends in wisps and cloth in a thread of blur; one level of detail dissolves into the next
 ALP=near=>`{float a=diffuseColor.a,nv=abs(dot(normalize(vNormal),normalize(vViewPosition)));if(vC>3.5)a=smoothstep(.16,.62,a+(gSt-.5)*.34*gHr);else a=mix(1.,smoothstep(.02,.34,nv+(gSt-.5)*.42),gHr*${near?'1.':'.6'});
 ${mobile?'if(a<.5)discard;':'if(a<.06)discard;'}float f=vX.z;if(abs(f)<.999){float d=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(f>0.?d>f:d<=-f)discard;}diffuseColor.a=a;}`,
 LIT=`#if NUM_DIR_LIGHTS>0
 {float nl=dot(normal,directionalLights[0].direction);vec3 sc_=directLight.color;reflectedLight.directDiffuse+=diffuseColor.rgb*sc_*gSk*vec3(.34,.10,.05)*.32*smoothstep(-.45,.05,nl)*(1.-smoothstep(.05,.6,nl));
  // cloth and hair let a little light round the corner
  float wr=max(0.,(nl+.35)/1.35);reflectedLight.directDiffuse+=diffuseColor.rgb*sc_*(gCl*.30+gHr*.22)*.318*(wr*wr-max(nl,0.)*.55);
  if(gHr>.3){vec3 V=normalize(vViewPosition),H=normalize(V+directionalLights[0].direction),U_=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz+vec3(0.,0.,.25)),T_=normalize(U_-normal*dot(U_,normal)+vec3(1e-4));float th=dot(T_,H)+(gSt-.5)*.35,s1=sqrt(max(0.,1.-th*th));reflectedLight.directSpecular+=gHr*sc_*(pow(s1,70.)*.030+pow(s1,14.)*.35*diffuseColor.rgb)*max(0.,nl*.8+.2);}}
 #endif
 {float nv=saturate(dot(normal,normalize(vViewPosition)));reflectedLight.directDiffuse*=1.+gCl*.28*pow(1.-nv,3.);reflectedLight.indirectDiffuse*=(1.+gCl*.4*pow(1.-nv,3.)+gSk*vec3(.26,.12,.07))*gOc;reflectedLight.directSpecular*=mix(mix(1.,.55,max(gCl,gHr)),1.15,gCl*gSy);reflectedLight.indirectSpecular*=(1.-.75*gHr)*gOc;}
 `;
 const mat=(kind,u,map)=>{const near=kind!=='far',m=M(0xffffff,.8,0,{map,alphaTest:.42,side:2});m.alphaToCoverage=!mobile;m.customProgramCacheKey=()=>'ppl4'+kind;const vs=near?vsN(u):vsF(u);m.onBeforeCompile=s=>{vs(s);s.fragmentShader=FD(near)+s.fragmentShader.replace('#include <color_fragment>',COLR(near)).replace('#include <alphatest_fragment>',ALP(near)).replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(mix(.86,.50,gSk),.58,gHr);roughnessFactor=mix(roughnessFactor,.22,gEy);roughnessFactor=mix(roughnessFactor,.50,gCl*gSy);')
   .replace('#include <normal_fragment_maps>',near?`
{vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vMapUv),s1=dFdy(vMapUv);vec3 N=normal,p1=cross(q1,N),p0=cross(N,q0);vec3 T=p1*s0.x+p0*s1.x,B=p1*s0.y+p0*s1.y;float d_=max(dot(T,T),dot(B,B)),sc_=d_==0.?0.:inversesqrt(d_);vec2 n2=(texture2D(tM,vMapUv).rg*2.-1.)*vec2(1.,NYS)*mix(1.25,.8,gSk);normal=normalize((T*n2.x+B*n2.y)*sc_*(gl_FrontFacing||vC>3.5?1.:-1.)+N);if(gCl>.5&&gPx<.012)normal=bumpN(-vViewPosition,normal,gH*smoothstep(.012,.005,gPx));if(gHr>.5||vC>3.5){/* hair is lit as one round mass, whichever side of a card is showing */vec3 V=normalize(vViewPosition),n0=normalize(vNormal);float d=dot(n0,V);normal=normalize(n0+V*max(0.,.22-d));if(gPx<.004)normal=bumpN(-vViewPosition,normal,gSt*.0011*smoothstep(.004,.001,gPx));}}`.replace('NYS',PD.ny||'1.'):'')
   .replace('#include <lights_fragment_end>',LIT+'#include <lights_fragment_end>').replace('#include <aomap_fragment>','float gh=vR.y;float gvis=texture2D(uVis,gUV(vPw.xz)).r*mix(.5,1.,smoothstep(-.1,1.15,gh));'+VIS).replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*(lampAt(vPw.xz)*.75+.02)*uNight;')};
  const d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:2});d.onBeforeCompile=vs;d.customProgramCacheKey=()=>'pplD4'+kind;return[m,d]};
 const inst=(g,md,cap)=>{const m=new THREE.InstancedMesh(g,md[0],cap);for(const k of['aI','aT','aB','aX','aY'])g.setAttribute(k,new THREE.InstancedBufferAttribute(new Float32Array(cap*4),4).setUsage(THREE.DynamicDrawUsage));m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.customDepthMaterial=md[1];m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.count=0;m.userData.x='ppl';m.userData.live=1;scene.add(m);return m};
 const uLm={value:AV.map(()=>new THREE.Vector4(.2,.1,0,.03))},uFc={value:AV.map(()=>new THREE.Vector4(1.65,.15,0,1))},com={tB:{value:tB},uLm,uFc,tPr:{value:PR}};
 const TF=[400,150].map(T=>new Float32Array(T*6*nA*4)),dv=(q)=>{const u=new Uint8Array(b64(q.v)),d=new DataView(u.buffer),n=q.n,o={n,p:new Float32Array(n*3),nr:new Float32Array(n*3),uv:new Float32Array(n*2),si:new Uint8Array(n*4),sw:new Uint8Array(n*4),c:new Float32Array(n),oc:new Float32Array(n*2),i:new Uint16Array(b64(q.t))};for(let i=0;i<n;i++){const k=i*20;for(let j=0;j<3;j++)o.p[i*3+j]=d.getInt16(k+j*2,true)/16000;o.uv[i*2]=d.getUint16(k+6,true)/65535;o.uv[i*2+1]=d.getUint16(k+8,true)/65535;const x=d.getInt8(k+10)/127,z=d.getInt8(k+11)/127;o.oc[i*2]=x;o.oc[i*2+1]=z;let y=1-Math.abs(x)-Math.abs(z),X=x,Z=z;if(y<0){X=(1-Math.abs(z))*(x<0?-1:1);Z=(1-Math.abs(x))*(z<0?-1:1)}const L=Math.hypot(X,y,Z);o.nr[i*3]=X/L;o.nr[i*3+1]=y/L;o.nr[i*3+2]=Z/L;let w=255;for(let j=0;j<4;j++)o.si[i*4+j]=u[k+12+j];for(let j=0;j<3;j++){o.sw[i*4+j]=u[k+16+j];w-=u[k+16+j]}o.sw[i*4+3]=Math.max(0,w);o.c[i]=u[k+19]}return o};
 PD.av.forEach((a,ai)=>{const u={...com,tM:{value:AV[ai].nm}},md=mat('near',u,AV[ai].map);
  ['md','lo'].forEach((k,l)=>{const q=dv(a[k]),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(q.p,3));g.setAttribute('normal',new THREE.BufferAttribute(q.nr,3));g.setAttribute('uv',new THREE.BufferAttribute(q.uv,2));g.setAttribute('skI',new THREE.BufferAttribute(q.si,4));g.setAttribute('skW',new THREE.BufferAttribute(q.sw,4,true));g.setAttribute('aC',new THREE.BufferAttribute(q.c,1));g.setIndex(new THREE.BufferAttribute(q.i,1));AV[ai].M.push(inst(g,md,l?(mobile?14:60):(mobile?6:16)));
   if(l){// typical brightness of the two garments, and where the middle of the chest is
    const im=I3[ai],D_=px(im[0],288,192),Q_=px(im[2],288,192),S=[[],[]],xs=[];for(let i=0;i<q.n;i++){const c=q.c[i];if(q.p[i*3+1]>1.15&&q.p[i*3+1]<1.3&&Math.abs(q.p[i*3+2])<.1)xs.push(q.p[i*3]);if(c!==1&&c!==2)continue;const o=((Math.min(191,q.uv[i*2+1]*192|0))*288+Math.min(287,q.uv[i*2]*288|0))*4;if(Q_[o+1]<200)continue;const L=v=>Math.pow(v/255,2.2);S[c-1].push(L(D_[o])*.3+L(D_[o+1])*.6+L(D_[o+2])*.1)}const me_=s=>s.length?s.sort((x,y)=>x-y)[s.length>>1]:.15;{const J=AV[ai].hd,hj=J[16],S=J[13]/1.5208;let nx=-9,ny=hj+.06,top=0;for(let i=0;i<q.n;i++){const x=q.p[i*3],y=q.p[i*3+1],z=q.p[i*3+2];top=Math.max(top,y);if(q.c[i]===3&&Math.abs(z)<.02&&y>hj-.02&&y<hj+.10*S&&x>nx){nx=x;ny=y}}
     let x0=0,x1=0,zz=0,ze=0;for(let i=0;i<q.n;i++){const x=q.p[i*3],y=q.p[i*3+1],z=Math.abs(q.p[i*3+2]);if(q.c[i]>=3&&y>top-.11*S&&y<top-.05*S){x0=Math.min(x0,x);x1=Math.max(x1,x);zz=Math.max(zz,z)}if(q.c[i]===3&&Math.abs(y-ny-.02*S)<.02*S)ze=Math.max(ze,z)}
     uFc.value[ai].set(ny/S,nx/S,a.g==='m'&&S>.9?1:0,S);let fx=0;for(let i=0;i<q.n;i++){const y=q.p[i*3+1];if(y>1.10*S&&y<1.32*S&&Math.abs(q.p[i*3+2])<.13*S&&q.c[i]!==4)fx=Math.max(fx,q.p[i*3])}AV[ai].hg={S,ny,nx,top,x0,x1,zz,ze,fx}}
    xs.sort((x,y)=>x-y);uLm.value[ai].set(me_(S[0]),me_(S[1]),xs.length?(xs[0]+xs[xs.length-1])/2:0,AV[ai].lh)}});
  ['xl','xx'].forEach((k,l)=>{const q=dv(a[k]),T=TF[l],w=[400,150][l]*6;for(let j=0;j<q.i.length;j++){const i=q.i[j],o=(ai*w+j*2)*4;T[o]=q.p[i*3];T[o+1]=q.p[i*3+1];T[o+2]=q.p[i*3+2];T[o+3]=q.si[i*4]*8+q.c[i];T[o+4]=q.uv[i*2];T[o+5]=q.uv[i*2+1];T[o+6]=q.oc[i*2];T[o+7]=q.oc[i*2+1]}})});
 PB.far=[400,150].map((T,l)=>{const t=new THREE.DataTexture(TF[l],T*6,nA,THREE.RGBAFormat,THREE.FloatType);t.needsUpdate=true;const g=new THREE.BufferGeometry(),z=new Float32Array(T*9);g.setAttribute('position',new THREE.BufferAttribute(z,3));g.setAttribute('normal',new THREE.BufferAttribute(z,3));const u={...com,tM:{value:FM},tF:{value:t}};return inst(g,mat('far',u,FC),l?(mobile?1000:3200):(mobile?500:1400))});PB.n=[0,0];
 for(const a of AV){renderer.initTexture(a.map);renderer.initTexture(a.nm)}renderer.initTexture(tB);
 for(const a of PD.av){a.tex=a.nrm=a.msk=null;for(const k of['md','lo','xl','xx'])a[k]=null}}
