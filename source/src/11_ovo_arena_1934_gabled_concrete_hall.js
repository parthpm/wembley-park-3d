/* ---------- OVO Arena: 1934 white concrete hall, stepped gable glazing, corner towers ---------- */
{const OV=new Soup(),c=K('#f1f0ec'),x0=-276,x1=-177,n0=194.3,n1=266,nr=230.2,ev=20.65,rg=29.75,g=hT(-160,230),W=(t,bw,fh,ww,wh,gf=0,sd=.3)=>({...S(t,'#f1f0ec',bw,fh,ww,wh,gf),x:3,c2:K('#e4e3de'),seed:sd}),RT=[[n0,ev],[nr-3.3,rg],[nr+3.3,rg],[n1,ev]]/* the roof's section by the open laser survey: a flat crown 6.6 m wide */;
 F.wall(x1,n1,x0,n1,g-1,ev,W(8,5.2,6.2,.5,.4,0));F.wall(x0,n1,x0,n0,g-1,ev,W(8,6,7,.4,.4,0));
 /* the low front range, from a photograph taken on the Spanish Steps (30 March 2016), its camera found through every fin and window of the front, and the open laser survey for where it begins and how high it is:
    fins 3.465 m apart as in the gable, 15.3 m high; the wall stands 1.25 m behind their edges. The same on both sides of the entrance: four bays with one tall window, then five with two windows one above the other.
    A thin canopy runs through at door height out to the fins' edges, under it glass down to the ground. The entrance is a double bay. At the south end a solid corner with windows round its edge */
 {const top=15.3,ps=3.465,nk=k=>231.2+(k-6)*ps,X=n=>-162.3-.0205*(n-194),D_=1.25,wh=K('#ffffff'),lo=K('#e9e7e0'),K0=-4,K1=16,EN=5,Bx=(xa,xb,na,nb,ya,yb,col)=>OV.box((xa+xb)/2,(na+nb)/2,ya,Math.abs(xb-xa),Math.abs(nb-na),yb-ya,0,col),
   pane=(xa,na,xb,nb,ya,yb,cx,cy,sd=.4)=>{const k=WALLS.length,L=Math.hypot(xb-xa,nb-na);F.wall(xa,na,xb,nb,ya,yb,{...S(2,'#15191b',L/cx*1.001,(yb-ya)/cy*.999,.979,.979),fc:3,seed:sd},0,yb-ya+1.5/* the shader keeps the last 0.9 m of a wall blank for a parapet: a window has none */);WALLS.length=k},
   win=(na,nb,ya,yb,cx,cy,o=0,sd)=>pane(X(na)-D_+.04-o,na,X(nb)-D_+.04-o,nb,ya,yb,cx,cy,sd),
   wall=(na,nb,ya,yb)=>OV.quad([X(na)-D_,ya,-na],[X(nb)-D_,ya,-nb],[X(nb)-D_,yb,-nb],[X(na)-D_,yb,-na],wh),E0=nk(EN),E1=nk(EN+2),Z0=nk(K0),Z1=nk(K1);
  wall(Z0,E0,g-1,top-.18);wall(E1,Z1,g-1,top-.18);wall(E0,E1,11.1,top-.18);
  for(let k=K0;k<=K1;k++){if(k===EN+1)continue;const n=nk(k);Bx(X(n)-D_-.1,X(n),n-.19,n+.19,g-1,top,wh);SOLQ.push([X(n)-D_,n,X(n)-.19,n,.19])/* and nobody rides through one */}
  for(let k=K0;k<K1;k++){const a=nk(k)+.38,b=nk(k)+3.09,sd=.15+.07*((k*5+30)%11),door=k===EN||k===EN+1;if(door){win(a,b,11.55,14.1,3,4,0,sd);continue}
   if(k<1||k>10){win(a,b,12.3,14.1,4,3,0,sd);win(a,b,9.1,10.9,4,3,0,sd+.3)}else win(a,b,7.6,14.1,3,9,0,sd);
   if(k>-2){Bx(X(a)-D_,X(a)-.02,nk(k)+.19,nk(k+1)-.19,7.14,7.28,wh);win(a,b,g,7.05,4,5,0,sd+.2)}}
  // the entrance: its own canopy higher up, glass across both bays, a pale beam over the doors
  Bx(X(E0)-D_,X(E0)-.02,E0+.19,E1-.19,11.0,11.14,wh);wall(E0,E1,g-1,11.1);win(E0+.3,E1-.3,g,7.25,6,1,0,.62);win(E0+.3,E1-.3,7.55,11,6,2,0,.31);
  // At the fins the twin uplights stand on slotted brackets. They are
  // aimed at the wall, inset from the edge of the shallow canopy. Keep
  // these small parts in the same concrete/metal batch as the facade.
  const rim=K('#aaa69d'),body=K('#807c70'),face=K('#34383a'),fix=K('#645f57'),
   edge=K('#d9d4c9'),silver=K('#b8b9b6'),stepPlate=K('#888985');
  for(let k=-1;k<K1;k++){
   if(k===EN||k===EN+1)continue;
   const n0=nk(k),n1=nk(k+1),n=(n0+n1)*.5,x=X(n),back=x-D_+.065;
   // Flashing cap and the shadow line where the canopy meets the fascia.
   Bx(x-D_+.065,x-.045,n0+.21,n1-.21,7.281,7.297,rim);
   Bx(x-.058,x+.016,n0+.19,n1-.19,7.244,7.29,edge);
   Bx(x-.04,x+.008,n0+.21,n1-.21,7.211,7.244,fix);
   for(const t of [-1,1]){
    const z=n+t*(ps*.5-.37),u=X(z)-.77;
    Bx(u-.17,u+.09,z-.065,z+.065,7.298,7.34,fix);
    Bx(u-.135,u+.028,z-.068,z+.068,7.34,7.47,body);
    Bx(u-.125,u+.018,z-.058,z+.058,7.47,7.482,face);
    // Pulls at the meeting stiles. The doors in the shadow of the canopy
    // are set back from the projecting concrete fins.
    const q=n+t*.092;
    Bx(back-.009,back+.049,q-.017,q+.017,g+.91,g+1.14,silver);
    Bx(back-.014,back+.061,q-.028,q+.028,g+1.1,g+1.15,edge);
   }
   Bx(back-.012,back+.048,n-1.36,n+1.36,g+.009,g+.057,stepPlate);
  }
  // the south corner: solid out to the fins' edges, two rows of windows round its edge and along the side, grey at the foot with two glazed doors
  {const s=194.25,xs=X(s),e=Z0-.19;Bx(xs-D_-.1,xs,s,e,g-1,top,wh);OV.quad([x1,g-1,-s],[xs,g-1,-s],[xs,top,-s],[x1,top,-s],wh);
   for(const[y0,y1]of[[9.1,10.9],[12.3,14.1]]){pane(xs+.03,s+.02,X(s+1.75)+.03,s+1.75,y0,y1,3,3,.5);for(const[a,b,c_]of[[-164.15,xs,2],[-168.2,-165.7,3],[-172.1,-169.5,3],[-175.2,-173.6,2]])if(y0>12||a>-165)pane(a,s-.03,b,s-.03,y0,y1,c_,3,.3+a%1*.2)}
   for(const[a,b]of[[-175.2,-173.6],[-168.2,-165.7]])pane(a,s-.03,b,s-.03,10,10.9,3,1,.4);for(const[a,b]of[[-168,-165.7],[-172.1,-169.5]])pane(a,s-.05,b,s-.05,hT(-168,193.4),9.55,4,4,.2);
   const gy=K('#b9bcbd');OV.quad([x1,g-1,-s+.02],[xs+.02,g-1,-s+.02],[xs+.02,8.7,-s+.02],[x1,8.7,-s+.02],gy);OV.quad([xs+.02,g-1,-s],[X(e)+.02,g-1,-e],[X(e)+.02,8.7,-e],[xs+.02,8.7,-s],gy)}
  // plant on its roof, where the survey finds something standing (30 March 2016: pale boxes and ducts)
  for(const[xa,xb,na,nb,y,c_]of[[-172.5,-169,242,243.6,15.9,'#8f9698'],[-168,-166.4,242.2,243.6,15.9,'#c9cdcd'],[-173.6,-170,217,218.6,15.9,'#a4aaab'],[-168.8,-166,217.6,219,15.9,'#c9cdcd'],[-172.6,-170.4,205.8,207,16,'#c9cdcd'],[-168.6,-166,206,207,16,'#8f9698'],[-174.6,-172,203.4,205.6,16,'#a4aaab'],[-175.5,-172,257,258.2,16,'#a4aaab'],[-172.4,-171.6,248,251,16.3,'#8f9698'],[-168.2,-166.6,228,229.6,15.8,'#a4aaab']])Bx(xa,xb,na,nb,14.6,y,K(c_))
  /* the hall's south side (same photograph, positions and heights by the open survey): every 6.7 m a thin deep slab of concrete, 27 m high, that ends 3.7 m above the pavement, so one walks and rides under it; a lower piece of it goes on over the roof.
     Between two slabs two tall windows over a grey panel, a small one above and below each. Measured in the bay by the tower; the others repeat it */
  {const cc=K('#dad6cd'),gp=K('#8f9290'),X_=k=>-188.7-6.7*k;OV.quad([x0,g-1,-n0],[x1,g-1,-n0],[x1,ev,-n0],[x0,ev,-n0],cc);OV.quad([x0,g-1,-n0+.02],[x1,g-1,-n0+.02],[x1,8.9,-n0+.02],[x0,8.9,-n0+.02],K('#b4b7b6'));
   for(let k=0;k<14;k++){const x=X_(k),no=Math.max(190.2,191-.2*k);OV.box(x,(no+194.4)/2,11.3,.5,194.4-no,15.6,0,cc);OV.box(x,195.6,20.4,.5,2.5,5.1,0,cc);
    const m=X_(k-.5);for(const[a,b]of k?[[m-2.85,m-.35],[m+.35,m+2.85]]:[[-187,-184],[-182.6,-179.6]]){for(const[y0,y1,r]of[[12.15,16.6,4],[18.4,19.2,1],[8.4,9.7,2]])pane(a,n0-.04,b,n0-.04,y0,y1,3,r,.2+.06*((k*7+r)%9));OV.quad([a,11.1,-n0+.03],[b,11.1,-n0+.03],[b,12.15,-n0+.03],[a,12.15,-n0+.03],gp)}}}
  // the low double rail up the gable's southern edge, and the long pipe over the front's roof
  {const st=K('#8d9294'),x=x1+.02,Y=n=>Math.min(rg,ev+(n-n0)*(rg-ev)/(nr-3.3-n0))+.4,bar=(a,b,h)=>{const y0=Y(a)+h,y1=Y(b)+h,r=.025;for(const s of[-1,1])OV.quad(...(s>0?[a,b]:[b,a]).map(n=>[x+s*r,(n===a?y0:y1)-r,-n]),...(s>0?[b,a]:[a,b]).map(n=>[x+s*r,(n===a?y0:y1)+r,-n]),st);OV.quad([x+r,y0+r,-a],[x+r,y1+r,-b],[x-r,y1+r,-b],[x-r,y0+r,-a],st)};
   for(const h of[.24,.54])bar(197.1,226.9,h),bar(226.9,229.4,h);for(let i=0;i<=20;i++){const n=197.1+i*1.615;OV.box(x,n,Y(n)-.02,.045,.045,.58,0,st)}Bx(-166.62,-166.5,197,254,16,16.12,st);for(let n=198;n<255;n+=7)Bx(-166.6,-166.52,n-.04,n+.04,14.6,16,st)}
  // its north end, back to the hall
  F.wall(X(Z1),Z1+.19,x1,Z1+.19,g-1,top,W(8,3.4,4,.6,.6,0));
  F.wall(x0,n1,-290,264,g-1,15,W(8,5,5,.3,.4,0));F.wall(-290,264,-288,192.5,g-1,15,W(8,5,5,.3,.4,0));F.wall(-288,192.5,x0,n0,g-1,15,W(8,5,5,.3,.4,0))}
 R.poly(pts([x1,n0,-163.6,194.3,-165.1,265.8,x1,n1]),[],14.75,K('#c9c8c3'));R.poly(pts([x0,n1,-290,264,-288,192.5,x0,n0]),[],14.6,K('#c9c8c3'));
 // gable (same photograph, heights hung from the surveyed roof edge): nineteen steel windows of small panes 3.465 m apart, their sills on one line high above the front range, their heads stepping up under the roof; one slim concrete pier between each two, down to the range's roof
 {const nw=19,w=3.465,wh=K('#ffffff'),X=x1+.05,cp=.4,c0=230.7,sill=18.1,hd=i=>i?27.75-.975*Math.max(0,Math.abs(i-9.5)-.5):19.0,up=(P,x,d)=>P.map(([n,y])=>[x,y+d,-n]);
  OV.quad([X,14,-n0],[X,14,-n1],[X,ev+cp,-n1],[X,ev+cp,-n0],wh);{const[a,b,c_,d]=up(RT,X,cp);OV.quad(a,d,c_,b,wh)}
  for(let i=0;i<nw;i++){const a=c0+(i-9.5)*w-w/2,b=a+w,l=.46,s=i?sill:18.05;F.wall(X+.06,a+(i?l:.85),X+.06,b-l,s,hd(i),{...S(2,'#15191b',(w-(i?2*l:l+.85))/(i?3.001:5.001),(hd(i)-s)/Math.max(1,Math.round((hd(i)-s)/.97)),.984,.984),fc:3,seed:.1+i*.03},0,hd(i)-s+1.5);WALLS.pop();
   const t=Math.max(hd(i),i+1<nw?hd(i+1):0)+.1;OV.box(X+.36,b,14.6,.72,.42,t-14.6,0,wh)}
  // a narrow coping along the roof's edge, on the inside of it the drop to the sheets
  const f=up(RT,X-.1,cp),h=up(RT,X+.12,cp),j=up(RT,X+.12,cp-.3);for(let i=0;i<3;i++)OV.quad(h[i],h[i+1],f[i+1],f[i],wh),OV.quad(j[i],j[i+1],h[i+1],h[i],wh),OV.quad([f[i+1][0],f[i+1][1]-cp,f[i+1][2]],[f[i][0],f[i][1]-cp,f[i][2]],f[i],f[i+1],wh)}
 {const q=x=>RT.map(([n,y])=>[x,y,-n]),A=q(x0),B=q(x1+.05),rc=K('#b9bcbb');R.quad(A[3],A[0],A[1],A[2],c);for(let i=0;i<3;i++)R.quad(A[i],B[i],B[i+1],A[i+1],rc)}
 for(let i=0;i<=15;i++){const x=lerp(x0,x1-4,i/15);{const n=267.6;OV.box(x,n,g-1,1.1,3.4,24.2-g,0,c);SOLQ.push([x,n-1.15,x,n+1.15,.55])}}
 // corner towers: slim shafts right down to the ground, carrying the old water tanks
 for(const n of[195,265.4]){const wh=K('#ffffff'),x=x1+.3;OV.box(x,n,g-1,1.85,1.85,25.4-g+1,0,wh);for(const e of[-.4,.4])SOLQ.push([x-.4,n+e,x+.4,n+e,.55]);OV.box(x,n,25.2,2.6,2.6,.3,0,wh);OV.box(x,n,25.5,3.2,3.2,3.4,0,wh);OV.box(x,n,28.9,3.7,3.7,.25,0,K('#dcdbd6'))}
 {const o=OV.mesh(finishM('arena',0xffffff,.62));scene.add(o)}}
{let s; s=sign('BRENT CIVIC CENTRE',18,1.5,{bg:'none',fg:'#fff'});s.position.copy(v(-100.0143,12,335.5143));s.rotation.y=Math.PI/2;}
