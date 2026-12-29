/* Two details easiest to see on foot. All the faces go into the existing
   street atlas and the 80 m tile containing their wall. The printed faces
   share the exact edges of the wall, including its three changes of slope. */
{
 const seed=NS[0],rand=lehmer(1948),old=SP.fine;
 const panel=KM('#ffffff','print'),coping=KM('#d3cbbb','conc');
 // East face of the flight to Bridge Rd. Blue glazed ceramic and coloured
 // pulses. Original pattern for the game. Photographic reference for the
 // location, dimensions, palette and coping at the Wembley Park Art Trail
 // page for Paul Marks' Reverb. OSM ways 238795695 and 963199117.
 const W=MSTAIR.wall,X=MSTAIR.x+1.811,n0=W[0][0],len=W.at(-1)[0]-n0,base=.90,H=W.at(-1)[1]-base;
 const tile=PRINT.add('bridge-cobalt',1000,300,(g,w,h)=>{
  const wash=g.createLinearGradient(0,0,0,h);
  wash.addColorStop(0,'#84b9d7');wash.addColorStop(.6,'#86a4be');wash.addColorStop(1,'#777799');
  g.fillStyle=wash;g.fillRect(0,0,w,h);
  const ink=['#f5f0da','#efdd8c','#e89556','#c14c3a','#009caa','#283955'];
  for(let i=0;i<92;i++){
   const x=i*8,k=i/124;
   const a=1+Math.floor((1+12*k)*(1+.4*Math.cos(i*.33)+.36*Math.sin(i*1.39)));
   const mid=33-18*k+1.1*Math.sin(i*.18);
   for(let j=-a;j<=a;j++){
    const j_=Math.round(mid+j),y=j_*8-3;
    if(j_>36||y<4||i<2||i>122)continue;
    const q=Math.abs(j)/(a+1);
    g.fillStyle=ink[q<.34?0:q<.55?1:2+Math.floor(rand()*4)];
    g.beginPath();g.arc(x+4,y+4,2.95,0,Math.PI*2);g.fill()
   }
  }
  // Keep the loose drum shapes from the original drawing on this wall,
  // in the same glaze and under the same joints as the rest of the tiles.
  const oval=(x,y,r,h,a,col)=>{
   g.fillStyle=col;g.beginPath();g.ellipse(x,y,r,h,a,0,Math.PI*2);g.fill()
  };
  for(let i=0;i<47;i++){
   g.fillStyle=ink[i%6];
   g.fillRect((93+Math.floor(rand()*31))*8,(2+Math.floor(rand()*19))*8-3,8,8)
  }
  g.strokeStyle='#45444d';g.lineWidth=3;
  for(const x of [767,951]){
   g.beginPath();g.moveTo(x,121);g.lineTo(x,252);g.stroke();
   oval(x,121,39,11,x<850?.42:-.42,'#b46525')
  }
  oval(854,105,24,30,0,'#e9e3cf');
  oval(856,169,50,34,0,'#f0ead8');
  for(const [x,y,a,col] of [[803,187,.14,'#42724f'],[900,193,-.16,'#a4502f']]){
   oval(x,y,40,27,a,col);oval(x,y-12,40,14,a,'#d9d2ca')
  }
  oval(855,217,43,52,0,'#695860');
  oval(858,222,41,52,0,'#dabe55');
  // Pale glaze along two edges, a narrow dark grout line along the other.
  g.fillStyle='rgba(224,233,238,.26)';
  for(let x=0;x<w;x+=8)g.fillRect(x+1,0,.85,h);
  for(let y=-3;y<h;y+=8)g.fillRect(0,y+1,w,.85);
  g.fillStyle='rgba(50,55,61,.5)';
  for(let x=0;x<w;x+=8)g.fillRect(x,0,1,h);
  for(let y=-3;y<h;y+=8)g.fillRect(0,y,w,1);
  for(let i=0;i<620;i++){
   g.fillStyle=i%2?'rgba(44,58,78,.075)':'rgba(235,246,255,.115)';
   g.fillRect((rand()*125|0)*8+1,(rand()*38|0)*8-2,7,7)
  }
 });
 const mesh=SP.of(X,-W[0][0]),emit=(n,h)=>mesh.v8(X,h,-n,1,0,0,panel,tile[0]+(n-n0)/len*tile[2],tile[1]+(h-base)/H*tile[3]);
 for(let i=1;i<W.length;i++){
  const [a,h]=W[i-1],[b,j]=W[i];
  emit(a,base);emit(b,base);emit(b,j-.11);emit(a,base);emit(b,j-.11);emit(a,h-.11);
  SP.quad([X,h-.11,-a],[X,j-.11,-b],[X,j,-b],[X,h,-a],coping);
  SP.quad([X,.5,-a],[X,.5,-b],[X,base,-b],[X,base,-a],coping)
 }
 // Stone inscription on the north face of a vehicle barrier. Placement
 // estimated from TQ 1936 8581, looking south, 3 Oct 2025, Geograph 8166086.
 // Use the barrier that is already there so the collision mesh does not move.
 const mark=HVM.find(([x,n])=>n>290&&x>-7&&x<0);
 if(mark){
  const [x,n]=mark;
  const inscription=PRINT.add('opened-1948',420,376,(g,w,h)=>{
   g.fillStyle='#d9d3ca';g.fillRect(0,0,w,h);
   const grad=g.createLinearGradient(0,0,w,h);grad.addColorStop(0,'rgba(81,67,55,.12)');grad.addColorStop(.4,'rgba(255,255,241,.14)');grad.addColorStop(1,'rgba(119,111,100,.1)');
   g.fillStyle=grad;g.fillRect(0,0,w,h);
   for(let i=0;i<3150;i++){
    g.fillStyle=i%3?'rgba(57,44,31,.20)':'rgba(255,255,237,.48)';
    g.fillRect(rand()*w,rand()*h,rand()*2.7,rand()*2.45)
   }
   g.textAlign='center';g.textBaseline='middle';
   function cut(s,y,size){
    g.font='500 '+size+'px Arial, sans-serif';
    g.fillStyle='#fff6e5';g.fillText(s,w/2,y+1.3);
    g.fillStyle='#81796d';g.fillText(s,w/2,y-.8);
    g.fillStyle='#b3a99c';g.fillText(s,w/2,y+.35)
   }
   cut('O L Y M P I C   W A Y',46,32);
   ['NAMED AND OPENED BY','THE RT HON ALFRED BARNES M.P.','MINISTER OF TRANSPORT','6 JULY 1948'].forEach((s,i)=>cut(s,92+i*25,17));
   ['TRANSFORMED BY','QUINTAIN AND','THE LONDON BOROUGH OF BRENT','JULY 2016 – JULY 2021'].forEach((s,i)=>cut(s,211+i*25,16));
   g.fillStyle='#b8ada3';g.fillRect(94,312,232,1);g.fillRect(94,335,232,1);
   cut('W E M B L E Y   P A R K',324,12);
   for(const [a,col] of [[1.4,'#fff9ec'],[-1,'#a69c90']]){
    g.lineWidth=2.2;g.strokeStyle=col;
    for(const x of [57,363])for(let i=0;i<4;i++){
     const b=i*Math.PI*.5+(x<120?.78:0);
     g.beginPath();g.arc(x+Math.cos(b)*11,324+a+Math.sin(b)*11,12,0,Math.PI*2);g.stroke()
    }
   }
  });
  SP.fine=1;
  const f=kFrame(x,n,0,hP(x,n));
  // Exposed aggregate in the precast block behind the dressed stone.
  const grain=PRINT.add('hvm-chip',296,394,(g,w,h)=>{
   g.fillStyle='#bbb5b1';g.fillRect(0,0,w,h);
   const palette=['#938d85','#e8e3dc','#87837b','#d8d2ca','#6e6c68','#b1a99e','#c3bdba'];
   for(let i=0;i<7200;i++){
    const k=rand(),r=.55+3.25*k*k*k;
    g.fillStyle=palette[i%7];g.fillRect(rand()*w,rand()*h,r,r*(.47+rand()))
   }
  });
  f.print(0,.728,.002,.727,.972,grain,true);
  f.print(0,.746,.386,.612,.548,inscription,true)
 }
 SP.fine=old;NS[0]=seed
}
