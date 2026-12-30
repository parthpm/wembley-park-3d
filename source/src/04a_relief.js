/* Keep the flat placeholder until all the relief maps and their smaller
   levels are resident. Only two decoded maps need to coexist. */
await SLO.with('data/relief.js',async()=>{
 await tick('Sharpening the brick and stone…');
 const list=window.WRELIEF,sz=mobile?512:1024,t=arrNew(sz,list.length);
 try{
  if(!await sharpLayers(t,list,sz))return;
  const flat=U.tN.value;
  U.tN.value=t;
  flat.dispose()
 }finally{
  if(U.tN.value!==t)t.dispose();
  window.WRELIEF=null
 }
},scene);
