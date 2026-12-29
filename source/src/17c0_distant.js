/* The same moving parts, crank phases, lamps, helmets and rider poses as
   at arm's length. Below 24 screen pixels per metre they use shorter index
   lists. Even where two wheels coincide in local space, a spoke can never
   become part of the other wheel. See pipeline/cycles.mjs. */
const cycleDetail=(()=>{
 const packed=CYCLE_TABLES;
 const smaller=(m,own,k)=>{
  const g=m.geometry,I=g.index?.array,[n,s,h,size,str]=packed[k];
  if(!I||I.length!==s||g.attributes.position.count!==n)return null;
  // Future changes to the full model can change its vertex numbering.
  // Keep the full mesh until the lists have been regenerated.
  let sig=0;
  for(let i=0;i<I.length;i++)sig=(Math.imul(sig,31)+I[i])>>>0;
  if(sig!==h)return null;
  const raw=atob(str),index=new Uint16Array(size);
  for(let i=0,j=0,v=0;i<size;i++){
   let q=raw.charCodeAt(j++);
   if(q>127){
    const d=raw.charCodeAt(j++);
    q=(q&127)|((d&127)<<7);
    if(d>127)q|=raw.charCodeAt(j++)<<14
   }
   v+=(q>>>1)^-(q&1);index[i]=v
  }
  const geo=new THREE.BufferGeometry();
  // The vertex shader reads the baked rider poses by gl_VertexID.
  // Share the vertices. The per-instance records are separate lists.
  for(const [key,a]of Object.entries(g.attributes))
   geo.setAttribute(key,a.isInstancedBufferAttribute?a.clone():a);
  geo.setIndex(new THREE.BufferAttribute(index,1));
  geo.userData.byId=true;
  geo.userData.thin=g.userData.thin=true;
  const o=new THREE.InstancedMesh(geo,m.material,m.instanceMatrix.count);
  o.frustumCulled=false;o.customDepthMaterial=m.customDepthMaterial;
  o.receiveShadow=m.receiveShadow;o.castShadow=m.castShadow;
  o.userData={...m.userData};
  const attrs=[],copy=own.map(([a,data,stride])=>{
   const key=Object.keys(g.attributes).find(k=>g.attributes[k]===a);
   const b=geo.attributes[key];attrs.push(b);
   return [b,data,stride]
  });
  const phase=geo.attributes.aPh||geo.attributes.aI;
  if(geo.attributes.aPh)attrs.push(phase);
  shMesh(o,attrs);
  o.count=0;
  scene.add(o);
  return {m:o,own:copy,phase,attrs}
 };
 return {
  build(l){
   if(Q.has('fullcycles'))return;
   const a=smaller(l.B[0].m,l.B[0].own,1),b=smaller(l.B[1].m,l.B[1].own,0);
   const c=smaller(l.r,l.r.own,2);
   l.distant=[a,b,c]
  },
  start(l){
   if(!l.distant)return;
   for(const a of l.distant)if(a)a.m.count=a.m.ns=0;
   // View depth, not distance. Resolve the same detail when a long
   // lens or a tall phone makes a small angular displacement visible.
   l.range=Math.max(34,TOWNR.high()*cam.projectionMatrix.elements[5]/48)
  },
  far(l,c,x,y,z){
   if(!l.distant)return false;
   const E=cam.matrixWorldInverse.elements;
   const d=-(x*E[2]+y*E[6]+z*E[10]+E[14]);
   return c.coarse=d>l.range*(c.coarse?.935:1.065)
  },
  end(l){
   if(l.distant)for(const a of l.distant)if(a)lifeShut(a.m,a.attrs)
  }
 }
})();
