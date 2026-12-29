/* ---------- life, part 1: bodies posed live ----------
   The crowd plays ready-made cycles. The few people who have something to do are posed here, every frame, on the processor: motion capture is blended,
   feet are nailed to the ground while they carry weight, hands are led to the thing they hold, and the result goes into spare rows of the same bone texture the
   crowd is drawn from. So they are drawn, lit, dressed and shadowed by exactly the same code as everyone else.
   Extra motion capture: data/life.js (Microsoft Rocketbox, MIT). */
// text back to numbers, without a small object for every letter. Also used by 17f_l2b_dogs.js and 04b_far.js, which are built later
const bytes=s=>{const b=atob(s),n=b.length,u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=b.charCodeAt(i);return u};
const SCN={on:false,acts:[],scenes:[],ms:0,dbg:null};
// the ground under someone's feet. The podium in front of the turnstiles is a deck: the land runs on underneath it
const HG=(x,n)=>n<SN1&&n>167&&x>-23.3&&x<13?ST1+.012:hP(x,n);
if(!mobile)await SLO.file('data/life.js');const LDATA=mobile?null:window.WLIFE||null;
const GY=(a,x,n)=>a.yf?a.yf(x,n):HG(x,n);
const LPOSE=LDATA?await(async()=>{
 const NB=22,BN=52,COL=8,PAR=PD.par,F=AV[0].F,ROWS=20,/* still poses worked out once for each body (bake), below the live rows */FIX=150,b64=s=>bytes(s).buffer,hf=THREE.DataUtils.toHalfFloat;
 /* the shared bone texture, with room for live rows underneath */
 const sh={uniforms:{},vertexShader:'',fragmentShader:''};AV[0].M[0].material.onBeforeCompile(sh);const uB=sh.uniforms.tB,old=uB.value,TW=old.image.width,H0=old.image.height;
 const big=new Uint16Array(TW*(H0+ROWS+FIX)*4);big.set(old.image.data);const tex=new THREE.DataTexture(big,TW,H0+ROWS+FIX,THREE.RGBAFormat,THREE.HalfFloatType);tex.minFilter=old.minFilter;tex.magFilter=old.magFilter;tex.needsUpdate=true;if(SLO.on)await breathe(12);renderer.initTexture(tex);uB.value=tex;old.dispose();old.source.data={width:TW,height:H0,data:null};
 const LIVE=new Uint16Array(TW*ROWS*4),used=new Int32Array(COL);
 // every clip by name, for either skeleton
 const CL={m:{},f:{}};for(const g of'mf')PD.an[g].c.forEach(([k,f0,n,dur,st],i)=>{CL[g][k]={k,s:PD.an[g],f0,n,dur,st,fi:i*120,hip:PD.an[g].hip,loop:true}});
 const lz=await NUMS(LDATA.z),byPose=(a,w)=>{/* one number after another through all poses -> pose by pose */const n=a.length/w,o=new Int16Array(a.length);let v=0;for(let j=0,i=0;j<w;j++){v=0;for(let f=0;f<n;f++)o[f*w+j]=v+=a[i++]}return o},X={Q:byPose(lz(),88),H:byPose(lz(),3),F:new Int16Array(b64(LDATA.f))},LOOP=new Set(['d1','d2','te','tf','lk','rm','rf']);
 LDATA.c.forEach(([k,g,f0,n,dur,st],i)=>{const c={k,s:X,f0,n,dur,st,fi:i*120,hip:PD.an[g].hip,loop:LOOP.has(k)};CL.m[k]=CL.f[k]=c});
 /* bodies: rest joints, inverse rest turns, soles, limb lengths */
 for(const[ai,A]of AV.entries()){const B=new Float32Array(b64(WPPL[ai].b)),Bi=new Float32Array(BN*4),h=A.hd,V=(i,j)=>Math.hypot(h[i*3]-h[j*3],h[i*3+1]-h[j*3+1],h[i*3+2]-h[j*3+2]);
  for(let b=0;b<BN;b++){Bi[b*4]=-B[b*4+1];Bi[b*4+1]=-B[b*4+2];Bi[b*4+2]=-B[b*4+3];Bi[b*4+3]=B[b*4]}
  const k=h[1]/.92,off=(ai/COL|0)*PB.ROW,top=H0+ROWS+FIX-off,bp=new Float32Array(top*49),bs=A.bs?new Float32Array(top*4):null;bp.set(A.bp);A.bp=bp;if(bs){bs.set(A.bs);A.bs=bs}
  // sole points in the rest pose: heel and ball turn with the foot, the tip with the toes
  A.lv={Bi,k,col:ai%COL,off,leg:V(14,15)+V(15,16),arm:V(7,8)+V(8,9),run:{},sole:[16,20].map(f=>[[h[f*3]-.055*k,0,h[f*3+2]],[h[f*3+3],0,h[f*3+5]],[h[f*3+3]+.075*k,0,h[f*3+5]]])}}
 const W=new Float32Array(BN*4),W2=new Float32Array(BN*4),S=new Float32Array(BN*4),P=new Float32Array(BN*3),h1=[0,0,0],h2=[0,0,0],FL=new Float32Array(120),FL2=new Float32Array(120),t3=[0,0,0],u3=[0,0,0],q4=[0,0,0,1],qa=[0,0,0,1];
 const KIDS=PAR.map((_,i)=>{const o=[i];for(let j=i+1;j<NB;j++)if(o.includes(PAR[j]))o.push(j);return o}).slice(0,NB);
 // o[oi] = a * b
 const mul=(o,i,ax,ay,az,aw,bx,by,bz,bw)=>{o[i]=aw*bx+ax*bw+ay*bz-az*by;o[i+1]=aw*by-ax*bz+ay*bw+az*bx;o[i+2]=aw*bz+ax*by-ay*bx+az*bw;o[i+3]=aw*bw-ax*bx-ay*by-az*bz};
 const rot=(o,Q_,i,x,y,z)=>{const a=Q_[i],b=Q_[i+1],c=Q_[i+2],w=Q_[i+3],tx=2*(b*z-c*y),ty=2*(c*x-a*z),tz=2*(a*y-b*x);o[0]=x+w*tx+b*tz-c*ty;o[1]=y+w*ty+c*tx-a*tz;o[2]=z+w*tz+a*ty-b*tx;return o};
 const mix=(A_,B_,n,w)=>{if(w<=0)return;for(let i=0;i<n;i+=4){const s=A_[i]*B_[i]+A_[i+1]*B_[i+1]+A_[i+2]*B_[i+2]+A_[i+3]*B_[i+3]<0?-w:w,u=1-w;let a=A_[i]*u+B_[i]*s,b=A_[i+1]*u+B_[i+1]*s,c=A_[i+2]*u+B_[i+2]*s,d=A_[i+3]*u+B_[i+3]*s;const L=1/Math.sqrt(a*a+b*b+c*c+d*d);A_[i]=a*L;A_[i+1]=b*L;A_[i+2]=c*L;A_[i+3]=d*L}};
 function sample(c,ph,W_,h,FL_,hipT){let f;if(c.loop){ph-=Math.floor(ph);f=ph*c.n}else f=clamp(ph,0,1)*(c.n-1);let i=Math.min(c.n-1,f|0),j=i+1;const t=f-i,u=1-t;if(j>=c.n)j=c.loop?0:c.n-1;const Q_=c.s.Q,a=(c.f0+i)*88,b=(c.f0+j)*88;
  for(let k=0;k<88;k+=4){const s=Q_[a+k]*Q_[b+k]+Q_[a+k+1]*Q_[b+k+1]+Q_[a+k+2]*Q_[b+k+2]+Q_[a+k+3]*Q_[b+k+3]<0?-t:t;const w=Q_[a+k]*u+Q_[b+k]*s,x=Q_[a+k+1]*u+Q_[b+k+1]*s,y=Q_[a+k+2]*u+Q_[b+k+2]*s,z=Q_[a+k+3]*u+Q_[b+k+3]*s,L=1/Math.sqrt(w*w+x*x+y*y+z*z);W_[k]=x*L;W_[k+1]=y*L;W_[k+2]=z*L;W_[k+3]=w*L}
  const H_=c.s.H,sc=hipT/c.hip/1e4;for(let k=0;k<3;k++)h[k]=(H_[(c.f0+i)*3+k]*u+H_[(c.f0+j)*3+k]*t)*sc;FL_.set(c.fingers)}
 // A clip has only one set of finger rotations. Decode that set once,
 // including for the two hands overlaid on a moving torso.
 for(const g of [CL.m,CL.f])for(const c of Object.values(g)){
  if(c.fingers)continue;
  const q=c.s.F,v=c.fingers=new Float32Array(120);
  for(let k=0;k<120;k+=4){
   v[k]=q[c.fi+k+1]/32767;v[k+1]=q[c.fi+k+2]/32767;
   v[k+2]=q[c.fi+k+3]/32767;v[k+3]=q[c.fi+k]/32767
  }
 }
 const bodyW=W.subarray(0,88);
 function joints(hd,from=1){for(let b=from;b<NB;b++){const p=PAR[b]*3,j=b*3;rot(t3,S,PAR[b]*4,hd[j]-hd[p],hd[j+1]-hd[p+1],hd[j+2]-hd[p+2]);P[j]=P[p]+t3[0];P[j+1]=P[p+1]+t3[1];P[j+2]=P[p+2]+t3[2]}}
 // turn a bone and everything on it about a body axis
 const turn=(b,x,y,z,a)=>{if(Math.abs(a)<1e-4)return;const s=Math.sin(a/2),c=Math.cos(a/2);x*=s;y*=s;z*=s;for(const j of KIDS[b]){const o=j*4;mul(S,o,x,y,z,c,S[o],S[o+1],S[o+2],S[o+3])}};
 // shortest turn from direction a to direction b, into q4
 const arc=(ax,ay,az,bx,by,bz)=>{const la=Math.hypot(ax,ay,az)||1,lb=Math.hypot(bx,by,bz)||1;ax/=la;ay/=la;az/=la;bx/=lb;by/=lb;bz/=lb;let w=1+ax*bx+ay*by+az*bz,x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx;if(w<1e-5){x=-ay;y=ax;z=0;w=0}const L=1/(Math.hypot(x,y,z,w)||1);q4[0]=x*L;q4[1]=y*L;q4[2]=z*L;q4[3]=w*L};
 // two bones to a point. b0 thigh or upper arm; pole: which way the joint in the middle points, w how strongly that is asked for. ew: how far to go
 function reach(b0,tx,ty,tz,px,py,pz,pw,ew){const b1=b0+1,b2=b0+2,a=b0*3,b=b1*3,c=b2*3,hx=P[a],hy=P[a+1],hz=P[a+2],kx=P[b]-hx,ky=P[b+1]-hy,kz=P[b+2]-hz,fx=P[c]-P[b],fy=P[c+1]-P[b+1],fz=P[c+2]-P[b+2],l1=Math.hypot(kx,ky,kz),l2=Math.hypot(fx,fy,fz);
  if(ew<1){tx=P[c]+(tx-P[c])*ew;ty=P[c+1]+(ty-P[c+1])*ew;tz=P[c+2]+(tz-P[c+2])*ew}
  let ux=tx-hx,uy=ty-hy,uz=tz-hz,d=Math.hypot(ux,uy,uz)||1e-4;ux/=d;uy/=d;uz/=d;d=clamp(d,Math.abs(l1-l2)+.03,(l1+l2)*.9985);
  let k=kx*ux+ky*uy+kz*uz,vx=kx-ux*k,vy=ky-uy*k,vz=kz-uz*k,L=Math.hypot(vx,vy,vz);if(L<.012){vx=vy=vz=0;pw=Math.max(pw,.8);L=1}vx/=L;vy/=L;vz/=L;
  if(pw>0){k=px*ux+py*uy+pz*uz;const wx=px-ux*k,wy=py-uy*k,wz=pz-uz*k,m=Math.hypot(wx,wy,wz)||1;vx+=(wx/m-vx)*pw;vy+=(wy/m-vy)*pw;vz+=(wz/m-vz)*pw;const z=Math.hypot(vx,vy,vz)||1;vx/=z;vy/=z;vz/=z}
  const x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x)),nx=ux*x+vx*h,ny=uy*x+vy*h,nz=uz*x+vz*h;
  arc(kx,ky,kz,nx,ny,nz);const x0=q4[0],y0=q4[1],z0=q4[2],w0=q4[3];for(let j=b0;j<=b2;j++){const o=j*4;mul(S,o,x0,y0,z0,w0,S[o],S[o+1],S[o+2],S[o+3])}
  rot(u3,q4,0,fx,fy,fz);arc(u3[0],u3[1],u3[2],ux*d-nx,uy*d-ny,uz*d-nz);for(let j=b1;j<=b2;j++){const o=j*4;mul(S,o,q4[0],q4[1],q4[2],q4[3],S[o],S[o+1],S[o+2],S[o+3])}
  P[b]=hx+nx;P[b+1]=hy+ny;P[b+2]=hz+nz;P[c]=hx+ux*d;P[c+1]=hy+uy*d;P[c+2]=hz+uz*d}
 const m9=[0,0,0,0,0,0,0,0,0];
 // the turn that takes a hand at rest to: fingers along d, palm facing n
 function handTo(A,s,dx,dy,dz,nx,ny,nz,o){const H=A.hb[s];let k=dx*nx+dy*ny+dz*nz;nx-=dx*k;ny-=dy*k;nz-=dz*k;const L=Math.hypot(nx,ny,nz)||1;nx/=L;ny/=L;nz/=L;const cx=dy*nz-dz*ny,cy=dz*nx-dx*nz,cz=dx*ny-dy*nx,a=H.d,b=H.n0,e=H.c0;
  // R = [d n c] * [d0 n0 c0]^T
  m9[0]=dx*a.x+nx*b.x+cx*e.x;m9[1]=dx*a.y+nx*b.y+cx*e.y;m9[2]=dx*a.z+nx*b.z+cx*e.z;m9[3]=dy*a.x+ny*b.x+cy*e.x;m9[4]=dy*a.y+ny*b.y+cy*e.y;m9[5]=dy*a.z+ny*b.z+cy*e.z;m9[6]=dz*a.x+nz*b.x+cz*e.x;m9[7]=dz*a.y+nz*b.y+cz*e.y;m9[8]=dz*a.z+nz*b.z+cz*e.z;
  const t=m9[0]+m9[4]+m9[8];let x,y,z,w;if(t>0){const s_=Math.sqrt(t+1)*2;w=s_/4;x=(m9[7]-m9[5])/s_;y=(m9[2]-m9[6])/s_;z=(m9[3]-m9[1])/s_}else if(m9[0]>m9[4]&&m9[0]>m9[8]){const s_=Math.sqrt(1+m9[0]-m9[4]-m9[8])*2;w=(m9[7]-m9[5])/s_;x=s_/4;y=(m9[1]+m9[3])/s_;z=(m9[2]+m9[6])/s_}else if(m9[4]>m9[8]){const s_=Math.sqrt(1+m9[4]-m9[0]-m9[8])*2;w=(m9[2]-m9[6])/s_;x=(m9[1]+m9[3])/s_;y=s_/4;z=(m9[5]+m9[7])/s_}else{const s_=Math.sqrt(1+m9[8]-m9[0]-m9[4])*2;w=(m9[3]-m9[1])/s_;x=(m9[2]+m9[6])/s_;y=(m9[5]+m9[7])/s_;z=s_/4}
  o[0]=x;o[1]=y;o[2]=z;o[3]=w}
 for(const A of AV)for(const H of A.hb){const n=H.n.clone().addScaledVector(H.d,-H.n.dot(H.d)).normalize();H.n0=n;H.c0=new V3().crossVectors(H.d,n)}
 // lowest point of each sole: [height, which point] x2 ; positions in SP_
 const SO=[0,0,0,0],SP_=[[[0,0,0],[0,0,0],[0,0,0]],[[0,0,0],[0,0,0],[0,0,0]]];
 function soles(A){const hd=A.hd;for(let s=0;s<2;s++){const f=16+s*4;let lo=9,w=0;for(let k=0;k<3;k++){const b=k===2?f+1:f,r=A.lv.sole[s][k],o=SP_[s][k];rot(o,S,b*4,r[0]-hd[b*3],r[1]-hd[b*3+1],r[2]-hd[b*3+2]);o[0]+=P[b*3];o[1]+=P[b*3+1];o[2]+=P[b*3+2];if(o[1]<lo){lo=o[1];w=k}}SO[s*2]=lo;SO[s*2+1]=w}}
 const toS=Bi=>{for(let b=0;b<NB;b++){const o=b*4;mul(S,o,W[o],W[o+1],W[o+2],W[o+3],Bi[o],Bi[o+1],Bi[o+2],Bi[o+3])}};
 // how low a running body comes, so that it can leave the ground between steps
 function runLow(A,c){let v=A.lv.run[c.k];if(v===undefined){v=9;for(let i=0;i<c.n;i++){sample(c,i/c.n,W2,h2,FL2,A.hd[1]);W.set(W2.subarray(0,88));toS(A.lv.Bi);P[0]=h2[0];P[1]=h2[1];P[2]=h2[2];joints(A.hd);soles(A);v=Math.min(v,SO[0],SO[2])}A.lv.run[c.k]=v}return v}
 const newFoot=()=>({on:0,pw:NaN,mh:NaN,pt:0,px:0,pn:0,pyaw:0,dx:0,dn:0,dy:0,st:0,d0x:0,d0n:0,d0y:0,gy:0,lift:0,wx:0,wn:0,sl:0});
 const newHand=()=>({salute:0,w:0,tw:0,rt:4,fr:0,x:0,y:0,z:0,or:0,d:[1,0,0],n:[0,-1,0],g:0,ga:0,q:[0,0,0,1],ex:0,ey:-1,ez:0,ew:.6,lx:0,ly:0,lz:0,kx:0,ky:0,kz:0,off:.085});
 /* one person. a.x a.n a.y a.yaw say where they are; the rest is read off the fields set by the scenes */
 // A visible actor normally has the same column and slot on successive
 // frames. The GPU pose, attachment joints and fingertip data are all still
 // there until the slot is overwritten. Reuse them at long range only, with
 // no extra copy and without keeping any actors outside this fixed pool.
 const slots=Array.from({length:ROWS*COL},()=>({owner:null,avatar:-1,previous:-1,age:0,x:0,n:0,y:0,angle:0}));
 function solve(a,dt,period=0){
  const A=AV[a.a],L=A.lv,hd=A.hd,sc=a.sc,r=used[L.col];
  if(r>=ROWS)return false;
  const slot=slots[L.col*ROWS+r],previous=slot.owner===a&&slot.avatar===a.a&&
   a.fa===H0+r-L.off&&slot.previous===PPL_GR.t-1;
  slot.previous=PPL_GR.t;
  if(previous){
   dt+=slot.age;
   if(period&&!crowdDue(T,dt-slot.age,a.ls*60|0,period)&&dt<=.103&&Math.abs(a.yaw-slot.angle)<.035){
    // The instance origin keeps moving each frame. Move the palms and any
    // props secured to them through the same displacement.
    for(const h of a.hd){h.kx+=a.x-slot.x;h.ky+=a.y-slot.y;h.kn+=a.n-slot.n}
    slot.age=dt;slot.x=a.x;slot.n=a.n;slot.y=a.y;
    used[L.col]++;return true
   }
  }
  slot.owner=period?a:null;slot.avatar=a.a;
  if(period){slot.age=0;slot.x=a.x;slot.y=a.y;slot.n=a.n;slot.angle=a.yaw}
  const cy=Math.cos(a.yaw),sy=Math.sin(a.yaw);
  // 1 motion capture, blended
  if(a.c2&&a.c2w===1)sample(a.c2,a.c2p,W,h1,FL,hd[1]);
  else sample(a.c,a.cp,W,h1,FL,hd[1]);
  if(a.c2&&a.c2w>0&&a.c2w!==1){sample(a.c2,a.c2p,W2,h2,FL2,hd[1]);mix(W,W2,88,a.c2w);mix(FL,FL2,120,a.c2w);for(let k=0;k<3;k++)h1[k]+=(h2[k]-h1[k])*a.c2w}
  if(a.u&&a.uw>0){// arms, or one arm, or arms and head, from something else, carried on this chest
   sample(a.u,a.up,W2,h2,FL2,hd[1]);const o=12;/* chest now * inverse chest there */mul(qa,0,W[o],W[o+1],W[o+2],W[o+3],-W2[o],-W2[o+1],-W2[o+2],W2[o+3]);const w=a.uw,m=a.um;
   for(let b=4;b<14;b++){if(b<6?!(m&4):b<10?!(m&1):!(m&2))continue;const i=b*4;mul(q4,0,qa[0],qa[1],qa[2],qa[3],W2[i],W2[i+1],W2[i+2],W2[i+3]);const s=q4[0]*W[i]+q4[1]*W[i+1]+q4[2]*W[i+2]+q4[3]*W[i+3]<0?-w:w,u=1-w,x=W[i]*u+q4[0]*s,y=W[i+1]*u+q4[1]*s,z=W[i+2]*u+q4[2]*s,v=W[i+3]*u+q4[3]*s,l=1/Math.hypot(x,y,z,v);W[i]=x*l;W[i+1]=y*l;W[i+2]=z*l;W[i+3]=v*l}
   for(let s=0;s<2;s++)if(m&(1<<s))for(let i=s*60;i<s*60+60;i+=4){const q=FL[i]*FL2[i]+FL[i+1]*FL2[i+1]+FL[i+2]*FL2[i+2]+FL[i+3]*FL2[i+3]<0?-w:w,u=1-w,x=FL[i]*u+FL2[i]*q,y=FL[i+1]*u+FL2[i+1]*q,z=FL[i+2]*u+FL2[i+2]*q,v=FL[i+3]*u+FL2[i+3]*q,l=1/Math.hypot(x,y,z,v);FL[i]=x*l;FL[i+1]=y*l;FL[i+2]=z*l;FL[i+3]=v*l}}
  if(a.bt>0){const u=a.bt/a.bT,w=u*u*(3-2*u);mix(W,a.sW,88,w);mix(FL,a.sF,120,w);for(let k=0;k<3;k++)h1[k]+=(a.sH[k]-h1[k])*w;a.bt-=dt}
  a.lW.set(bodyW);a.lF.set(FL);a.lH[0]=h1[0];a.lH[1]=h1[1];a.lH[2]=h1[2];a.lH[3]=1;
  toS(L.Bi);P[0]=h1[0];P[1]=h1[1];P[2]=h1[2];joints(hd);soles(A);
  // 2 weight on the ground
  const run=a.c2w>.5&&a.c2.st>1.7*(a.c2.hip/.92),low=run?runLow(A,a.c2):Math.min(SO[0],SO[2]);let lift=-low;if(a.bt>0||a.lf_==null)a.lf_=a.lf_==null?lift:a.lf_+(lift-a.lf_)*Math.min(1,dt*14);else a.lf_+=(lift-a.lf_)*(run?Math.min(1,dt*10):1);lift=a.lf_;
  const free=a.free;let drop=0;
  for(let s=0;s<2;s++){const f=a.ft[s],j=(16+s*4)*3,E=a.fT[s];
   if(E.w>0&&E.w>=1||free){f.on=0;f.dx=f.dn=f.dy=0;f.st=0;f.tx=P[j];f.ty=P[j+1]+lift;f.tz=P[j+2];continue}
   const clr=SO[s*2]+lift,k=SO[s*2+1],pt=SP_[s],ax=P[j],az=P[j+2],AX=a.x+(ax*cy+az*sy)*sc,AN=a.n+(ax*sy-az*cy)*sc;// where the ankle would be
   const pos=(i,o)=>{const yw=a.yaw+f.dy,c=Math.cos(yw),z=Math.sin(yw),dx=(pt[i][0]-ax)*sc,dz=(pt[i][2]-az)*sc;o[0]=AX+dx*c+dz*z;o[1]=AN+dx*z-dz*c};
   clr_[s]=clr;let con=clr<(run?.035:.022)*L.k;if(a.spd>.3&&dt>0){/* a foot that is swinging past is not standing, however low it comes */const u=Math.hypot(AX-f.ax,AN-f.an)/dt;if(u<20&&u>a.spd*1.35+.35)con=false}f.ax=AX;f.an=AN;f.lift=0;
   if(f.st>0){f.st+=dt/(f.sT||a.stT);if(f.st>=1){f.st=0;f.on=0;f.dx=f.dn=f.dy=0}else{const e=sst(.13,.87,f.st);f.dx=f.d0x*(1-e);f.dn=f.d0n*(1-e);f.dy=f.d0y*(1-e);f.lift=Math.pow(Math.sin(f.st*Math.PI),.62)*(.035+Math.min(.05,Math.hypot(f.d0x,f.d0n)*.16));con=false}}
   if(con){if(!f.on){pos(k,t3);f.on=1;f.pt=k;f.px=t3[0];f.pn=t3[1];f.pyaw=a.yaw+f.dy}
    let d=f.pyaw-a.yaw;f.dy=Math.atan2(Math.sin(d),Math.cos(d));pos(f.pt,t3);f.dx=f.px-t3[0];f.dn=f.pn-t3[1];if(k!==f.pt){pos(k,t3);f.pt=k;f.px=t3[0]+f.dx;f.pn=t3[1]+f.dn}
    // standing on a foot that is in the wrong place: lift it and put it where it belongs, one at a time
    if(!a.ft[1-s].st&&!run){const e=Math.hypot(f.dx,f.dn),m=a.spd>.06;if(e>(m?.13:a.busy?.10:.055)||Math.abs(f.dy)>(m?.7:a.busy?.5:.22)){f.st=1e-4;f.sT=m?.24:0;f.d0x=f.dx;f.d0n=f.dn;f.d0y=f.dy;f.on=0}}}
   else if(!f.st){f.on=0;const e=Math.exp(-dt*(run?7:9));f.dx*=e;f.dn*=e;f.dy*=e}
   f.up=(f.up||0)+clamp((con||f.st?0:.016+Math.max(0,.026-clr))-(f.up||0),-.4*dt,.8*dt);f.lift+=f.up;
   // back into the body's frame, on the ground that is really there
   const wx=AX+f.dx,wn=AN+f.dn,g=a.flat?0:clamp((GY(a,wx,wn)-a.gy)/sc,-.22,.3);if(f.gy!==f.gy)f.gy=g;f.gy+=(g-f.gy)*(1-Math.exp(-dt*(g>f.gy?55:con?30:12)));f.wx=con?f.px:NaN;f.wn=f.pn;
   const qx=wx-a.x,qn=wn-a.n;f.tx=(qx*cy+qn*sy)/sc;f.tz=(qx*sy-qn*cy)/sc;f.ty=P[j+1]+lift+f.gy+f.lift;
   if(!a.flat){const lo=SO[s*2]-P[j+1];/* the sole itself: exactly on the ground while it stands, clear of it (and of a kerb just ahead) while it swings */
    if(con&&f.on){if(f.pw!==f.pw){/* a foot half over a step rests on the step */f.pw=GY(a,f.px,f.pn);for(let i=0;i<3;i++){pos(i,t3);const g=GY(a,t3[0]+f.dx,t3[1]+f.dn);if(g<f.pw+.3)f.pw=Math.max(f.pw,g)}}const y=(f.pw-a.gy)/sc+Math.max(0,clr)-lo;f.ve=(f.ve??(f.ty-y))*Math.exp(-dt*22);f.ty=y+f.ve}
    else{f.pw=NaN;f.ve=undefined;const k=a.spd>.2?.11:0,y=(Math.max(GY(a,wx,wn),GY(a,wx+cy*.17,wn+sy*.17),k?GY(a,wx+cy*a.spd*k,wn+sy*a.spd*k):-99)-a.gy)/sc+.014-lo;f.mh=(f.mh===f.mh&&f.mh!==undefined?f.mh+clamp(y-f.mh,-2.2*dt,2.6*dt):y);if(f.ty<f.mh)f.ty=f.mh}if(con)f.mh=NaN}}
  // 3 trunk: hips where they are asked to be, back bent, head turned up or down
  P[1]+=lift+a.hy_;P[0]+=a.hx_;if(a.hipW>0){P[0]+=(a.hip[0]-P[0])*a.hipW;P[1]+=(a.hip[1]-P[1])*a.hipW;P[2]+=(a.hip[2]-P[2])*a.hipW}
  // the hips tip, the feet stay flat
  if(a.pp||a.pr_){for(let k=0;k<8;k++){fk_[k]=S[64+k];fk_[8+k]=S[80+k]}if(a.pp)turn(0,0,0,1,-a.pp);if(a.pr_)turn(0,1,0,0,a.pr_);for(let k=0;k<8;k++){S[64+k]=fk_[k];S[80+k]=fk_[8+k]}}
  if(a.ln)for(let b=1;b<4;b++)turn(b,0,0,1,-a.ln/3);if(a.sd_)for(let b=1;b<4;b++)turn(b,1,0,0,a.sd_/3);if(a.tw)for(let b=1;b<4;b++)turn(b,0,1,0,a.tw/3);if(a.nod){turn(4,0,0,1,-a.nod*.4);turn(5,0,0,1,-a.nod*.6)}
  joints(hd);
  for(let s=0;s<2;s++){const f=a.ft[s],E=a.fT[s],h=(14+s*4)*3;if(E.w>0){f.tx+=(E.x-f.tx)*E.w;f.ty+=(E.y-f.ty)*E.w;f.tz+=(E.z-f.tz)*E.w}
   const r=Math.hypot(f.tx-P[h],f.tz-P[h+2]),m=L.leg*.9985,v=Math.sqrt(Math.max(.01,m*m-r*r));drop=Math.max(drop,P[h+1]-f.ty-v)}
  if(!free&&drop>0){drop=Math.min(drop,.3);for(let b=0;b<NB;b++)P[b*3+1]-=drop}
  // 4 legs
  for(let s=0;s<2;s++){const f=a.ft[s],E=a.fT[s],b=16+s*4,o=b*4;if(free&&!(E.w>0))continue;const x=S[o],y=S[o+1],z=S[o+2],w=S[o+3],x2=S[o+4],y2=S[o+5],z2=S[o+6],w2=S[o+7];reach(14+s*4,f.tx,f.ty,f.tz,E.kx,E.ky,E.kz+(s?1:-1)*.1,E.w>0?E.kw*E.w:0,1);
   // the foot itself keeps the turn it had, plus the turn of the planted foot
   const c=Math.cos(f.dy/2),q=Math.sin(f.dy/2);mul(S,o,0,q,0,c,x,y,z,w);mul(S,o+4,0,q,0,c,x2,y2,z2,w2);
   if(E.w>0){const p=E.p,c2=Math.cos(p/2),q2=-Math.sin(p/2);/* toe pitched by p, foot pointing ahead */const cw=Math.cos(E.yw/2),sw=Math.sin(E.yw/2);mul(q4,0,0,sw,0,cw,0,0,q2,c2);for(let k=0;k<2;k++){const i=o+k*4,s_=q4[0]*S[i]+q4[1]*S[i+1]+q4[2]*S[i+2]+q4[3]*S[i+3]<0?-E.w:E.w,u=1-E.w,X_=S[i]*u+q4[0]*s_,Y=S[i+1]*u+q4[1]*s_,Z=S[i+2]*u+q4[2]*s_,V=S[i+3]*u+q4[3]*s_,l=1/Math.hypot(X_,Y,Z,V);S[i]=X_*l;S[i+1]=Y*l;S[i+2]=Z*l;S[i+3]=V*l}}
   const e=(b+1)*3;rot(t3,S,o,hd[e]-hd[b*3],hd[e+1]-hd[b*3+1],hd[e+2]-hd[b*3+2]);for(let k=0;k<3;k++)P[e+k]=P[b*3+k]+t3[k]}
  if(SCN.dbg&&(a.fix||a.ride))a.ft[0].tp=a.ft[1].tp=-1;if(SCN.dbg&&!a.fix&&!a.ride){// for the test: anything within a centimetre of the ground is standing on it, and may not move
   soles(A);for(let s=0;s<2;s++){const f=a.ft[s],k=SO[s*2+1],o=SP_[s][k],x=a.x+(o[0]*cy+o[2]*sy)*sc,n=a.n+(o[0]*sy-o[2]*cy)*sc,h=o[1]*sc+a.gy-(a.flat?a.gy:GY(a,x,n));f.h=h;f.c=clr_[s];if(a.fT[s].w>0||h>.010||h<-.12||f.tp!==k&&!(h<.010)){f.tp=-1;continue}if(f.tp!==k){f.tp=k;f.sl=0}else{f.sl+=Math.hypot(x-f.tx0,n-f.tn0);if(f.sl>(a.slide||0))a.slide=f.sl}f.tx0=x;f.tn0=n;const u=-h*100;if(u>(a.sunk||0))a.sunk=u}}
  // 5 arms
  for(let s=0;s<2;s++){const h=a.hd[s];h.w+=clamp(h.tw-h.w,-dt*h.rt,dt*h.rt);const w0=h.w;if(w0<=0){h.on=0;continue}const w=w0*w0*(3-2*w0),b=(9+s*4),j=b*3;let x=h.x,y=h.y,z=h.z,dx=h.d[0],dy=h.d[1],dz=h.d[2],nx=h.n[0],ny=h.n[1],nz=h.n[2];
   if(h.fr===0){const X_=x-a.x,N=z-a.n;x=(X_*cy+N*sy)/sc;z=(X_*sy-N*cy)/sc;y=(y-a.y)/sc;if(h.or){const v=dx*cy+dz*sy,q=dx*sy-dz*cy;dx=v;dz=q;const v2=nx*cy+nz*sy,q2=nx*sy-nz*cy;nx=v2;nz=q2}}// world: x east, y up, z north
   else if(h.fr===2){rot(t3,S,12,x*L.k-hd[9],y*L.k-hd[10],z*L.k-hd[11]);x=P[9]+t3[0];y=P[10]+t3[1];z=P[11]+t3[2];if(h.or){rot(t3,S,12,dx,dy,dz);dx=t3[0];dy=t3[1];dz=t3[2];rot(t3,S,12,nx,ny,nz);nx=t3[0];ny=t3[1];nz=t3[2]}}
   const OF=h.off*L.k;if(h.or){x-=dx*OF+nx*.028;y-=dy*OF+ny*.028;z-=dz*OF+nz*.028}else{const u=(7+s*4)*3,ex=x-P[u],ey=y-P[u+1],ez=z-P[u+2],l=Math.hypot(ex,ey,ez)||1;x-=ex/l*OF;y-=ey/l*OF;z-=ez/l*OF}
   if(!h.on){h.on=1;h.lx=x;h.ly=y;h.lz=z}else{const e=h.hard?1:1-Math.exp(-dt*16);h.lx+=(x-h.lx)*e;h.ly+=(y-h.ly)*e;h.lz+=(z-h.lz)*e}
   // elbows never go through the ribs
   reach(7+s*4,h.lx,h.ly,h.lz,h.ex,h.ey,h.ez+(s?1:-1)*.45,h.ew,w);
   if(h.or){handTo(A,s,dx,dy,dz,nx,ny,nz,qa);const o=b*4,q=(S[o]*qa[0]+S[o+1]*qa[1]+S[o+2]*qa[2]+S[o+3]*qa[3]<0?-1:1)*w,u=1-w,X_=S[o]*u+qa[0]*q,Y=S[o+1]*u+qa[1]*q,Z=S[o+2]*u+qa[2]*q,V=S[o+3]*u+qa[3]*q,l=1/Math.hypot(X_,Y,Z,V);S[o]=X_*l;S[o+1]=Y*l;S[o+2]=Z*l;S[o+3]=V*l}}
  // 6 fingers: as filmed, or closed round something
  for(let s=0;s<2;s++){const h=a.hd[s],b=(9+s*4)*4;h.ga+=clamp(h.g-h.ga,-dt*5,dt*5);const g=clamp(Math.abs(h.ga),0,1),u0=clamp(h.gw??(h.g>0||h.ga>.01?1:0),0,1),H=A.hb[s];h.gq=(h.gq||0)+clamp(u0-(h.gq||0),-dt*5,dt*5);
   // the hand's own turn in the terms of the recording
   const B0=-L.Bi[b],B1=-L.Bi[b+1],B2=-L.Bi[b+2],B3=L.Bi[b+3];mul(W,b,S[b],S[b+1],S[b+2],S[b+3],B0,B1,B2,B3);
   for(let f=0;f<5;f++)for(let k=0;k<3;k++){const i=22+s*15+f*3+k,o=i*4,pr=PAR[i]*4,l=(i-22)*4;mul(W,o,W[pr],W[pr+1],W[pr+2],W[pr+3],FL[l],FL[l+1],FL[l+2],FL[l+3]);mul(S,o,W[o],W[o+1],W[o+2],W[o+3],L.Bi[o],L.Bi[o+1],L.Bi[o+2],L.Bi[o+3]);
    if(h.gq>0){
     // A fist closes around the base of the fingers. Curving all four
     // by the same amount left a hole, as if each fan still held a cup.
     // Keep the thumb outside the index and middle fingers.
     const fan=h.salute,point=fan===2&&f===1,open=fan===3;
     let an=f?(k===0?1.15:k===1?2.35:3.1)*g:(k===0?.25:k===1?.7:1.1)*g;
     if(fan){
      if(f)an=point?.045+.022*k:open?(.055+.052*k)*(.52+f*.28):
        (k===0?1.39:k===1?3.04:4.19)*(.982+.01*f);
      else if(open)an=.075+.045*k;
     }
     const ax=f?H.fx:H.tx,sn=Math.sin(an/2),cs=Math.cos(an/2);
     mul(q4,0,S[b],S[b+1],S[b+2],S[b+3],ax.x*sn,ax.y*sn,ax.z*sn,cs);
     if(fan&&!f&&!open){
      // Opposition at the base of the thumb, then flex across the
      // closed fingers. A curl about the same axis as the other digits
      // would turn it outwards, well clear of the index knuckle.
      if(!H.fist){
       H.fist=[[.65,.68,.34],[.62,.45,-.62],[.41,.049,-.91]].map(([d,n,u],j)=>{
        const r=(22+s*15+Math.min(j,1))*3;
        const bind=new V3(hd[r+3]-hd[r],hd[r+4]-hd[r+1],hd[r+5]-hd[r+2]).normalize();
        const aim=H.d.clone().multiplyScalar(d).addScaledVector(H.n0,n).addScaledVector(H.ac,u).normalize();
        return new THREE.Quaternion().setFromUnitVectors(bind,aim)
       })
      }
      const t=H.fist[k];
      mul(q4,0,S[b],S[b+1],S[b+2],S[b+3],t.x,t.y,t.z,t.w)
     }else if(open){
      const spread=(f?(f-2.45)*.176:-.22)*(s?1:-1);
      const v=H.n0,s0=Math.sin(spread*.5);
      mul(q4,0,q4[0],q4[1],q4[2],q4[3],v.x*s0,v.y*s0,v.z*s0,Math.cos(spread*.5));
     }
     const w=h.gq,q=S[o]*q4[0]+S[o+1]*q4[1]+S[o+2]*q4[2]+S[o+3]*q4[3]<0?-w:w,u=1-w,X_=S[o]*u+q4[0]*q,Y=S[o+1]*u+q4[1]*q,Z=S[o+2]*u+q4[2]*q,V=S[o+3]*u+q4[3]*q,m=1/Math.hypot(X_,Y,Z,V);S[o]=X_*m;S[o+1]=Y*m;S[o+2]=Z*m;S[o+3]=V*m}}}
  for(let b=NB;b<BN;b++){const p=PAR[b]*3,j=b*3;rot(t3,S,PAR[b]*4,hd[j]-hd[p],hd[j+1]-hd[p+1],hd[j+2]-hd[p+2]);P[j]=P[p]+t3[0];P[j+1]=P[p+1]+t3[1];P[j+2]=P[p+2]+t3[2]}
  // where the hands ended up, for whatever they carry: palm centre and its turn, in the world
  for(let s=0;s<2;s++){const h=a.hd[s],b=9+s*4,H=A.hb[s];rot(t3,S,b*4,H.d.x*.085*L.k+H.n0.x*.034,H.d.y*.085*L.k+H.n0.y*.034,H.d.z*.085*L.k+H.n0.z*.034);const x=(P[b*3]+t3[0])*sc,z=(P[b*3+2]+t3[2])*sc;h.kx=a.x+x*cy+z*sy;h.kn=a.n+x*sy-z*cy;h.ky=a.y+(P[b*3+1]+t3[1])*sc;const o=b*4,q=Math.sin(a.yaw/2),c=Math.cos(a.yaw/2);mul(h.q,0,0,q,0,c,S[o],S[o+1],S[o+2],S[o+3])}
  a.lp[0]=P[0];a.lp[1]=P[1];a.lp[2]=P[2];for(let k=0;k<3;k++){a.lp[3+k]=P[48+k];a.lp[6+k]=P[60+k]}
  // 7 hand it to the graphics card
  used[L.col]++;const X0=L.col*BN*2,row=r*TW;for(let b=0;b<BN;b++){const t=(row+X0+b*2)*4,o=b*4,j=b*3;LIVE[t]=hf(S[o]);LIVE[t+1]=hf(S[o+1]);LIVE[t+2]=hf(S[o+2]);LIVE[t+3]=hf(S[o+3]);LIVE[t+4]=hf(P[j]);LIVE[t+5]=hf(P[j+1]-.9);LIVE[t+6]=hf(P[j+2])}
  const fa=H0+r-L.off,bp=A.bp,K=PB.KB;for(let j=0;j<7;j++){const o=(fa*7+j)*7,b=K[j];for(let q=0;q<4;q++)bp[o+q]=S[b*4+q];for(let q=0;q<3;q++)bp[o+4+q]=P[b*3+q]}if(A.bs){A.bs[fa*4]=P[21];A.bs[fa*4+1]=P[22];A.bs[fa*4+2]=P[33];A.bs[fa*4+3]=P[34]}
  a.fa=fa;return true}
 /* a pose nobody recorded (arms folded, hands on the head...), kept for good: o says which clip it stands on, how the trunk bends and where the hands go. Gives the row it lies in, or -1 */
 const fu=new Int32Array(COL);let f0_=1e9,f1_=-1;
 function bake(ai,o){const L=AV[ai].lv,u=used[L.col],q=fu[L.col];if(u>=ROWS||q>=FIX)return-1;const hd=[0,1].map(s=>{const h=newHand(),v=o.hd&&o.hd[s];if(v)Object.assign(h,{w:1,tw:1,fr:2,or:1,ew:1,hard:1,ga:v.g||0,gq:v.g?1:0},v);return h});
  const a={a:ai,sc:1,x:0,n:0,y:0,gy:0,yaw:0,c:CL[AV[ai].g][o.c],cp:o.p,c2:null,c2w:0,c2p:0,u:null,uw:0,bt:0,lW:new Float32Array(88),lF:new Float32Array(120),lH:[0,0,0,0],lf_:null,free:true,flat:1,fix:1,spd:0,busy:0,stT:.36,ft:[newFoot(),newFoot()],fT:[0,1].map(()=>({w:0})),hx_:0,hy_:0,hip:[0,0,0],hipW:0,pp:0,pr_:0,ln:o.ln||0,sd_:o.sd||0,tw:o.tw||0,nod:o.nod||0,hd,lp:new Float32Array(9)};
  if(!solve(a,.001))return-1;used[L.col]=u;fu[L.col]++;const X=L.col*BN*8,w=BN*8,R=H0+ROWS+q,s=u*TW*4+X;const dst=R*TW*4+X;
  big.set(LIVE.subarray(s,s+w),dst);
  // The small figures interpolate adjacent frames with the texture
  // filter. Match the quaternion signs across each gesture, as for
  // the recorded poses. The loop seam is handled in the shader.
  if(o.p>0)for(let b=0;b<BN;b++){
   const t=dst+b*8,prev=t-TW*4;let d=0;
   for(let j=0;j<4;j++)d+=S[b*4+j]*THREE.DataUtils.fromHalfFloat(big[prev+j]);
   if(d<0)for(let j=0;j<4;j++)big[t+j]^=32768
  }
  const A=AV[ai],fa=R-L.off;A.bp.copyWithin(fa*49,a.fa*49,a.fa*49+49);if(A.bs)A.bs.copyWithin(fa*4,a.fa*4,a.fa*4+4);f0_=Math.min(f0_,R);f1_=Math.max(f1_,R);return fa}
 function sendFix(){if(f1_<0)return;const t=renderer.properties.get(tex).__webglTexture;if(!t)return;renderer.state.activeTexture(gl.TEXTURE0);renderer.state.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_ALIGNMENT,8);gl.texSubImage2D(gl.TEXTURE_2D,0,0,f0_,TW,f1_-f0_+1,gl.RGBA,gl.HALF_FLOAT,big,f0_*TW*4);f0_=1e9;f1_=-1}
 // which way fingers and thumb close
 for(const A of AV)for(const H of A.hb){H.fx=new V3().crossVectors(H.d,H.n0).normalize();H.tx=new V3().copy(H.fx).multiplyScalar(.5).addScaledVector(H.d,A.hb.indexOf(H)?-.5:.5).normalize()}
 const clr_=[0,0],fk_=new Float32Array(16);const gl=renderer.getContext();
 return{CL,solve,bake,sendFix,newFoot,newHand,ROWS,used,P,S,begin(){used.fill(0)},
  flush(){let n=0;for(let i=0;i<COL;i++)n=Math.max(n,used[i]);if(!n)return;const t=renderer.properties.get(tex).__webglTexture;if(!t)return;renderer.state.activeTexture(gl.TEXTURE0);renderer.state.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_ALIGNMENT,8);gl.texSubImage2D(gl.TEXTURE_2D,0,0,H0,TW,Math.min(ROWS,n),gl.RGBA,gl.HALF_FLOAT,LIVE,0)}}})():null;
