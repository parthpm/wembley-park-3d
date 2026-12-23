/* ---------- the finest level of the scanned surfaces ----------
   The ride starts with every surface at half size. The full pictures go into the empty top level of the same texture, one a frame, and then the sharpest level in use slides from 1 to 0:
   the card blends the two on the way, so stone and asphalt come into focus instead of changing. */
if(!mobile)await SLO.with('data/tex2.js',async()=>{const L=window.WTEX2,t=U.tA.value;for(let i=0;i<L.length;i++){const m=await bmp(L[i]);if(SLO.on)await breathe(4);arrPut(t,i,m);m.close()}
 if(SLO.on)await breathe(4);arrMip(t);window.WTEX2=null;
 if(!SLO.on)arrLod(t,0);else{const t0=performance.now(),f=()=>{const k=Math.min(1,(performance.now()-t0)/1500);arrLod(t,1-k);if(k<1)requestAnimationFrame(f)};f()}},scene);
