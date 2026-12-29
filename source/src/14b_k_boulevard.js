/* Wembley Park Boulevard, outside London Designer Outlet.
   Freestanding letters and the play-park cafes after London Travel Geek,
   guides 30 and 31. These are event displays. Positions within the
   forecourts are estimates, leaving the footway through the arcade clear. */
if(OUT_PASS){
 const A=OUT_PASS.east[0],B=OUT_PASS.east[1],
   angle=Math.atan2(B[1]-A[1],B[0]-A[0]),
   centre=kFrame((A[0]+B[0])/2,(A[1]+B[1])/2,angle,0),
   turf=KM('#437229','soil'),rose=KM('#db3180','paint'),
   gold=KM('#e7c86c','steel'),trim=KM('#f2dc98','steel');
 // Cut the two faces separately and return the sides to the inner
 // perimeter as well as the outer. The D and O have open counters.
 for(const [i,type]of['L','D','O'].entries()){
  const model=proto('outlet'+type,(f,near)=>{
   const arc=(radius,n=near?36:20,half=false)=>{
    const a=[];
    for(let j=0;j<(half?n/2+1:n);j++){
     const phi=(j/n-.25)*Math.PI*2;
     a.push([radius*Math.cos(phi),1.08+radius*Math.sin(phi)]);
    }
    return a;
   };
   const path=type==='L'?[[-.85,0],[.85,0],[.85,.56],[-.26,.56],[-.26,2.16],[-.85,2.16]]:
    type==='D'?[[-.99,0],...arc(1.08,undefined,true),[-.99,2.16]]:arc(1.08);
   const hole=type==='L'?[]:type==='D'?[[-.41,.57],...arc(.51,undefined,true),[-.41,1.59]]:arc(.50);
   const V=q=>q.map(a=>new THREE.Vector2(...a)),all=path.concat(hole),
    points=THREE.ShapeUtils.triangulateShape(V(path),hole.length?[V(hole)]:[]),
    p=(a,z)=>[a[0],z,a[1]+.228];
   for(const[a,b,c]of points){
    f.tri(p(all[a],-.171),p(all[b],-.171),p(all[c],-.171),gold);
    f.tri(p(all[c],.171),p(all[b],.171),p(all[a],.171),rose);
   }
   for(const loop of[path,hole.reverse()])for(let j=0;j<loop.length;j++){
    const a=loop[j],b=loop[(j+1)%loop.length];
    const side=(z,w,c)=>f.quad(p(a,z),p(a,w),p(b,w),p(b,z),c);
    if(near)side(-.171,-.155,trim);
    side(near?-.155:-.171,.171,rose);
   }
   const W=i===0?2.12:2.34;
   (near?f.bev:f.box)(0,0,-.078,W,.85,.30,turf,0,.025);
   if(near)for(let k=0;k<21;k++){
    const u=(hash(type+'x'+k)-.5)*(W-.21),v=(hash(type+'d'+k)-.5)*.71;
    f.box(u,v,.214,.057,.018,.013,KM(k%2?'#5c7136':'#537b36','soil'),k*1.46);
   }
  },118,25);
  const t=angle+.244,u=-5.5,w=-4.2,x=centre.X(u,w)+Math.cos(t)*(i-1)*2.42,n=centre.N(u,w)+Math.sin(t)*(i-1)*2.42;
  stand(model,x,n,t,hP(x,n));
 }
}
{
 const x0=-202.2,n0=92.3,a=Math.atan2(-11.1,-8.3),axis=kFrame(x0,n0,a,0);
 const at=(k,u,d,r=0)=>{
  const x=axis.X(u,-d),n=axis.N(u,-d);
  stand(k,x,n,a+r,hP(x,n));
 };
 const red=KM('#bf192c','cloth'),rib=KM('#b4ada3','steel'),dark=KM('#222327','paint'),seat=KM('#b01f30','paint');
 const valance=PRINT.add('slim-menu',672,42,(g,w,h)=>{
  g.fillStyle='#ae1428';g.fillRect(0,0,w,h);g.fillStyle='#ffefe5';
  g.font='bold 22px Georgia, serif';g.textAlign='center';
  g.fillText('FRESH TENDERS, HOT WINGS, CHICKEN SANDWICHES, HOUSE SAUCES, SHAKES',w/2,29,w-7);
 });
 const shade=proto('slimParasol',(f,near)=>{
  f.box(0,0,-.037,.52,.52,.11,dark);
  f.rod(0,0,.07,0,0,2.69,.032,rib,6);
  const P=[[-1.77,-1.39],[0,-1.39],[1.77,-1.39],[1.77,0],[1.77,1.39],[0,1.39],[-1.77,1.39],[-1.77,0]];
  for(let j=0;j<8;j++){
   const [u,v]=P[j],q=P[(j+1)%8];
   const corner=[u,v,2.32],next=[...q,2.32];
   f.tri(corner,next,[0,0,2.71],red);
   f.quad([u,v,2.16],[...q,2.16],next,corner,red);
   if(near){
    f.rod(0,0,2.68,u,v,2.305,.012,rib,4);
    f.rod(0,0,2.13,u*.59,v*.59,2.45,.011,rib,4);
   }
  }
  f.print(0,-1.401,2.171,3.49,.141,valance);
  f.print(0,1.401,2.171,3.49,.141,valance,1);
 },131,26);
 for(const u of[6.52,12.22])at(shade,u,2.96);
 const table=proto('slimTable',(f,near)=>{
  f.box(0,0,.72,.58,.67,.045,dark);f.rod(0,0,0,0,0,.72,.045,dark,6);
  f.box(0,0,-.04,.33,.33,.09,dark);
 },90,18);
 // Keep chairs separate. The people on the terrace use each actual
 // seat, facing the centre of its own table.
 const chair=proto('slimChair',(f,near)=>{
  (near?f.bev:f.box)(0,0,.442,.394,.403,.026,seat,0,.004);
  f.box(0,-.183,.717,.408,.025,.082,seat);
  for(const v of[-.16,.16]){
   const leg=(x,h)=>f.box(v,x,-.018,.027,.024,h,seat);
   leg(.148,.47);leg(-.183,.79);
   if(near)f.box(v*.56,-.183,.465,.026,.025,.264,seat);
  }
 },90,18);
 for(const u of[5.42,7.61,11.12,13.33]){
  at(table,u,2.33);
  for(const s of[-1,1]){
   const x=axis.X(u+s*.571,-2.33),n=axis.N(u+s*.571,-2.33);
   const facing=a+(s>0?Math.PI:0),y=hP(x,n);
   stand(chair,x,n,facing-Math.PI/2,y);
   (window.SEAT_||=[]).push([x,n,facing,y]);
  }
 }
 for(const greggs of[0,1]){
  const cloth=PRINT.add(greggs?'greggs-screen':'slim-screen',250,96,(g,w,h)=>{
   g.fillStyle=greggs?'#00599c':'#2e3031';g.fillRect(0,0,w,h);
   g.fillStyle=greggs?'#f8fbff':'#e9dfd2';g.font=greggs?'900 27px Arial':'bold 29px Georgia, serif';
   g.textAlign='center';g.fillText(greggs?'GREGGS':'SLIM CHICKENS',greggs?139:w/2,58,209);
   if(greggs){g.fillStyle='#ffb928';for(let k=0;k<4;k++)g.fillRect(56+k%2*11,38+11*(k>>1),9,9)}
   else{g.fillStyle='#c82233';g.fillRect(65,64,120,4)}
  });
  const screen=proto(greggs?'greggsScreen':'slimScreen',f=>{
   for(const x of[-.714,.714]){
    f.rod(x,0,-.07,x,0,1.03,.027,dark,6);
    f.box(x,0,-.047,.08,.37,.08,dark);
   }
   f.print(0,-.009,.155,1.402,.777,cloth);
   f.print(0,.009,.155,1.402,.777,cloth,1);
  },87,14);
  for(const u of greggs?[.86,4.35]:[5.89,7.39,10.22,11.73,13.24])at(screen,u,3.91);
 }
}
