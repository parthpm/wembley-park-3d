/* The 48 trees on Olympic Way are planted in opposing pairs. Their
   surveyed plan already includes the two gaps in the avenue. Originally
   every individual stood 8.5 m high and shared one of two crowns.

   Heights for the two pairs closest to the steps are estimates from the
   sightline in the north approach view. Use the old mean as a guide
   farther north. Crown habit, width, tint and small variations in those
   rows are art direction, not an inventory of species or measured heights.
   https://wembleypark.com/things-to-do/enjoying-great-wembley-park-outdoors/ */
function plantAvenue(a){
 // Select only the original paired positions. Ignore other plantings
 // introduced later by the detailed plans for the surrounding streets.
 const trees=[];
 for(let k=0;k<a.length;k+=3){
  const x=a[k],n=a[k+1];
  if(n>300&&n<655&&Math.abs(x+10+(n-319)*.026)<13)trees.push(k)
 }
 trees.sort((i,j)=>a[i+1]-a[j+1]);
 const key=(x,n)=>Math.round(n*10)*10000+Math.round(x*10);
 const forms=new Map();
 // Match broad, loose crowns at the steps. Tilt the remaining pairs
 // between spreading, upright and pendulous habits. The two sides of
 // a pair differ in vigour. The light in the gap also varies by side.
 const rows=[
  [2,7.5,1.02],[3,7.8,.99],[4,8.2,1.06],[0,8.4,1.01],[5,8.8,1.03],[1,8.3,.93],
  [3,8.1,1.04],[0,8.6,.92],[2,8.2,.96],[4,8.7,.98],[1,8.2,1.05],
  [3,8.8,.99],[5,8.6,1.06],[2,8.2,.98],[4,8.3,1.03],[2,8.1,.95],
  [5,8.6,1.01],[3,8.1,.98],[1,8.2,1.02],[2,8.6,.94],[4,8.3,1.01],[0,8.7,.96],
  [5,8.4,.99],[3,8.2,.95]
 ];
 for(let i=0;i<trees.length&&i<rows.length*2;i++){
  const k=trees[i],x=a[k],n=a[k+1],j=i>>1,[habit,h,w]=rows[j];
  const strength=(x<-12?-1:1)*(j===0?.08:j===1?-.06:.23*Math.cos(j*2.1));
  a[k+2]=Math.round((h+strength)*100)/100;
  forms.set(key(x,n),[habit,w+strength*.14])
 }
 const shades=[[.93,.99,1],[1.05,1.01,.93],[.76,.81,.82],[.88,.89,.84],[1.04,1.01,.87],[.85,.95,1]];
 return t=>{
  const slot=forms.get(key(t.x,t.n));
  if(!slot)return;
  const [habit,width]=slot;
  t.v=16+habit;t.w=t.h*width;
  // BOXPARK East End. In the spring photograph the near tree's
  // leader reaches into the letters. Its narrow side branches leave
  // the outer letters legible. The pair over the entrance has the
  // high branching habit, with clear stems to about 2.5 m. Keep
  // the surveyed trunk position and the existing total height.
  const eastEnd=t.x===-25.6&&t.n===492.8;
  if(eastEnd)t.w*=.80;
  // Keep the trunk vertical where the avenue is hemmed in by paving.
  // A young tree is staked from both sides, with its asymmetry above.
  t.lx*=.42;t.lz*=.42;
  const rgb=shades[habit];
  for(let i=0;i<3;i++)t.c[i]=rgb[i]*(.62*t.c[i]+.38)
 }
}
const avenueTree=plantAvenue(D.T);
