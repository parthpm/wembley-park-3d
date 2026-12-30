/* A vehicle on the far side of a building still moves, still casts a
   shadow and still counts when choosing detail. At the eye draw only,
   skip only the last consecutive rows outside the view or fully hidden.
   No row moves. A reflection, auxiliary camera or sun always receives
   the complete original list. Read the eye after navigation, when the
   renderer has updated the matrices for this draw. */
const vehicleRows=(()=>{
 const clip=new THREE.Matrix4(),world=new THREE.Matrix4(),view=new THREE.Frustum();
 return (m,g=m.geometry)=>{
  // The road fleet has one geometry with known outer limits for the
  // model and a second one that receives it in stages. Use the first
  // one for its bounds, even while waiting for bodywork and wheels.
  const before=m.onBeforeRender,after=m.onAfterRender;
  if(!g.boundingBox)g.computeBoundingBox();
  const {min,max}=g.boundingBox;
  const x=(max.x+min.x)*.5,y=(max.y+min.y)*.5,z=(max.z+min.z)*.5;
  const w=(max.x-min.x)*.5,h=(max.y-min.y)*.5,l=(max.z-min.z)*.5;
  m.onBeforeRender=function(renderer,scene,c){
   before.apply(this,arguments);
   if(c!==cam||CUT.off||!this.count)return;
   const W=this.matrixWorld,A=this.instanceMatrix.array;
   view.setFromProjectionMatrix(clip.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(W));
   const panels=OCC.n&&OCC.e.equals(c.position)&&W.equals(world)&&CUT.screen(c);
   let n=this.count;
   next:for(;n>0;n--){
    const i=(n-1)*16;
    const X=A[i]*x+A[i+4]*y+A[i+8]*z+A[i+12],
     Y=A[i+1]*x+A[i+5]*y+A[i+9]*z+A[i+13],
     Z=A[i+2]*x+A[i+6]*y+A[i+10]*z+A[i+14],
     u=Math.abs(A[i])*w+Math.abs(A[i+4])*h+Math.abs(A[i+8])*l+.35,
     v=Math.abs(A[i+1])*w+Math.abs(A[i+5])*h+Math.abs(A[i+9])*l+.35,
     t=Math.abs(A[i+2])*w+Math.abs(A[i+6])*h+Math.abs(A[i+10])*l+.35;
    for(let j=0;j<6;j++){
     const p=view.planes[j],d=p.normal;
     if(d.x*X+d.y*Y+d.z*Z+p.constant< -Math.abs(d.x)*u-Math.abs(d.y)*v-Math.abs(d.z)*t)continue next
    }
    if(!panels||!panels.hidden(X,Y,Z,u,v,t))break
   }
   if(n===this.count)return;
   this._detailCount=this.count;this._detailRows=A;this.count=n
  };
  m.onAfterRender=function(){
   if(this._detailCount!==undefined){
    this.count=this._detailCount;this._detailCount=undefined
   }
   after.apply(this,arguments)
  }
 }
})();
