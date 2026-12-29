/* ---------- site hoardings: ply sheets, each hung a little out of true ----------
   Along Olympic Way: black and white slanted stripes (photographs p051, p056, p097), and beside them the glossy printed run of p051, whose readable words are NEXT LEVEL and APPLY NOW.
   Elsewhere: blue paint, rolled over again in patches, bare filler at the foot, with notices (p122). Their words cannot be read in the photograph, so the boards carry only the standard safety symbols. One mesh, one draw call. */
{const P=[],Nn=[],U_=[],C_=[],G_=[],SITE=PLK('site').map(s=>({s,q:ringOf(s)}));
 // art: four boards across the top half, the printed run along the bottom
 const[ac,ag]=canv(1024,512);{const g=ag,ci=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()},ln=(c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](...q));g.stroke()},bd=(x,y,w,h,c)=>{g.fillStyle='#cfcfca';g.fillRect(x,y,w,h);g.fillStyle=c;g.fillRect(x+3,y+3,w-6,h-6)},
   hat=(x,y,r)=>{ci(x,y,r,'#1c4f9c');g.fillStyle='#fff';g.beginPath();g.arc(x,y+r*.05,r*.5,Math.PI,0);g.fill();g.fillRect(x-r*.66,y+r*.05,r*1.32,r*.14);g.beginPath();g.arc(x,y+r*.24,r*.34,0,Math.PI);g.fill()},boot=(x,y,r)=>{ci(x,y,r,'#1c4f9c');g.fillStyle='#fff';g.beginPath();g.moveTo(x-r*.30,y-r*.5);g.lineTo(x+r*.08,y-r*.5);g.lineTo(x+r*.10,y+r*.02);g.lineTo(x+r*.58,y+r*.2);g.lineTo(x+r*.58,y+r*.42);g.lineTo(x-r*.34,y+r*.42);g.fill()},vest=(x,y,r)=>{ci(x,y,r,'#1c4f9c');g.fillStyle='#fff';g.beginPath();g.moveTo(x-r*.42,y-r*.5);g.lineTo(x-r*.12,y-r*.5);g.lineTo(x,y-r*.2);g.lineTo(x+r*.12,y-r*.5);g.lineTo(x+r*.42,y-r*.5);g.lineTo(x+r*.42,y+r*.52);g.lineTo(x-r*.42,y+r*.52);g.fill();g.fillStyle='#1c4f9c';g.fillRect(x-r*.42,y+r*.02,r*.84,r*.12);g.fillRect(x-r*.42,y+r*.24,r*.84,r*.12)},
   tri=(x,y,r)=>{g.fillStyle='#141414';g.lineJoin='round';g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r,y+r*.78);g.lineTo(x-r,y+r*.78);g.closePath();g.fill();g.lineWidth=r*.12;g.strokeStyle='#141414';g.stroke();g.fillStyle='#f0bd16';g.beginPath();g.moveTo(x,y-r*.72);g.lineTo(x+r*.74,y+r*.62);g.lineTo(x-r*.74,y+r*.62);g.closePath();g.fill();g.fillStyle='#141414';g.beginPath();g.moveTo(x-r*.11,y-r*.30);g.lineTo(x+r*.11,y-r*.30);g.lineTo(x+r*.06,y+r*.24);g.lineTo(x-r*.06,y+r*.24);g.fill();g.beginPath();g.arc(x,y+r*.42,r*.10,0,7);g.fill()},
   no=(x,y,r)=>{ci(x,y,r,'#fff');g.fillStyle='#141414';g.beginPath();g.arc(x,y-r*.42,r*.15,0,7);g.fill();ln('#141414',r*.17,[x,y-r*.2],[x,y+r*.18]);ln('#141414',r*.13,[x-r*.26,y+r*.02],[x,y-r*.14],[x+r*.26,y+r*.04]);ln('#141414',r*.14,[x-r*.22,y+r*.58],[x,y+r*.18],[x+r*.22,y+r*.56]);g.strokeStyle='#c4161c';g.lineWidth=r*.17;g.beginPath();g.arc(x,y,r*.88,0,7);g.stroke();ln('#c4161c',r*.17,[x-r*.62,y-r*.62],[x+r*.62,y+r*.62])};
  // 0 the big site board, 1 warning, 2 no entry for people on foot, 3 what to wear
  bd(0,0,190,256,'#f4f4f0');g.fillStyle='#127a45';g.fillRect(3,3,184,34);g.fillStyle='#f0bd16';g.fillRect(3,40,184,62);tri(50,74,24);tri(140,74,24);g.fillStyle='#1c4f9c';g.fillRect(3,105,184,78);g.strokeStyle='#fff';for(const[x,f]of[[36,hat],[95,vest],[154,boot]]){ci(x,144,29,'#fff');f(x,144,26)}no(52,219,29);no(138,219,29);
  bd(256,0,256,180,'#f0bd16');tri(384,88,66);bd(512,0,256,180,'#f4f4f0');no(640,90,74);bd(768,0,256,180,'#f4f4f0');hat(826,90,44);vest(896,90,30);boot(966,90,44);g.fillStyle='#f4f4f0';
  // printed run: deep violet, a burst of pink and blue ink, the words that can be read
  const y0=258,q=g.createLinearGradient(0,0,1024,0);q.addColorStop(0,'#23123f');q.addColorStop(.5,'#1a1436');q.addColorStop(1,'#2a1748');g.fillStyle=q;g.fillRect(0,y0,1024,254);g.save();g.beginPath();g.rect(0,y0,1024,254);g.clip();let sd=5;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};for(let i=0;i<150;i++){const a=r()*6.3,d=r()*r()*150,x=170+Math.cos(a)*d*1.3,y=y0+128+Math.sin(a)*d,R_=14+r()*46,G=g.createRadialGradient(x,y,0,x,y,R_),c=['236,72,150','120,60,210','70,110,220','250,150,190','190,50,170'][r()*5|0];G.addColorStop(0,`rgba(${c},.34)`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-R_,y-R_,R_*2,R_*2)}g.restore();g.fillStyle='#fff';g.textAlign='left';g.textBaseline='middle';g.font='400 104px WArchivo, "Arial Black", sans-serif';g.fillText('NEXT',400,y0+84,300);g.fillText('LEVEL',400,y0+176,300);g.fillText('APPLY',740,y0+84,270);g.fillText('NOW',740,y0+176,220)}
 const at=tex(ac),near=(q,x,n)=>{let d=99;for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],e=b.x-a.x,f=b.y-a.y,t=clamp(((x-a.x)*e+(n-a.y)*f)/(e*e+f*f||1),0,1);d=Math.min(d,Math.hypot(a.x+e*t-x,a.y+f*t-n))}return d};
 // one quad for every sheet: aU metres across the sheet and up it; aG metres along the run, width, sheet number, picture
 const sheet=(a,b,y0,y1,nx,nn,m0,w,id,kind,pic)=>{const v=[[a,y0,0],[b,y0,1],[b,y1,1],[a,y0,0],[b,y1,1],[a,y1,0]];for(const[p,y,t]of v){P.push(p[0],y,-p[1]);Nn.push(nx,0,-nn);U_.push(t*w,y-y0);C_.push(kind,pic);G_.push(m0,w,id)}};
 let u=0,id=0,wayN=0,last=null;for(const w of SOLQ){if(w[4]!==.09||w.length!==7||Math.abs(w[6]-w[5]-3.6)>1e-6)continue;const[x0,n0,x1,n1]=w,L=Math.hypot(x1-x0,n1-n0),mx=(x0+x1)/2,mn=(n0+n1)/2;
  let S=null,bd=8;for(const z of SITE){const d=near(z.q,mx,mn);if(d<bd){bd=d;S=z}}if(!S||S.s.i===1487306455||S.s.i===163591337)continue;last=[x1,n1];
  const y=w[5]+1.2,dh=Math.abs(hP(x0,n0)-hP(x1,n1)),tx=(x1-x0)/L,tn=(n1-n0)/L,k=Math.max(1,Math.round(L/1.22)),W=L/k,ins=(x,n)=>near(S.q,x,n)*(inPoly(S.q,x,n)?-1:1);
  for(const sg of[1,-1]){const nx=tn*sg,nn=-tx*sg,out=ins(mx+nx*.5,mn+nn*.5)>ins(mx-nx*.5,mn-nn*.5),way=out&&Math.abs(mx-owX(mn))<44&&mn>268&&mn<722&&((owX(mn)-mx)*nx>.5||mx>-6&&mx<30&&mn>428&&mn<462),o=.0315;
   for(let i=0;i<k;i++){const t0=i/k,t1=(i+1)/k,A=[x0+(x1-x0)*t0,n0+(n1-n0)*t0],B=[x0+(x1-x0)*t1,n0+(n1-n0)*t1],[a,b]=sg>0?[A,B]:[B,A],off=p=>[p[0]+nx*o,p[1]+nn*o],m0=sg>0?u+L*t0:900-u-L*t1,num=id+i,h=hash('hd'+num);let kind=out?0:2,pic=-1;
    if(way){const run=((num/10)|0)%3===1;kind=run?4:1;if(run)pic=num%10}else if(out)pic=h>.955?0:h>.90?1:h>.86?2:h>.81?3:-1;
    sheet(off(a),off(b),y-.12,y+2.43+dh,nx,nn,m0,W,num,kind,sg>0||kind!==4?pic:9-pic)}
   if(way){const c=.0675,E=[x0+nx*c,n0+nn*c],F_=[x1+nx*c,n1+nn*c],[a,b]=sg>0?[E,F_]:[F_,E],yt=y+2.4715+dh;sheet(a,b,y+2.415+dh,y+2.472+dh,nx,nn,u,L,0,3,-1);const T_=p=>[p[0]-nx*.135,p[1]-nn*.135];for(const p of[a,b,T_(b),a,T_(b),T_(a)]){P.push(p[0],yt,-p[1]);Nn.push(0,1,0);U_.push(0,.5);C_.push(3,-1);G_.push(0,1,0)}}}
  u+=L;id+=k}
 if(P.length){const g=new THREE.BufferGeometry();for(const[k,a,n]of[['position',P,3],['normal',Nn,3],['aU',U_,2],['aK',C_,2],['aG',G_,3]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,n));const m0=M(0xffffff,.62,0,{side:0});m0.userData.u={uArt:{value:at}};
  const m=patch(m0,'attribute vec2 aU,aK;attribute vec3 aG;varying vec2 vU;flat varying vec2 vK;flat varying vec3 vG;varying vec3 vW,vNw;','vU=aU;vK=aK;vG=aG;vW=transformed;vNw=normal;','varying vec2 vU;flat varying vec2 vK;flat varying vec3 vG;varying vec3 vW,vNw;uniform sampler2D uArt;float hGl;vec3 hN;'+LMG,{'color_fragment':`#include <color_fragment>
   float x=vU.x,v=vU.y,W=vG.y,u=vG.x+x,px=fwidth(x)+1e-4,py=fwidth(v)+1e-4,ap=max(px,py),h=h21(vec2(vG.z,3.7)),h2=h21(vec2(vG.z,11.3)),h3=h21(vec2(vG.z,29.1)),jx=min(x,W-x),xc=x-W*.5;vec3 wr=texture(tA,vec3(u/8.+h*.4,-v/8.+h2*.3,${WEAR.wall}.)).rgb,nr_=texture(tA,vec3(vec2(u,v)/3.1,${WEAR.near}.)).rgb;float g=dot(texture(tA,vec3(vec2(v,u*.35)/1.3+h,3.)).rgb,vec3(.333));vec3 c;hGl=.6;
   if(vK.x<.5){c=mix(vec3(.022,.095,.235),vec3(.034,.118,.265),h);c=mix(c,vec3(.024,.080,.19),step(.86,h2));c*=.90+.20*vn(vec2(u*.6,v*1.3));
    vec2 rc=vec2(xc-.12*(h-.5),v-.75-1.0*h2);float ro=step(.70,h3)*smoothstep(.035,-.035,max(abs(rc.x)-.30-.012*vn(vec2(v*14.,h*9.)),abs(rc.y)-.24-.16*h-.016*vn(vec2(u*17.,h*7.))));c=mix(c,c*1.35+vec3(.012,.02,.03),ro*(.4+.4*vn(vec2(u*5.,v*2.))));
    ${/* filler, low down */''}
    float sc_=smoothstep(.60,.72,vn(vec2(u*1.1,v*1.9))*.62+vn(vec2(u*7.,v*5.))*.38)*smoothstep(1.0,.25,v);c=mix(c,vec3(.20,.20,.18),sc_*.28);}
   else if(vK.x<1.5){float st=fract((u-v*1.06)/1.72),e=ap*.5;c=mix(vec3(.020,.020,.022),vec3(.72,.71,.68),smoothstep(.5+e,.5-e,abs(st-.5)*2.));hGl=.8;}
   else if(vK.x>3.5){
    vec2 label=vec2((vK.y+x/W)*.1,(v-.12)/2.4*.49);
    c=textureGrad(uArt,vec2(label.x,clamp(label.y,.0049,.4851)),dFdx(label),dFdy(label)).rgb;
    hGl=1.;
   }
   else if(vK.x>2.5){c=vec3(.03+.02*vn(vW.xz*5.));}
   else{c=mix(vec3(.34,.245,.15),vec3(.42,.31,.19),h)*(.75+.5*g);float bt=min(abs(v-.35),min(abs(v-1.2),abs(v-2.1)));c=mix(c,vec3(.36,.27,.17)*(.8+.4*h),smoothstep(.055,.045,bt));c*=1.-.35*smoothstep(.09,.05,bt)*smoothstep(.045,.055,bt);hGl=0.;}
   float bk=step(vK.x,2.5)+step(3.5,vK.x);
   if(bk>.5){c*=1.-.62*smoothstep(.005+px,.001,jx)*min(1.,.02/px);vec2 sc=vec2(abs(jx-.045),abs(fract(v/.40)-.5)*.40);c*=1.-.5*smoothstep(.007+px,.003,length(sc))*(1.-smoothstep(.006,.016,px));
    c*=1.-wr.r*vec3(.55,.55,.52);c=mix(c,c*1.2+.03,wr.b*.8);
    ${/* scuffs and scratches at hand and trolley height */''}
    float sf=smoothstep(.60,.80,vn(vec2(u*3.1,v*34.+h*20.)))*smoothstep(.48,.70,vn(vec2(u*.9,v*2.3)+5.))*smoothstep(1.5,.7,v)*step(.2,v);c=mix(c,mix(c*.5,c+.12,step(.5,h2)),sf*.55*(1.-smoothstep(.004,.02,py)));c*=1.-.5*nr_.r*smoothstep(1.4,.2,v);
    float ft=.12+.30*vn(vec2(u*1.6,2.))+.12*vn(vec2(u*7.,5.)),dt_=.72*smoothstep(ft+.26,ft*.4,v);c=mix(c,vec3(.17,.145,.11),dt_);hGl*=1.-dt_;hGl*=1.-.4*wr.r;}
   ${/* notices: square to the sheet, wholly inside it, held by four screws */''}
   if(vK.x<.5&&vK.y>-.5){float k=vK.y;vec2 hs=k<.5?vec2(.42,.566):vec2(.32,.225),q=vec2(xc-(h2-.5)*.12,v-(k<.5?1.42:1.62));q=mat2(.9999,.0140*(h-.5),-.0140*(h-.5),.9999)*q;vec2 a=abs(q)-hs;float in_=smoothstep(0.,min(.015,ap*.65),-max(a.x,a.y));c*=1.-.35*smoothstep(.02,.0,max(a.x+.006,a.y-.012))*(1.-in_);
    vec2 t=q/hs*.5+.5;vec4 rc=k<.5?vec4(0.,.5,.18555,1.):vec4(k*.25,.6484,k*.25+.25,1.);
    // Evaluate the footprint before clipping to the print. Both derivatives
    // would vanish at the corners, which produces NaNs on some GL drivers.
    vec2 uv=mix(rc.xy+.001,rc.zw-.001,t),dx=dFdx(uv),dy=dFdy(uv);
    if(in_>0.){
     vec3 b=textureGrad(uArt,uv,dx,dy).rgb;b*=.80;b*=1.-wr.r*.45;b*=1.-.6*smoothstep(.007+ap,.004,length(abs(a)-vec2(.022)));c=mix(c,b,in_);hGl=mix(hGl,.8,in_);
    }
   }
   diffuseColor.rgb=c*(1.-.25*uWet);float gvis=texture2D(uVis,gUV(vW.xz+vNw.xz*1.3)).r;
   ${/* each sheet leans up to a third of a degree and bellies between its fixings */''}
   {vec3 T_=vec3(vNw.z,0.,-vNw.x);float ed=smoothstep(.03,.0,jx)*sign(xc)*.12;hN=normalize(vNw+T_*((h-.5)*.012+xc*(h2-.5)*.030-ed+(vn(vec2(u*1.3,v*.9))-.5)*.016)+vec3(0.,(h3-.5)*.012+(v-1.2)*(h-.5)*.016+(vn(vec2(u*1.1,v*1.4)+3.)-.5)*.016,0.));}`,
   'roughnessmap_fragment':'float roughnessFactor=mix(mix(.62,.30,hGl),.26,uWet*.6);if(vK.x>1.5&&vK.x<2.5)roughnessFactor=.9;',
   'normal_fragment_maps':'normal=normalize((viewMatrix*vec4(hN,0.)).xyz);','aomap_fragment':VIS,'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz+vNw.xz)*uNight*.4;',
   // gloss paint and laminate mirror the street faintly, more at a slant; hardly at night, or the lit fronts opposite lie on the paint like torn paper
   'opaque_fragment':`{float ds=length(cameraPosition-vW);if(hGl>.05&&ds<60.){vec3 Vh=(cameraPosition-vW)/ds;float nv=max(dot(Vh,hN),0.),F=(.010+.34*pow(1.-nv,5.))*hGl*(1.-smoothstep(38.,60.,ds))*(1.-.82*uNight);if(F>.006)outgoingLight=mix(outgoingLight,envRay(vW+vNw*1.2,reflect(-Vh,hN),.5),F);}}
 #include <opaque_fragment>`});
  const o=new THREE.Mesh(g,m);o.receiveShadow=true;o.userData.x='hoard';scene.add(o);console.info('hoarding',P.length/9)}}
