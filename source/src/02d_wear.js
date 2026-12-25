/* ---------- dirt, drawn once at load: stains, gum, tyre and sweeper tracks, rain streaks ----------
   Three extra layers on the scanned-surface array, so they cost no download, no extra sampler, and their mip levels fade them out instead of letting them shimmer.
   12 close (8 m a tile): R spills and drips, G dark gum, B pale gum, salts and scuffs
   13 broad (48 m a tile): R damp and dirt clouds, G tracks, B worn paler ground
   14 walls (8 m a tile, y up the wall): R rain streaks, G grime and repairs, B salts and pale runs */
const WEAR={near:12,far:13,wall:14};
/* they go up whenever they are here: nobody looks at them before the first picture (17_people.js waits for the last helper). The numbers are used from here on */
WEAR.near=NA;WEAR.far=NA+1;WEAR.wall=NA+2;
WEAR.up=Promise.race([WEARJ,new Promise((r,no)=>setTimeout(no,3000))]).catch(()=>wearSheets(U.tA.value.image.width,TA0)).then(L=>{const t=U.tA.value,n0=NA;L.forEach(([w,d],i)=>arrPut(t,n0+(TA0?i>>1:i),new ImageData(d,w,w),TA0?i&1:0));
 arrMip(t,TA0);if(TA0)arrLod(t,1)});
