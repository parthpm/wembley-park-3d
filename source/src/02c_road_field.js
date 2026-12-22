/* ---------- road field: signed metres to the edge of the carriageway (negative inside), with rounded junction corners ---------- */
await tick('Surveying the streets…');
const RDM=new Set(['primary','secondary','tertiary','unclassified','residential','primary_link','tertiary_link']),RFW=GW+1,RFH=GH+1,KRAD=4;
// exact height of the drawn terrain triangles, so thin things can lie flat on it
function hG(x,n){const fx=clamp((x-TR.x0)/TR.s,0,TR.nx-1.001),fz=clamp((TR.n0-n)/TR.s,0,TR.nz-1.001),i=fx|0,j=fz|0,u=fx-i,v=fz-j,k=j*TR.nx+i,a=th[k],b=th[k+1],c=th[k+TR.nx],d=th[k+TR.nx+1];return(u+v<=1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v))/100}
const RFD=(()=>{const N=RFW*RFH,d1=new Float32Array(N).fill(9),dm=new Float32Array(N).fill(9),dc=new Float32Array(N).fill(9);
 const splat=(A,ax,an,bx,bn,hw,R)=>{const x0=ax-TR.x0,y0=TR.n0-an,x1=bx-TR.x0,y1=TR.n0-bn,q=hw+R,i0=Math.max(0,Math.ceil(Math.min(x0,x1)-q)),i1=Math.min(RFW-1,Math.floor(Math.max(x0,x1)+q)),j0=Math.max(0,Math.ceil(Math.min(y0,y1)-q)),j1=Math.min(RFH-1,Math.floor(Math.max(y0,y1)+q)),dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy||1e-6;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){let t=((i-x0)*dx+(j-y0)*dy)/L;t=t<0?0:t>1?1:t;const ex=i-x0-dx*t,ey=j-y0-dy*t,d=Math.sqrt(ex*ex+ey*ey)-hw,k=j*RFW+i;if(d<A[k])A[k]=d}};
 for(const l of D.lines){const m=RDM.has(l.c);if(!m&&l.c!=='service')continue;for(let i=2;i<l.p.length;i+=2){splat(d1,l.p[i-2],l.p[i-1],l.p[i],l.p[i+1],l.w/2,7);if(m)splat(dm,l.p[i-2],l.p[i-1],l.p[i],l.p[i+1],l.w/2,7)}}
 // marching squares; returns linked chains of [x,n]
 const contour=(A,iso)=>{const P=new Map(),E=new Map(),pt=(k,a,b,i,j,i2,j2)=>{if(!P.has(k)){const t=(iso-a)/(b-a);P.set(k,[TR.x0+i+(i2-i)*t,TR.n0-j-(j2-j)*t])}return k},ln=(a,b)=>{(E.get(a)||E.set(a,[]).get(a)).push(b);(E.get(b)||E.set(b,[]).get(b)).push(a)};
  for(let j=0;j<RFH-1;j++)for(let i=0;i<RFW-1;i++){const k=j*RFW+i,a=A[k],b=A[k+1],c=A[k+RFW+1],d=A[k+RFW],m=(a<iso?1:0)|(b<iso?2:0)|(c<iso?4:0)|(d<iso?8:0);if(m===0||m===15)continue;
   const T=()=>pt(k*2,a,b,i,j,i+1,j),R=()=>pt((k+1)*2+1,b,c,i+1,j,i+1,j+1),B=()=>pt((k+RFW)*2,d,c,i,j+1,i+1,j+1),L=()=>pt(k*2+1,a,d,i,j,i,j+1);
   if(m===1||m===14)ln(L(),T());else if(m===2||m===13)ln(T(),R());else if(m===4||m===11)ln(R(),B());else if(m===8||m===7)ln(B(),L());else if(m===3||m===12)ln(L(),R());else if(m===6||m===9)ln(T(),B());else if(m===5){ln(L(),B());ln(T(),R())}else{ln(L(),T());ln(R(),B())}}
  const O=[],seen=new Set(),walk=s=>{const o=[s];seen.add(s);for(let c=s;;){const q=E.get(c).find(e=>!seen.has(e));if(q===undefined)break;seen.add(q);o.push(q);c=q}return o};
  for(const[k,e]of E)if(e.length===1&&!seen.has(k))O.push(walk(k).map(q=>P.get(q)));for(const k of E.keys())if(!seen.has(k)){const o=walk(k).map(q=>P.get(q));if(o.length>3){o.push(o[0]);o.loop=true}O.push(o)}return O};
 // grow then shrink by the kerb radius: inside corners become arcs
 for(const c of contour(d1,KRAD))for(let i=1;i<c.length;i++)splat(dc,c[i-1][0],c[i-1][1],c[i][0],c[i][1],0,7.5);
 const f=new Float32Array(N);for(let k=0;k<N;k++)f[k]=d1[k]<KRAD?Math.max(Math.min(d1[k],KRAD-Math.min(dc[k],7.5)),d1[k]-1.9):d1[k];
 return{f,dm,kerb:contour(f,0)}})();
const rfAt=(A,x,n)=>{const fx=clamp(x-TR.x0,0,RFW-1.001),fy=clamp(TR.n0-n,0,RFH-1.001),i=fx|0,j=fy|0,u=fx-i,v=fy-j,k=j*RFW+i;return(A[k]*(1-u)+A[k+1]*u)*(1-v)+(A[k+RFW]*(1-u)+A[k+RFW+1]*u)*v},roadD=(x,n)=>rfAt(RFD.f,x,n),mainD=(x,n)=>rfAt(RFD.dm,x,n);
// a post may stand here only if it is clear of every carriageway, island edge, ramp and bridge deck; otherwise it is moved straight back from the road, or dropped
const RIBR=D.ribs.filter(r=>RDM.has(r.c)||r.c==='service'),postOK=(x,n,c=.4)=>{if(roadD(x,n)<c)return false;for(const r of RIBR){const p=r.r;for(let i=3;i<p.length;i+=3){const ax=p[i-3],an=p[i-2];if(Math.abs(ax-x)>60||Math.abs(an-n)>60)continue;const dx=p[i]-ax,dn=p[i+1]-an,u=clamp(((x-ax)*dx+(n-an)*dn)/(dx*dx+dn*dn||1),0,1);if(Math.hypot(x-ax-dx*u,n-an-dn*u)<r.w/2+c+(r.c==='primary'?2.2:0))return false}}return true},
 postAt=(x,n,ux,un,c=.4,reach=2.4)=>{for(let q=0;q<=reach;q+=.2){const X=x+ux*q,N=n+un*q;if(postOK(X,N,c)&&free(X,N,.25))return[X,N]}return null};
// a few surveyed tree tops lean over the kerb: root those trees on the pavement beside it
{const T=[];for(let i=0;i<D.T.length;i+=3){let x=D.T[i],n=D.T[i+1];if(roadD(x,n)<.45){let b=null,bd=9;for(let a=0;a<6.28;a+=.3927){const q=postAt(x,n,Math.cos(a),Math.sin(a),.55,4.5);if(q){const d=Math.hypot(q[0]-x,q[1]-n);if(d<bd){bd=d;b=q}}}if(!b)continue;[x,n]=b}T.push(+x.toFixed(1),+n.toFixed(1),D.T[i+2])}D.T.length=0;for(const v of T)D.T.push(v)}
{const hf=THREE.DataUtils.toHalfFloat,N=RFW*RFH,a=new Uint16Array(N*2),box=(x,n,x0,x1,n0,n1)=>Math.max(x0-x,x-x1,n0-n,n-n1);
 // the pedestrian street and the raised table across Engineers Way are paved, whatever runs over them
 for(let j=0,k=0;j<RFH;j++)for(let i=0;i<RFW;i++,k++){let v=RFD.f[k];if(v<6){const x=TR.x0+i,n=TR.n0-j;if(n>262&&n<774&&x>-70&&x<56)v=Math.max(v,-box(x-owX(n),n,-19,19,268,722),-box(x-owX(n),n,-15,14,716,766),-box(x-owX(n),n,-60,48,281,296))}a[k*2]=hf(v);a[k*2+1]=hf(RFD.dm[k])}
 const T=(d,w,h,f)=>{const t=new THREE.DataTexture(d,w,h,f,THREE.HalfFloatType);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t};U.uRF={value:T(a,RFW,RFH,THREE.RGFormat)};
 const o=new Uint16Array(1024);for(let i=0;i<1024;i++)o[i]=hf(owX(150+i*640/1023));U.uOW={value:T(o,1024,1,THREE.RedFormat)};
 const h=new Uint16Array(TR.nx*TR.nz);for(let i=0;i<h.length;i++)h[i]=hf(th[i]/100);U.uTH={value:T(h,TR.nx,TR.nz,THREE.RedFormat)}}
