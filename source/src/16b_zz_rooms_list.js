/* ---------- the list of rooms behind shop windows, filled by 16c_shops.js, furnished by 16d to 16f ---------- */
const RO={L:[],by:new Map(),ready:false,NEAR:36,FAR:PHONE?PHONE.rooms:210,on:!Q.has('norooms')&&LITE<2};
// called by 16c_shops.js for each window: s is the shop, the pane runs u0..u1 across and h0..h1 up
const ROOM_=(s,u0,u1,h0,h1,d,o)=>{let r=s.rm;if(!r){r=s.rm={s,i:RO.L.length,P:[],x:s.x,n:s.n,y:s.y,rx:s.rx,rn:s.rn,ox:s.ox,on:s.on,W:s.W,...o};RO.L.push(r)}r.P.push([u0,u1,h0,h1,d]);return r};
SLO.file('data/rooms.js');// starts coming in while the shopfronts are made
