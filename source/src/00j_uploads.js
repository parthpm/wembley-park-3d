/* WebGLAttributes binds a buffer just before an upload and invokes the
   attribute's onUpload callback immediately afterwards. Remember those
   bindings locally. Reading them back from WebGL can block until pending
   work on the entire scene has finished.
   Switching vertex arrays changes the index binding. Forget it then.
   If there has been no subsequent bind, ask the driver as before. */
function uploadBindings(gl){
 let vertices,indices;
 const bind=gl.bindBuffer,drop=gl.deleteBuffer,vao=gl.bindVertexArray;
 gl.bindBuffer=function(target,buffer){
  bind.call(gl,target,buffer);
  if(target===gl.ARRAY_BUFFER)vertices=buffer;
  if(target===gl.ELEMENT_ARRAY_BUFFER)indices=buffer
 };
 gl.deleteBuffer=function(buffer){
  if(buffer===vertices)vertices=undefined;
  if(buffer===indices)indices=undefined;
  drop.call(gl,buffer)
 };
 gl.bindVertexArray=function(array){
  indices=undefined;
  vao.call(gl,array)
 };
 return index=>{
  const name=index?indices:vertices;
  return name===undefined?gl.getParameter(index?gl.ELEMENT_ARRAY_BUFFER_BINDING:gl.ARRAY_BUFFER_BINDING):name
 }
}
