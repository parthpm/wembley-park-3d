/* ---------- OVO Arena: 1934 white concrete hall, stepped gable glazing, corner towers ---------- */
{const OV=new Soup(),c=K('#f1f0ec'),x0=-276,x1=-177,n0=193.5,n1=266,nr=229.8,ev=21.6,rg=31.4,g=hT(-160,230),W=(t,bw,fh,ww,wh,gf=0,sd=.3)=>({...S(t,'#f1f0ec',bw,fh,ww,wh,gf),x:3,c2:K('#e4e3de'),seed:sd}),roof=n=>lerp(ev,rg,1-Math.abs(n-nr)/(nr-n0));
 F.wall(x0,n0,x1,n0,g-1,ev,W(8,5.2,6.2,.5,.4,0));F.wall(x1,n1,x0,n1,g-1,ev,W(8,5.2,6.2,.5,.4,0));F.wall(x0,n1,x0,n0,g-1,ev,W(8,6,7,.4,.4,0));
 // low front range (photographed 2019-24): a banded pavilion at the south end, then tall glazed slots between white fins
 {const px=-165.4,ns=222,top=15.6,wh=K('#ffffff'),dk=K('#15191c'),Bx=(x0_,x1_,na,nb,ya,yb,col)=>OV.box((x0_+x1_)/2,(na+nb)/2,ya,Math.abs(x1_-x0_),Math.abs(nb-na),yb-ya,0,col);
  F.wall(px,ns,px-1,267,g-1,top-1.2,{...S(2,'#2a3338',1.05,1.5,.94,.94),seed:.41});
  const N=14,st=(266.6-ns)/N;for(let k=0;k<=N;k++){const n=ns+k*st,xf=px-(n-ns)/45;Bx(xf-.4,xf+1.9,n-.42,n+.42,g-1,top-.9,wh);const y=g-.6;// splayed foot
    OV.quad([xf+1.9,y,-(n-.42)],[xf+3.1,y,-(n-.42)],[xf+1.9,y+4.4,-(n-.42)],[xf+1.9,y+4.4,-(n-.42)],wh);OV.quad([xf+3.1,y,-(n+.42)],[xf+1.9,y,-(n+.42)],[xf+1.9,y+4.4,-(n+.42)],[xf+1.9,y+4.4,-(n+.42)],wh);OV.quad([xf+3.1,y,-(n-.42)],[xf+3.1,y,-(n+.42)],[xf+1.9,y+4.4,-(n+.42)],[xf+1.9,y+4.4,-(n-.42)],wh);
    if(k<N){for(const h of[2.6,4.6,6.6])Bx(xf-.1,xf+.12,n+.42,n+st-.42,g+h,g+h+.09,dk);Bx(xf-.1,xf+.14,n+st/2-.04,n+st/2+.04,g-.5,top-1,dk);if(k%4!==1)Bx(xf,xf+.9,n+.42,n+st-.42,g-1,g+.55,wh)}}
  Bx(px-1.6,px+2.1,ns-.5,267,top-1.3,top,wh);
  // south pavilion, two banded storeys, stepping forward
  const s1={...W(8,3.6,3.9,.84,.56,0,.22),fh:3.7};F.wall(-162.4,196.5,-162.4,ns-9,g+.9,top-.6,s1,0);F.wall(-163.6,ns-9,-163.6,ns-.4,g+.9,top-.6,{...s1,seed:.6},0);OV.quad([-162.4,g-1,-196.5],[-162.4,g-1,-(ns-9)],[-162.4,g+.9,-(ns-9)],[-162.4,g+.9,-196.5],wh);OV.quad([-163.6,g-1,-(ns-9)],[-163.6,g-1,-(ns-.4)],[-163.6,g+.9,-(ns-.4)],[-163.6,g+.9,-(ns-9)],wh);F.wall(-162.4,ns-9,-163.6,ns-9,g-1,top-.6,W(8,3,4,.0,.6));F.wall(-163.6,ns-.4,-166,ns-.4,g-1,top-.6,W(8,3,4,.0,.6));
  F.wall(x1,n0,-162.4,196.5,g-1,top,W(8,3.4,4,.6,.6,0));F.wall(-166.4,267,x1,n1,g-1,top,W(8,3.4,4,.6,.6,0));
  for(let k=0;k<4;k++)Bx(-162.7,-162.1,196.5+k*5.4-.3,196.5+k*5.4+.3,g-1,top,wh);Bx(-164.2,-162.0,196.3,ns-9,top-.7,top,wh);Bx(-165,-163.2,ns-9,ns,top-.7,top,wh);
  for(const h of[1.0,4.9])Bx(-162.8,-162.05,196.5,ns-9,g+h,g+h+.28,wh);
  F.wall(x0,n1,-290,264,g-1,15,W(8,5,5,.3,.4,0));F.wall(-290,264,-288,192.5,g-1,15,W(8,5,5,.3,.4,0));F.wall(-288,192.5,x0,n0,g-1,15,W(8,5,5,.3,.4,0))}
 R.poly(pts([x1,n0,-163.5,196.5,-164.5,267,x1,n1]),[],15.1,K('#c9c8c3'));R.poly(pts([x0,n1,-290,264,-288,192.5,x0,n0]),[],14.6,K('#c9c8c3'));
 // gable: a white wall with fifteen windows stepping up under the roof slope, thin white piers between them
 {const nw=17,w=(n1-n0-8)/nw,wh=K('#ffffff'),dk=K('#15191c'),X=x1+.05;OV.quad([X,14.8,-n0],[X,14.8,-n1],[X,ev,-n1],[X,ev,-n0],wh);OV.tri([X,ev,-n0],[X,ev,-n1],[X,rg,-nr],wh);
  for(let i=0;i<nw;i++){const a=n0+4+i*w,b=a+w,t=Math.min(roof(a),roof(b))-2.75,b0=16.3;if(t-b0<1)continue;const l=w*.17;F.wall(X+.06,a+l,X+.06,b-l,b0,t,{...S(2,'#39444c',(w-2*l)/2.001,(t-b0)/Math.round((t-b0)/1.7),.95,.95),seed:.1+i*.03});
   for(const n of[a+l,b-l])OV.box(X+.28,n,b0-.3,.62,.3,t-b0+.55,0,wh);OV.box(X+.3,(a+b)/2,t,.66,w-2*l+.3,.32,0,wh);OV.box(X+.3,(a+b)/2,b0-.32,.7,w-2*l+.3,.34,0,wh);OV.box(X+.1,(a+b)/2,b0,.1,.08,t-b0,0,dk)}
  for(const e of[-1,1])OV.quad([X-.1,rg+.25,-nr],[X+.75,rg+.25,-nr],[X+.75,ev+.25,-(nr+e*(nr-n0+.5))],[X-.1,ev+.25,-(nr+e*(nr-n0+.5))],wh),OV.quad([X+.75,rg-.45,-nr],[X+.75,rg+.25,-nr],[X+.75,ev+.25,-(nr+e*(nr-n0+.5))],[X+.75,ev-.45,-(nr+e*(nr-n0+.5))],wh);OV.box(X+1,(n0+n1)/2,14.9,.5,n1-n0,.5,0,wh)}
 R.tri([x0,ev,-n1],[x0,ev,-n0],[x0,rg,-nr],c);const rc=K('#b9bcbb');R.quad([x0,ev,-n0],[x1+.6,ev,-n0],[x1+.6,rg,-nr],[x0,rg,-nr],rc);R.quad([x1+.6,ev,-n1],[x0,ev,-n1],[x0,rg,-nr],[x1+.6,rg,-nr],rc);
 for(let i=0;i<=15;i++){const x=lerp(x0,x1-4,i/15);for(const n of[n0-1.6,n1+1.6])OV.box(x,n,g-1,1.1,3.4,ev+2.6-g,0,c)}
 // corner towers: slim shafts carrying the old water tanks
 for(const n of[n0+.6,n1-.6]){const wh=K('#ffffff');OV.box(x1+2,n,g-1,4.4,4.4,16.4-g,0,wh);OV.box(x1+2,n,15,3.3,3.3,11.5,0,wh);OV.box(x1+2,n,26.2,4.4,4.4,.5,0,wh);OV.box(x1+2,n,26.7,5.4,5.4,3.6,0,wh);OV.box(x1+2,n,30.3,6.2,6.2,.3,0,K('#dcdbd6'))}
 {const o=OV.mesh(patch(M(0xffffff,.62,0,{vertexColors:true,side:2}),'varying vec3 vW,vNw;','vW=transformed;vNw=normal;','varying vec3 vW,vNw;'+LMG,{'color_fragment':`#include <color_fragment>
 float gvis=wallVis(vW+vNw,vNw);diffuseColor.rgb*=.93*(.93+.12*fbm(vec2(vW.x+vW.z,vW.y*.35)*.6));diffuseColor.rgb*=1.-.16*smoothstep(.5,.85,fbm(vec2((vW.x+vW.z)*2.6,vW.y*.12)))*smoothstep(4.,16.,vW.y)*step(abs(vNw.y),.5);diffuseColor.rgb*=1.-.15*uWet;`,'aomap_fragment':VIS,'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*(lampAt(vW.xz+vNw.xz*2.)*uNight*.35*exp(-max(vW.y-6.,0.)*.06)+vec3(.10,.06,.20)*uNight*.10);'}));scene.add(o)}
 labels.set('OVO Arena Wembley',[-220,35,229])}
{let s; s=sign('BRENT CIVIC CENTRE',18,1.5,{bg:'none',fg:'#fff'});const L=labels.get('Brent Civic Centre');s.position.copy(v(L[0]+48.2,12,L[2]));s.rotation.y=Math.PI/2;}
labels.set('Wembley Stadium',[0,158,99]);labels.set('Wembley Park station',[-38,24,790]);labels.set('Olympic Steps',[-6,16,250]);labels.set('Bobby Moore Bridge',[-30,12,745]);labels.set('Olympic Way',[-14,20,520]);
