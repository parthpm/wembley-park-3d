/* ---------- what is solid ----------
   One answer for the bike, the walker and the drone. Everything is a rod with rounded ends lying flat on the ground:
   [ax, an, dx, dn, length², radius, only from this height, only up to this height, top as the drone sees it].
   Street furniture takes its shape from the model that is drawn, so nothing you can see is missing from here. */
let SOL=new Map(),SOLB=SOL;const solK=(i,j)=>(i+400)*4000+j+400;let solN=0;
function sol(ax,an,bx,bn,r,y0=-99,y1=99,top){if(top===undefined)top=y1<99?y1:groundAt((ax+bx)/2,(an+bn)/2,60)+2.2;const dx=bx-ax,dn=bn-an,L=dx*dx+dn*dn,w=[ax,an,dx,dn,L,r,y0,y1,top],l=Math.sqrt(L),R=r+.7,k=Math.max(1,Math.ceil(l/1.5)),put=[];solN++;
 for(let q=0;q<=k;q++){const x=ax+dx*q/k,n=an+dn*q/k;/* the squares the disc touches, in the order west to east, south to north */const i0=Math.floor((x-R)/4),i2=Math.floor((x+R)/4),j0=Math.floor((n-R)/4),j2=Math.floor((n+R)/4),i1=Math.floor(x/4),j1=Math.floor(n/4);for(let e=0;e<3;e++){const i=e?e<2?i1:i2:i0;if(e&&i===(e<2?i0:i1))continue;for(let f=0;f<3;f++){const j=f?f<2?j1:j2:j0;if(f&&j===(f<2?j0:j1))continue;const c=solK(i,j);if(!put.includes(c))put.push(c)}}}for(const q of put){const g=SOLB.get(q);g?g.push(w):SOLB.set(q,[w])}}
// called once for the first part of the start and again when everything is in place
const solItem=([k,x,n,a,y,s])=>{const S=PROTO.get(k)?.foot;if(!S)return;const c=Math.cos(a)*s,q=Math.sin(a)*s;for(const[u0,u1,w,t]of S)sol(x+u0*c-w*q,n+u0*q+w*c,x+u1*c-w*q,n+u1*q+w*c,.14,y-.6,y+1.9,y+t*s)};
/* built beside the map in use and swapped in at the end; it stops for breath every few hundred things */
function*solidGen(near){/* near: for the first part of the ride, what is within 300 m of the start */const at=(x,n)=>!near||Math.abs(x+13)<300&&Math.abs(n-560)<340;SOLB=new Map();solN=0;// circles set down one after another closer than a bike is wide are one object: close the gaps between them
 /* where there are two levels - a bridge, the Olympic Steps, a car park roof - a thing is solid on its own level only. Things from the list PLOB stand on the upper one unless marked (a[4]); fences, trees, posts and parked cars stand on the ground */
 const two=(x,n)=>{const g=hT(x,n);return groundAt(x,n,60)-g>1?g+2.6:99},lev=(a,y)=>{const g=hT(a[0],a[1]);return y-g<=1?[-99,99]:a[4]?[-99,g+2.6]:[y-1.3,99]};
 const N=PLOB.length;for(let i=0;i<N;i++){if(i%300===299)yield;const a=PLOB[i];if(!at(a[0],a[1]))continue;const h=a[3],y=groundAt(a[0],a[1],60);let linked=false;for(let j=i+1;j<Math.min(N,i+4);j++){const b=PLOB[j],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d>.02&&d<a[2]+b[2]+.46&&d<1.5){sol(a[0],a[1],b[0],b[1],Math.min(a[2],b[2]),...lev(a,y),y+(h||2.2));linked=true}}if(!linked||a[2]>.5)sol(a[0],a[1],a[0],a[1],a[2],...lev(a,y),y+(h||2.2))}
 for(let i=0;i<PLOBY.length;i++){const a=PLOBY[i],b=PLOBY[i+1],d=b?Math.hypot(a[0]-b[0],a[1]-b[1]):9;sol(a[0],a[1],...(d<1.2&&Math.abs(a[3]-b[3])<.8?[b[0],b[1]]:[a[0],a[1]]),a[2],a[3]-1.4,a[3]+1.3)}
 yield;{let i=0;for(const q of SOLQ){if(++i%300===0)yield;if(at(q[0],q[1])||at(q[2],q[3]))q.length<6?sol(...q,-99,two((q[0]+q[2])/2,(q[1]+q[3])/2)):sol(...q)}}
 // furniture drawn from the shared set: its own outline between shin and head height, in 25 cm strips
 yield;let k_=0;for(const q of PITEMS){if(++k_%300===0)yield;if(at(q[1],q[2]))solItem(q)}
 yield;for(const c of PARKED){if(++k_%300===0)yield;const q=Math.cos(c[2])*1.35,s=Math.sin(c[2])*1.35,y=hT(c[0],c[1]);sol(c[0]-q,c[1]-s,c[0]+q,c[1]+s,.95,-99,two(c[0],c[1]),y+1.5)}
 yield;for(let i=0;i<D.T.length;i+=3){if(i%900===897)yield;const x=D.T[i],n=D.T[i+1],h=D.T[i+2];sol(x,n,x,n,.16+h*.006,-99,two(x,n),hT(x,n)+h*.66)}
 for(let n=310;n<722;n+=27)for(const s of[-1,1]){const x=owX(n)+s*13.4;sol(x,n,x,n,.2,-99,99,hT(x,n)+13)}
 for(const p of[...WST.post,...WST.phone])sol(p[0],p[1],p[0],p[1],.42,-99,two(p[0],p[1]));SOL=SOLB;solFull.on=!near}
function solidAll(near){for(const _ of solidGen(near));}
solidAll(!SLO.full);
// deepest overlap of a round body, radius r, standing at height y: [way out x, way out n, how far], or null. fly=1 for the drone
const _sol=[0,0,0];function solidPush(x,n,r,y,fly){const G=SOL.get(solK(Math.floor(x/4),Math.floor(n/4)));if(!G)return null;let best=0;for(const w of G){if(fly?y>w[8]+.4||y<w[6]:y!==undefined&&(y<w[6]||y>w[7]))continue;const px=x-w[0],pn=n-w[1],t=w[4]?clamp((px*w[2]+pn*w[3])/w[4],0,1):0,ex=px-w[2]*t,en=pn-w[3]*t,R=w[5]+r+(fly?.14:0),d2=ex*ex+en*en;if(d2>=R*R)continue;const d=Math.sqrt(d2),pen=R-d;if(pen>best){best=pen;if(d>1e-4){_sol[0]=ex/d;_sol[1]=en/d}else{_sol[0]=1;_sol[1]=0}_sol[2]=pen}}return best?_sol:null}
const nearObst=(x,n,r,y)=>solidPush(x,n,r,y);
// moving traffic, as boxes
const deepAt=(x,n)=>{for(const o of PONDS)if(Math.abs(o.p[0]-x)<90&&Math.abs(o.p[1]-n)<90&&o.y-hT(x,n)>.24&&inPoly(ringOf(o),x,n))return true;return false};
const _vp=[0,0,0,null];function vehPush(x,n,r,y){let best=0;for(const c of VT){const dx=x-c.x,dn=n+c.z;if(dx*dx+dn*dn>64||Math.abs(y-c.y)>3)continue;const ca=Math.cos(c.a),sa=Math.sin(c.a),f=dx*ca+dn*sa,l=-dx*sa+dn*ca,pf=c.len/2+r-Math.abs(f),pl=(c.mod.w||.95)+r-Math.abs(l);if(pf<=0||pl<=0)continue;const p=Math.min(pf,pl);if(p<=best)continue;best=p;const s=pl<pf?Math.sign(l)||1:Math.sign(f)||1;_vp[0]=pl<pf?-sa*s:ca*s;_vp[1]=pl<pf?ca*s:sa*s;_vp[2]=p;_vp[3]=c}return best?_vp:null}
// people on foot: solid to a bike. Whoever is touched is knocked half a step aside and looks round
const _pp=[0,0,0];function pplPush(x,n,r,y,ux,un){const R=r+.25,q=personNear(x,n,R);if(!q)return null;const p=PNR.p;if(!p||Math.abs((p.foot0??y)-y)>1.6)return null;const d=q[2]||.01;_pp[0]=-q[0]/d;_pp[1]=-q[1]/d;_pp[2]=R-d;
 if(p.re!==1||p.rt<T+.3){const s=(q[1]*ux-q[0]*un)>=0?1:-1;p.re=1;p.rt=T+.9;p.rs=s;p.rx=-un*s;p.rn=ux*s;p.rv=1.5;p.look=T+2.2;p.mvd=1}return _pp}
// what the drone can bump into that moves: buses, cars, trains and people. [way out x, n, up, how far]
const _fp=[0,0,0,0];function flyPush(x,n,y,r){let best=1e9,hit_=false;const box=(cx,cn,a,hl,hw,y0,y1)=>{const dx=x-cx,dn=n-cn,ca=Math.cos(a),sa=Math.sin(a),f=dx*ca+dn*sa,l=-dx*sa+dn*ca,pf=hl+r-Math.abs(f),pl=hw+r-Math.abs(l),pu=y1+r-y;if(pf<=0||pl<=0||pu<=0||y<y0-r)return;const p=Math.min(pf,pl,pu);if(hit_&&p<=best)return;hit_=true;best=p;const s=pl<pf?Math.sign(l)||1:Math.sign(f)||1;_fp[3]=p;if(pu<=pf&&pu<=pl){_fp[0]=_fp[1]=0;_fp[2]=1}else{_fp[2]=0;_fp[0]=pl<pf?-sa*s:ca*s;_fp[1]=pl<pf?ca*s:sa*s}};
 for(const c of VT){const dx=x-c.x,dn=n+c.z;if(dx*dx+dn*dn>81||y>c.y+6)continue;const g=c.mod.body;if(!g.boundingBox)g.computeBoundingBox();box(c.x,-c.z,c.a,c.len/2,c.mod.w||.95,c.y,c.y+g.boundingBox.max.y)}
 for(const t of trains)for(const m of t.cars){if(!m.visible)continue;const p=m.position,dx=x-p.x,dn=n+p.z;if(dx*dx+dn*dn<230&&y<p.y+6)box(p.x,-p.z,m.rotation.y,t.L/2,1.45,p.y-.2,p.y+3.9)}
 {const q=personNear(x,n,.35+r);if(q&&!hit_){const g=groundAt(x,n,y);if(y<g+1.95){const d=q[2]||1;hit_=true;_fp[0]=-q[0]/d;_fp[1]=-q[1]/d;_fp[2]=0;_fp[3]=.35+r-q[2]}}}return hit_?_fp:null}
// push a body clear of everything; false if it is wedged
function pushOut(o,r,y){for(let k=0;k<5;k++){let q=solidPush(o.x,o.n,r,y);if(!q||q[2]<.004)q=wallPush(o.x,o.n,r,y-.3);if(!q||q[2]<.004)q=vehPush(o.x,o.n,r,y);if(!q||q[2]<.004)return true;o.x+=q[0]*q[2];o.n+=q[1]*q[2]}return false}
/* the stadium roof, as a height map: the drone lands on it, flies under it and comes and goes through the opening */
const SRF=(()=>{const N=152,A=new Float32Array(N*N).fill(-99),B=new Float32Array(N*N).fill(999),P=[new V3(),new V3(),new V3()];scene.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||m.userData.x!=='roof')return;const p=m.geometry.attributes.position,I=m.geometry.index?.array,c=I?I.length:p.count;for(let i=0;i<c;i+=3){let ok=true;for(let k=0;k<3;k++){P[k].fromBufferAttribute(p,I?I[i+k]:i+k);if(P[k].y<38||Math.hypot(P[k].x,-P[k].z-10)>152){ok=false;break}}if(!ok)continue;const e=Math.max(P[0].distanceTo(P[1]),P[1].distanceTo(P[2]),P[0].distanceTo(P[2])),q=Math.min(200,Math.ceil(e/1.4));for(let a=0;a<=q;a++)for(let b=0;b<=q-a;b++){const u=a/q,w=b/q,t=1-u-w,x=P[0].x*t+P[1].x*u+P[2].x*w,y=P[0].y*t+P[1].y*u+P[2].y*w,n=-(P[0].z*t+P[1].z*u+P[2].z*w),k=Math.floor((n+142)/2)*N+Math.floor((x+152)/2);if(y>A[k])A[k]=y;if(y<B[k])B[k]=y}}});return{at(x,n){const i=Math.floor((x+152)/2),j=Math.floor((n+142)/2);if(i<0||j<0||i>=N||j>=N)return null;const k=j*N+i;return A[k]>-90?[A[k],B[k]]:null}}})();
