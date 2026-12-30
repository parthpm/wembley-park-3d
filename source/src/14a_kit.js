/* ---------- a kit of parts for everything made by hand: timber, steel, paint, concrete, cloth, print ----------
   Colours carry a material. All of it goes into one batched mesh: map tiles for one-off things, prototypes for repeated ones, each with a near and a far version. */
const MAT={paint:3,wood:1,steel:2,conc:4,rubber:5,cloth:6,print:7,galv:8,net:9,soil:10,plastic:11,brick:12,mesh:13,glass:14,ply:15,sward:16,pic:17,gloss:18,corten:19,lit:20,litpic:21,glow:22},
 KM=(hex,m)=>{const c=new C(hex);c._m=MAT[m];return c},
 /* printed panels: one sheet, filled as they are asked for */
 /* places are given on a sheet 4096 high; the real one is only as tall as it has to be (PRINT.k puts that right in the shader) and half the size in light mode */
 PRINT=(()=>{
  const z=LITE?.5:1,ROWS=[1024,1536,2048,2560,3072,4096],top=new Float32Array(256);
  let high,c,g,x,y,h,memo,rects;
  const start=()=>{
   high=ROWS[0];[c,g]=canv(4096*z,high*z);bg(0,high);
   x=y=h=0;top.fill(0);memo=new Map();rects=[];P_.used=0
  },bg=(y,h)=>{g.scale(z,z);g.fillStyle='#888';g.fillRect(0,y,4096,h)};
  // Track the height of each 16-pixel column. Draw in the original
  // order and move only by multiples of 16 in either direction. This
  // preserves the pixel grid of text and the first four smaller copies.
  const place=(w,H)=>{
   if(x+w+4>4096){x=0;y+=h+4;h=0}
   const dx=x%16,n=Math.min(256,Math.ceil((w+dx+12)/16));
   let X=0,Y=Infinity;
   for(let a=0;a+n<=256;a++){
    let b=top[a];
    for(let i=a+1;i<a+n;i++)if(b<top[i])b=top[i];
    b=y+Math.ceil((b-y)/16)*16;
    if(b<Y){X=a;Y=b;if(!b)break}
   }
   top.fill(Y+H+12,X,X+n);
   x+=w+4;h=Math.max(h,H);
   return [X*16+dx,Y,x-w-4,y]
  };
  const P_={used:0,held:null,/* the places on a sheet already handed over, for whoever draws the same thing once more */
   add(key,w,H,draw){
    if(P_.held?.has(key))return P_.held.get(key);
    if(!c)start();if(memo.has(key))return memo.get(key);
    const [u,v,ox,oy]=place(w,H);
    if(oy+H>high&&high<4096){
     const o=c,oh=high;high=ROWS.find(q=>q>=oy+H&&q!==2560)||4096;
     [c,g]=canv(4096*z,high*z);bg(0,high);
     g.drawImage(o,0,0,4096,oh);o.width=o.height=0
    }
    g.save();g.translate(ox,oy);g.beginPath();g.rect(0,0,w,H);g.clip();draw(g,w,H);g.restore();
    const r=[u/4096,1-(v+H)/4096,w/4096,H/4096];
    rects.push([ox,oy,w,H,u,v]);memo.set(key,r);P_.used=Math.max(P_.used,v+H);
    if(v+H>4096||oy+H>4096)console.warn('print sheet full');
    return r
   },
   // Keep the original canvas coordinates while rasterising. Even an
   // integral shift can change how a browser rounds a fine printed line.
   // Copy whole pixels to their new slots, with no resampling.
   tex(){
    if(!c)start();
    const hc=ROWS.find(q=>q>=P_.used)||4096,[q,p]=canv(4096*z,hc*z);
    p.fillStyle='#888';p.fillRect(0,0,q.width,q.height);
    p.imageSmoothingEnabled=false;
    for(const [a,b,w,H,u,v] of rects){
     const sx=Math.floor(a*z),sy=Math.floor(b*z),
      W=Math.ceil((a+w)*z)-sx,L=Math.ceil((b+H)*z)-sy;
     p.drawImage(c,sx,sy,W,L,sx+(u-a)*z,sy+(v-b)*z,W,L)
    }
    c.width=c.height=0;c=g=rects=null;
    const t=tex(q),k=4096/hc;
    t.generateMipmaps=true;
    t.onUpdate=()=>{
     t.onUpdate=null;if(LEAN.keep)return;
     const o={width:q.width,height:q.height};
     q.width=q.height=0;t.source.data=o
    };
    return {t,k,memo}
   }
  };
  return P_
 })();
/* corners go straight into typed arrays that double when full, so nothing is left behind for the collector. A model that is still bent after it is built (14a_wheels) keeps full precision until then: fine=1.
   P place, N normal x127, A colour as bytes and material x10, U sheet position; n corners so far */
let KCr=-9,KCg=-9,KCb=-9,KBr=0,KBg=0,KBb=0;const KBY=v=>Math.round(255*Math.pow(clamp(v,0,1),1/2.2));
class Kit{constructor(fine){this.n=0;this.cap=0;this.fine=fine;this.P=this.N=this.A=this.U=null;this.grow(fine?384:1536)}
 grow(c){const F=(T,o,k)=>{const q=new T(c*k);if(o)q.set(o);return q},H=this.fine?Float64Array:0;this.P=F(H||Float32Array,this.P,3);this.N=F(H||Int8Array,this.N,3);this.A=F(Uint8Array,this.A,4);this.U=F(Float32Array,this.U,2);this.cap=c}
 v8(x,y,z,nx,ny,nz,c,u,v){const i=this.n++;if(i>=this.cap)this.grow(this.cap*(this.cap>6e4?1.5:2)|0);const a=i*3,b=i*4,P=this.P,N=this.N,A=this.A;P[a]=x;P[a+1]=y;P[a+2]=z;N[a]=nx*127;N[a+1]=ny*127;N[a+2]=nz*127;
  /* neighbours share a colour: work it out only when it changes */if(c.r!==KCr)KBr=KBY(KCr=c.r);if(c.g!==KCg)KBg=KBY(KCg=c.g);if(c.b!==KCb)KBb=KBY(KCb=c.b);A[b]=KBr;A[b+1]=KBg;A[b+2]=KBb;A[b+3]=(c._m||0)*10;this.U[i*2]=u;this.U[i*2+1]=v}
 vt(p,n,c,u,v){this.v8(p[0],p[1],p[2],n[0],n[1],n[2],c,u,v)}
 quad(a,b,c,d,col,uv){this.q12(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2],d[0],d[1],d[2],col,uv)}
 q12(ax,ay,az,bx,by,bz,cx,cy,cz,dx,dy,dz,col,uv){const e0=bx-ax,e1=by-ay,e2=bz-az,f0=dx-ax,f1=dy-ay,f2=dz-az,g0=cx-ax,g1=cy-ay,g2=cz-az;let n0=e1*g2-e2*g1,n1=e2*g0-e0*g2,n2=e0*g1-e1*g0,l=Math.sqrt(n0*n0+n1*n1+n2*n2);if(l<1e-9){n0=g1*f2-g2*f1;n1=g2*f0-g0*f2;n2=g0*f1-g1*f0;l=Math.sqrt(n0*n0+n1*n1+n2*n2)||1}n0/=l;n1/=l;n2/=l;
  let u0,v0,u1,v1,u2,v2,u3,v3;if(uv){u0=u3=uv[0];v0=v1=uv[1];u1=u2=uv[0]+uv[2];v2=v3=uv[1]+uv[3]}else{const w=Math.sqrt(e0*e0+e1*e1+e2*e2),h=Math.sqrt(f0*f0+f1*f1+f2*f2),s=nr()*40,t=nr()*40;u0=s;v0=t;if(w>=h){u1=u2=s+w;v1=t;v2=v3=t+h;u3=s}else{u1=s;v1=v2=t+w;u2=u3=s+h;v3=t}}
  this.v8(ax,ay,az,n0,n1,n2,col,u0,v0);this.v8(bx,by,bz,n0,n1,n2,col,u1,v1);this.v8(cx,cy,cz,n0,n1,n2,col,u2,v2);this.v8(ax,ay,az,n0,n1,n2,col,u0,v0);this.v8(cx,cy,cz,n0,n1,n2,col,u2,v2);this.v8(dx,dy,dz,n0,n1,n2,col,u3,v3)}
 tri(a,b,c,col){const e0=b[0]-a[0],e1=b[1]-a[1],e2=b[2]-a[2],g0=c[0]-a[0],g1=c[1]-a[1],g2=c[2]-a[2];let n0=e1*g2-e2*g1,n1=e2*g0-e0*g2,n2=e0*g1-e1*g0;const l=Math.sqrt(n0*n0+n1*n1+n2*n2)||1;n0/=l;n1/=l;n2/=l;const k=Math.abs(n1)>.6?2:1;this.v8(a[0],a[1],a[2],n0,n1,n2,col,a[0],a[k]);this.v8(b[0],b[1],b[2],n0,n1,n2,col,b[0],b[k]);this.v8(c[0],c[1],c[2],n0,n1,n2,col,c[0],c[k])}
 /* the batch has its own copy now: 17 MB in all for the squares of the town, which nobody reads again */
 empty(){this.n=0;this.P=this.N=this.A=this.U=null;this.grow(8)}
 /* finished: only what is used, and no finer than it will be drawn */
 pack(){const m=this.n,F=(T,a,k)=>new T(a.subarray(0,m*k));this.P=F(Float32Array,this.P,3);this.N=F(Int8Array,this.N,3);this.A=F(Uint8Array,this.A,4);this.U=F(Float32Array,this.U,2);this.cap=m;return this}
 /* view=true: for a reader who copies it at once, so no copy is made here */
 geo(view){const g=new THREE.BufferGeometry(),m=this.n,S=(T,a,k)=>a instanceof T?view?a.subarray(0,m*k):a.slice(0,m*k):new T(a.subarray(0,m*k));g.setAttribute('position',new THREE.BufferAttribute(S(Float32Array,this.P,3),3));g.setAttribute('normal',new THREE.BufferAttribute(S(Int8Array,this.N,3),3,true));if(LITE){/* steps of 4 bytes, or the phone's card makes itself a second, larger copy */const s=g.attributes.normal.array,d=new Int8Array(m*4);for(let i=0,j=0,o=0;i<m;i++,j+=3,o+=4){d[o]=s[j];d[o+1]=s[j+1];d[o+2]=s[j+2]}g.setAttribute('normal',new THREE.BufferAttribute(d,4,true))}g.setAttribute('aM',new THREE.BufferAttribute(S(Uint8Array,this.A,4),4,true));g.setAttribute('aU',new THREE.BufferAttribute(S(Float32Array,this.U,2),2));this.P=this.N=this.A=this.U=null;return g}}
/* SP keeps the old drawing calls (box, quad, tri, poly) but sorts what it is given into map tiles; SP.fine=1 marks parts that only matter close up */
const RODC=new Float64Array(600),SP={fine:0,tgt:null,Z:new Map(),n:0,of(x,z){if(this.tgt)return this.tgt;const k=Math.floor(x/80)+','+Math.floor(z/80)+','+this.fine;let q=this.Z.get(k);if(!q)this.Z.set(k,q=new Kit());return q},
 tri(a,b,c,col){this.of(a[0],a[2]).tri(a,b,c,col)},quad(a,b,c,d,col,uv){this.of(a[0],a[2]).quad(a,b,c,d,col,uv)},
 poly(o,h,y,col,up=true){const f=typeof y==='function'?y:()=>y;o=o.slice();h=h.map(r=>r.slice());if(THREE.ShapeUtils.isClockWise(o))o.reverse();h.forEach(r=>{if(!THREE.ShapeUtils.isClockWise(r))r.reverse()});const all=[...o,...h.flat()];for(const t of THREE.ShapeUtils.triangulateShape(o,h)){const[a,b,c]=(up?t:[t[0],t[2],t[1]]).map(i=>[all[i].x,f(all[i].x,all[i].y),-all[i].y]);this.tri(a,b,c,col)}},
 box(cx,cn,y0,w,d,h,a,col,bot,uv){const c=Math.cos(a),s=Math.sin(a),w2=w/2,d2=d/2,K_=this.of(cx,-cn),y1=y0+h,
   x0=cx+-w2*c- -d2*s,z0=-(cn+-w2*s+-d2*c),x1=cx+w2*c- -d2*s,z1=-(cn+w2*s+-d2*c),x2=cx+w2*c-d2*s,z2=-(cn+w2*s+d2*c),x3=cx+-w2*c-d2*s,z3=-(cn+-w2*s+d2*c);
  K_.q12(x0,y0,z0,x1,y0,z1,x1,y1,z1,x0,y1,z0,col,uv);K_.q12(x1,y0,z1,x2,y0,z2,x2,y1,z2,x1,y1,z1,col);K_.q12(x2,y0,z2,x3,y0,z3,x3,y1,z3,x2,y1,z2,col);K_.q12(x3,y0,z3,x0,y0,z0,x0,y1,z0,x3,y1,z3,col);
  K_.q12(x0,y1,z0,x1,y1,z1,x2,y1,z2,x3,y1,z3,col);if(bot)K_.q12(x3,y0,z3,x2,y0,z2,x1,y0,z1,x0,y0,z0,col)},
 /* box with the edges planed off, so it catches the light */
 bev(cx,cn,y0,w,d,h,a,col,b=.008){b=Math.min(b,w*.45,d*.45,h*.45);const c=Math.cos(a),s=Math.sin(a),K_=this.of(cx,-cn),P=(u,v,y)=>[cx+u*c-v*s,y,-(cn+u*s+v*c)],w2=w/2,d2=d/2,R=(iu,iv,y)=>[[-w2+iu,-d2+iv],[w2-iu,-d2+iv],[w2-iu,d2-iv],[-w2+iu,d2-iv]].map(e=>P(...e,y)),B=R(b,b,y0),T_=R(b,b,y0+h);K_.quad(...T_,col);K_.quad(B[3],B[2],B[1],B[0],col);
  const F=(y)=>[[-w2+b,-d2],[w2-b,-d2],[w2,-d2+b],[w2,d2-b],[w2-b,d2],[-w2+b,d2],[-w2,d2-b],[-w2,-d2+b]].map(e=>P(...e,y)),L=F(y0+b),H=F(y0+h-b),ti=[0,1,1,2,2,3,3,0];for(let i=0;i<8;i++){const j=(i+1)%8;K_.quad(L[i],L[j],H[j],H[i],col);if(i%2===0){K_.quad(H[i],H[j],T_[ti[j]],T_[ti[i]],col);K_.quad(B[ti[i]],B[ti[j]],L[j],L[i],col)}}},
 rod(a,b,r,c,k=8,r2=r,caps=true){/* a,b as [x,y,-n]; smooth sided */
  const K_=this.of(a[0],a[2]),C_=RODC,ax=a[0],ay=a[1],az=a[2],bx=b[0],by=b[1],bz=b[2];let d0=bx-ax,d1=by-ay,d2=bz-az;const L=Math.sqrt(d0*d0+d1*d1+d2*d2)||1;d0/=L;d1/=L;d2/=L;const S_=Math.abs(d1)>.9,u0=S_?1:0,u1=S_?0:1,u2=0;let e0=d1*u2-d2*u1,e1=d2*u0-d0*u2,e2=d0*u1-d1*u0;const el=Math.sqrt(e0*e0+e1*e1+e2*e2)||1;e0/=el;e1/=el;e2/=el;const f0=d1*e2-d2*e1,f1=d2*e0-d0*e2,f2=d0*e1-d1*e0,s=nr()*30;for(let i=0;i<=k;i++){const t=i/k*6.28319,p=Math.cos(t),q=Math.sin(t);C_[i*3]=e0*p+f0*q;C_[i*3+1]=e1*p+f1*q;C_[i*3+2]=e2*p+f2*q}
  for(let i=0;i<k;i++){const j=i*3,n0=C_[j],n1=C_[j+1],n2=C_[j+2],m0=C_[j+3],m1=C_[j+4],m2=C_[j+5],v0=i/k*6.283*r,v1=(i+1)/k*6.283*r,Ax=ax+n0*r,Ay=ay+n1*r,Az=az+n2*r,Bx=ax+m0*r,By=ay+m1*r,Bz=az+m2*r,Dx=bx+n0*r2,Dy=by+n1*r2,Dz=bz+n2*r2,Ex=bx+m0*r2,Ey=by+m1*r2,Ez=bz+m2*r2;
   K_.v8(Ax,Ay,Az,n0,n1,n2,c,s+0,s+v0);K_.v8(Dx,Dy,Dz,n0,n1,n2,c,s+L,s+v0);K_.v8(Ex,Ey,Ez,m0,m1,m2,c,s+L,s+v1);K_.v8(Ax,Ay,Az,n0,n1,n2,c,s+0,s+v0);K_.v8(Ex,Ey,Ez,m0,m1,m2,c,s+L,s+v1);K_.v8(Bx,By,Bz,m0,m1,m2,c,s+0,s+v1);
   if(caps&&k>4){K_.v8(bx,by,bz,d0,d1,d2,c,s,s);K_.v8(Ex,Ey,Ez,d0,d1,d2,c,s+r,s);K_.v8(Dx,Dy,Dz,d0,d1,d2,c,s,s+r);if(r>.09){K_.v8(ax,ay,az,-d0,-d1,-d2,c,s,s);K_.v8(Ax,Ay,Az,-d0,-d1,-d2,c,s+r,s);K_.v8(Bx,By,Bz,-d0,-d1,-d2,c,s,s+r)}}}},
 count(){let n=0;for(const k of this.Z.values())n+=k.P?k.n/3:0;return n|0}};
/* a local frame: u along, w across, h up */
const kFrame=(x,n,a,y)=>{const c=Math.cos(a),s=Math.sin(a),X=(u,w)=>x+u*c-w*s,N=(u,w)=>n+u*s+w*c,p=(u,w,h)=>[X(u,w),y+h,-N(u,w)],f={x,n,a,y,X,N,p,
  box:(u,w,h,du,dw,dh,cc,ra=0)=>SP.box(X(u,w),N(u,w),y+h,du,dw,dh,a+ra,cc,h>.05),bev:(u,w,h,du,dw,dh,cc,ra=0,b)=>SP.bev(X(u,w),N(u,w),y+h,du,dw,dh,a+ra,cc,b),
  rod:(u,w,h,u2,w2,h2,r,cc,k=8,r2)=>SP.rod(p(u,w,h),p(u2,w2,h2),r,cc,k,r2),pipe:(L,r,cc,k=7)=>{for(let i=1;i<L.length;i++)SP.rod(p(...L[i-1]),p(...L[i]),r,cc,k,r,i===L.length-1)},
  quad:(A,B,C_,D_,cc,uv)=>SP.quad(p(...A),p(...B),p(...C_),p(...D_),cc,uv),tri:(A,B,C_,cc)=>SP.tri(p(...A),p(...B),p(...C_),cc),
  /* a printed board: centre u, face at w looking to -w (back=true looks to +w) */
  print:(u,w,h,du,dh,uv,back)=>{const Q_=KM('#ffffff','print');back?SP.quad(p(u+du/2,w,h),p(u-du/2,w,h),p(u-du/2,w,h+dh),p(u+du/2,w,h+dh),Q_,uv):SP.quad(p(u-du/2,w,h),p(u+du/2,w,h),p(u+du/2,w,h+dh),p(u-du/2,w,h+dh),Q_,uv)},
  lathe:(u,w,L,cc,k=12)=>{const K_=SP.of(X(u,w),-N(u,w));for(let i=1;i<L.length;i++){const[r0,h0]=L[i-1],[r1,h1]=L[i],dl=Math.hypot(r1-r0,h1-h0)||1,nr_=(h1-h0)/dl,ny=-(r1-r0)/dl,R=Math.max(r0,r1);for(let j=0;j<k;j++){const g=j/k*6.28319,q=(j+1)/k*6.28319,cg=Math.cos(g),sg=Math.sin(g),cq=Math.cos(q),sq=Math.sin(q),a0=u+cg*r0,a1=w+sg*r0,b0=u+cq*r0,b1=w+sq*r0,c0=u+cq*r1,c1=w+sq*r1,d0=u+cg*r1,d1=w+sg*r1,y0=y+h0,y1=y+h1,
   gx=Math.cos(g+a)*nr_,gz=-Math.sin(g+a)*nr_,qx=Math.cos(q+a)*nr_,qz=-Math.sin(q+a)*nr_,Ax=X(a0,a1),Az=-N(a0,a1),Cx=X(c0,c1),Cz=-N(c0,c1);
   K_.v8(Ax,y0,Az,gx,ny,gz,cc,g*R,h0);K_.v8(X(b0,b1),y0,-N(b0,b1),qx,ny,qz,cc,q*R,h0);K_.v8(Cx,y1,Cz,qx,ny,qz,cc,q*R,h1);K_.v8(Ax,y0,Az,gx,ny,gz,cc,g*R,h0);K_.v8(Cx,y1,Cz,qx,ny,qz,cc,q*R,h1);K_.v8(X(d0,d1),y1,-N(d0,d1),gx,ny,gz,cc,g*R,h1)}}},
  ob:(u,w,r)=>PLOB.push([X(u,w),N(u,w),r])};return f};
/* prototypes: built once near and once far, then placed by matrix */
// the outline of a model between shin and head height, as strips 25 cm deep: [from, to, across, top]
function footOf(g){const p=g.attributes.position.array,I=g.index?.array,c=I?I.length:p.length/3,R=new Map(),C=.25;let top=0;for(let i=0;i<p.length;i+=3)top=Math.max(top,p[i+1]);if(top<.3)return[];
 for(let i=0;i<c;i+=3){const a=(I?I[i]:i)*3,b=(I?I[i+1]:i+1)*3,d=(I?I[i+2]:i+2)*3,ax=p[a],ay=p[a+1],az=p[a+2],bx=p[b],by=p[b+1],bz=p[b+2],dx=p[d],dy=p[d+1],dz=p[d+2],y0=Math.min(ay,by,dy),y1=Math.max(ay,by,dy);if(y1<.24||y0>1.75)continue;const sq=(x,y,z)=>x*x+y*y+z*z,e=Math.sqrt(Math.max(sq(ax-bx,ay-by,az-bz),sq(dx-bx,dy-by,dz-bz),sq(ax-dx,ay-dy,az-dz))),q=clamp(Math.ceil(e/.14),1,60);let lj=NaN,li=NaN,S;
  for(let u=0;u<=q;u++)for(let v_=0;v_<=q-u;v_++){const s=u/q,t=v_/q,r=1-s-t,y=ay*r+by*s+dy*t;if(y<.24||y>1.75)continue;const j=Math.round(-(az*r+bz*s+dz*t)/C),i_=Math.round((ax*r+bx*s+dx*t)/C);if(j!==lj){S=R.get(j);if(!S)R.set(j,S=new Set());lj=j}else if(i_===li)continue;li=i_;S.add(i_)}}
 const o=[];for(const[j,S]of R){const L=[...S].sort((a,b)=>a-b);let s=L[0],e=s;for(let i=1;i<=L.length;i++){if(L[i]<=e+2){e=L[i];continue}o.push([s*C,e*C,j*C,top]);s=e=L[i]}}return o}
/* drawings whose close-up shape is a file of its own (14a_wheels.js): the drawing -> {n its outline in WWHEEL.foot, ask fetches it, true once it is here}. By drawing, not by name: two names may share one.
   lone: the close-up shape is no part of the one big batch but comes when you are near */
const KFILE=new Map(),kfile=k=>SLO.full?null:KFILE.get(PROTO.get(k).fn),lone=(k,l)=>!l&&(LITE||!!kfile(k));
/* a model is only noted here. It has two shapes, 0 for close up and 1 for further off, and each is built when it first has to be shown (bake), from its own run of random numbers */
const proto=(k,fn,far=170,nr_=38)=>{if(!PROTO.has(k))PROTO.set(k,{fn,far,nr:nr_,G_:[],id:[],B:[],foot:null});return k},
 bake=(k,l)=>{const p=PROTO.get(k);if(p.G_[l]||p.B[l])return p;const keep=_ns,o=SP.tgt,t=new Kit(1);_ns=1+Math.floor(hash('proto'+k+l)*2e9);SP.tgt=t;p.fn(kFrame(0,0,0,0),1-l);SP.tgt=o;_ns=keep;p.G_[l]=t.pack();return p},
 stand=(k,x,n,a,y,s=1)=>PITEMS.push([k,x,n,a,y,s]);
let KDEP=null;
function kitMat(){const P=PRINT.tex(),m=M(0xffffff,.7,0,{side:2});m.alphaToCoverage=true;m.alphaTest=.02;m.userData.u={tPr:{value:P.t},uPk:{value:P.k}};m.userData.memo=P.memo;
 patch(m,'attribute vec4 aM;attribute vec2 aU;varying vec4 vA;varying vec2 vU;varying vec3 vW;','vA=aM;vU=aU;vW=(batchingMatrix*vec4(transformed,1.)).xyz;',`varying vec4 vA;varying vec2 vU;varying vec3 vW;uniform sampler2D tPr;uniform float uPk;float kRo,kMe,kHt;
`+LMG+`float hb(vec2 p){return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.547);}
float rustN(vec2 p){return fbm(p*3.1)*.65+vn(p*23.)*.35;}
`,{'color_fragment':`#include <color_fragment>
 float ds=length(cameraPosition-vW),nk=1.-smoothstep(18.,70.,ds);int id=int(vA.a*25.5+.5);vec3 kc=pow(vA.rgb,vec3(2.2));kRo=.7;kMe=0.;kHt=0.;float up=clamp(normalize(cross(dFdx(vW),dFdy(vW))).y,-1.,1.);up=abs(up);
 float dirt=fbm(vW.xz*1.3+vW.y*.9);
 if(id==1){vec2 g=vec2(vU.x*1.1,vU.y*9.);float rg=fbm(g+vec2(0.,1.5*vn(vU*vec2(.7,2.)))),gr=vn(vec2(vU.x*3.,vU.y*85.)),cr=smoothstep(.74,.84,vn(vec2(vU.x*1.6,vU.y*48.)+9.));float kn=smoothstep(.055,.02,length(fract(vU*vec2(.9,4.))-.5)*mix(.25,1.,h21(floor(vU*vec2(.9,4.)))));float gf=vn(vec2(vU.x*4.,vU.y*210.)),bd_=vn(vec2(vU.x*.35,vU.y*7.));kc*=.84+.32*rg;kc*=.86+.28*bd_;kc*=1.+((gr-.5)*.26+(gf-.5)*.30)*nk;kc*=1.-.40*cr*nk;kc*=1.-.35*kn*nk;kc=mix(kc,vec3(dot(kc,vec3(.36)))*vec3(1.05,1.,.93),clamp(.42+.35*up+.3*smoothstep(.35,.75,dirt),0.,.92));kRo=mix(.82,.42,uWet);kHt=(gr*.4-cr)*.0016;}
 else if(id==15){float gr=vn(vec2(vU.x*2.,vU.y*26.));kc*=.80+.3*fbm(vec2(vU.x*.8,vU.y*5.))+(gr-.5)*.12*nk;kRo=.75;}
 else if(id==2){float br=vn(vec2(vU.x*3.,vU.y*150.));kMe=.85;kRo=.30+.22*fbm(vU*5.)+.08*br*nk;kc*=.92+.12*br*nk;}
 else if(id==3){float r_=fbm(vU*vec2(5.,2.2)+vW.xz*.3)*.72+vn(vU*vec2(31.,13.))*.28;float ch=smoothstep(.735,.765,r_)*nk;kc*=.88+.22*dirt;kc*=1.-.14*smoothstep(.45,.8,vn(vec2(vU.y*9.,vU.x*.6)+3.));kc=mix(kc,mix(vec3(.14,.055,.022),vec3(.26,.11,.045),vn(vU*60.)),ch*.85);kRo=mix(.42+.2*dirt,.9,ch);}
 else if(id==4){vec3 s=surfA(1.,vU/2.3);kc*=mix(vec3(1.),s,.75);kc*=.80+.36*fbm(vU*.9);kc*=1.-.30*smoothstep(.5,.8,vn(vec2(vU.x*2.6,vU.y*.35)));vec2 hp=fract(vU/vec2(1.2,.6))-.5;kRo=mix(.92,.4,uWet);}
 else if(id==5){vec2 gp=mod(vW.xz*170.,512.);float sp=hb(gp)*.6+hb(gp*.5+3.)*.4;kc*=mix(1.,.45+1.1*sp,smoothstep(11.,2.,ds));kc*=.9+.2*vn(vW.xz*14.);kc*=.86+.24*dirt;kRo=.95;}
 else if(id==6){kc*=.84+.26*vn(vec2(vU.x*2.6,vU.y*.8))+(.5-abs(fract(vU.x*420.)-.5))*.06*nk;kRo=.92;}
 else if(id==7){kc=pow(texture2D(tPr,vec2(vU.x,1.-(1.-vU.y)*uPk)).rgb,vec3(1.));kc*=.90+.14*dirt;kRo=.34;}
 else if(id==8){float r_=rustN(vU*.8+vW.y*.4);kMe=.55;kc=mix(kc*(.72+.36*vn(vU*30.)),vec3(.52,.53,.52),.35*smoothstep(.45,.62,r_));kc=mix(kc,vec3(.15,.072,.036)*(.6+.8*vn(vU*44.)),.7*smoothstep(.76,.84,r_));kRo=.52+.25*smoothstep(.45,.62,r_);}
 else if(id==9){float fo=vn(vec2(vU.x*1.4,vU.y*.35));kc*=.45+.4*fo;vec2 q=abs(fract(vU*46.)-.5);float hole=smoothstep(.30,.36,min(q.x,q.y)*2.);diffuseColor.a=mix(.80,1.-hole*.72,smoothstep(12.,4.,ds));kRo=.9;}
 else if(id==10){float s=fbm(vW.xz*7.);kc*=.45+1.1*s;kc=mix(kc,kc*vec3(1.35,1.2,1.),step(.86,vn(vW.xz*31.)));kRo=mix(1.,1.5,uWet);kHt=s*.05;}
 else if(id==11){kc*=.93+.12*dirt;kRo=.30;}
 else if(id==12){kc*=surfA(0.,vU/1.9)*1.1;kRo=.92;}
 else if(id==13){vec2 pc=vec2(.05,.2),q=vU/pc,fw=fwidth(q)+1e-4;vec2 l=vec2(.0045)/pc,d=abs(fract(q-.5)-.5);vec2 a2=clamp((l*.5-d)/fw+.5,0.,1.);a2=mix(a2,l,smoothstep(.25,.9,fw));diffuseColor.a=clamp(max(a2.x,a2.y)*1.1,0.,1.);kRo=.5;kMe=.3;}
 else if(id==14){kRo=.07;kMe=.25;}
 else if(id==16){float fa=smoothstep(50.,82.,ds);if(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))>fa)discard;float a=fbm(vW.xz*.33),b=vn(vW.xz*2.7);kc=mix(vec3(.115,.150,.040),vec3(.27,.225,.115),smoothstep(.35,.62,a+.25*(b-.5)));kc=mix(kc,vec3(.42,.40,.33),step(.80,vn(vW.xz*3.3+9.))*smoothstep(.45,.6,fbm(vW.xz*.2+40.))*.6);kc*=.55+.8*b*vn(vW.xz*6.1);kRo=.95;}
 else if(id==17){vec3 t=pow(texture2D(tPr,vec2(vU.x,1.-(1.-vU.y)*uPk)).rgb,vec3(1.));float w=step(2.98,vA.r+vA.g+vA.b);kc=mix(kc*dot(t,vec3(.25,.45,.40))*5.2,t,w);kc*=.80+.30*dirt;kRo=.62;}
 else if(id==18){kc*=.92+.12*dirt;kc=mix(kc,vec3(.20,.19,.17),.35*smoothstep(.60,.80,vn(vU*vec2(26.,19.)))*smoothstep(.5,.7,dirt)*nk);kRo=.20+.22*dirt;}
 else if(id==19){${/* weathering steel: one deep brown skin, streaked where the rain runs, never patched with zinc */''}float r_=fbm(vU*vec2(2.2,1.1)+3.),s_=vn(vec2(vU.x*13.,vU.y*.8))*.6+vn(vec2(vU.x*37.,vU.y*2.1))*.4;kc=mix(vec3(.155,.066,.034),vec3(.300,.128,.058),smoothstep(.30,.70,r_*.7+vn(vU*9.)*.3));kc*=.74+.42*s_;kc*=1.+(vn(vU*70.)-.5)*.30*nk;kc=mix(kc,kc*.55,smoothstep(.62,.80,s_)*.5);kRo=.88;}
 else if(id==20||id==22){kRo=.6;}
 else if(id==21){kc=texture2D(tPr,vec2(vU.x,1.-(1.-vU.y)*uPk)).rgb;kRo=.3;}
 else {kc*=.88+.24*dirt;}
 if(id<20&&id!=7&&id!=13&&id!=18)kc*=mix(1.,.80,uWet*.8);diffuseColor.rgb*=kc;`,
 'alphatest_fragment':mobile?'if(diffuseColor.a<.02+.96*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))))discard;':'if(diffuseColor.a<.02)discard;','roughnessmap_fragment':'float roughnessFactor=clamp(mix(kRo,kRo*.6,uWet),.05,1.);','metalnessmap_fragment':'float metalnessFactor=kMe;',
 'normal_fragment_maps':`{vec3 vp=-vViewPosition;vec3 sx=dFdx(vp),sy=dFdy(vp),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gg=sign(dt)*(dFdx(kHt)*r1+dFdy(kHt)*r2);normal=normalize(mix(normal,normalize(abs(dt)*normal-gg),nk));}`,
 'aomap_fragment':'float gvis=skyAt(vW,0.);'+VIS+`
  if(uWet>.01)reflectedLight.indirectSpecular*=1.-.8*uWet*smoothstep(.8,.97,up);
  if(id==6||id==9){vec3 fn=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(fn,cameraPosition-vW)<0.)fn=-fn;reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*max(-dot(fn,uSunD),0.)*.09;}`,'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*(lampAt(vW.xz)*uNight*.55+(id>19?mix(.55,1.5,uNight)*(id==20?1.6:id==21?.8:.24):0.));'});
 return m}
/* everything of the kit that is on the map: what is drawn from how near to how far */
const KSEE=[],KLP=new V3(1e9,0,0);
NATF.push(()=>{const p=cam.position;if(p.distanceToSquared(KLP)<.5)return;KLP.copy(p);for(let j=0;j<KSEE.length;j++){const t=KSEE[j],d=hyp3(t.x-p.x,t.y-p.y,t.z-p.z)-t.r,w=d>=t.a&&d<t.b;if(w!==t.v){t.v=w;t.B.setVisibleAt(t.i,w);const u=t.B.userData;if(u.on!==undefined)t.B.visible=(u.on+=w?1:-1)>0}}});
/* The kit has just four attributes. Fold identical corners in place once the last shape is in,
   before the first upload. A small table remembers recent corners (usually the last triangle).
   A collision costs a missed saving, never a changed triangle. */
function kitSeal(B){
 const g=B.geometry,{position:p,normal:d,aM:m,aU:u}=g.attributes,n=p?.count;
 // The depth shader discards wire mesh and meadow grass. Skip a whole run only
 // when every corner has the same discarded material, before sharing its corners.
 for(const a of B._geometryInfo){
  const i=a.start*4+3,end=i+a.count*4,k=m.array[i];
  if(k===130||k===160){let j=i;while(j<end&&m.array[j]===k)j+=4;a.noShadow=j===end;
   if(a.noShadow&&!B.fl.depth){B.fl.main=B._multiDrawCounts;B.fl.depth=new Int32Array(B._maxInstanceCount)}}
 }
 if(SHARE.on&&n>=SHARE.min){
  const t=performance.now(),P=new Uint32Array(p.array.buffer),U=new Uint32Array(u.array.buffer),M=new Uint32Array(m.array.buffer),D=d.itemSize===4?new Uint32Array(d.array.buffer):d.array,
   w=d.itemSize===4?1:3,H=new Int32Array(4096).fill(-1),I=n<65536?new Uint16Array(n):new Uint32Array(n);
  let c=0;
  for(let i=0;i<n;i++){
   const a=i*3,b=i*2,r=i*w,h=Math.imul(P[a]^Math.imul(P[a+1],31)^Math.imul(P[a+2],997)^D[r]^U[b]^Math.imul(U[b+1],71),0x9e3779b1)>>>20,j=H[h],x=j*3,y=j*2,z=j*w;
   if(j>=0&&P[x]===P[a]&&P[x+1]===P[a+1]&&P[x+2]===P[a+2]&&M[j]===M[i]&&U[y]===U[b]&&U[y+1]===U[b+1]&&D[z]===D[r]&&(w===1||D[z+1]===D[r+1]&&D[z+2]===D[r+2])){I[i]=j;continue}
   P[c*3]=P[a];P[c*3+1]=P[a+1];P[c*3+2]=P[a+2];M[c]=M[i];U[c*2]=U[b];U[c*2+1]=U[b+1];
   D[c*w]=D[r];if(w===3){D[c*w+1]=D[r+1];D[c*w+2]=D[r+2]}
   I[i]=H[h]=c++
  }
  if(c<n){
   // BatchedMesh allocated each attribute independently. The unused
   // tail belongs to this batch too. Remember that ownership before
   // keeping a shorter view so the upload can free both parts together.
   for(const k in g.attributes){
    const a=g.attributes[k];
    const full=a.array.byteLength===a.array.buffer.byteLength;
    a.clearUpdateRanges();a.count=c;a.array=a.array.subarray(0,c*a.itemSize);
    if(full)LEAN.sealed.add(a.array)
   }
   g.setIndex(new THREE.BufferAttribute(I,1));SHARE.n++;SHARE.was+=n;SHARE.now+=c;SHARE.ms+=performance.now()-t
  }
 }
 // Both drawing lists take byte offsets. Three's own ranges stay in corners.
 for(let i=0;i<B._geometryInfo.length;i++){
  const a=B._geometryInfo[i];
  a.byteStart=a.start*(g.index?.array.BYTES_PER_ELEMENT||1);
  // The first copy might arrive after the arrays have been released.
  if(!a.boundingSphere)B.getBoundingSphereAt(i,_bs)
 }
}
/* shapes that stand where they were drawn (tiles: [kit, fine]) and models (names: [model, 0 or 1]) with n places to put them, in one draw */
function kitBatch(m,tiles,names=[],n=0,own){let nv=0;
 if(PARK.on&&!own){/* phones: detail drawn only within 60 m is a batch for each tile, off the card when nobody is near */const c=ZONE.cur;ZONE.cur=null;for(const t of tiles)if(t[1]){const B=kitBatch(m,[t],[],0,true),e=KSEE[KSEE.length-1];B.userData.on=1;PARK.add([B],[e.x,-e.z,,e.r],60)}ZONE.cur=c;tiles=tiles.filter(t=>!t[1]);if(!tiles.length&&!names.length)return}for(const[q]of tiles)nv+=q.n;for(const[k,l]of names)if(!lone(k,l))nv+=bake(k,l).G_[l].n;
 // counted first, then handed over one at a time, so the corners are never all in memory twice
 const B=new THREE.BatchedMesh(tiles.length+n,nv,0,m);B.sortObjects=false;B.frustumCulled=false;B.castShadow=B.receiveShadow=true;B.userData.live=1;stillBatch(B);const mt=new THREE.Matrix4();
 for(const[q,fine]of tiles){const g=q.ready||q.geo(true);q.ready=null;g.computeBoundingSphere();const s=g.boundingSphere,i=B.addInstance(B.addGeometry(g));B.setMatrixAt(i,mt);KSEE.push({B,i,x:s.center.x,y:s.center.y,z:s.center.z,r:s.radius,a:-1e9,b:fine?60:PHONE?PHONE.kit:2500,v:true});g.dispose();if(LITE)q.empty()}
 for(const[k,l]of names){const p=PROTO.get(k);if(lone(k,l)){/* only its outline now; the shape itself when somebody is near (kitNear) */const F=kfile(k);if(F){const[fine,f]=WWHEEL.foot[F.n];if(!p.foot||!fine)p.foot=f}else{const g=bake(k,0).G_[0],c=g.n,q=g.geo(true);if(!p.foot||c<=6000)p.foot=footOf(q)}p.G_[0]=null;KN.set(k,{k,p,m,B:null,Q:[],need:F?.ask});continue}const c=p.G_[l].n,g=p.G_[l].geo(true);/* what it takes up on the ground: from the close-up shape, unless that is very fine */if(!p.foot||l===0&&c<=6000)p.foot=footOf(g);const F=!l&&KFILE.get(p.fn);if(F){/* ?shot: is the outline on file still the shape's own? */const f=[c>6000?1:0,p.foot];if(JSON.stringify(f)!==JSON.stringify(WWHEEL.foot?.[F.n])){(window.FOOT||(window.FOOT={}))[F.n]=f;console.warn('outline of '+k+' is out of date: wheels_outline.mjs')}}p.id[l]=B.addGeometry(g);p.B[l]=B;p.G_[l]=null}
 kitSeal(B);kitRuns(B,tiles.length);if(!KDEP){const dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:2});dm.onBeforeCompile=s=>{s.vertexShader='attribute vec4 aM;varying float vI;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvI=aM.a*25.5;');s.fragmentShader='varying float vI;\n'+s.fragmentShader.replace('#include <alphatest_fragment>','if(abs(vI-13.)<.4||abs(vI-16.)<.4)discard;if(abs(vI-9.)<.4&&fract(gl_FragCoord.x*.5+gl_FragCoord.y*.25)<.3)discard;')};KDEP=dm}B.customDepthMaterial=KDEP;KLP.set(1e9,0,0);scene.add(B);return B}
const kitPut=(()=>{const mt=new THREE.Matrix4(),q=new THREE.Quaternion(),Y=new V3(0,1,0),A=new V3(),S=new V3();return(it,l,b)=>{const[k,x,n,a,y,s]=it,p=PROTO.get(k),B=b||p.B[l];if(!B){KN.get(k).Q.push(it);return}const i=B.addInstance(b?0:p.id[l]);B.setMatrixAt(i,mt.compose(A.set(x,y,-n),q.setFromAxisAngle(Y,a),S.set(s,s,s)));B.setVisibleAt(i,false);const e={B,i,x,y,z:-n,r:0,a:l&&(lone(k,0)?KN.get(k)?.B:true)?p.nr:-1e9,b:l?p.far:p.nr,v:false};KSEE.push(e);if(l&&lone(k,0))(p.E||(p.E=[])).push(e)}})();
/* Phones, and on computers the models with a file of their own: the close-up shape of a model is on the card only while you are near one of its places, a batch for each model. Until it is there the far shape stands in for it,
   so there is never a gap. Its random numbers and its prints are those of the first time, so it is the same thing again. */
const KN=new Map(),kitNear=(X,N,Y,all)=>{let best=null,bd=1e9;for(const e of KN.values()){let d=1e9;for(const q of e.Q)d=Math.min(d,Math.hypot(q[1]-X,q[2]-N,Y===undefined?0:q[4]-Y));d-=e.p.nr;
  if(e.B){if(LITE&&d>120){/* far behind: off the card */for(const q of e.p.E||[])q.a=-1e9;let k=0;for(const q of KSEE)if(q.B!==e.B)KSEE[k++]=q;KSEE.length=k;scene.remove(e.B);e.B.dispose();e.B=null;KLP.set(1e9,0,0)}}
  else if(e.need){/* 45 to 70 m away; not before the ride, that has more urgent things to fetch */if(d<30&&window.PLAY&&!e.ask){e.ask=true;e.need().then(ok=>{if(ok)e.need=null;else setTimeout(()=>{e.ask=false},8000)})}}
  else if(d<50&&(all||d<bd)){bd=d;best=e;if(all)kitClose(e)}}if(best&&!all)kitSoon(best)},
 kitShape=({k,p,m})=>{PRINT.held=m.userData.memo;p.G_[0]=null;const c=bake(k,0).G_[0];PRINT.held=null;return c},
 // on the way: the drawing, its corners and the batch in three pictures, not in one
 kitSoon=async e=>{if(e.soon)return;e.soon=true;const c=kitShape(e);await frames(2);const g=c.geo(true);await frames(2);e.soon=false;if(!e.B)kitClose(e,c,g)},
 kitClose=(e,c=kitShape(e),g=c.geo(true))=>{const{k,p,m,Q}=e;const B=new THREE.BatchedMesh(Q.length,c.n,0,m);B.sortObjects=false;B.frustumCulled=false;B.castShadow=B.receiveShadow=true;B.userData.live=1;stillBatch(B);B.userData.on=0;B.userData.shown=1;B.visible=false;B.customDepthMaterial=KDEP;
  B.addGeometry(g);kitSeal(B);p.G_[0]=null;for(const q of Q)kitPut(q,0,B);for(const q of p.E||[])q.a=p.nr;e.B=B;KLP.set(1e9,0,0);scene.add(B)};
setInterval(()=>{if(KN.size&&(window.PLAY||window.READY)&&!document.hidden){const p=cam.position;kitNear(p.x,-p.z,p.y)}},250);
/* a place further off: when its turn comes (00d_zone.js) */
const later=(x,n,r,fn)=>ZONE.q.push([x,n,fn,r]);
/* whatever fn draws with SP becomes a batch of its own */
const kitLate=async fn=>{const Z=SP.Z;SP.Z=new Map();const mine=SP.Z;await fn();SP.Z=Z;const L=[...mine].filter(e=>e[1].n).map(([k,q])=>[q,+k.split(',')[2]]);for(const[q]of L){q.ready=q.geo(true);await ZONE.rest()}if(L.length)kitBatch(KMAT,L)};
let KMAT=null;
async function kitMesh(){// what can be seen from the start now, the rest in blocks of 240 m
 const near=[],G=new Map();for(const[k,q]of SP.Z){if(!q.n)continue;const[i,j,f]=k.split(',').map(Number),x=i*80+40,n=-j*80-40;if(SLO.full||ZONE.seen(x,n,60)){near.push([q,f]);continue}const a=Math.floor(x/240),b=Math.floor(n/240),g=a+','+b;(G.get(g)||G.set(g,[]).get(g)).push([q,f]);if(LITE)q.pack()/* it waits until you come near: without the room left over from growing */}
 const by=new Map();for(const q of PITEMS){if(q[0]==='cover')continue;/* 16b_street.js lays them in the slope of the ground */if(!SLO.full&&AREA.gone(q[1],q[2],PROTO.get(q[0]).far+20))/* never drawn as far as from here to the edge of the map */continue;const g=by.get(q[0]);g?g.push(q):by.set(q[0],[q])}
 const now=[],then=[],at0=(q,r)=>Math.hypot(q[1]+13.2,q[2]-596)<r||r>200&&ZONE.seen(q[1],q[2],0);let n=0;
 for(const[k,L]of by)for(const l of[0,1])if(SLO.full||L.some(q=>at0(q,l?210:PROTO.get(k).nr+25))){now.push([k,l]);if(!lone(k,l))n+=L.length}else then.push([k,l]);
 for(const[k,l]of now)bake(k,l);
 KMAT=kitMat();kitBatch(KMAT,near,now,n);const wait=[];for(const[k,l]of now)for(const q of by.get(k))SLO.full||lone(k,l)||at0(q,420)?kitPut(q,l):wait.push([q,l]);if(LITE)kitNear(-13.2,596,undefined,true);
 for(const[g,L]of G){const[a,b]=g.split(',').map(Number);later(a*240+120,b*240+120,170,async()=>{for(const[q]of L){q.ready=q.geo(true);await ZONE.rest()}kitBatch(KMAT,L)})}
 // the rest of the models, first thing after the start: their places, their prints, and what you can bump into
 if(!SLO.full)later(0,0,1e5,async()=>{for(let i=0;i<wait.length;i++){if(i%400===0)await ZONE.rest();kitPut(...wait[i])}KLP.set(1e9,0,0);let m=0;for(const[k,l]of then){if(!lone(k,l))m+=by.get(k).length;bake(k,l);await ZONE.rest()}if(!then.length)return;kitBatch(kitMat(),[],then,m);let i=0;for(const[k,l]of then)for(const q of by.get(k)){if(i++%400===0)await ZONE.rest();kitPut(q,l);if(!l)solItem(q)}KLP.set(1e9,0,0)});
 console.info('kit',JSON.stringify({tiles:near.length,items:PITEMS.length,models:now.length,later:then.length}))}

