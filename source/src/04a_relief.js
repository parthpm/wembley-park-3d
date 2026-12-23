/* ---------- the relief of brick, stone and paving: three megabytes the first picture can do without ---------- */
await SLO.with('data/relief.js',async()=>{await tick('Sharpening the brick and stone…');
const t=await arrTex(window.WRELIEF,mobile?512:1024);U.tN.value=t;window.WRELIEF=null},scene);
