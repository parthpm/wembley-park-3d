/* The range test is already finished at onBeforeRender. A hidden mesh
   used to set up its program, all material uniforms, textures and vertex
   inputs, then issue no triangles. The LOD wrapper installed after this
   one still selects its geometry first. Keep the first warm-up draw and
   all auxiliary cameras, partial ranges and alternate detail meshes. */
function skipEmptyDraw(r,cut){
 const draw=r.renderBufferDirect,prepared=new WeakMap();
 r.renderBufferDirect=function(c,s,g,m,o,group){
  const range=cut.now;
  if(range&&range.k===0&&c===cam&&!group&&g===o.geometry&&
    range===o.userData.cut&&!m.wireframe&&!m.isShaderMaterial&&
    !g.drawRange.start&&
    Math.min(g.drawRange.count,(g.index||g.attributes.position).count)===range.n){
   if(prepared.get(range)===m&&range.version===m.version&&window.RIDE&&window.READY)return;
   const value=draw.call(this,c,s,g,m,o,group);
   prepared.set(range,m);range.version=m.version;
   return value
  }
  return draw.call(this,c,s,g,m,o,group)
 }
}
if(!Q.has('bindempty'))skipEmptyDraw(renderer,CUT);
