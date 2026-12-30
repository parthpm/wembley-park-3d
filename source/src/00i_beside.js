/* ---------- tables of the bodies, worked out beside the page ----------
   Every body's joints in every moment of every recording, and the two little pictures of creases and hair, come out of data/people.js and nothing else, and take about a tenth of a second (phones four times as
   long). So on computers a helper beside the page makes them while the page itself lays out the streets (01_renderer.js starts it, 17_people.js takes them). It gets this function as text: nothing in it may
   come from outside. Without a helper the page runs it itself: the same function, the same numbers.
   P: the lists of data/people.js; u: its unpacked block; KB: the bones kept for hands and feet; NK: rows for arms on their own */
const BONEK={KB:[3,4,5,9,13,16,20],NK:10,links:5,live:20,fixed:150},bodies=(P,u8,LITE,KB,NK,links=0,actors=0)=>{
 const f32=r=>new Float32Array(psub(r).slice().buffer),psub=([a,n])=>u8.subarray(a,a+n),NB=22,BN=52,PAR=P.par,nA=P.av.length,PD=P,OUT=[],
  bin=b=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(b);const s=atob(b),n=s.length,u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=s.charCodeAt(i);return u},un=(u,at,n,o,k=0,st=1,m=1)=>{let v=0;for(let i=0;i<n;i++,k+=st){const z=u[at+i]|u[at+n+i]<<8;v=(v+((z>>>1)^-(z&1)))<<16>>16;o[k]=v*m}return at+2*n};
 /* numbers of 16 bits as the library makes and reads them */
 const V=new Float32Array(1),I=new Uint32Array(V.buffer),BT=new Uint32Array(512),SH=new Uint32Array(512);for(let i=0;i<256;i++){const e=i-127,[b,s]=e<-27?[0,24]:e<-14?[0x400>>-e-14,-e-1]:e<16?[e+15<<10,13]:e<128?[0x7c00,24]:[0x7c00,13];BT[i]=b;BT[i|256]=b|0x8000;SH[i]=SH[i|256]=s}
 const hf=v=>{V[0]=v>65504?65504:v<-65504?-65504:v;const f=I[0],e=f>>>23;return BT[e]+((f&0x7fffff)>>SH[e])},uh=h=>{const e=h>>10&31,m=h&1023;return(h&0x8000?-1:1)*(e?(1+m/1024)*2**(e-15):m*2**-24)};
 let F=0;for(const g in PD.an)for(const[,f0,n]of PD.an[g].c)F=Math.max(F,f0+n);
 const mul=(o,a,b,c,d,e,f,g,h,i)=>{o[i]=a*h+d*e+b*g-c*f;o[i+1]=b*h+d*f+c*e-a*g;o[i+2]=c*h+d*g+a*f-b*e;o[i+3]=d*h-a*e-b*f-c*g};
 /* poses: turn the shared skeleton into skinning rotations and joint positions for each body */
 /* Fingers never move against the hand within a clip. Phones keep them once per clip (two rows each, under the poses) instead of 30 bones in every pose: 10 MB instead of 23.
    The hand's spare number says which clip a pose belongs to */
 // Reserve the shared live and celebration rows once, immediately before
 // the hand-clasp slots. Each CPU track needs just its own recorded poses
 // and those shared rows, regardless of the column it occupies on the GPU.
 let TB_=null;const TB=LITE?NB:BN,NC=LITE?1+Math.max(...Object.values(PD.an).map(A=>A.c.length)):0,FK=F+1+NC*2,ROW=FK+NK,COL=8,W=TB*2*COL,H=Math.ceil(nA/COL)*ROW+actors+links;TB_=new Uint16Array(W*H*4);
 for(const g in PD.an){const A=PD.an[g];A.Q=new Int16Array(A.n*88);{const u=psub(A.q);for(let i=0,at=0;i<88;i++)at=un(u,at,A.n,A.Q,i,88,8)}A.H=new Int16Array(A.h[1]/2);{const u=psub(A.h),m=A.h[1]/6;for(let i=0;i<3;i++)un(u,i*m*2,m,A.H,i,3)}A.F=new Int16Array(psub(A.f).slice().buffer);A.W=new Float32Array(F*BN*4);
  /* the recorded hands are held open, almost flat. At rest a hand is half closed, more so towards the little finger, and round a handle it is shut. Every joint of a finger bends about its own z */
  A.c.forEach(([k],ci)=>{
   if(!/^(w[123qsfbd]|i[12]|ls|rn|dr)$/.test(k))return;
   for(let i=0;i<30;i++){
    const f=i%15/3|0,j=i%3,bag=k==='wb'&&i>14,hold=(k==='wd'||k==='dr')&&i>14;
    // Shorter grip across a cup or an umbrella shaft. Curl over the grip
    // with the outer fingers. The thumb stays on the other side.
    const bend=f?(hold?[.45,.73,.46][j]:bag?[.60,.95,.45][j]:[.20,.42,.24][j]*(.7+f*.16)):
     hold?[.05,.21,.29][j]:bag?[0,.4,.5][j]:[0,.12,.22][j];
    const a=bend*.5,o=(ci*30+i)*4,s=Math.sin(a),c=Math.cos(a),[w,x,y,z]=A.F.subarray(o,o+4);
    A.F[o]=w*c-z*s;A.F[o+1]=x*c+y*s;A.F[o+2]=y*c-x*s;A.F[o+3]=z*c+w*s
   }
  });
  A.c.forEach(([k,f0,n],ci)=>{for(let f=f0;f<f0+n;f++)for(let b=0,m=LITE&&f>f0?NB:BN;b<m;b++){const o=(f*BN+b)*4;if(b<NB){const q=(f*NB+b)*4;A.W[o]=A.Q[q+1]/32767;A.W[o+1]=A.Q[q+2]/32767;A.W[o+2]=A.Q[q+3]/32767;A.W[o+3]=A.Q[q]/32767}else{const p=(f*BN+PAR[b])*4,q=(ci*30+b-NB)*4,w=A.W;mul(w,w[p],w[p+1],w[p+2],w[p+3],A.F[q+1]/32767,A.F[q+2]/32767,A.F[q+3]/32767,A.F[q]/32767,o)}}});
  /* q and -q are the same rotation but filtering a pair with opposite signs collapses to zero.
     Choose continuous signs once per recording before fitting it to 29 bodies. Crossing clips and
     the wrap from last frame to first are handled separately by the shader. */
  for(const[,start,count]of A.c){
   const w=A.W,stride=BN*4,end=(start+count)*stride;
   for(let j=(start+1)*stride;j<end;j+=stride)for(let i=j,e=j+TB*4;i<e;i+=4){
    const p=i-stride;
    if(w[p]*w[i]+w[p+1]*w[i+1]+w[p+2]*w[i+2]+w[p+3]*w[i+3]<0){
     w[i]=-w[i];w[i+1]=-w[i+1];w[i+2]=-w[i+2];w[i+3]=-w[i+3]
    }
   }
  }
  /* phones have one more hand, a fist, for arms thrown up at a goal: that of somebody who stands there, every finger bent in */
  if(LITE){const ci=A.c.findIndex(c=>c[0]==='i1'),w=A.X=A.W.slice(A.c[ci][1]*BN*4,(A.c[ci][1]+1)*BN*4);for(let i=0;i<30;i++){const b=NB+i,f=i%15/3|0,j=i%3,p=PAR[b]*4,q=(ci*30+i)*4,a=(f?[1.25,1.30,.80][j]:[.15,.55,.75][j])/2,s=Math.sin(a),c=Math.cos(a),[e,x,y,z]=A.F.subarray(q,q+4);mul(w,w[p],w[p+1],w[p+2],w[p+3],(x*c+y*s)/32767,(y*c-x*s)/32767,(z*c+e*s)/32767,(e*c-z*s)/32767,b*4)}}}
  function plant(A,Hd,bp,sc,X,Y0){
  // Anchor the heel on landing and the ball on push-off, relative to the flat foot under the hip.
  // Move the ankle and toes together, limiting the adjustment where a shoe is coming off the ground.
  for(const [,f0,n,,st] of A.c)if(st)for(let s=0;s<2;s++){
   const b=16+s*4,h=b*3,o=f0*49+35+s*7;let mid=0,min=1e6;
   for(let j=0;j<n;j++){const r=o+j*49,d=Math.abs(bp[r+4])+2*bp[r+5];if(d<min){min=d;mid=j}}
   const m=o+mid*49;
   for(let j=-(n>>1);j<n-(n>>1);j++){
    const i=(mid+j+n)%n,r=o+i*49;
    if(!j||bp[r+5]>.22)continue;
    const x=j<0?-.055*Hd[1]/.92:Hd[h+3]-Hd[h],y=-Hd[h+1],z=j<0?0:Hd[h+5]-Hd[h+2];
    let dx=-j*st*sc/n,dz=0,dy=0;
    for(let k=0;k<2;k++){
     const q=k?m:r,a=bp[q],c=bp[q+1],d=bp[q+2],w=bp[q+3],u=2*(c*z-d*y),v=2*(d*x-a*z),t=2*(a*y-c*x),sign=k?1:-1;
     dx+=sign*(bp[q+4]+w*u+c*t-d*v);dz+=sign*(bp[q+6]+w*t+a*v-c*u);
     if(!k)dy=bp[q+5]+y+w*v+d*u-a*t;
    }
    const slip=Math.max(Math.abs(dx),Math.abs(dz)),w=Math.min(1,(.04-dy)*40,(.075-slip)*25);
    // If a swinging heel would scuff for several centimetres, clear the surface before landing.
    const lift=Math.min(.030,Math.max(0,slip-.03)*.7)-dy-.002;
    if(w<=0&&lift<=0)continue;
    const l=((Y0+f0+i)*W+X+b*2)*4+4;
    for(let k=0;k<3;k++){const e=k===1?Math.max(0,lift):Math.max(0,w)*(k?dz:dx);
     bp[r+4+k]+=e;
     TB_[l+k]=hf(bp[r+4+k]-(k===1?.9:0));
     TB_[l+k+8]=hf(uh(TB_[l+k+8])+e);
     // Share the shift between thigh and shin.
     TB_[l+k-8]=hf(uh(TB_[l+k-8])+e*.5)
    }
   }
  }
  }
 // A seated wrist needs the surface of this lap. In the recordings
 // the hands came to rest inside the thigh after retargeting, particularly
 // with skirts. Solve once in the loading worker, in skeleton coordinates.
 const lap={};
 for(const g in PD.an){
  const a=lap[g]=new Uint8Array(F);
  for(const [k,o,n] of PD.an[g].c){
   const tag=k==='s1'?1:k==='s2'?2:k==='sd'?3:k==='sp'?4:k==='st'?5:k==='sb'||k==='sr'||k==='sl'?6:0;
   if(tag)a.fill(tag,o,o+n)
  }
 }
 // In the skirted figure's seated takes, the narrow stance of the
 // original skeleton put one shoe inside the other. Open the ankles
 // and rotate each shin, retaining its length. Leave the supporting
 // heel on the ground and let the other settle down beside it.
 function restHeel(b,P,S,row){
  const a=b*3,i=a-3,j=(b-1)*4,k=row+(b-1)*8,left=b===16;
  const x=P[a]-P[i],y=P[a+1]-P[i+1],z=P[a+2]-P[i+2];
  const Z=P[2]+(left?-.071:.082)-P[i+2],extra=z*z-Z*Z;
  if(extra<=0)return;
  const X=left?Math.sign(x)*Math.sqrt(x*x+extra):x,Y=left?y:-Math.sqrt(y*y+extra);
  const u=y*Z-z*Y,v=z*X-x*Z,w=x*Y-y*X,r=x*(x+X)+y*(y+Y)+z*(z+Z),m=1/Math.sqrt(u*u+v*v+w*w+r*r);
  mul(S,u*m,v*m,w*m,r*m,S[j],S[j+1],S[j+2],S[j+3],j);
  for(let q=0;q<4;q++)TB_[k+q]=hf(S[j+q]);
  P[a]=P[i]+X;P[a+1]=P[i+1]+Y;P[a+2]=P[i+2]+Z;
 }
 function restArm(b,P,S,row,c,fem,h){
  // A cup stays upright in front of the body. Leave the hand at the
  // ear alone. Retain the small gesture within each of the lap takes.
  const right=b===13,drink=right&&c===3,read=right&&c===5,relaxed=c===1||c===4,side=right?1:-1;
  const a=b*3-6,e=a+3,w=e+3;
  const x=drink?.211:read?.245:relaxed?(right?.201:.185):right?fem?.218:.180:.231,
        y=drink?.248:read?.265:relaxed?(fem?right?.087:.113:right?.079:.098):fem?right?.092:.105:right?.051:.090,
        z=drink?.153:read?.082:relaxed?.126:right?.116:.152;
  const sx=P[a],sy=P[a+1],sz=P[a+2];
  let dx=P[0]+x*h-sx,dy=P[1]+y*h-sy,dz=P[2]+side*z*h-sz;
  // Keep some of the measured lean and wrist motion as the shoulders turn.
  dx+=.16*(P[w]-P[0]-h*(fem?relaxed?.041:.110:.161));
  dy+=.18*(P[w+1]-P[1]-.038*h);
  dz+=.24*(P[w+2]-P[2]-.137*h*side);
  const ax=P[e]-sx,ay=P[e+1]-sy,az=P[e+2]-sz,bx=P[w]-P[e],by=P[w+1]-P[e+1],bz=P[w+2]-P[e+2];
  const ll=ax*ax+ay*ay+az*az,mm=bx*bx+by*by+bz*bz,d=Math.sqrt(dx*dx+dy*dy+dz*dz),
        r=Math.min(d,.998*(Math.sqrt(ll)+Math.sqrt(mm))),along=(ll-mm+r*r)/(2*r);
  dx/=d;dy/=d;dz/=d;
  const px=ax-.04,py=ay-.09,pz=az+side*.192,t=dx*px+dy*py+dz*pz;
  const ux=px-t*dx,uy=py-t*dy,uz=pz-t*dz,k=Math.sqrt(Math.max(0,ll-along*along)/Math.max(1e-9,ux*ux+uy*uy+uz*uz));
  const xx=dx*along+k*ux,yy=dy*along+k*uy,zz=dz*along+k*uz;
  P[e]=sx+xx;P[e+1]=sy+yy;P[e+2]=sz+zz;
  P[w]=sx+dx*r;P[w+1]=sy+dy*r;P[w+2]=sz+dz*r;
  // Rotate each bone onto its new direction. Keep the wrist's world
  // orientation so props and fingers follow it unchanged on both rigs.
  for(let j=b-2;j<b;j++){
   const l=j===b-2,X=l?ax:bx,Y=l?ay:by,Z=l?az:bz,U=l?xx:dx*r-xx,V=l?yy:dy*r-yy,H=l?zz:dz*r-zz;
   const u=Y*H-Z*V,v=Z*U-X*H,q=X*V-Y*U,s=(l?ll:mm)+X*U+Y*V+Z*H;
   const m=1/Math.sqrt(u*u+v*v+q*q+s*s),i=j*4,o=row+j*8;
   mul(S,u*m,v*m,q*m,s*m,S[i],S[i+1],S[i+2],S[i+3],i);
   for(let t=0;t<4;t++)TB_[o+t]=hf(S[i+t]);
   if(!l){TB_[o+4]=hf(P[e]);TB_[o+5]=hf(P[e+1]-.9);TB_[o+6]=hf(P[e+2])}
  }
 }
 PD.av.forEach((a,ai)=>{const A=PD.an[a.g],lapPose=lap[a.g],B=new Float32Array(bin(a.b).buffer),Hd=f32(a.h),Y=(()=>{const n=a.y[1]/2,o=new Int16Array(n);un(psub(a.y),0,n,o);return o})(),sc=Hd[1]/A.hip,S=new Float32Array(BN*4),P=new Float32Array(BN*3),K=KB,bp=new Float32Array((ROW+actors)*K.length*7),bs=new Float32Array((ROW+actors)*4),bz=new Float32Array(ROW*2),X=(ai%COL)*TB*2,Y0=(ai/COL|0)*ROW,at0=LITE?new Map(A.c.map((c,i)=>[c[1],i])):null,R=[0,0,0,0];let ci=0;
  for(let f_=LITE?-1:0;f_<F;f_++){const fist=f_<0/* first the extra hand (A.X): only its fingers are kept */,f=fist?A.c.find(c=>c[0]==='i1')[1]:f_,gy_=Y[f]/1e4,seat=lapPose[f],first=LITE&&(fist||at0.has(f)),m=LITE&&!first?NB:BN;if(first)ci=fist?NC-1:at0.get(f);for(let b=0;b<m;b++){const o=fist?b*4:(f*BN+b)*4,w=fist?A.X:A.W;mul(S,w[o],w[o+1],w[o+2],w[o+3],-B[b*4+1],-B[b*4+2],-B[b*4+3],B[b*4],b*4);
    if(!b){P[0]=A.H[f*3]/1e4*sc;P[1]=A.H[f*3+1]/1e4*sc-gy_;P[2]=A.H[f*3+2]/1e4*sc}else{const p=PAR[b],x=Hd[b*3]-Hd[p*3],y=Hd[b*3+1]-Hd[p*3+1],z=Hd[b*3+2]-Hd[p*3+2],qx=S[p*4],qy=S[p*4+1],qz=S[p*4+2],qw=S[p*4+3],tx=2*(qy*z-qz*y),ty=2*(qz*x-qx*z),tz=2*(qx*y-qy*x);P[b*3]=P[p*3]+x+qw*tx+qy*tz-qz*ty;P[b*3+1]=P[p*3+1]+y+qw*ty+qz*tx-qx*tz;P[b*3+2]=P[p*3+2]+z+qw*tz+qx*ty-qy*tx}
    if(seat&&(b===16||b===20)&&a.n==='Female_Adult_02')restHeel(b,P,S,((Y0+f)*W+X)*4);
    if(seat&&seat!==6&&(b===9&&seat!==5||b===13&&seat!==4))restArm(b,P,S,((Y0+f)*W+X)*4,seat,a.g==='f',Hd[1]/(a.g==='f'?.923:.895));
    if(b>=TB){/* a finger as the hand sees it: turn, then shift */const k=b-NB,h=k<15?9:13,t=((Y0+F+1+ci*2+(k/15|0))*W+X+k%15*2)*4,a=-S[h*4],c=-S[h*4+1],d=-S[h*4+2],w=S[h*4+3],turn=(a,c,d,w,x,y,z)=>{const u=2*(c*z-d*y),v=2*(d*x-a*z),r=2*(a*y-c*x);return[x+w*u+c*r-d*v,y+w*v+d*u-a*r,z+w*r+a*v-c*u]};
     mul(R,a,c,d,w,S[b*4],S[b*4+1],S[b*4+2],S[b*4+3],0);const p=turn(a,c,d,w,P[b*3]-P[h*3],P[b*3+1]-P[h*3+1],P[b*3+2]-P[h*3+2]),r=turn(...R,Hd[b*3],Hd[b*3+1],Hd[b*3+2]);for(let q=0;q<4;q++)TB_[t+q]=hf(R[q]);for(let q=0;q<3;q++)TB_[t+4+q]=hf(p[q]-r[q]+Hd[h*3+q]);continue}
    if(fist)continue;const t=((Y0+f)*W+X+b*2)*4;if(LITE&&(b===9||b===13))TB_[t+7]=hf(ci);for(let q=0;q<4;q++)TB_[t+q]=hf(S[b*4+q]);TB_[t+4]=hf(P[b*3]);TB_[t+5]=hf(P[b*3+1]-.9);TB_[t+6]=hf(P[b*3+2])}
   if(fist)continue;
   bs[f*4]=P[21];bs[f*4+1]=P[22];bs[f*4+2]=P[33];bs[f*4+3]=P[34];bz[f]=P[35];bz[ROW+f]=P[23];// shoulders
   K.forEach((b,j)=>{const o=(f*K.length+j)*7;for(let q=0;q<4;q++)bp[o+q]=S[b*4+q];for(let q=0;q<3;q++)bp[o+4+q]=P[b*3+q]})}
  for(let b=0;b<TB;b++){const t=((Y0+F)*W+X+b*2)*4;for(let q=0;q<3;q++)TB_[t+q]=hf(Hd[b*3+q])}
  plant(A,Hd,bp,sc,X,Y0);
  OUT.push({bp,bs,bz,hd:Hd,sc})});
 const an={};for(const g in PD.an){const{Q,H,F,W}=PD.an[g];an[g]={Q,H,F,W}}
 /* creases (slope across, slope along, height) and strands of hair (shade, cover, tilt, lock), both tile */
 const pics=(()=>{const N=256,H=new Float32Array(N*N),r=[];let q=9176;const rn=()=>(q=q*48271%2147483647)/2147483647;for(let i=0;i<4096;i++)r.push(rn());
 const vn=(x,y,px,py,o)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,a=f*f*(3-2*f),b=g*g*(3-2*g),h=(u,v)=>r[(((u%px+px)%px)*57+((v%py+py)%py)*131+o)&4095];return(h(i,j)*(1-a)+h(i+1,j)*a)*(1-b)+(h(i,j+1)*(1-a)+h(i+1,j+1)*a)*b},rg=v=>{const a=1-Math.abs(2*v-1);return a*a*(3-2*a)};
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N,v=y/N,w=vn(u*3,v*3,3,3,11)*1.3,w2=vn(u*4,v*5,4,5,777);H[y*N+x]=rg(vn(u*2+w*.7,v*8+w*1.5,2,8,301))*.62*(.35+.9*w2)+rg(vn(u*4+w2,v*15+w*2,4,15,911))*.26*w2+vn(u*3,v*4,3,4,1501)*.25}
 const d=new Uint8Array(N*N*4),c8=v=>Math.max(0,Math.min(255,Math.round(v)));for(let y=0;y<N;y++)for(let x=0;x<N;x++){const o=(y*N+x)*4,g=(X,Y)=>H[((Y+N)%N)*N+(X+N)%N],gx=(g(x+1,y)-g(x-1,y))*N/2/.55,gy=(g(x,y+1)-g(x,y-1))*N/2/.55;d[o]=c8(127.5+gx/14.5*127.5);d[o+1]=c8(127.5+gy/14.5*127.5);d[o+2]=c8(g(x,y)*230);d[o+3]=255}
 // Each strand keeps its own cover. Under several adjacent strands a broader
 // lock rolls from one side to the other. Bake its height into the spare
 // channel and its slope into the tilt, reusing the crease work surface.
 const e=new Uint8Array(N*N*4),cov=new Float32Array(N*N),sh=new Float32Array(N*N).fill(.35),ti=H.fill(0);
 for(let k=0;k<230;k++){
  const x0=rn()*N,y0=rn()*N|0,L=N*(.45+rn()*.55)|0,a=rn()*6.28,am=2+rn()*7,b=.25+rn()*.75,wd=1.1+rn()*1.5,cl=Math.sin(x0/N*6.283*5)*4;
  for(let t=0;t<L;t++){
   const y=(y0+t)%N,x=x0+Math.sin(y/N*6.283+a)*am+Math.sin(y/N*12.566+a*2)*am*.3+cl,k1=Math.min(1,(L-t)/40)*Math.min(1,t/14);
   for(let X=Math.floor(x-wd)+1;X<x+wd;X++){
    const f=(1-Math.abs(X-x)/wd)*k1,o=y*N+(X&255);
    if(f>cov[o]*.8){cov[o]=Math.max(cov[o],f);sh[o]=sh[o]*(1-f)+b*f;ti[o]=(X-x)/wd*f}
   }
  }
 }
 for(let k=0;k<13;k++){
  const x0=(k+rn()*.66)*N/13,a=rn()*6.28,w=11+rn()*9;
  for(let y=0;y<N;y++){
   const t=y*(2*Math.PI/N)+a,x=x0+5*Math.sin(t)+2*Math.sin(2*t),r=w+3*Math.sin(t+a),h=205+36*Math.cos(t);
   for(let i=Math.ceil(x-r);i<x+r;i++){
    const o=(y*N+(i&255))*4+3,u=(i-x)/r,b=1-u*u;
    e[o]=Math.max(e[o],h*b*b)
   }
  }
 }
 for(let i=0;i<N*N;i++){
  const j=i*4,o=j&~1023,s=e[o+((j-1)&1023)]-e[o+((j+7)&1023)];
  e[j]=c8(sh[i]*255);e[j+1]=c8(cov[i]*255);e[j+2]=c8(127.5+ti[i]*120+s*.82)
 }
 return[d,e]})();
 return{an,av:OUT,TB:TB_,NK,pics}};
/* fn as text to one of the helpers beside the page (woken in page.html), with these arguments; give(answer): the buffers that are handed over, not copied. Each does its jobs one after another, so it is said here who does what (slot): the road field, for which the page waits first,
   has one to itself. Taken in turn, who came back had it queue behind the swirls: the people's file is there sooner then, and took the free helper.
   Fails where there is none, or something goes wrong in it: then the page does it itself */
const HAND_={n:0,J:new Map(),end(){for(const w of window.HANDS||[])w.terminate();window.HANDS=[];for(const j of HAND_.J.values())j.no(Error('no helper'));HAND_.J.clear()}},
 beside=(fn,args,give,slot=0)=>new Promise((r,no)=>{const H=window.HANDS||[],i=HAND_.n++,w=H[slot%H.length];if(!w)return no(Error('no helper'));HAND_.J.set(i,{r,no,fn});
  w.onmessage=e=>{
   const[i,v]=e.data,j=HAND_.J.get(i);if(!j)return;
   HAND_.J.delete(i);v===undefined?j.no(Error('helper')):j.r(v);
   HAND_.left.delete(j.fn);
   if(!HAND_.left.size&&!HAND_.J.size)HAND_.end()
  };w.onerror=w.onmessageerror=e=>{e.preventDefault?.();HAND_.end()};
  try{w.postMessage([i,''+fn,''+give,args])}catch(e){HAND_.J.delete(i);no(e)}}),
 bodyJob=(P,u)=>beside(bodies,[{par:P.par,an:P.an,av:P.av.map(({g,b,h,y,n})=>({g,b,h,y,n}))},u,LITE,BONEK.KB,BONEK.NK,BONEK.links,LITE?0:BONEK.live+BONEK.fixed],r=>{const B=[r.TB.buffer,...r.pics.map(a=>a.buffer)];for(const o of[...Object.values(r.an),...r.av])for(const k in o)if(o[k].buffer)B.push(o[k].buffer);return B},1);
/* poured paint: folded ribbons of dark and bright red with veins of white, as on the tunnel walls at the 2026 final (pour in 07_led_content.js). L: sheets to paint, [width, height, seed, how much white]; each comes back at no
   more than 420 points a side. Nothing but arithmetic, so the helper has them ready (SWIRL) before the screens and banners are drawn */
const swirls=L=>{
 const lerp=(a,b,t)=>a+(b-a)*t,unit=x=>Math.min(1,Math.max(0,x)),
  P=[[74,9,15],[112,14,21],[165,20,28],[126,15,22],[201,33,40],[96,12,18],[178,24,31],[84,10,16]],
  pink=[225,90,104],white=[250,240,241];
 return L.map(([w,h,sd,wht])=>{
  const q=Math.min(1,420/Math.max(w,h)),W=Math.max(8,w*q|0),H=Math.max(8,h*q|0),
   d=new Uint8ClampedArray(W*H*4),scale=2.6/Math.min(W,H),cut=1-wht*.55;
  // Each sample reads four neighbouring values. The coordinates stay
  // positive and the largest offsets are 21.6 across and 9.2 down.
  const cols=24+Math.ceil(W*scale*1.1),rows=12+Math.ceil(H*scale*1.1),grid=new Float64Array(cols*rows);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const v=Math.sin(i*127.1+j*311.7+sd*74.7)*43758.5453;
   grid[i*rows+j]=v-Math.floor(v)
  }
  const N=(a,b)=>{
   const i=Math.floor(a),j=Math.floor(b),k=i*rows+j,f=a-i,e=b-j,s=f*f*(3-2*f),t=e*e*(3-2*e);
   return lerp(lerp(grid[k],grid[k+rows],s),lerp(grid[k+1],grid[k+rows+1],s),t)
  };
  for(let b=0,o=0;b<H;b++){
   const Y=b*scale;
   for(let a=0;a<W;a++,o+=4){
    const X=a*scale,p=N(X*1.1+3,Y*1.1),r=N(X*1.1+p*3.1,Y*1.1+7+p*2.2),
     f=N(X*.9+r*3.4,Y*.9+p*3+2),v=f*11+r*3,k=Math.floor(v),t=v-k,A=P[k&7],
     z=N(X*.55+r*1.6+20,Y*.55+p*1.4)-cut;
    d[o+3]=255;
    if(t<=.90&&z<=-.018){d[o]=A[0];d[o+1]=A[1];d[o+2]=A[2];continue}
    const B=P[(k+1)&7],m=unit((t-.90)*10),wz=unit(z*26),pk=unit((z+.018)*40)*(1-wz)*.7,
     light=wz?1-.10*Math.abs(Math.sin(v*1.7)):1;
    for(let i=0;i<3;i++){
     const c=lerp(A[i],B[i],m);
     d[o+i]=lerp(lerp(c,pink[i],pk),white[i]*light,wz)
    }
   }
  }
  return{W,H,d}
 })
};
const SWIRL=new Map(),SWIRLS=[[1760,256,3,.42],[1760,256,8,.35],[384,196,5,.55],[384,196,6,.55],[1024,72,4,.3],[1024,72,9,.3],[288,1139,11,.62],[288,1139,17,.40],[256,620,21,.5]];
const SWIRLJ=mobile?null:beside(swirls,[SWIRLS],r=>r.map(e=>e.d.buffer)).then(r=>r.forEach((e,i)=>SWIRL.set(SWIRLS[i].join(),e)),()=>{});
/* the three sheets of dirt (02d_wear.js), S points a side, and with half each at half that size as well: drawn from their own dice and nothing else, so on computers a helper draws them. Answer: [wide, bytes] of each */
const wearSheets=(S,half)=>{const canv0=z=>{let c;if(typeof document==='undefined')c=new OffscreenCanvas(z,z);else{c=document.createElement('canvas');c.width=c.height=z}return[c,c.getContext('2d',{willReadFrequently:true})]};let s=90210;const r=()=>{s=(s*16807)%2147483647;return s/2147483647},k=S/1024;
 const sheet=f=>{const[c,g]=canv0(S);g.fillStyle='#000';g.fillRect(0,0,S,S);g.scale(k,k);g.globalCompositeOperation='lighter';g.lineCap=g.lineJoin='round';f(g);return c};
 const R=a=>`rgba(255,0,0,${a})`,G=a=>`rgba(0,255,0,${a})`,B=a=>`rgba(0,0,255,${a})`;
 // draw at every wrapped position that can touch the tile
 const wrap=(g,x,y,rad,f)=>{for(const i of[-1024,0,1024])for(const j of[-1024,0,1024]){const X=x+i,Y=y+j;if(X+rad<0||X-rad>1024||Y+rad<0||Y-rad>1024)continue;g.save();g.translate(X,Y);f(g);g.restore()}};
 const soft=(g,x,y,rad,col,a,sq=1,rot=0)=>wrap(g,x,y,rad,g=>{g.rotate(rot);g.scale(1,sq);const q=g.createRadialGradient(0,0,0,0,0,rad);q.addColorStop(0,col(a));q.addColorStop(.55,col(a*.55));q.addColorStop(1,col(0));g.fillStyle=q;g.fillRect(-rad,-rad,rad*2,rad*2)});
 const blob=(rad,rough)=>{const N=26,ph=[r()*6.3,r()*6.3,r()*6.3],P=[];for(let i=0;i<N;i++){const a=i/N*6.2832,q=rad*(1+rough*(.5*Math.sin(a*2+ph[0])+.32*Math.sin(a*3+ph[1])+.22*Math.sin(a*7+ph[2])));P.push([Math.cos(a)*q,Math.sin(a)*q])}return P};
 const path=(g,P,close=true)=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));close&&g.closePath()};
 const near=sheet(g=>{
  for(let i=0;i<16;i++)soft(g,r()*1024,r()*1024,70+r()*150,R,.07+r()*.13,.5+r()*.5,r()*3);
  // dried spills: a filled shape with a darker tide mark, and the drops that jumped out of it
  for(let i=0;i<20;i++){const x=r()*1024,y=r()*1024,q=9+r()*r()*62,P=blob(q,.42),a=.08+r()*.22,m=[...Array(9)].map(()=>[r()*6.3,q*(1.05+r()*1.1),1+r()*3.4]);wrap(g,x,y,q*3,g=>{path(g,P);g.fillStyle=R(a);g.fill();g.lineWidth=1.6+r()*0;g.strokeStyle=R(a*.9);g.stroke();for(const[t,d,w]of m){g.fillStyle=R(a*1.3);g.beginPath();g.arc(Math.cos(t)*d,Math.sin(t)*d,w,0,7);g.fill()}})}
  // drips from a carried cup or bin bag, in a wandering line
  for(let i=0;i<9;i++){let x=r()*1024,y=r()*1024,a=r()*6.3;const L=16+r()*30;for(let j=0;j<L;j++){const w=1.1+r()*2.6;wrap(g,x,y,6,g=>{g.fillStyle=R(.34);g.beginPath();g.ellipse(0,0,w,w*(.7+r()*0),a,0,7);g.fill()});x+=Math.cos(a)*(10+r()*22);y+=Math.sin(a)*(10+r()*22);a+=(r()-.5)*.5}}
  // gum: trodden flat, mostly near black, some still pale. It gathers in clusters
  const cl=[...Array(9)].map(()=>[r()*1024,r()*1024]);for(let i=0;i<250;i++){const c=cl[i%9],u=r()<.55,x=(u?c[0]+(r()+r()-1)*230:r()*1024),y=(u?c[1]+(r()+r()-1)*230:r()*1024),w=1.2+r()*r()*2.4,e=.7+r()*.3,ro=r()*3,pale=r()<.24,a=.35+r()*.6;wrap(g,(x+1024)%1024,(y+1024)%1024,6,g=>{g.fillStyle=pale?B(a*.7):G(a);g.beginPath();g.ellipse(0,0,w,w*e,ro,0,7);g.fill()})}
  // salts and scuffs
  for(let i=0;i<22;i++)soft(g,r()*1024,r()*1024,14+r()*60,B,.05+r()*.12,.4+r()*.6,r()*3);
  for(let i=0;i<46;i++){const x=r()*1024,y=r()*1024,a=r()*6.3,L=8+r()*56,b=(r()-.5)*14,al=.10+r()*.22,w=.7+r()*1.5,dk=r()<.45;wrap(g,x,y,L+20,g=>{g.rotate(a);g.lineWidth=w;g.strokeStyle=dk?R(al):B(al);g.beginPath();g.moveTo(-L/2,0);g.quadraticCurveTo(0,b,L/2,0);g.stroke()})}});
 const far=sheet(g=>{
  for(let i=0;i<34;i++){const x=r()*1024,y=r()*1024,q=26+r()*r()*190;soft(g,x,y,q,R,.10+r()*.24,.35+r()*.6,r()*3)}
  // damp marks with a real edge, drying from the outside in
  for(let i=0;i<20;i++){const x=r()*1024,y=r()*1024,q=10+r()*54,P=blob(q,.6),P2=P.map(p=>[p[0]*.72,p[1]*.72]),a=.08+r()*.14;wrap(g,x,y,q*2.2,g=>{path(g,P);g.fillStyle=R(a);g.fill();path(g,P2);g.fillStyle=R(a*.8);g.fill()})}
  for(let i=0;i<26;i++)soft(g,r()*1024,r()*1024,30+r()*130,B,.10+r()*.22,.35+r()*.6,r()*3);
  // tracks: vans in pairs, trolleys and bikes in single lines, all bending a little
  const curve=(x,y,a,b,L,w,al)=>wrap(g,x,y,L+20,g=>{g.rotate(a);g.lineWidth=w;g.strokeStyle=G(al);g.beginPath();g.moveTo(-L,0);g.quadraticCurveTo(0,b,L,b*.1);g.stroke()});
  for(let i=0;i<13;i++){const x=r()*1024,y=r()*1024,a=r()*6.3,b=(r()-.5)*260,L=160+r()*330,al=.20+r()*.3;for(const o of[-17,17])for(const z of[-1.6,1.6])curve(x-Math.sin(a)*(o+z),y+Math.cos(a)*(o+z),a,b,L,2.2,al)}
  for(let i=0;i<24;i++)curve(r()*1024,r()*1024,r()*6.3,(r()-.5)*200,60+r()*200,.9,.25+r()*.4)});
 const wall=sheet(g=>{// canvas y runs down; the shader turns it over
  for(let i=0;i<170;i++){const x=r()*1024,y=r()*1024,L=60+r()*r()*620,w=1+r()*r()*16,a=.05+r()*.17,pale=r()<.2,C_=pale?B:R;wrap(g,x,y,L+20,g=>{const q=g.createLinearGradient(0,0,0,L);q.addColorStop(0,C_(a));q.addColorStop(.12,C_(a*1.1));q.addColorStop(1,C_(0));g.fillStyle=q;g.beginPath();g.moveTo(-w/2,0);g.lineTo(w/2,0);g.quadraticCurveTo(w*.5+3*Math.sin(i),L*.5,w*.16,L);g.lineTo(-w*.16,L);g.quadraticCurveTo(-w*.5+3*Math.sin(i),L*.5,-w/2,0);g.fill()})}
  for(let i=0;i<40;i++)soft(g,r()*1024,r()*1024,30+r()*170,G,.07+r()*.2,.3+r()*.7,r()*3);
  for(let i=0;i<14;i++)soft(g,r()*1024,r()*1024,12+r()*50,B,.10+r()*.25,.3+r()*.4,r()*.6);
  for(let i=0;i<60;i++){const x=r()*1024,y=r()*1024,q=1+r()*3;wrap(g,x,y,6,g=>{g.fillStyle=G(.3);g.beginPath();g.arc(0,0,q,0,7);g.fill()})}});
 const now=c=>[c.width,c.getContext('2d').getImageData(0,0,c.width,c.height).data];return[near,far,wall].flatMap(c=>{const o=[now(c)];if(half){const[h,g]=canv0(S/2);g.drawImage(c,0,0,S/2,S/2);o.push(now(h))}return o})};
/* the road field (02c_road_field.js): signed metres to the edge of the carriageway on every square metre of the map, and the line of the kerbs. lines: the streets, m: one of the main classes; RFW, RFH, x0_, n0_: size
   and corner of the map; KRAD: how round the corners are. The lines are settled a tenth of a second before this is wanted, so a helper makes it meanwhile */
const roadField=(lines,RFW,RFH,x0_,n0_,KRAD)=>{const N=RFW*RFH,d1=new Float32Array(N).fill(9),dm=new Float32Array(N).fill(9),dc=new Float32Array(N);
 // the distance to one segment, written along each row only as far as it can matter (9 m from the edge)
 const splat=(A,ax,an,bx,bn,hw,R,B)=>{const x0=ax-x0_,y0=n0_-an,x1=bx-x0_,y1=n0_-bn,q=hw+R,i0=Math.max(0,Math.ceil(Math.min(x0,x1)-q)),i1=Math.min(RFW-1,Math.floor(Math.max(x0,x1)+q)),j0=Math.max(0,Math.ceil(Math.min(y0,y1)-q)),j1=Math.min(RFH-1,Math.floor(Math.max(y0,y1)+q)),dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy||1e-6,r=hw+9.01,r2=r*r,ad=Math.abs(dy)>1e-9,sp=ad?r*Math.sqrt(L)/Math.abs(dy):0,m=ad?dx/dy:0;
  for(let j=j0;j<=j1;j++){let a=i0,b=i1;if(ad){const c=x0+(j-y0)*m;a=Math.max(a,Math.ceil(c-sp));b=Math.min(b,Math.floor(c+sp))}const fy=j-y0,o=j*RFW;for(let i=a;i<=b;i++){const fx=i-x0;let t=(fx*dx+fy*dy)/L;t=t<0?0:t>1?1:t;const ex=fx-dx*t,ey=fy-dy*t,e=ex*ex+ey*ey;if(e>r2)continue;const d=Math.sqrt(e)-hw,k=o+i;if(d<A[k])A[k]=d;if(B&&d<B[k])B[k]=d}}};
 // The main roads belong to both fields. Work out each distance once.
 for(const l of lines)for(let i=2;i<l.p.length;i+=2)
  splat(d1,l.p[i-2],l.p[i-1],l.p[i],l.p[i+1],l.w/2,7,l.m?dm:null);
 // Marching squares. Each edge has at most two neighbours, both in
 // adjoining cells. Their offsets fit in one byte per edge instead of
 // two full-size indices. The low nibble is the first neighbour and
 // the high nibble the second. Zero means absent or already visited.
 // The rounding distances and the edge links are never needed
 // together. Reuse one work buffer between the two contour passes.
 const stride=2*RFW,edge=new Uint8Array(dc.buffer,0,N*2);
 // Around each cell the edge indices relative to T are 0 (T), 3 (R),
 // stride (B) and 1 (L). There are only six possible positive offsets.
 const delta=[0,1,2,3,stride-3,stride-1,stride,-1,-2,-3,3-stride,1-stride,-stride];
 // For the reverse direction add six to the offset code.
 const TL=1,LR=2,TR=3,RB=4,LB=5,TB=6;
 // The carriageway edge has a point at each grid crossing. Smooth it
 // twice and space the kerb stones by curvature, as before. Reuse one
 // pair of rows, then transfer just the measured coordinates. Sending
 // all the raw points copied 91,788 JS arrays between threads.
 let row,tmp;
 const kerb=c=>{
  const n=c.length*2,last=n-2;
  if(!row||row.length<n){row=new Float64Array(n);tmp=new Float64Array(n)}
  for(let i=0;i<n;i+=2){const p=c[i>>1];row[i]=p[0];row[i+1]=p[1]}
  for(let j=0;j<2;j++){
   for(let i=0;i<n;i+=2){
    const a=i?i-2:c.loop?last-2:-1,b=i<last?i+2:c.loop?2:-1;
    if(a<0||b<0){tmp[i]=row[i];tmp[i+1]=row[i+1]}
    else{
     tmp[i]=row[i]*.5+(row[a]+row[b])*.25;
     tmp[i+1]=row[i+1]*.5+(row[a+1]+row[b+1])*.25
    }
   }
   const t=row;row=tmp;tmp=t
  }
  tmp[0]=row[0];tmp[1]=row[1];
  let k=2,acc=0,la=null;
  for(let i=2;i<n;i+=2){
   const dx=row[i]-row[i-2],dn=row[i+1]-row[i-1];acc+=Math.hypot(dx,dn);
   if(acc<=.42&&i<last)continue;
   const a=Math.atan2(dn,dx);
   if(acc>2.4||i===last||la!==null&&Math.abs(Math.atan2(Math.sin(a-la),Math.cos(a-la)))>.065){
    tmp[k++]=row[i];tmp[k++]=row[i+1];acc=0;la=a
   }
  }
  return{loop:c.loop,p:tmp.slice(0,k)}
 };
 const contour=(A,iso,final=false)=>{
  const K=[],add=(q,d)=>{if(edge[q])edge[q]|=d<<4;else{edge[q]=d;K.push(q)}},
   ln=(a,b,d)=>{add(a,d);add(b,d>6?d-6:d+6)};
  for(let j=0;j<RFH-1;j++){let k=j*RFW,l=(A[k]<iso?1:0)|(A[k+RFW]<iso?8:0);for(let i=0;i<RFW-1;i++,k++){const r=(A[k+1]<iso?2:0)|(A[k+RFW+1]<iso?4:0),m=l|r;l=(r>>1&1)|(r<<1&8);if(m===0||m===15)continue;
   const T=k*2,R=(k+1)*2+1,B=(k+RFW)*2,L=k*2+1;
   if(m===1||m===14)ln(L,T,TL+6);else if(m===2||m===13)ln(T,R,TR);else if(m===4||m===11)ln(R,B,RB);else if(m===8||m===7)ln(B,L,LB+6);else if(m===3||m===12)ln(L,R,LR);else if(m===6||m===9)ln(T,B,TB);else if(m===5){ln(L,B,LB);ln(T,R,TR)}else{ln(L,T,TL+6);ln(R,B,RB)}}}
  const O=[],P=q=>{const k=q>>1,i=k%RFW,j=(k-i)/RFW,v=q&1,a=A[k],t=(iso-a)/(A[k+(v?RFW:1)]-a);return[x0_+i+(v?0:t),n0_-j-(v?t:0)]},
   walk=s=>{const o=[];let c=s;for(;;){
    o.push(P(c));const d=edge[c],a=c+delta[d&15],b=c+delta[d>>4];edge[c]=0;
    if(edge[a])c=a;else if(edge[b])c=b;else return o
   }};
  // Open runs first, then loops, in the same order as the street map.
  const emit=c=>O.push(final?kerb(c):c);
  for(const k of K)if(edge[k]&&edge[k]<16)emit(walk(k));
  for(const k of K)if(edge[k]){const o=walk(k);if(o.length>3){o.push(o[0]);o.loop=true}emit(o)}
  return O};
 // grow then shrink by the kerb radius: inside corners become arcs
 // the outline has a point every metre; along a straight stretch the ones between say nothing new (4 mm)
 {
  const outer=contour(d1,KRAD);
  dc.fill(9);
  for(const c of outer)for(let i=0;i<c.length-1;){const[ax,an]=c[i];let j=i+1;for(;j+1<c.length&&j-i<14;j++){const dx=c[j+1][0]-ax,dn=c[j+1][1]-an,L=Math.sqrt(dx*dx+dn*dn)||1e-9;let ok=true;for(let k=i+1;k<=j&&ok;k++)ok=Math.abs((c[k][0]-ax)*dn-(c[k][1]-an)*dx)<.004*L;if(!ok)break}splat(dc,ax,an,c[j][0],c[j][1],0,7.5);i=j}
 }
 // The initial field is no longer needed. Round its corners in place.
 const f=d1;
 for(let k=0;k<N;k++)if(f[k]<KRAD)f[k]=Math.max(Math.min(f[k],KRAD-Math.min(dc[k],7.5)),f[k]-1.9);
 edge.fill(0);
 return{f,dm,kerb:contour(f,0,true)}};
/* The helpers can finish tens of seconds before the last result is used.
   All four jobs transfer their results. Once they arrive, the worker
   heaps can go. The fallback in 17_people.js still closes a stalled pool. */
HAND_.left=new Set([swirls,wearSheets,roadField,bodies]);
