/* ---------- the lane to the Outlet's west entrance (photograph p008, 18 October 2026, through its solved camera) ----------
   Between York House and Quadrant Court the map has nothing: the photograph shows level paving, a low building with a mural (two walls at a right angle, 22 m along the lane and 11 m along the street,
   roof 5.7 m above the paving), a plain white block between it and York House, and a white wall under the flats of Quadrant Court. The survey has their backs only as a slope. No trees stand in the lane. */
const LANE=(()=>{const lv=x=>{const A=[[-380,13.18],[-372,13.06],[-364,12.84],[-356,12.6]];for(let i=1;i<A.length;i++)if(x<=A[i][0]||i===3)return lerp(A[i-1][1],A[i][1],clamp((x-A[i-1][0])/(A[i][0]-A[i-1][0]),0,1))},
 o={C:[-374,89.55],S:[-373.33,78.57],E:[-352,90.2],roof:18.8,lv,wall:[[-384.4,98.1],[-358.1,98.5]],T:D.T,gone:[[-346.5,87.5],[-366.5,81.5],[-374.5,76.5],[-336.5,96.5],/* and three beside the Spanish Steps, where the survey runs wall and house front together: the wall there carries paintings */[-116.5,188.5],[-112.5,185.5],[-104.5,179.5]]};
 o.lost=(x,n)=>o.gone.some(t=>Math.hypot(t[0]-x,t[1]-n)<.6);
 const set=(x,n,y)=>{const i=Math.round((x-TR.x0)/TR.s),j=Math.round((TR.n0-n)/TR.s);th[j*TR.nx+i]=Math.round(y*100)};
 for(let x=-380;x<=-356;x+=4)for(const n of[92,96,100,104])if(n<104||x<=-360)set(x,n,lv(x));for(const[n,y]of[[96,13.05],[100,12.8],[104,12.4]])set(-384,n,y);
 const keep=[];for(let i=0;i<D.T.length;i+=3)if(!o.lost(D.T[i],D.T[i+1]))keep.push(D.T[i],D.T[i+1],D.T[i+2]);D.T=keep;
 const add=(i,p,t,c)=>{const b={p,h:[],b:12.6,t,n:'',k:'yes',a:0,r:0,i,_s:{t:8,x:1,c,c2:'#33373a',bw:3,fh:9,ww:0,wh:0,gf:0,bal:null,pal:null,wk:0,nd:1,bare:1}},q=pts(p);D.B.push(b);let x0=1e9,x1=-1e9,n0=1e9,n1=-1e9;for(const v of q){x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);n0=Math.min(n0,v.y);n1=Math.max(n1,v.y)}
  for(let i=Math.floor(x0/20);i<=Math.floor(x1/20);i++)for(let j=Math.floor(n0/20);j<=Math.floor(n1/20);j++){const k=i*5000+j;let g=BGR.get(k);if(!g)BGR.set(k,g=[]);g.push([b,q])}return b};
 o.b=add(900201,[...o.C,...o.S,-351.4,79.2,...o.E],o.roof,'#c9c8c4');add(900202,[-372.6,78.6,-372.9,68.5,-360.6,70.1,-361.2,79],21.6,'#c9c8c4');add(900203,[...o.wall[0],...o.wall[1],-358.1,102.3,-384.5,101.8],18.2,'#dededb');
 // York House turns a blank white wall to the lane; it is drawn in 09d1
 const y=D.B.find(b=>b.i===224801928);if(y)y.hid=(p,q)=>Math.min(p.y,q.y)>67&&Math.max(p.y,q.y)<71;
 // the Outlet: ribbed silver metal above, red brick below it
 const m=WS.N['London Designer Outlet'];Object.assign(m,{bw:.62,pal:['#a7abae','#b6babc','#989da0','#aeb2b4','#c0c3c4','#6f7478']});const low=D.B.find(b=>b.i===12934769&&b.t<27);if(low)low._s={...m,t:0,x:0,c:'#7b4a3a',bw:4.5};
 return o})();
