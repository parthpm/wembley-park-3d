/* ---------- what a frame need not send ----------
   The sun's shadow picture covers a box of about 60 m round you. A shape outside that box cannot throw a shadow into it, so it does not have to be sent for it.
   Meshes that hold many copies keep those inside the box first (shFirst); the shadow picture then takes only the first m.ns of them. */
/* the still part of the shadow picture is kept (20h_kept_shadow.js); ?allshadow: all of it every frame */
const KEPT_ON=!Q.has('allshadow');
const SHB={x:0,y:0,z:0,r:1e9,a:0,b:0,c:0,d:0,e:0,f:0},
 // the box as shadows() in 21_loop.js last set it. The movers run a moment before it moves, hence the 6 m to spare
 shSees=(x,y,z,r)=>{const B=SHB,X=x-B.x,Y=y-B.y,Z=z-B.z,R=B.r+r+6;return Math.abs(X*B.a+Y*B.b+Z*B.c)<R&&Math.abs(X*B.d+Y*B.e+Z*B.f)<R},
 // m: a mesh of copies; A: its attributes per copy. shOpen before the copies are written, shFirst after each one that is in the box, shShut at the end
 shMesh=(m,A)=>{m.shA=[m.instanceMatrix,...(m._ic?[m._ic]:[]),...A].map(a=>[a.array,a.itemSize]);m.ns=0;m.up=0;m.onBeforeRender=()=>{m.up=1};m.onBeforeShadow=function(){this._n=this.count;this.count=this.ns};m.onAfterShadow=function(){this.count=this._n};return m},
 shFirst=(m,i)=>{if(!m.shA)return;const j=m.ns++;if(i!==j)for(const[a,k]of m.shA)for(let q=0,x=i*k,y=j*k;q<k;q++,x++,y++){const t=a[x];a[x]=a[y];a[y]=t}},
 shShut=m=>{m.castShadow=m.ns>0};
