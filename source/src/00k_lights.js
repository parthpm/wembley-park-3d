/* The handlebar and dashboard lamps stay in the scene even in sunlight.
   Toggling visibility would change the number of lights and trigger a
   different program for every material at sunset. One uniform condition
   per lamp keeps the same programs and skips direction, distance, cone
   and attenuation together when the rider has switched that lamp off. */
function lightWork(source){
 let result=source;
 for(const lamp of ['pointLight','spotLight']){
  const assign=lamp+' = '+lamp+'s[ i ];';
  const start=result.indexOf(assign),end=result.indexOf('#pragma unroll_loop_end',start);
  const close=result.lastIndexOf('}',end);
  if(start<0||end<0||close<start||!result.slice(start,close).includes('RE_Direct('))return source;
  result=result.slice(0,close)+'}\n'+result.slice(close);
  result=result.replace(assign,assign+'\nif(any(notEqual('+lamp+'.color,vec3(0.)))){')
 }
 // Keep directLight populated on the back of leaves and translucent
 // skin. Only the reflective lobe and Lambert term vanish on that side.
 // A clear-coated surface can have a second, independent normal.
 const dir=result.indexOf('i < NUM_DIR_LIGHTS'),call=result.indexOf('RE_Direct(',dir);
 if(dir<0||call<0)return source;
 return result.slice(0,call)+`
#if defined(STANDARD) && !defined(USE_CLEARCOAT)
 if(dot(geometryNormal,directLight.direction)>0. && any(notEqual(directLight.color,vec3(0.))))
#endif
 `+result.slice(call)
}
