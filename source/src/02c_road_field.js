/* ---------- road field: signed metres to the edge of the carriageway (negative inside), with rounded junction corners ---------- */
await tick('Surveying the streets…');
// exact height of the drawn terrain triangles, so thin things can lie flat on it
function hG(x,n){const fx=clamp((x-TR.x0)/TR.s,0,TR.nx-1.001),fz=clamp((TR.n0-n)/TR.s,0,TR.nz-1.001),i=fx|0,j=fz|0,u=fx-i,v=fz-j,k=j*TR.nx+i,a=th[k],b=th[k+1],c=th[k+TR.nx],d=th[k+TR.nx+1];return(u+v<=1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v))/100}
/* made beside the page since the lines were settled (01a_streets.js), or here. A late helper is waited for as long as the page itself would take */
const RFD=await Promise.race([RFJ,new Promise((r,no)=>setTimeout(no,250))]).catch(()=>roadField(...RFA));
const rfAt=(A,x,n)=>{const fx=clamp(x-TR.x0,0,RFW-1.001),fy=clamp(TR.n0-n,0,RFH-1.001),i=fx|0,j=fy|0,u=fx-i,v=fy-j,k=j*RFW+i;if(A.d){const d=A.d;return(d[A.at(i,j)]*(1-u)+d[A.at(i+1,j)]*u)*(1-v)+(d[A.at(i,j+1)]*(1-u)+d[A.at(i+1,j+1)]*u)*v}return(A[k]*(1-u)+A[k+1]*u)*(1-v)+(A[k+RFW]*(1-u)+A[k+RFW+1]*u)*v},roadD=(x,n)=>rfAt(RFD.f,x,n),mainD=(x,n)=>rfAt(RFD.dm,x,n);
// a post may stand here only if it is clear of every carriageway, island edge, ramp and bridge deck; otherwise it is moved straight back from the road, or dropped
const RIBR=D.ribs.filter(r=>RDM.has(r.c)||r.c==='service'),postOK=(x,n,c=.4)=>{if(roadD(x,n)<c)return false;for(const r of RIBR){const p=r.r;for(let i=3;i<p.length;i+=3){const ax=p[i-3],an=p[i-2];if(Math.abs(ax-x)>60||Math.abs(an-n)>60)continue;const dx=p[i]-ax,dn=p[i+1]-an,u=clamp(((x-ax)*dx+(n-an)*dn)/(dx*dx+dn*dn||1),0,1);if(Math.hypot(x-ax-dx*u,n-an-dn*u)<r.w/2+c+(r.pw??(r.c==='primary'?2.2:0)))return false}}return true},
 postAt=(x,n,ux,un,c=.4,reach=2.4)=>{for(let q=0;q<=reach;q+=.2){const X=x+ux*q,N=n+un*q;if(postOK(X,N,c)&&free(X,N,.25))return[X,N]}return null};
// a few surveyed tree tops lean over the kerb: root those trees on the pavement beside it
{const T=[];for(let i=0;i<D.T.length;i+=3){let x=D.T[i],n=D.T[i+1];if(roadD(x,n)<.45){let b=null,bd=9;for(let a=0;a<6.28;a+=.3927){const q=postAt(x,n,Math.cos(a),Math.sin(a),.55,4.5);if(q){const d=Math.hypot(q[0]-x,q[1]-n);if(d<bd){bd=d;b=q}}}if(!b)continue;[x,n]=b}T.push(+x.toFixed(1),+n.toFixed(1),D.T[i+2])}D.T.length=0;for(const v of T)D.T.push(v)}
{const hf=THREE.DataUtils.toHalfFloat,N=RFW*RFH,a=new Uint16Array(N*2),h9=hf(9),hc=v=>v===9?h9:hf(v),box=(x,n,x0,x1,n0,n1)=>Math.max(x0-x,x-x1,n0-n,n-n1);
 // the pedestrian street and the raised table across Engineers Way are paved, whatever runs over them
 for(let j=0,k=0;j<RFH;j++)for(let i=0;i<RFW;i++,k++){let v=RFD.f[k];if(v<6){const x=TR.x0+i,n=TR.n0-j;if(n>262&&n<774&&x>-70&&x<56)v=Math.max(v,-box(x-owX(n),n,-19,19,268,722),-box(x-owX(n),n,-15,14,716,766),-box(x-owX(n),n,-60,48,281,296))}a[k*2]=hc(v);a[k*2+1]=hc(RFD.dm[k])}
 const T=(d,w,h,f)=>{const t=new THREE.DataTexture(d,w,h,f,THREE.HalfFloatType);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t};U.uRF={value:T(a,RFW,RFH,THREE.RGFormat)};
 /* the middle of Olympic Way, in full: in half precision it moved in steps of 8 mm, and the paving tore along each of them (owA in 03_textures_ground.js reads it) */const o=new Float32Array(1024);for(let i=0;i<1024;i++)o[i]=owX(150+i*640/1023);{const t=new THREE.DataTexture(o,1024,1,THREE.RedFormat,THREE.FloatType);t.needsUpdate=true;U.uOW={value:t}}
 const h=new Uint16Array(TR.nx*TR.nz);for(let i=0;i<h.length;i++)h[i]=hf(th[i]/100);U.uTH={value:T(h,TR.nx,TR.nz,THREE.RedFormat)}}
