/* ---------- vehicles seen parked in yards and service areas (positions collected in 14a_things.js as KXP) join the parked fleet before 16c draws it ---------- */
const hitCar=(a,b)=>{const dx=b[0]-a[0],dn=b[1]-a[1],c=Math.cos(a[2]),q=Math.sin(a[2]);return Math.abs(dx*c+dn*q)<6&&Math.abs(-dx*q+dn*c)<2.15};
// a grid of points: any(x,n,r,f) asks only the cells within r
const gridOf=(L,c)=>{const G=new Map(),put=p=>{const k=Math.floor(p[0]/c)*9999+Math.floor(p[1]/c);let g=G.get(k);if(!g)G.set(k,g=[]);g.push(p)};for(const p of L)put(p);return{put,any(x,n,r,f){const a=Math.floor((x-r)/c),b=Math.floor((x+r)/c),d=Math.floor((n-r)/c),e=Math.floor((n+r)/c);for(let i=a;i<=b;i++)for(let j=d;j<=e;j++){const g=G.get(i*9999+j);if(g)for(const p of g)if(f(p))return true}return false}}};
{const PG=gridOf(PARKED,8),KG=gridOf([],8);for(let i=0;i<KXP.length;i++){const q=KXP[i];if(q&&KG.any(q[0],q[1],6.4,k=>hitCar(k,q)||hitCar(q,k)))KXP[i]=null;else if(q)KG.put(q)}const L=KXP.filter(k=>k&&!pNear(k[0],k[1],1.5));KXP.length=0;KXP.push(...L.filter(k=>!PG.any(k[0],k[1],9,p=>Math.hypot(p[0]-k[0],p[1]-k[1])<9&&(hitCar(p,k)||hitCar(k,p)))))}
{const PG=gridOf(PARKED,8);PARKED=PARKED.concat(KXP.filter(([x,n])=>free(x,n,1.2)&&(g=>g[0]>1.6&&(g[2]>2||g[2]>8.9)&&g[1]>-.62)(ctrGap(x,n))&&!PG.any(x,n,2.3,p=>Math.hypot(p[0]-x,p[1]-n)<2.3)).map(([x,n,a,up])=>[x,n,a,0,up||0]))}
// nobody leaves a car on double yellow lines or across a bus stop
{const YG=gridOf(YLN,4);PARKED=PARKED.filter(p=>!YG.any(p[0],p[1],3.2,q=>Math.abs(q[0]-p[0])<3.2&&Math.abs(q[1]-p[1])<3.2)&&!CAGES.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<11))}
console.info('filled',JSON.stringify({parked:KXP.length,refused:Object.fromEntries(Object.entries(FILLREJ).map(([k,v])=>[k,Object.values(v).reduce((a,b)=>a+b,0)]))}));
