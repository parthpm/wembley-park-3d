/* The same receiver tests and penumbra need just the distance from the
   sun. Store that as an actual 24-bit depth attachment. The kept strips
   and the live pass have the same precision, so WebGL can copy depth
   directly without drawing a colour image or decoding four channels. */
function sunDepth(r,three,size){
 const gl=r.getContext(),F=gl.FRAMEBUFFER,R=gl.READ_FRAMEBUFFER;
 if(!r.setRenderTargetFramebuffer||!gl.blitFramebuffer||
    size>r.capabilities.maxTextureSize)return null;

 function target(n){
  const rt=new three.WebGLRenderTarget(n,n),texture=new three.DepthTexture(n,n,three.UnsignedIntType);
  texture.name='Sun distance';texture.userData.live=1;
  texture.needsUpdate=true;r.initTexture(texture);
  const fb=gl.createFramebuffer();
  if(!fb){texture.dispose();throw Error('sun framebuffer unavailable')}
  rt.texture=texture;
  r.setRenderTargetFramebuffer(rt,fb);
  const old=r.getRenderTarget(),face=r.getActiveCubeFace(),level=r.getActiveMipmapLevel();
  let ok=false;
  try{
   r.state.bindFramebuffer(F,fb);
   gl.framebufferTexture2D(F,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,r.properties.get(texture).__webglTexture,0);
   gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
   ok=gl.checkFramebufferStatus(F)===gl.FRAMEBUFFER_COMPLETE
  }finally{
   r.setRenderTarget(old,face,level);
   if(!ok){r.properties.remove(rt);gl.deleteFramebuffer(fb);texture.dispose()}
  }
  if(!ok)throw Error('incomplete sun framebuffer');
  const dispose=()=>{
   rt.removeEventListener('dispose',dispose);
   gl.deleteFramebuffer(fb);texture.dispose();r.properties.remove(rt)
  };
  rt.addEventListener('dispose',dispose);
  return rt
 }

 // Both rectangles count from the same fixed texel grid. A view can
 // cross the seam of the rolling atlas once on each axis. Split at
 // those two seams only. MSAA and scaling are never used on this path.
 function copy(from,to,x,y,clip){
  const m=from.width,n=to.width,x0=clip?clip.x:0,y0=clip?clip.y:0;
  const right=clip?clip.x+clip.z:n,top=clip?clip.y+clip.w:n;
  const state=r.state;
  state.bindFramebuffer(R,r.properties.get(from).__webglFramebuffer);
  try{
   for(let j=y0;j<top;){
    const sy=(j+y)%m,h=Math.min(m-sy,top-j);
    for(let i=x0;i<right;){
     const sx=(i+x)%m,w=Math.min(m-sx,right-i);
     gl.blitFramebuffer(sx,sy,sx+w,sy+h,i,j,i+w,j+h,gl.DEPTH_BUFFER_BIT,gl.NEAREST);
     i+=w
    }
    j+=h
   }
  }finally{state.bindFramebuffer(R,r.properties.get(to).__webglFramebuffer)}
 }
 // Some desktop browsers expose WebGL2 through an older driver.
 // Test the exact attachment before changing how materials sample it.
 try{target(4).dispose()}catch{return null}
 return {target,copy}
}
