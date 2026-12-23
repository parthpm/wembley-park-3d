/* ---------- OVO Arena: 1934 white concrete hall, stepped gable glazing, corner towers ---------- */
{const OV=new Soup(),c=K('#f1f0ec'),x0=-276,x1=-177,n0=193.5,n1=266,nr=229.8,ev=21.6,rg=31.4,g=hT(-160,230),W=(t,bw,fh,ww,wh,gf=0,sd=.3)=>({...S(t,'#f1f0ec',bw,fh,ww,wh,gf),x:3,c2:K('#e4e3de'),seed:sd}),roof=n=>lerp(ev,rg,1-Math.abs(n-nr)/(nr-n0));
 F.wall(x0,n0,x1,n0,g-1,ev,W(8,5.2,6.2,.5,.4,0));F.wall(x1,n1,x0,n1,g-1,ev,W(8,5.2,6.2,.5,.4,0));F.wall(x0,n1,x0,n0,g-1,ev,W(8,6,7,.4,.4,0));
 /* the low front range, measured on p006 through its solved camera: twenty concrete fins 3.53 m apart, 15.75 m high, right along the front and quite straight; the wall stands 1.25 m behind their edges.
    South of the entrance each bay has two steel windows one above the other, then one tall window; a thin concrete ledge runs through at door height. The entrance is a double bay, set back, all glass */
 {const top=15.75,ps=3.53,nk=k=>211.7+k*ps,X=n=>-162.3-.0205*(n-194),D_=1.25,wh=K('#ffffff'),lo=K('#e9e7e0'),K0=-5,K1=15,EN=5,Bx=(xa,xb,na,nb,ya,yb,col)=>OV.box((xa+xb)/2,(na+nb)/2,ya,Math.abs(xb-xa),Math.abs(nb-na),yb-ya,0,col),
   win=(na,nb,ya,yb,cx,cy,o=0,sd=.4)=>{const k=WALLS.length;F.wall(X(na)-D_+.04-o,na,X(nb)-D_+.04-o,nb,ya,yb,{...S(2,'#2e363a',(nb-na)/cx*1.001,(yb-ya)/cy*.999,.95,.95),fc:3,seed:sd},0,yb-ya+1.5/* the shader keeps the last 0.9 m of a wall blank for a parapet: a window has none */);WALLS.length=k},
   wall=(na,nb,ya,yb,o=0,c_=wh)=>OV.quad([X(na)-D_-o,ya,-na],[X(nb)-D_-o,ya,-nb],[X(nb)-D_-o,yb,-nb],[X(na)-D_-o,yb,-na],c_),A0=nk(K0),A1=nk(K1),E0=nk(EN),E1=nk(EN+2);
  wall(A0,E0,g-1,top-.18);wall(E1,A1,g-1,top-.18);wall(E0,E1,11.2,top-.18);
  for(let k=K0;k<=K1;k++){if(k===EN+1)continue;const n=nk(k);Bx(X(n)-D_-.1,X(n),n-.19,n+.19,g-1,top,wh);SOLQ.push([X(n)-D_,n,X(n)-.19,n,.19])/* and nobody rides through one */}
  for(let k=K0;k<K1;k++){const a=nk(k)+.36,b=nk(k)+2.75,sd=.15+.07*((k*5+30)%11);if(k===EN||k===EN+1){win(k===EN?a+.6:a+.3,k===EN?a+1.7:a+1.4,11.6,14.4,2,5,0,sd);continue}
   Bx(X(a)-D_,X(a)-.22,nk(k)+.19,nk(k+1)-.19,7.48,7.62,lo);
   if(k<1){win(a,b,12.6,14.4,4,3,0,sd);win(a,b,9.5,11.25,4,3,0,sd+.3)}else win(a,b,8.35,14.4,3,10,0,sd);
   if(k<0)win(a,b,6.65,7.35,3,1,0,sd+.1);else if(k<EN)win(a,b,g,7.3,3,4,0,sd+.2)}
  // the entrance: a white head, cheeks, and the glass 1.4 m further back
  {const o=1.4;OV.quad([X(E0)-D_-o,11.2,-E0],[X(E1)-D_-o,11.2,-E1],[X(E1)-D_,11.2,-E1],[X(E0)-D_,11.2,-E0],lo);for(const[n,s_]of[[E0+.19,1],[E1-.19,-1]]){const a=[X(n)-D_-o,g-1,-n],b=[X(n)-D_,g-1,-n],c_=[b[0],11.2,-n],d=[a[0],11.2,-n];s_>0?OV.quad(b,a,d,c_,wh):OV.quad(a,b,c_,d,wh)}Bx(X(E0)-.5,X(E0)-D_,E0+.19,E1-.19,11.2,11.34,wh);win(E0+.19,E1-.19,g-.6,8.05,6,1,o,.62);win(E0+.19,E1-.19,8.05,11.2,6,3,o,.31)}
  // the ends of the range, back to the hall
  F.wall(x1,n0,X(A0),A0-.19,g-1,top,W(8,3.4,4,.6,.6,0));F.wall(X(A1),A1+.19,x1,n1,g-1,top,W(8,3.4,4,.6,.6,0));
  F.wall(x0,n1,-290,264,g-1,15,W(8,5,5,.3,.4,0));F.wall(-290,264,-288,192.5,g-1,15,W(8,5,5,.3,.4,0));F.wall(-288,192.5,x0,n0,g-1,15,W(8,5,5,.3,.4,0))}
 R.poly(pts([x1,n0,-163.6,194.1,-165.1,264.6,x1,n1]),[],15.1,K('#c9c8c3'));R.poly(pts([x0,n1,-290,264,-288,192.5,x0,n0]),[],14.6,K('#c9c8c3'));
 // gable (p006): tall steel windows of small panes 3.465 m apart, their heads stepping up under the roof, one slim concrete pier between each two
 {const nw=19,w=3.465,wh=K('#ffffff'),X=x1+.05;OV.quad([X,14.8,-n0],[X,14.8,-n1],[X,ev,-n1],[X,ev,-n0],wh);OV.tri([X,ev,-n0],[X,ev,-n1],[X,rg,-nr],wh);
  for(let i=0;i<nw;i++){const a=229.6+(i-nw/2)*w,b=a+w,t=28.4-.86*Math.abs(i-(nw-1)/2),b0=15.2,l=.46;F.wall(X+.06,a+l,X+.06,b-l,b0,t,{...S(2,'#3d4250',(w-2*l)/3.001,(t-b0)/Math.round((t-b0)/.9),.95,.95),fc:3,seed:.1+i*.03},0,t-b0+1.5);WALLS.pop();
   OV.box(X+.36,i<nw/2?a:b,b0-.3,.72,.42,t-b0+.9,0,wh);if(i===(nw-1)/2)OV.box(X+.36,a,b0-.3,.72,.42,t-b0+.9,0,wh)}
  for(const e of[-1,1])OV.quad([X-.1,rg+.25,-nr],[X+.75,rg+.25,-nr],[X+.75,ev+.25,-(nr+e*(nr-n0+.5))],[X-.1,ev+.25,-(nr+e*(nr-n0+.5))],wh),OV.quad([X+.75,rg-.45,-nr],[X+.75,rg+.25,-nr],[X+.75,ev+.25,-(nr+e*(nr-n0+.5))],[X+.75,ev-.45,-(nr+e*(nr-n0+.5))],wh);}
 R.tri([x0,ev,-n1],[x0,ev,-n0],[x0,rg,-nr],c);const rc=K('#b9bcbb');R.quad([x0,ev,-n0],[x1+.6,ev,-n0],[x1+.6,rg,-nr],[x0,rg,-nr],rc);R.quad([x1+.6,ev,-n1],[x0,ev,-n1],[x0,rg,-nr],[x1+.6,rg,-nr],rc);
 for(let i=0;i<=15;i++){const x=lerp(x0,x1-4,i/15);for(const n of[n0-1.6,n1+1.6]){OV.box(x,n,g-1,1.1,3.4,ev+2.6-g,0,c);SOLQ.push([x,n-1.15,x,n+1.15,.55])}}
 // corner towers: slim shafts carrying the old water tanks
 for(const n of[n0+.6,n1-.6]){const wh=K('#ffffff');OV.box(x1+2,n,g-1,4.4,4.4,16.4-g,0,wh);for(const e of[-1.65,-.55,.55,1.65])SOLQ.push([x1+2-1.65,n+e,x1+2+1.65,n+e,.55]);OV.box(x1+2,n,15,3.3,3.3,11.5,0,wh);OV.box(x1+2,n,26.2,4.4,4.4,.5,0,wh);OV.box(x1+2,n,26.7,5.4,5.4,3.6,0,wh);OV.box(x1+2,n,30.3,6.2,6.2,.3,0,K('#dcdbd6'))}
 {const o=OV.mesh(finishM('arena',0xffffff,.62));scene.add(o)}
 labels.set('OVO Arena Wembley',[-220,35,229])}
{let s; s=sign('BRENT CIVIC CENTRE',18,1.5,{bg:'none',fg:'#fff'});const L=labels.get('Brent Civic Centre');s.position.copy(v(L[0]+48.2,12,L[2]));s.rotation.y=Math.PI/2;}
labels.set('Wembley Stadium',[0,158,99]);labels.set('Wembley Park station',[-38,24,790]);labels.set('Olympic Steps',[-6,16,250]);labels.set('Bobby Moore Bridge',[-30,12,745]);labels.set('Olympic Way',[-14,20,520]);
