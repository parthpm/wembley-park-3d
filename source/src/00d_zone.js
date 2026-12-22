/* ---------- the town, place by place ----------
   What can be seen from the start is made before the ride. Every other place follows once you are riding, the nearest to you first; on phones only
   when you come near it, so that a phone never holds the whole town. ZONE.at(x,n,fn): fn makes and adds everything of the place at (x,n). It may be
   async and should `await ZONE.rest()` every few milliseconds. Walls you can bump into, ground heights and paths are NOT for here: those are known from the start. */
const ZONE={q:[],R:mobile?300:1e9,done:0,busy:false,
 seen:(x,n,r=0)=>Math.hypot(x+13.2,n-596)<200+r||Math.abs(x+13)<60+r&&n>280-r&&n<620,
 at(x,n,fn,r=0){if(SLO.full||ZONE.seen(x,n,r))return fn();ZONE.q.push([x,n,fn,r])},
 rest:()=>SLO.on&&SLO.end<performance.now()?breathe(1):null,
 next(){let b=-1,bd=ZONE.R;const x=cam.position.x,n=-cam.position.z;ZONE.q.forEach((e,i)=>{const d=Math.hypot(e[0]-x,e[1]-n)-e[3];if(d<bd){bd=d;b=i}});return b<0?null:ZONE.q.splice(b,1)[0]},
 async run(){let e,t=performance.now();while(e=ZONE.next()){await ZONE.rest();try{await e[2]()}catch(x){console.error('place',e[0],e[1],x)}ZONE.done++;if(performance.now()-t>400){t=performance.now();SLO.show()}}SLO.show()},
 // after everything else is in: look once a second whether you have come near a place that is still to be made
 watch(){if(!ZONE.q.length)return;setInterval(async()=>{if(ZONE.busy||SLO.on||!ZONE.q.some(e=>Math.hypot(e[0]-cam.position.x,e[1]+cam.position.z)-e[3]<ZONE.R))return;ZONE.busy=true;try{await SLO.part(ZONE.run,scene)}finally{ZONE.busy=false}leanAll()},1000)}};

