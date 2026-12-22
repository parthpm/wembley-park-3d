/* ---------- a kit of parts for everything made by hand: timber, steel, paint, concrete, cloth, print ----------
   Colours carry a material. All of it goes into one batched mesh: map tiles for one-off things, prototypes for repeated ones, each with a near and a far version. */
const MAT={paint:3,wood:1,steel:2,conc:4,rubber:5,cloth:6,print:7,galv:8,net:9,soil:10,plastic:11,brick:12,mesh:13,glass:14,ply:15,sward:16,pic:17,gloss:18},
 KM=(hex,m)=>{const c=new C(hex);c._m=MAT[m];return c},
 /* printed panels: one sheet, filled as they are asked for */
 PRINT=(()=>{const[c,g]=canv(2048,4096);g.fillStyle='#888';g.fillRect(0,0,2048,4096);let x=0,y=0,h=0;const memo=new Map();const P_={c,used:0,add(key,w,H,draw){if(memo.has(key))return memo.get(key);if(x+w+4>2048){x=0;y+=h+4;h=0}g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,H);g.clip();draw(g,w,H);g.restore();const r=[x/2048,1-(y+H)/4096,w/2048,H/4096];x+=w+4;h=Math.max(h,H);memo.set(key,r);P_.used=y+H;if(y+H>4096)console.warn('print sheet full');return r},tex(){const t=tex(c);t.generateMipmaps=true;return t}};return P_})();
class Kit{constructor(){this.P=[];this.N=[];this.A=[];this.U=[]}
 vt(p,n,c,u,v){this.P.push(p[0],p[1],p[2]);this.N.push(n[0]*127,n[1]*127,n[2]*127);this.A.push(c.r,c.g,c.b,c._m||0);this.U.push(u,v)}
 quad(a,b,c,d,col,uv){const e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],f=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],g=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[e[1]*g[2]-e[2]*g[1],e[2]*g[0]-e[0]*g[2],e[0]*g[1]-e[1]*g[0]],l=Math.hypot(...n);if(l<1e-9){n=[g[1]*f[2]-g[2]*f[1],g[2]*f[0]-g[0]*f[2],g[0]*f[1]-g[1]*f[0]];l=Math.hypot(...n)||1}n=n.map(q=>q/l);const w=Math.hypot(...e),h=Math.hypot(...f);let U;if(uv)U=[[uv[0],uv[1]],[uv[0]+uv[2],uv[1]],[uv[0]+uv[2],uv[1]+uv[3]],[uv[0],uv[1]+uv[3]]];else{const s=nr()*40,t=nr()*40;U=w>=h?[[s,t],[s+w,t],[s+w,t+h],[s,t+h]]:[[s,t],[s,t+w],[s+h,t+w],[s+h,t]]}
  this.vt(a,n,col,...U[0]);this.vt(b,n,col,...U[1]);this.vt(c,n,col,...U[2]);this.vt(a,n,col,...U[0]);this.vt(c,n,col,...U[2]);this.vt(d,n,col,...U[3])}
 tri(a,b,c,col){const e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],g=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[e[1]*g[2]-e[2]*g[1],e[2]*g[0]-e[0]*g[2],e[0]*g[1]-e[1]*g[0]],l=Math.hypot(...n)||1;for(let i=0;i<3;i++)n[i]/=l;const up=Math.abs(n[1])>.6;for(const p of[a,b,c])this.vt(p,n,col,p[0],up?p[2]:p[1])}
 geo(){const g=new THREE.BufferGeometry(),n=this.P.length/3,q=new Uint8Array(n*4);for(let i=0;i<n;i++){for(let k=0;k<3;k++)q[i*4+k]=Math.round(255*Math.pow(clamp(this.A[i*4+k],0,1),1/2.2));q[i*4+3]=this.A[i*4+3]*10}g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(this.P),3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(this.N),3,true));g.setAttribute('aM',new THREE.BufferAttribute(q,4,true));g.setAttribute('aU',new THREE.BufferAttribute(new Float32Array(this.U),2));this.P=this.N=this.A=this.U=null;return g}}
/* SP keeps the old drawing calls (box, quad, tri, poly) but sorts what it is given into map tiles; SP.fine=1 marks parts that only matter close up */
const SP={fine:0,tgt:null,Z:new Map(),n:0,of(x,z){if(this.tgt)return this.tgt;const k=Math.floor(x/80)+','+Math.floor(z/80)+','+this.fine;let q=this.Z.get(k);if(!q)this.Z.set(k,q=new Kit());return q},
 tri(a,b,c,col){this.of(a[0],a[2]).tri(a,b,c,col)},quad(a,b,c,d,col,uv){this.of(a[0],a[2]).quad(a,b,c,d,col,uv)},
 poly(o,h,y,col,up=true){const f=typeof y==='function'?y:()=>y;o=o.slice();h=h.map(r=>r.slice());if(THREE.ShapeUtils.isClockWise(o))o.reverse();h.forEach(r=>{if(!THREE.ShapeUtils.isClockWise(r))r.reverse()});const all=[...o,...h.flat()];for(const t of THREE.ShapeUtils.triangulateShape(o,h)){const[a,b,c]=(up?t:[t[0],t[2],t[1]]).map(i=>[all[i].x,f(all[i].x,all[i].y),-all[i].y]);this.tri(a,b,c,col)}},
 box(cx,cn,y0,w,d,h,a,col,bot,uv){const c=Math.cos(a),s=Math.sin(a),P=(u,v,y)=>[cx+u*c-v*s,y,-(cn+u*s+v*c)],w2=w/2,d2=d/2,q=[[-w2,-d2],[w2,-d2],[w2,d2],[-w2,d2]],K_=this.of(cx,-cn);for(let i=0;i<4;i++){const e=q[i],f=q[(i+1)%4];K_.quad(P(...e,y0),P(...f,y0),P(...f,y0+h),P(...e,y0+h),col,uv&&i===0?uv:undefined)}K_.quad(...q.map(e=>P(...e,y0+h)),col);if(bot)K_.quad(...[3,2,1,0].map(i=>P(...q[i],y0)),col)},
 /* box with the edges planed off, so it catches the light */
 bev(cx,cn,y0,w,d,h,a,col,b=.008){b=Math.min(b,w*.45,d*.45,h*.45);const c=Math.cos(a),s=Math.sin(a),K_=this.of(cx,-cn),P=(u,v,y)=>[cx+u*c-v*s,y,-(cn+u*s+v*c)],w2=w/2,d2=d/2,R=(iu,iv,y)=>[[-w2+iu,-d2+iv],[w2-iu,-d2+iv],[w2-iu,d2-iv],[-w2+iu,d2-iv]].map(e=>P(...e,y)),B=R(b,b,y0),T_=R(b,b,y0+h);K_.quad(...T_,col);K_.quad(B[3],B[2],B[1],B[0],col);
  const F=(y)=>[[-w2+b,-d2],[w2-b,-d2],[w2,-d2+b],[w2,d2-b],[w2-b,d2],[-w2+b,d2],[-w2,d2-b],[-w2,-d2+b]].map(e=>P(...e,y)),L=F(y0+b),H=F(y0+h-b),ti=[0,1,1,2,2,3,3,0];for(let i=0;i<8;i++){const j=(i+1)%8;K_.quad(L[i],L[j],H[j],H[i],col);if(i%2===0){K_.quad(H[i],H[j],T_[ti[j]],T_[ti[i]],col);K_.quad(B[ti[i]],B[ti[j]],L[j],L[i],col)}}},
 rod(a,b,r,c,k=8,r2=r,caps=true){/* a,b as [x,y,-n]; smooth sided */
  const K_=this.of(a[0],a[2]),d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(...d)||1;d[0]/=L;d[1]/=L;d[2]/=L;const u=Math.abs(d[1])>.9?[1,0,0]:[0,1,0];let e=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];const el=Math.hypot(...e)||1;e=e.map(q=>q/el);const f=[d[1]*e[2]-d[2]*e[1],d[2]*e[0]-d[0]*e[2],d[0]*e[1]-d[1]*e[0]],s=nr()*30,C_=[];for(let i=0;i<=k;i++){const t=i/k*6.28319,p=Math.cos(t),q=Math.sin(t);C_.push([e[0]*p+f[0]*q,e[1]*p+f[1]*q,e[2]*p+f[2]*q])}
  const at=(m,n,r)=>[m[0]+n[0]*r,m[1]+n[1]*r,m[2]+n[2]*r];for(let i=0;i<k;i++){const n=C_[i],m=C_[i+1],A=at(a,n,r),B=at(a,m,r),D_=at(b,n,r2),E=at(b,m,r2),v0=i/k*6.283*r,v1=(i+1)/k*6.283*r;for(const[p,q,U,V]of[[A,n,0,v0],[D_,n,L,v0],[E,m,L,v1],[A,n,0,v0],[E,m,L,v1],[B,m,0,v1]])K_.vt(p,q,c,s+U,s+V);if(caps&&k>4){K_.vt(b,d,c,s,s);K_.vt(E,d,c,s+r,s);K_.vt(D_,d,c,s,s+r);if(r>.09){const e_=[-d[0],-d[1],-d[2]];K_.vt(a,e_,c,s,s);K_.vt(A,e_,c,s+r,s);K_.vt(B,e_,c,s,s+r)}}}},
 count(){let n=0;for(const k of this.Z.values())n+=k.P?k.P.length/9:0;return n|0}};
/* a local frame: u along, w across, h up */
const kFrame=(x,n,a,y)=>{const c=Math.cos(a),s=Math.sin(a),X=(u,w)=>x+u*c-w*s,N=(u,w)=>n+u*s+w*c,p=(u,w,h)=>[X(u,w),y+h,-N(u,w)],f={x,n,a,y,X,N,p,
  box:(u,w,h,du,dw,dh,cc,ra=0)=>SP.box(X(u,w),N(u,w),y+h,du,dw,dh,a+ra,cc,h>.05),bev:(u,w,h,du,dw,dh,cc,ra=0,b)=>SP.bev(X(u,w),N(u,w),y+h,du,dw,dh,a+ra,cc,b),
  rod:(u,w,h,u2,w2,h2,r,cc,k=8,r2)=>SP.rod(p(u,w,h),p(u2,w2,h2),r,cc,k,r2),pipe:(L,r,cc,k=7)=>{for(let i=1;i<L.length;i++)SP.rod(p(...L[i-1]),p(...L[i]),r,cc,k,r,i===L.length-1)},
  quad:(A,B,C_,D_,cc,uv)=>SP.quad(p(...A),p(...B),p(...C_),p(...D_),cc,uv),tri:(A,B,C_,cc)=>SP.tri(p(...A),p(...B),p(...C_),cc),
  /* a printed board: centre u, face at w looking to -w (back=true looks to +w) */
  print:(u,w,h,du,dh,uv,back)=>{const Q_=KM('#ffffff','print');back?SP.quad(p(u+du/2,w,h),p(u-du/2,w,h),p(u-du/2,w,h+dh),p(u+du/2,w,h+dh),Q_,uv):SP.quad(p(u-du/2,w,h),p(u+du/2,w,h),p(u+du/2,w,h+dh),p(u-du/2,w,h+dh),Q_,uv)},
  lathe:(u,w,L,cc,k=12)=>{const K_=SP.of(X(u,w),-N(u,w));for(let i=1;i<L.length;i++){const[r0,h0]=L[i-1],[r1,h1]=L[i],dl=Math.hypot(r1-r0,h1-h0)||1,nr_=(h1-h0)/dl,ny=-(r1-r0)/dl;for(let j=0;j<k;j++){const g=j/k*6.28319,q=(j+1)/k*6.28319,V=(r,h,t)=>p(u+Math.cos(t)*r,w+Math.sin(t)*r,h),M_=t=>[Math.cos(t+a)*nr_,ny,-Math.sin(t+a)*nr_],A=V(r0,h0,g),B=V(r0,h0,q),C_=V(r1,h1,q),D_=V(r1,h1,g),n0=M_(g),n1=M_(q);for(const[P,n_,U,Vv]of[[A,n0,g,h0],[B,n1,q,h0],[C_,n1,q,h1],[A,n0,g,h0],[C_,n1,q,h1],[D_,n0,g,h1]])K_.vt(P,n_,cc,U*Math.max(r0,r1),Vv)}}},
  ob:(u,w,r)=>PLOB.push([X(u,w),N(u,w),r])};return f};
/* prototypes: built once near and once far, then placed by matrix */
// the outline of a model between shin and head height, as strips 25 cm deep: [from, to, across, top]
function footOf(g){const p=g.attributes.position.array,I=g.index?.array,c=I?I.length:p.length/3,R=new Map(),C=.25;let top=0;for(let i=0;i<p.length;i+=3)top=Math.max(top,p[i+1]);if(top<.3)return[];
 for(let i=0;i<c;i+=3){const[a,b,d]=[0,1,2].map(k=>(I?I[i+k]:i+k)*3),y0=Math.min(p[a+1],p[b+1],p[d+1]),y1=Math.max(p[a+1],p[b+1],p[d+1]);if(y1<.24||y0>1.75)continue;const e=Math.max(Math.hypot(p[a]-p[b],p[a+1]-p[b+1],p[a+2]-p[b+2]),Math.hypot(p[d]-p[b],p[d+1]-p[b+1],p[d+2]-p[b+2]),Math.hypot(p[a]-p[d],p[a+1]-p[d+1],p[a+2]-p[d+2])),q=clamp(Math.ceil(e/.14),1,60);
  for(let u=0;u<=q;u++)for(let v_=0;v_<=q-u;v_++){const s=u/q,t=v_/q,r=1-s-t,y=p[a+1]*r+p[b+1]*s+p[d+1]*t;if(y<.24||y>1.75)continue;const x=p[a]*r+p[b]*s+p[d]*t,w=-(p[a+2]*r+p[b+2]*s+p[d+2]*t),j=Math.round(w/C);let S=R.get(j);if(!S)R.set(j,S=new Set());S.add(Math.round(x/C))}}
 const o=[];for(const[j,S]of R){const L=[...S].sort((a,b)=>a-b);let s=L[0],e=s;for(let i=1;i<=L.length;i++){if(L[i]<=e+2){e=L[i];continue}o.push([s*C,e*C,j*C,top]);s=e=L[i]}}return o}
const PROTO=new Map(),PITEMS=[],proto=(k,fn,far=170,nr_=38)=>{if(!PROTO.has(k)){const G_=[1,0].map(hi=>{const t=new Kit(),o=SP.tgt;SP.tgt=t;fn(kFrame(0,0,0,0),hi);SP.tgt=o;return t});PROTO.set(k,{G_,far,nr:nr_})}return k},
 stand=(k,x,n,a,y,s=1)=>PITEMS.push([k,x,n,a,y,s]);
function kitMesh(){const tP=PRINT.tex(),m=M(0xffffff,.7,0,{side:2});m.alphaToCoverage=true;m.alphaTest=.02;m.userData.u={tPr:{value:tP}};
 patch(m,'attribute vec4 aM;attribute vec2 aU;varying vec4 vA;varying vec2 vU;varying vec3 vW;','vA=aM;vU=aU;vW=(batchingMatrix*vec4(transformed,1.)).xyz;',`varying vec4 vA;varying vec2 vU;varying vec3 vW;uniform sampler2D tPr;float kRo,kMe,kHt;
`+LMG+`float hb(vec2 p){return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.547);}
float rustN(vec2 p){return fbm(p*3.1)*.65+vn(p*23.)*.35;}
`,{'color_fragment':`#include <color_fragment>
 float ds=length(cameraPosition-vW),nk=1.-smoothstep(18.,70.,ds);int id=int(vA.a*25.5+.5);vec3 kc=pow(vA.rgb,vec3(2.2));kRo=.7;kMe=0.;kHt=0.;float up=clamp(normalize(cross(dFdx(vW),dFdy(vW))).y,-1.,1.);up=abs(up);
 float dirt=fbm(vW.xz*1.3+vW.y*.9);
 if(id==1){vec2 g=vec2(vU.x*1.1,vU.y*9.);float rg=fbm(g+vec2(0.,1.5*vn(vU*vec2(.7,2.)))),gr=vn(vec2(vU.x*3.,vU.y*85.)),cr=smoothstep(.74,.84,vn(vec2(vU.x*1.6,vU.y*48.)+9.));float kn=smoothstep(.055,.02,length(fract(vU*vec2(.9,4.))-.5)*mix(.25,1.,h21(floor(vU*vec2(.9,4.)))));kc*=.62+.72*rg;kc*=1.+(gr-.5)*.34*nk;kc*=1.-.45*cr*nk;kc*=1.-.4*kn*nk;kc=mix(kc,vec3(dot(kc,vec3(.36)))*vec3(1.04,1.,.94),(.22+.4*up)*smoothstep(.35,.75,dirt));kRo=mix(.82,.42,uWet);kHt=(gr*.4-cr)*.0016;}
 else if(id==15){float gr=vn(vec2(vU.x*2.,vU.y*26.));kc*=.80+.3*fbm(vec2(vU.x*.8,vU.y*5.))+(gr-.5)*.12*nk;kRo=.75;}
 else if(id==2){float br=vn(vec2(vU.x*3.,vU.y*150.));kMe=.85;kRo=.30+.22*fbm(vU*5.)+.08*br*nk;kc*=.92+.12*br*nk;}
 else if(id==3){float r_=fbm(vU*vec2(5.,2.2)+vW.xz*.3)*.72+vn(vU*vec2(31.,13.))*.28;float ch=smoothstep(.735,.765,r_)*nk;kc*=.88+.22*dirt;kc*=1.-.14*smoothstep(.45,.8,vn(vec2(vU.y*9.,vU.x*.6)+3.));kc=mix(kc,mix(vec3(.14,.055,.022),vec3(.26,.11,.045),vn(vU*60.)),ch*.85);kRo=mix(.42+.2*dirt,.9,ch);}
 else if(id==4){vec3 s=surfA(1.,vU/2.3);kc*=mix(vec3(1.),s,.75);kc*=.80+.36*fbm(vU*.9);kc*=1.-.30*smoothstep(.5,.8,vn(vec2(vU.x*2.6,vU.y*.35)));vec2 hp=fract(vU/vec2(1.2,.6))-.5;kRo=mix(.92,.4,uWet);}
 else if(id==5){vec2 gp=mod(vW.xz*170.,512.);float sp=hb(gp)*.6+hb(gp*.5+3.)*.4;kc*=mix(1.,.45+1.1*sp,smoothstep(11.,2.,ds));kc*=.9+.2*vn(vW.xz*14.);kc*=.86+.24*dirt;kRo=.95;}
 else if(id==6){kc*=.84+.26*vn(vec2(vU.x*2.6,vU.y*.8))+(.5-abs(fract(vU.x*420.)-.5))*.06*nk;kRo=.92;}
 else if(id==7){kc=pow(texture2D(tPr,vU).rgb,vec3(1.));kc*=.90+.14*dirt;kRo=.34;}
 else if(id==8){float r_=rustN(vU*.8+vW.y*.4);kMe=.55;kc=mix(kc*(.72+.36*vn(vU*30.)),vec3(.52,.53,.52),.35*smoothstep(.45,.62,r_));kc=mix(kc,vec3(.15,.072,.036)*(.6+.8*vn(vU*44.)),.7*smoothstep(.76,.84,r_));kRo=.52+.25*smoothstep(.45,.62,r_);}
 else if(id==9){float fo=vn(vec2(vU.x*1.4,vU.y*.35));kc*=.45+.4*fo;vec2 q=abs(fract(vU*46.)-.5);float hole=smoothstep(.30,.36,min(q.x,q.y)*2.);diffuseColor.a=mix(.80,1.-hole*.72,smoothstep(12.,4.,ds));kRo=.9;}
 else if(id==10){float s=fbm(vW.xz*7.);kc*=.45+1.1*s;kc=mix(kc,kc*vec3(1.35,1.2,1.),step(.86,vn(vW.xz*31.)));kRo=mix(1.,.55,uWet);kHt=s*.05;}
 else if(id==11){kc*=.93+.12*dirt;kRo=.30;}
 else if(id==12){kc*=surfA(0.,vU/1.9)*1.1;kRo=.92;}
 else if(id==13){vec2 pc=vec2(.05,.2),q=vU/pc,fw=fwidth(q)+1e-4;vec2 l=vec2(.0045)/pc,d=abs(fract(q-.5)-.5);vec2 a2=clamp((l*.5-d)/fw+.5,0.,1.);a2=mix(a2,l,smoothstep(.25,.9,fw));diffuseColor.a=clamp(max(a2.x,a2.y)*1.1,0.,1.);kRo=.5;kMe=.3;}
 else if(id==14){kRo=.07;kMe=.25;}
 else if(id==16){float fa=smoothstep(50.,82.,ds);if(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))>fa)discard;float a=fbm(vW.xz*.33),b=vn(vW.xz*2.7);kc=mix(vec3(.115,.150,.040),vec3(.27,.225,.115),smoothstep(.35,.62,a+.25*(b-.5)));kc=mix(kc,vec3(.42,.40,.33),step(.80,vn(vW.xz*3.3+9.))*smoothstep(.45,.6,fbm(vW.xz*.2+40.))*.6);kc*=.55+.8*b*vn(vW.xz*6.1);kRo=.95;}
 else if(id==17){vec3 t=pow(texture2D(tPr,vU).rgb,vec3(1.));float w=step(2.98,vA.r+vA.g+vA.b);kc=mix(kc*dot(t,vec3(.25,.45,.40))*5.2,t,w);kc*=.80+.30*dirt;kRo=.62;}
 else if(id==18){kc*=.92+.12*dirt;kc=mix(kc,vec3(.20,.19,.17),.35*smoothstep(.60,.80,vn(vU*vec2(26.,19.)))*smoothstep(.5,.7,dirt)*nk);kRo=.20+.22*dirt;}
 else {kc*=.88+.24*dirt;}
 if(id!=7&&id!=13&&id!=18)kc*=mix(1.,.80,uWet*.8);diffuseColor.rgb*=kc;`,
 'alphatest_fragment':mobile?'if(diffuseColor.a<.02+.96*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))))discard;':'if(diffuseColor.a<.02)discard;','roughnessmap_fragment':'float roughnessFactor=clamp(mix(kRo,kRo*.6,uWet),.05,1.);','metalnessmap_fragment':'float metalnessFactor=kMe;',
 'normal_fragment_maps':`{vec3 vp=-vViewPosition;vec3 sx=dFdx(vp),sy=dFdy(vp),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gg=sign(dt)*(dFdx(kHt)*r1+dFdy(kHt)*r2);normal=normalize(mix(normal,normalize(abs(dt)*normal-gg),nk));}`,
 'aomap_fragment':'float gvis=texture2D(uVis,gUV(vW.xz)).r;gvis=max(gvis,smoothstep(4.,14.,vW.y-hAt(vW.xz)*0.-0.)*0.);'+VIS+`
  if(id==6||id==9){vec3 fn=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(fn,cameraPosition-vW)<0.)fn=-fn;reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*max(-dot(fn,uSunD),0.)*.09;}`,'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz)*uNight*.55;'});
 const list=[];for(const[k,q]of SP.Z){if(!q.P.length)continue;list.push([q.geo(),+k.split(',')[2]])}
 let nv=list.reduce((a,l)=>a+l[0].attributes.position.count,0);for(const p of PROTO.values())p.g=p.G_.map(q=>{const g=q.geo();nv+=g.attributes.position.count;return g}),p.foot=footOf(p.g[0]);
 const B=new THREE.BatchedMesh(list.length+PITEMS.length*2,nv+8,0,m);B.sortObjects=false;B.frustumCulled=false;B.castShadow=B.receiveShadow=true;B.userData.live=1;const T_=[],mt=new THREE.Matrix4(),q=new THREE.Quaternion(),Y=new V3(0,1,0);
 for(const[g,fine]of list){g.computeBoundingSphere();const s=g.boundingSphere,i=B.addInstance(B.addGeometry(g));B.setMatrixAt(i,mt.identity());T_.push({i,x:s.center.x,y:s.center.y,z:s.center.z,r:s.radius,a:-1e9,b:fine?60:2500,v:true});g.dispose()}
 for(const p of PROTO.values()){p.id=p.g.map(g=>B.addGeometry(g));p.g=p.G_=null}
 for(const[k,x,n,a,y,s]of PITEMS){const p=PROTO.get(k);for(let l=0;l<2;l++){const i=B.addInstance(p.id[l]);B.setMatrixAt(i,mt.compose(new V3(x,y,-n),q.setFromAxisAngle(Y,a),new V3(s,s,s)));T_.push({i,x,y,z:-n,r:0,a:l?p.nr:-1e9,b:l?p.far:p.nr,v:true})}}
 const dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:2});dm.onBeforeCompile=s=>{s.vertexShader='attribute vec4 aM;varying float vI;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvI=aM.a*25.5;');s.fragmentShader='varying float vI;\n'+s.fragmentShader.replace('#include <alphatest_fragment>','if(abs(vI-13.)<.4||abs(vI-16.)<.4)discard;if(abs(vI-9.)<.4&&fract(gl_FragCoord.x*.5+gl_FragCoord.y*.25)<.3)discard;')};B.customDepthMaterial=dm;scene.add(B);
 const lp=new V3(1e9,0,0);NATF.push(()=>{const p=cam.position;if(p.distanceToSquared(lp)<.5)return;lp.copy(p);for(let j=0;j<T_.length;j++){const t=T_[j],d=Math.hypot(t.x-p.x,t.y-p.y,t.z-p.z)-t.r,w=d>=t.a&&d<t.b;if(w!==t.v){t.v=w;B.setVisibleAt(t.i,w)}}});
 console.info('kit',JSON.stringify({tiles:list.length,items:PITEMS.length,verts:nv}));return B}
