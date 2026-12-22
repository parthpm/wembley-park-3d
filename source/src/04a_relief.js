/* ---------- the relief of brick, stone and paving: three megabytes the first picture can do without ---------- */
{await SLO.file('wembley-relief.js');await tick('Sharpening the brick and stone…');
const t=await arrTex(window.WRELIEF,mobile?512:1024);if(SLO.on)await breathe(4);renderer.initTexture(t);U.tN.value=t;window.WRELIEF=null}
