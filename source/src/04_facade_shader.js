/* ---------- facades ---------- */
await tick('Raising the buildings…');
const palTex=(()=>{const L=[...new Set([...Object.values(WS.N),...WS.RES].map(s=>s.pal).filter(Boolean))],d=new Uint8Array(6*32*4).fill(255);L.forEach((p,i)=>{for(let k=0;k<6;k++){const c=new C(p[k%p.length]).convertLinearToSRGB();d.set([c.r*255,c.g*255,c.b*255,255],(i*6+k)*4)}});const t=new THREE.DataTexture(d,6,32);t.needsUpdate=true;return{t,id:p=>p?L.indexOf(p):0}})();
// real numbers and building names (OpenStreetMap, or read off photographs) for doors and canopies, one small atlas
const FTC=canv(2048,1024),FTN=new Map(),FTX=(()=>{const[c,g]=FTC;g.fillStyle='#000';g.fillRect(0,0,2048,1024);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='600 96px Helvetica,Arial,sans-serif';for(let i=0;i<10;i++)g.fillText(String(i),i*100+50,54);const t=tex(c);t.colorSpace=THREE.NoColorSpace;t.format=THREE.RedFormat;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t})();
const nameRow=n=>{if(!FTN.has(n)){const i=FTN.size;if(i>90)return 0;FTN.set(n,i+1);const g=FTC[1];g.font='600 31px Helvetica,Arial,sans-serif';g.fillText(n,(i%4)*512+256,104+(i>>2)*40+21,500);FTX.needsUpdate=true}return FTN.get(n)};
/* aA bay width, storey height, window width and height (fractions) · aB type, seed, wall height, ground floor height · aS surface, palette row, window kind + 10*storeys per frame + 1000*frame colour, shopfront wall */
// A facade's seed is stored bit-for-bit. Interpolating it even between identical vertices
// is enough to change the room behind a pane from one pixel to the next on some GPUs.
const FAC=`varying float vGr;varying vec2 vF;flat varying vec4 vA,vB,vS;flat varying vec3 vC2;varying vec3 vW,vNw;uniform sampler2D uPal,uFtx;`;
/* Glass reflects the same skyline as the paving. Rails and distant panes only
   need the sky. Nearby windows and shopfronts use the distance and wall plane
   packed in the city map, or the shared reflection probe on phones. */
const STREET='vec3 S=mix(vec3(.8,1.,.72)*(uAmb*.06+uSunC*.005),uAmb*.14+uSunC*.035,smoothstep(.0,-.16,d.y))';
const PANE_TRACE=`
vec4 paneTrace(vec3 p,vec3 d){
 float hl=max(.12,length(d.xz)),t=2.45;
 ivec2 sz=textureSize(uH,0);
 for(int i=0;i<7;i++){
  vec3 q=p+d*t;
  if(t>118.||q.y>90.)break;
  ivec2 ij=clamp(ivec2(gUV(q.xz)*vec2(sz)),ivec2(0),sz-1);
  vec4 m=texelFetch(uH,ij,0);
  float h=m.r*${HMAX}.-10.;
  if(h>q.y-.75){
   if(m.g>=0.){
    float phi=m.g>=10.?m.g-10.:m.g;
    vec2 n=vec2(cos(phi),sin(phi));
    float a=dot(n,d.xz);
    if(a<-.025){
     vec2 tc=(vec2(ij)+.5)/vec2(sz);
     vec2 centre=vec2(tc.x*${GW}.+(${TR.x0}.),(1.-tc.y)*${GH}.-(${TR.n0}.));
     float hit=(m.b-dot(n,p.xz-centre))/a;
     if(hit>.5&&abs(hit-t)*hl<4.5){
      q=p+d*hit;
      vec3 col=textureLod(uHC,gUV(q.xz-n*1.55),0.).rgb;
      float vis=textureLod(uVis,gUV(q.xz+n*2.),0.).r;
      vec3 light=col*col*(uAmb+uSunC*.3183*max(0.,dot(uSunD.xz,n)))*(.43+.57*vis);
      vec2 g=vec2(dot(q.xz,vec2(-n.y,n.x))/3.12,(h-q.y-.55)/3.08);
      vec2 f=abs(fract(g)-.5);
      float px=.019+hit*.002,slot=smoothstep(px,-px,max(f.x-.29,f.y-.35));
      float room=h21(floor(g));
      vec3 glass=uAmb*vec3(.15,.195,.23)*(.4+.6*room)+uNight*step(.7,room)*vec3(.48,.31,.16);
      return vec4(mix(light,glass,slot*.85),smoothstep(-.75,.55,h-q.y));
     }
    }
   }else if(m.g>=-5.||q.y>-m.g-20.){
    vec3 col=textureLod(uHC,gUV(q.xz),0.).rgb;
    float green=step(m.g,-5.)+step(1.08*col.r,col.g);
    vec3 sky=uAmb+uSunC*mix(.21,.08,min(1.,green));
    return vec4(col*col*sky,smoothstep(-.75,.55,h-q.y));
   }
  }
  // An expanding minimum step also sees across rows of parked cars and trees.
  t+=max(2.45+t*.16,m.a-.68)/hl;
 }
 return vec4(0.);
}`;
const GREF=PHONE&&PHONE.mirror?`
 vec3 glassRef(vec3 p,vec3 d,float dist){return envRay(p,d,.5);}
 vec3 railRef(vec3 p,vec3 d,float dist){return glassRef(p,d,dist);}`:`
vec3 railRef(vec3 p,vec3 d,float dist){
 vec3 sk=skyWhite(skyCol(d));float k=smoothstep(-.15,.25,d.y-clamp(.5-p.y*.03,0.,.4));
 ${STREET};
 return mix(S,sk,k)+k*uSunC*smoothstep(.9994,.9999,dot(d,uSunD))*16.;
}
${PHONE?'':PANE_TRACE}
vec3 glassRef(vec3 p,vec3 d,float dist){
 vec3 rf=railRef(p,d,dist);
 ${PHONE?'':`if(uRefl>.5&&dist<79.&&d.y<.69){
  vec4 hit=paneTrace(p,d);
  float near=1.-smoothstep(41.,79.,dist);
  rf=mix(rf,hit.rgb,near*hit.a*(1.-smoothstep(.51,.69,d.y))*.93);
 }`}
 return rf;
}`;
/* somebody behind lit glass as a dark outline: head, neck, shoulders, a coat, the legs close together. p metres from the middle of the feet, ph height, fw softness of the edge (the arena's foyer here, the stadium's glass in 06) */
const SILF='float sil_(vec2 p,float ph,float fw){float sw=mix(.05,.205,smoothstep(ph-.19,ph-.36,p.y))*mix(.72,1.,smoothstep(.55,1.05,p.y));return max(smoothstep(.115+fw,.09-fw,length(vec2(p.x,(p.y-ph+.12)*.82))),smoothstep(sw+fw,sw-.02-fw,abs(p.x))*step(p.y,ph-.12));}';
const FACF=SILF+`
vec3 brickStock(vec2 id){
 uvec2 p=uvec2(ivec2(id));
 uint v=(p.x*1597334677u)^(p.y*3812015801u);
 v=(v^(v>>16))*2246822519u;
 v=(v^(v>>13))*3266489917u;
 v^=v>>16;
 return vec3(v&1023u,(v>>10)&1023u,v>>20)*vec3(.0009765625,.0009765625,.000244140625);
}
float facadeLight(vec3 p,vec3 n){
 // Horizon angles in the lane, the court opposite, and at the next block.
 vec2 d=n.xz;
 float a=max(0.,(hAt(p.xz+d*6.)-p.y)/6.);
 float b=max(a,(hAt(p.xz+d*21.)-p.y)/21.);
 float z=max(a,(hAt(p.xz+d*64.)-p.y)/64.);
 float k=inversesqrt(1.+max(b*b,z*z));
 ${PHONE?'':`vec2 t=vec2(-d.y,d.x);
 vec2 sides=vec2(hAt(p.xz+(d+t)*19.),hAt(p.xz+(d-t)*19.));
 vec2 h=max((sides-p.y)/27.,vec2(z));
 k=k*.46+dot(inversesqrt(1.+h*h),vec2(.27));`}
 return k+.24*(1.-smoothstep(0.,.6,k))*(1.-uNight);
}
float aal(float d,float w,float px){return smoothstep(w+px,w-px*.5,d)*min(1.,w*2.2/px);} ${/* a line that thins out instead of shimmering */''}
float numb(vec2 p,float h,float n){vec2 q=vec2(p.x/(h*.54),p.y/h+.5);float k=n>99.5?3.:n>9.5?2.:1.;q.x+=k*.5;if(n<.5||q.x<0.||q.x>=k||q.y<0.||q.y>1.)return 0.;float i=floor(q.x),d=mod(floor(n/pow(10.,k-1.-i)+.001),10.);return textureLod(uFtx,vec2((d+.12+fract(q.x)*.76)*.048828,1.-(1.-q.y)*.0977),clamp(log2(fwidth(p.y)/h*100.),0.,4.)).r;}
${GREF}`;
const facRep={'color_fragment':`#include <color_fragment>
 float ty=vB.x,seed=vB.y,H=vB.z,gf=vB.w,bw=vA.x,fh=vA.y,ww=vA.z,wh=vA.w,v=vF.y,lay=vS.x;vec3 wall=diffuseColor.rgb;
 float wk=mod(vS.z,10.),grp=mod(floor(vS.z/10.),10.),fcol=floor(vS.z/1000.+.01);bool part=ty>8.5;
 vec3 Nw=normalize(vNw),Vd=cameraPosition-vW;${/* courtyard walls come wound the other way */''}if(dot(Vd,Nw)<0.)Nw=-Nw;float dist=length(Vd);vec3 Vv=Vd/dist;vec3 Tg=vec3(Nw.z,0.,-Nw.x);float vz=max(dot(Vv,Nw),.12);vec2 vt=vec2(dot(Vv,Tg),Vv.y)/vz;
 bool g0=!part&&gf>.01&&v<gf;float hh=g0?gf:fh;vec2 cs=vec2(bw,hh);float row=g0?-1.:floor((v-gf)/fh);vec2 f=vec2(fract(vF.x),g0?v/gf:fract((v-gf)/fh));vec2 id=vec2(floor(vF.x),row);
 float um=vF.x*bw,px=fwidth(um),py=fwidth(v);vec2 fw=vec2(px/bw,py/hh)+1e-4;float far=clamp(max(fw.x,fw.y)*1.7-.25,0.,1.);
 float r0=h21(id+seed*91.),r1=h21(id*1.7+seed*37.+4.),colr=h21(vec2(id.x,seed*77.));
 float lgm=part?0.:mod(floor(vS.w*.5+.01),10.),bpm=part?0.:floor(vS.w*.05+.001);bool blank=false,shopw=!part&&mod(vS.w,2.)>.5,lodge=false;float gk=0.; ${/* ground floor: 0 glass, 1 window, 2 louvres, 3 solid wall */''}
 if(g0&&ty!=3.&&ty!=5.){ww=.92;wh=.8;if(!shopw){float gr=h21(vec2(floor(id.x*.5+colr*.4),seed*41.));gk=gr<.34?0.:gr<.66?1.:gr<.82?2.:3.;if(gk==0.){ww=.80;wh=.74;}else if(gk==1.){ww=min(.62,vA.z+.06);wh=.56;}else if(gk==2.){ww=.74;wh=.66;}else blank=true;}}
 if(g0&&v<-.03)blank=true;
 if(vA.z<.005||(!g0&&vA.z<.03)||(!g0&&(row>=floor((H-gf-.9)/fh)||v<0.)))blank=true;
 if(ty==5.&&!g0&&vS.w<.5&&h21(id+seed*17.)<.42)blank=true;
 if(!g0&&!part&&!blank){if(lgm>.5&&mod(id.x,lgm)<.5){lodge=true;ww=.95;wh=.90;}else if(bpm>.5&&mod(id.x,bpm)<.5){ww=max(ww,.62);wh=.82;}else if(bpm>1.5&&ty<.5&&mod(id.x,2.)>.5&&fract(seed*5.3)>.35)ww*=.6;}
 float cx=.5,cy=lodge?.47:!g0&&!part&&bpm>.5&&mod(id.x,bpm)<.5?.45:g0?(gk==1.?.56:gk==2.?.38:.46):(ty==2.||ty==1.?.5:.53);
 if(ty==7.&&!g0){if(wk==3.)cy+=(mod(id.x,2.)-.5)*.16;else cx+=(r0-.5)*(1.-ww)*.75;}
 vec2 hs=vec2(max(ww,.02),wh)*.5,c=f-vec2(cx,cy);
 if(part){hs=vec2(.5);c=f-.5;}
 bool ribbon=ty==4.&&wk==1.&&!g0;vec2 e=smoothstep(hs+fw,hs-fw,abs(c));if(ribbon)e.x=1.;float open=blank||part?0.:mix(e.x*e.y,ww*wh*.9,far);
 ${/* some buildings group two or three storeys behind one tall opening */''}
 float span=0.;if(grp>0.&&!lodge&&!g0&&!blank&&!part){float m=mod(row,grp),lastR=floor((H-gf-.9)/fh)-1.;bool lo=c.y<-hs.y&&m<.5,hi=c.y>hs.y&&(m>grp-1.5||row>=lastR-.5);if(!lo&&!hi)span=e.x*(1.-e.y);span=mix(span,ww*(1.-wh)*(1.-1./grp),far);}
 bool arenaPane=ty==2.&&vC2.r<.0085&&vW.x< -160.&&vW.x> -178.&&vW.z< -193.&&vW.z> -267.;
 float dp=lodge?1.35:arenaPane?.018:ty==2.?.05:ribbon?.085:ty==1.?.38:ty==5.?.075:grp>0.?.26:.23;if(g0)dp=.24;vec2 cg=c-vt*dp/cs;
 ${/* A ribbon has no masonry jamb between panes. */''}
 if(ribbon)cg.x=c.x;
 vec2 e2=smoothstep(hs+fw,hs-fw,abs(cg));if(ribbon)e2.x=1.;float glass=open*mix(e2.x*e2.y,1.,far);if(gk==2.)glass=0.;bool bk=lodge&&e2.x*e2.y>.5;if(lodge){glass*=mix(step(abs(cg.x),hs.x*.74)*step(cg.y,hs.y*.80),.6,far);}
 ${/* frames: outer frame, mullions and transoms by window kind */''}
 vec2 wm=cg*cs,ho=hs*cs;if(lodge){ho*=vec2(.74,.9);wm.y+=hs.y*cs.y*.1;}float ft=arenaPane?(vW.y>17.?.010:.017):ty==2.||ribbon?.03:.05;vec2 bx=ho-abs(wm);float fr=max(aal(bx.x,ft,px),aal(bx.y,ft,py));
 if(ty!=2.&&!part){float wi=ho.x*2.;
  if(g0){float nm=max(1.,floor(wi/1.45+.5)),gx=(wm.x/wi+.5)*nm;fr=max(fr,aal(abs(fract(gx+.5)-.5)*wi/nm,.028,px));if(gk==0.)fr=max(fr,aal(abs(wm.y-ho.y*.45),.03,py));}
  else if(wk==2.){float nx=max(2.,floor(wi/.62+.5)),gx=(wm.x/wi+.5)*nx,gy=(wm.y/(ho.y*2.)+.5)*3.;fr=max(fr,max(aal(abs(fract(gx+.5)-.5)*wi/nx,.021,px),aal(abs(fract(gy+.5)-.5)*ho.y*.667,.021,py)));}
  else if(wk==5.){fr=max(fr,aal(abs(wm.y-ho.y*.38),.035,py));float nx=max(1.,floor(wi/.72+.5)),gx=(wm.x/wi+.5)*nx;fr=max(fr,aal(abs(fract(gx+.5)-.5)*wi/nx,.034,px));}
  else if(wk==4.){float sx=(r1>.5||mod(id.x,2.)<.5)?1.:-1.;fr=max(fr,aal(abs(wm.x*sx-ho.x*.28),.04,px));fr=max(fr,aal(abs(wm.y+ho.y*.42),.032,py)*step(ho.x*.28,wm.x*sx));}
  else if(wk==3.){fr=max(fr,aal(abs(wm.y-ho.y*.5),.03,py));}
  else{if(wi>1.1)fr=max(fr,aal(abs(wm.x-(wk==1.?0.:ho.x*(mod(id.x,2.)<.5?.3:-.3))),.038,px));if(wi>2.6&&ty!=4.)fr=max(fr,aal(abs(abs(wm.x)-ho.x*.55),.034,px));}
 }else if(ty==2.)fr=max(fr,aal(abs(wm.y+ho.y*.55),.028,py));
 ${/* A top-hung casement. Intersect the view ray with the tilted leaf and draw its lower rail and the dark gap behind it. */''}
 float tilt=0.,gap=0.;
 if(!g0&&!lodge&&(ty==0.||ty==4.||ty==8.)&&wk<1.5&&r1>.83&&ho.x>.56&&(ribbon||ho.x<1.3)){
  float hinge=wk==1.?0.:ho.x*(mod(id.x,2.)<.5?.3:-.3);
  tilt=smoothstep(-px,px,(wm.x-hinge)*(r0>.5?1.:-1.))*(1.-smoothstep(45.,95.,dist));
  float rail=ho.y+wm.y+2.*ho.y*.095*vt.y;
  fr=max(fr,tilt*aal(abs(rail),.035,py));
  gap=tilt*(1.-smoothstep(-py,py,rail));}
 fr=clamp(fr,0.,1.)*(1.-far)*glass;
 ${/* surface colour by construction */''}
 float nr0=1.-far,nr=nr0,bl=0.,glowT=0.,fas=0.;
 vec3 c2=vC2;if(gk==2.)fr=0.;
 vec2 du=dFdx(vec2(um,v)),dv=dFdy(vec2(um,v));
 float gz=glass*(1.-fr),relief=clamp(1.25-dist*.011,0.,1.);
 vec3 sN=vec3(.5,.5,.82);float trimMask=0.;
 if(part||gz<.999||ty==2.&&wk==6.){
 if(ty==1.&&!g0){float pi=smoothstep(.36-fw.x,.36+fw.x,abs(f.x-.5));wall=mix(wall,c2,mix(pi,.28,far));}
 if(ty==4.){float bd=g0?0.:1.-smoothstep(.085-fw.y,.085+fw.y,min(f.y,1.-f.y));wall=mix(c2,wall,mix(bd,.28,far));if(bd>=.5)lay=3.;}
 if(ty==5.&&fract(seed*17.3)>.52){float up=smoothstep(-.02,.02,v-fh-.05);wall=mix(wall,c2,up);if(up>.5)lay=3.;}
 float bn=mod(floor(vS.z/100.),10.);if(bn>0.&&!g0&&!part&&!blank)wall=mix(wall,vec3(.56,.52,.45),mix(1.-smoothstep(.085-fw.y,.085+fw.y,f.y),.085,far)*step(mod(row,bn),.5));
 if(wk==4.&&ty==0.&&!g0&&!blank){float jd=(abs(c.x)-hs.x)*bw;float jb=smoothstep(-px,px,jd)*smoothstep(.36+px,.36-px,jd)*(grp>0.?1.:step(abs(c.y),hs.y))*nr0;wall=mix(wall,c2*(c.x>0.?1.12:.72)*(1.-.5*smoothstep(.10,.0,jd)),jb);if(jb>.5)lay=3.;c2=vec3(.17,.175,.18);}
 float pjn=0.,jointLight=0.;if(ty==7.){float pw=vA.z<.03?1.:.5;vec2 pid=vec2(floor(vF.x/pw),floor(row+h21(vec2(floor(vF.x/pw),seed))*3.));vec3 pc=texture2D(uPal,vec2((floor(h21(pid+seed*17.)*6.)+.5)/6.,(vS.y+.5)/32.)).rgb;pc*=pc;wall=g0?wall*.55:mix(pc,wall,far*.4);pjn=aal(min(fract(vF.x/pw),1.-fract(vF.x/pw))*pw*bw,.012,px);pjn=max(pjn,aal(min(f.y,1.-f.y)*hh,.010,py)*.8);jointLight=aal(abs((1.-f.y)*hh-.023),.010,py);if(wk==3.)pjn=max(pjn,.45*aal(abs(fract(v/.165)-.5)*.165,.006,py)*(1.-smoothstep(.02,.07,py)));}
 if(ty==6.){open=blank?0.:mix(smoothstep(.33-fw.y,.33+fw.y,f.y)*smoothstep(.86+fw.y,.86-fw.y,f.y),.5,far);glass=0.;}
 ${/* UK stretchers with 10 mm mortar. The red brick scan is six units by twenty
       courses. Sample a different brick from that bond for each unit, including
       its mortar and relief. Explicit gradients keep the joins out of the mip choice. */''}
 if(lay<.5&&!part){
  bool block=wk==9.;
  vec2 size=block?vec2(.44,.20):vec2(.225,.075);
  float head=(c.y-hs.y)*hh;
  bool soldier=!block&&!g0&&!lodge&&!blank&&ty!=2.&&ty!=7.&&grp<1.&&head>0.&&head<.225&&abs(c.x)*bw<ho.x+.11;
  vec2 bq=(soldier?vec2(head,-(c.x*bw+ho.x+.11)):vec2(dot(vW.xz,Tg.xz),vW.y))/size;
  vec2 pitch=(soldier?vec2(py,px):vec2(px,py))/size;
  if(!soldier)bq.x+=mod(floor(bq.y),2.)*.5;
  vec2 id_=floor(bq),r=fract(bq),edge=min(r,1.-r);
  vec3 dice=brickStock(id_+vec2(floor(seed*8191.),soldier?517.:0.));
  float nearY=1.-smoothstep(.22,.84,pitch.y),nearX=1.-smoothstep(.16,.82,pitch.x);
  float light=dot(wall,vec3(.30,.60,.10)),k=block?.24:mix(.65,.32,smoothstep(.09,.52,light));
  float sat=dice.z-.5;
  vec3 face=wall*(1.+k*(dice.x-.5))*mix(vec3(1.),vec3(1.08,.99,.88),sat*1.45);
  if(fcol>3.5){
   // Three distinct stocks are laid together at Canada Gardens.
   face*=dice.y<.34?vec3(1.62,1.55,1.48):dice.y<.58?vec3(.52,.52,.54):dice.y<.70?vec3(1.16,.98,.90):vec3(1.);
  }
  face=mix(wall,face,nearX*mix(.24,1.,nearY));
  vec3 joint=mix(wall,vec3(.32,.303,.266),mix(.31,.68,smoothstep(.036,.21,light)));
  float mortar=.176,grain=1.;
  if(nearY+nearX>.001){
   float y=floor(dice.y*20.);
   vec2 tile=vec2(6.,20.),uv=(vec2(floor(dice.z*6.)+.195-.5*mod(y,2.)+r.x,y+1.-r.y))/tile;
   vec2 dx=(soldier?du.yx:vec2(du.x,-du.y))/(tile*size);
   vec2 dy=(soldier?dv.yx:vec2(dv.x,-dv.y))/(tile*size);
   vec3 al=textureGrad(tA,vec3(uv,0.),dx,dy).rgb;
   ${PHONE?'':`sN=textureGrad(tN,vec3(uv,0.),dx,dy).rgb;
    if(soldier)sN.xy=vec2(1.-sN.y,sN.x);
    sN.z=.22+.71*sN.z;`}
   // In the scan the mortar is cooler than fired clay. Restrict that
   // separation to the edges, leaving salts and inclusions on the face.
   float lime=smoothstep(.002,.094,al.b-al.r);
   float d=min(edge.x*3.,edge.y);
   float m=max(1.-smoothstep(.006,.038,d),lime*(1.-smoothstep(.12,.22,d)));
   float detail=nearY*nearX;
   mortar=mix(mortar,m,detail);
   float l=dot(al,vec3(.39,.48,.13));
   grain=mix(1.,clamp(l*l*(3.90-.56*m),.45,1.9),.84*max(nearY,nearX));
   ${PHONE?`grain*=1.+.28*detail*smoothstep(.02,.10,edge.y)*(1.-smoothstep(.1,.16,edge.y))*sign(r.y-.5);`:''}
  }
  wall=mix(face,joint,mortar)*grain;
 }else{
  float sc=lay<1.5?3.2:lay<2.5?1.6:2.6;
  vec2 su=vec2(um,-v)/sc+seed;
  vec2 dx=vec2(du.x,-du.y)/sc,dy=vec2(dv.x,-dv.y)/sc;
  vec3 sampleA=textureGrad(tA,vec3(su,lay),dx,dy).rgb;
  vec3 sA=sampleA*sampleA*3.76;
  ${PHONE?'':`if(!part)sN=textureGrad(tN,vec3(su,lay),dx,dy).rgb;`}
  wall*=mix(vec3(1.),mix(sA,vec3(dot(sA,vec3(.333))),.5),part?.12:lay<2.5?.75:.35);
 }
 ${/* panel joints on concrete, stone and render */''}
 if(!part&&lay>.5&&ty!=7.&&ty!=3.&&ty!=5.){vec2 edge=min(f,1.-f)*cs;
  pjn=max(aal(edge.x,.010,px),aal(edge.y,.011,py));jointLight=aal(abs((1.-f.y)*hh-.023),.010,py);
  wall*=1.+(r1-.5)*.112*(1.-far);}
 wall*=1.-.64*pjn+.16*jointLight;
 if(!part&&v<0.&&ty!=5.&&ty!=3.){wall=vec3(.255,.245,.225)*(.85+.3*fbm(vec2(um*1.3,v*2.)))*(1.-.4*aal(min(fract(um/1.2),1.-fract(um/1.2))*1.2,.008,px));lay=1.;}
 ${/* weather: soft tone changes, rain streaks from the parapet and the sills, splash and grime at the foot */''}
 vec3 wg=vec3(0.);float wfade=1.-smoothstep(150.,420.,dist);if(!part){
  vec2 w0=vec2(dot(vW.xz,Tg.xz),-vW.y),ddx=vec2(du.x,-du.y),ddy=vec2(dv.x,-dv.y);
  wg=textureGrad(tA,vec3(w0/8.+seed*vec2(3.7,1.9),${WEAR.wall}.),ddx/8.,ddy/8.).rgb;
  vec3 wh_=textureGrad(tA,vec3(w0/vec2(29.,23.)+vec2(seed*5.1,0.),${WEAR.wall}.),ddx/vec2(29.,23.),ddy/vec2(29.,23.)).rgb;
  ${/* Brickwork is bonded continuously. Only panels have regular colour breaks. */''}
  if(lay>.5){float pb=h21(vec2(floor(vF.x/4.),floor(max(row,0.)/3.)+seed*61.)),pc2=h21(vec2(floor(vF.x/4.)+9.,seed*23.));wall*=1.+(pb-.5)*.095;wall*=mix(vec3(1.04,1.,.96),vec3(.97,.99,1.04),pc2);}
  wall*=.928+.144*vn(w0*.18+seed*6.);float top=smoothstep(H-5.,H-.2,v);
  wall*=1.-min(.60,wg.r*(.55+.6*top)+wh_.r*.38+wh_.g*.34+wg.g*.22)*vec3(.70,.74,.80);wall=mix(wall,wall*1.16+vec3(.030,.029,.026),min(.8,wg.b*1.2+wh_.b*.7));
  ${/* the foot of the wall: a dirt line where the pavement splashes up, uneven, darkest at the bottom, green where it never dries */''}
  ${/* height above the pavement outside, not above the building's own zero */''}float vg=max(vGr,0.)+1.5*smoothstep(.10,-.05,vGr)*step(v,-.8)/* a wall that shows far below its pavement stands in a yard below it: no foot there */;
  float fn_=vn(vec2(w0.x*2.4,seed*9.)),ft_=.16+.55*fn_*fn_+wg.r*.5,foot=smoothstep(ft_+.35,ft_*.35,vg),ln=smoothstep(.09,.0,vg);
  ${/* A drip edge keeps most of the wall dry. Runs gather in narrow tracks below the coping. */''}
  float run=smoothstep(.48,.78,fn_+wg.r*.36)*wfade;
  wall*=1.-top*(.22*run+.26*smoothstep(H-.18,H-.02,v));
  wall*=1.-wfade*(.30*smoothstep(.22,.0,vg)+.17*foot+.09*run*smoothstep(1.25,.05,vg));
  float lw_=dot(wall,vec3(.33)),dk_=smoothstep(.075,.035,lw_);wall=mix(wall,mix(wall*vec3(.56,.53,.48),vec3(.115,.102,.083),.30),foot*.78*(1.-dk_));wall*=1.-.45*ln*(1.-dk_);wall*=1.-.12*smoothstep(2.2,.3,vg)*smoothstep(.35,.7,fn_)*(1.-dk_);
  if(dk_>.01&&lay>.5&&dist<160.){float sj=min(fract(um/1.2),1.-fract(um/1.2))*1.2,rv=length(vec2(abs(sj-.045),abs(fract(v/.55)-.5)*.55)),sp=smoothstep(.24+.34*fn_,.0,vg)*(.55+.45*vn(vec2(um*23.,v*17.))),wf=1.-smoothstep(60.,160.,dist);
   wall=mix(wall,wall*(.82+.42*h21(vec2(floor(um/1.2),seed*31.+floor(v/3.3)))),dk_*wf);wall*=1.-.75*aal(sj,.007,px)*dk_*wf;wall+=vec3(.030)*aal(abs(sj-.012),.005,px)*dk_*wf;wall=mix(wall,vec3(.10),smoothstep(.008+px,.004,rv)*(1.-smoothstep(.006,.02,px))*.5*dk_);
   wall=mix(wall,vec3(.150,.136,.112),sp*.62*dk_*wf);wall+=wall*wg.r*1.2*dk_;
   vec2 vc=vec2(mod(um,9.6)-4.2,vg-2.35);float vb=step(abs(vc.x),.30)*step(abs(vc.y),.20)*step(.35,h21(vec2(floor(um/9.6),seed*77.)))*dk_;float sl=abs(fract(vc.y/.05)-.5)*2.;wall=mix(wall,mix(vec3(.012),vec3(.10,.105,.11),sl*(1.-smoothstep(.015,.04,py))+.4*smoothstep(.015,.04,py)),vb*wf);wall=mix(wall,vec3(.11),vb*wf*step(.27,max(abs(vc.x),abs(vc.y)+.10)));}}
 if(!g0&&!blank&&ty!=2.&&!part){
  ${/* Sill ends shed more water than the centre. Taper before the row changes, even under a full-height window. */''}
  float dn=(-hs.y-c.y)*hh,dx=(abs(c.x)-hs.x)*bw;
  float ends=ww>.97?0.:smoothstep(.15,.015,abs(dx)),rain=vn(vec2(um*12.,id.y*5.+seed*7.));
  float wet=step(0.,dn)*smoothstep(.09,-.03,dx)*smoothstep(.0,.19,f.y*hh)*(1.-span)*nr*wfade;
  float drip=smoothstep(.39+.67*r1+.57*ends,.0,dn)*(.22+.54*smoothstep(.35,.8,rain)+.60*ends);
  wall*=1.-wet*(ww>.97?.38:1.)*(.21*smoothstep(.12,.0,dn)+drip*(.52+.48*r0)*vec3(.54,.57,.61));
  ${/* sill, small extract grille, both from the photographs */''}
  float sl=step(abs(c.x)*bw,ho.x+.05)*aal(abs(c.y*hh+ho.y+.03),.03,py)*(1.-span);if(ty==0.||ty==5.||ty==8.&&grp<1.){
    trimMask=sl*nr*(1.-open);
    vec3 sill=ty==5.?vec3(.60,.59,.56):vec3(.10,.10,.105);
    float nose=aal(abs(c.y*hh+ho.y+.01),.007,py);
    wall=mix(wall,sill*(.91+.58*nose),trimMask);
   }
  if(ty!=5.&&ty!=7.&&!lodge&&colr>.45&&grp<1.){vec2 gp=vec2(c.x*bw-(ho.x+.24)*(colr>.72?1.:-1.),c.y*hh-ho.y+.12);float gg=step(abs(gp.x),.11)*step(abs(gp.y),.075)*nr*(1.-smoothstep(.02,.07,px))*(1.-open);
   if(gg>.0){
    vec2 edge=vec2(.11,.075)-abs(gp);
    float rim=smoothstep(.009,.013,min(edge.x,edge.y));
    float louvre=fract(gp.y*40.);
    vec3 metal=vec3(.123,.128,.134)*mix(.89,mix(.3,1.16,smoothstep(.18,.92,louvre)),rim);
    metal*=1.-.72*smoothstep(.004,.001,length(edge-.006));
    trimMask=max(trimMask,gg);
    wall=mix(wall,metal,gg);
   }}}
 ${/* movement joints and rainwater pipes between bays */''}
 if(!part&&ty<1.5&&!blank){float dj=min(fract(vF.x/4.),1.-fract(vF.x/4.))*4.*bw;wall*=1.-.45*aal(dj,.009,px);float dq=abs(fract(vF.x/6.+.17)-.5)*6.*bw;if(H<34.&&fract(seed*23.)>.4){float pp=aal(dq,.045,px)*(1.-far*.6);trimMask=max(trimMask,pp);wall=mix(wall,vec3(.07,.073,.078)*(1.+.9*smoothstep(.03,.0,abs(dq-.012))),pp);wall*=1.-.22*smoothstep(.16,.045,dq)*(1.-pp)*nr;}}
 vec3 spc=c2;if(span>.01){float sv=aal(abs(fract((c.x/ww+.5)*2.+.5)-.5)*ww*bw*.5,.012,px);spc=c2*(.92+.16*r0)*(1.-.5*sv);if(r1>.72)spc*=.55+.45*step(.5,fract(v*14.))*nr+.22*far;spc*=mix(1.,.62,smoothstep(hs.x-.10/bw,hs.x,abs(c.x)));}
 wall=mix(wall,spc,span);
 trimMask=max(trimMask,span);
 if(lay<.5)relief*=1.-.64*smoothstep(.006,.046,max(px,py));
 vec3 rev=wall*.8;if(lodge){rev=bk?mix(wall,vC2,.55)*.42:mix(wall,vC2,.55)*(abs(c.x)/hs.x>abs(c.y)/hs.y?.66:.5);}if(ty==6.)rev=vec3(.02);if(gk==2.&&open>.01){float lv=abs(fract(v/.09)-.5)*2.;rev=mix(vec3(.045,.047,.05),vec3(.17,.175,.18),lv*(1.-smoothstep(.02,.06,py))+.35*smoothstep(.02,.06,py))*(1.-.6*aal(abs(wm.x),.02,px));}
 vec2 ledge=(hs-abs(c))*cs;
 float inset=min(ledge.x,ledge.y),contact=min(bx.x,bx.y);
 float ao=mix(1.,.79-.37*smoothstep(0.,min(.22,dp),inset),open*nr*(1.-glass));
 if(gk==2.)ao=1.;
 if(!blank&&!part){
  wall*=1.-.18*nr*smoothstep(-.065,.0,inset);
  rev*=mix(1.,.59,smoothstep(.01,.055,inset)*smoothstep(.02,-.04,contact));
 }
 vec3 frame=ty==5.||fcol==1.?vec3(.60):fcol==2.?vec3(.17,.12,.075):fcol==3.?vec3(.20,.205,.21):vec3(.05,.052,.055);if(ty==2.&&fcol<.5)frame=vec3(.10,.11,.12);
 if(fr>.001){
  float p=max(.00001,min(px,py));
  float trim=aal(abs(contact-.011),.005,p),groove=aal(abs(contact-.025),.005,p);
  frame*=mix(.58,1.,smoothstep(.0,.11,inset))*(1.-.52*groove)+.42*trim;
  frame+=vec3(.034)*trim;
 }
 diffuseColor.rgb=mix(wall,rev*ao,open);diffuseColor.rgb=mix(diffuseColor.rgb,frame,fr);gz=glass*(1.-fr);
 if(arenaPane){
  // Dark painted steel at the gable, aluminium around the foyer doors.
  float rail=vW.y>17.?.05:vW.y<7.17?.34:.205;
  diffuseColor.rgb=vec3(.99,1.,1.02)*rail*(.56+.44*fr+.12*nr*step(.5,f.y));
 }
 ${/* brise-soleil: horizontal blades hung in front of the glass */''}
 if(ty==2.&&wk==6.&&!g0){float bp=.30,by=fract(v/bp),blw=smoothstep(.5+py/bp,.5-py/bp,abs(by-.5)*1.8);bl=mix(blw,.55,smoothstep(.08,.22,py));bl*=step(.12,f.y)*step(f.y,.93);vec3 bc=mix(vec3(.23,.235,.235),vec3(.30,.25,.19),step(.7,h21(vec2(floor(vF.x/6.),row))))*(.75+.5*by);diffuseColor.rgb=mix(diffuseColor.rgb,bc,bl);gz*=1.-bl;fr*=1.-bl;}
 if(!part)diffuseColor.rgb*=1.-gz;
 if(ty==3.&&ww<.03&&dist<420.){float k=1.-clamp(dist/420.,0.,1.);float seam=smoothstep(.02+px,.0,min(fract(um/4.2),1.-fract(um/4.2))*4.2);float hj=smoothstep(.02+py,.0,abs(mod(v-1.3,3.4)));diffuseColor.rgb*=1.-(.34*seam+.26*hj)*k;
  float plinth=step(v,1.05)*step(-.1,v);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.095,.07)*(.8+.4*h21(floor(vec2(um*4.4+step(.5,fract(v*6.6))*.5,v*13.2)))),plinth*step(.35,fract(seed*3.7)));
  float gut=step(H-.42,v);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.08,.085),gut*.85);float dq=abs(mod(um+3.,12.6)-6.3);float pipe=smoothstep(.075+px,.055,dq)*step(v,H-.3);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.105,.11)*(1.+.8*smoothstep(.05,.0,abs(dq-.02))),pipe*k);diffuseColor.rgb*=1.-.18*smoothstep(.20,.06,dq)*(1.-pipe)*k;
  vec2 lv=vec2(mod(um,16.8)-5.,v-(H*.62));float lou=step(abs(lv.x),.8)*step(abs(lv.y),.5)*step(5.,H)*step(.4,h21(vec2(floor(um/16.8),seed*9.)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10)*(.6+.8*step(.5,fract(lv.y*9.))),lou*k);
  float rs=vn(vec2(um*2.3,v*.16+seed*30.));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.80,.68,.58),smoothstep(.62,.86,rs)*smoothstep(0.,H,v)*.55*k);diffuseColor.rgb*=1.-.22*smoothstep(1.9,.0,v)*vn(vec2(um*.7,3.));}
 ${/* parts: 9 painted, 10 front door, 11 lobby doors, 12 louvred store doors, 13 a name on a band */''}
 if(part){vec2 q=vec2(um-bw*.5,v);
  if(ty==10.){diffuseColor.rgb=wall;float px2=max(px,py);vec2 a=abs(q);float edge=max(a.x-bw*.5+.07,q.y-fh+.07);float up=step(1.18,v);
    float pl=up>.5?max(abs(a.x-.18)-.12,abs(v-1.52)-.26):max(abs(a.x-.18)-.12,abs(v-.55)-.32);float gl=up*smoothstep(px2,-px2,pl)*step(fract(seed*7.7),.85);if(fract(seed*7.7)>.55)gl=smoothstep(px2,-px2,length(vec2(q.x,(v-1.58)*.8))-.2);
    diffuseColor.rgb*=1.-.5*aal(abs(pl),.012,px2);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.47,.38),step(a.x,.13)*aal(abs(v-1.04),.022,py));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.53,.48),smoothstep(.03+px2,.03,length(q-vec2(bw*.5-.17,1.05))));
    if(v>2.02){gl=smoothstep(px2,-px2,max(a.x-bw*.5+.10,abs(v-2.19)-.10));diffuseColor.rgb=c2;}diffuseColor.rgb=mix(diffuseColor.rgb,c2,smoothstep(-px2,px2,edge));float nn=numb(q-vec2(0.,2.19),.15,vS.w);glass=gz=gl*(1.-smoothstep(-px2,px2,edge))*(1.-nn);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75),nn);}
  if(ty==11.){float a=abs(q.x);float fm=max(aal(bw*.5-a,.05,px),max(aal(v,.06,py),aal(fh-v,.06,py)));fm=max(fm,aal(abs(v-2.3),.05,py));float dw=.98;fm=max(fm,aal(abs(a-dw),.04,px));fm=max(fm,aal(a,.035,px)*step(v,2.3));if(bw>4.4)fm=max(fm,aal(abs(a-dw-1.25),.03,px));
    float hd=aal(abs(a-.13),.016,px)*step(abs(v-1.15),.42);diffuseColor.rgb=mix(wall,vec3(.5),hd*(1.-fm));glowT=numb(q-vec2(0.,2.3+(fh-2.3)*.5),min(.42,(fh-2.3)*.62),vS.w);glass=gz=1.-max(fm,max(hd,glowT));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85),glowT);}
  if(ty==12.){float lv=fract(v/.075);float px2=smoothstep(.02,.05,py);float a=abs(q.x);float lf=step(.07,bw*.5-a)*step(.07,a)*step(.10,v)*step(.10,fh-v);diffuseColor.rgb=wall*mix(1.,mix(.45+.9*lv,.85,px2),lf)*(1.-.6*aal(a,.008,px));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5),step(abs(a-.12),.018)*step(abs(v-1.05),.12));}
  if(ty==13.){diffuseColor.rgb=wall;vec2 t=vec2(q.x/(fh*12.8)+.5,v/fh);if(t.x>0.&&t.x<1.&&vS.w>.5){float i=vS.w-1.;glowT=textureLod(uFtx,vec2((mod(i,4.)+t.x)*.25,1.-(104.+floor(i*.25+.01)*40.+(1.-t.y)*40.)/1024.),clamp(log2(py/fh*40.),0.,4.)).r;diffuseColor.rgb=mix(diffuseColor.rgb,c2,glowT);}}
  open=gz;if(ty<9.5){
   float rain=vn(vec2(um*7.,vW.y*.57)+vW.xz*.6),run=smoothstep(.46,.83,rain);
   vec3 pc=wall*(.90+.2*vn(vW.xz*3.+v*2.));
   pc*=1.-mix(.07,.20*run,wfade);
   if(abs(Nw.y)<.1&&bw>.4&&fh>.65){
    pc*=1.-wfade*(.44*smoothstep(.27+.53*rain,.0,vGr)+.26*smoothstep(.13,.0,vGr));
    pc*=1.-wfade*(.10+.28*run)*smoothstep(.85,.0,fh-v);}
   if(wk==1.){
    if(seed<=1.){
     float bh=h21(vec2(floor(vW.y/.165),floor(um/2.4+h21(vec2(floor(vW.y/.165),3.)))));
     pc*=(1.-.5*aal(abs(fract(vW.y/.165)-.5)*.165,.008,py)*(1.-smoothstep(.02,.08,py)))*(.86+.28*bh);
    }else{
     // Novotel. Fourteen terracotta boards to a storey, each module the
     // width of one bay. A pair of small grilles on the first board.
     float pitch=2.9/14.,r=v/pitch,row=floor(r);
     float bh=h21(vec2(row,seed*41.)),dz=abs(fract(r+.5)-.5)*pitch;
     float fade=1.-smoothstep(.035,.134,py);
     pc*=1.+.43*(bh-.5)*(fade*.88+.12);
     pc*=1.-.69*aal(dz,.007,py)*fade;
     float gr=abs(abs(q.x-.18)-.266);
     float vent=aal(gr,.144,px)*aal(abs(fract(r)-.5)*pitch,.059,py)*step(mod(row,14.),.01);
     pc*=1.-vent*fade*(.52+.19*cos(q.x*270.)*(1.-smoothstep(.003,.015,px)));
     pc*=1.-.4*aal(bw*.5-abs(q.x),.022,px);
     pc*=1.+.24*aal(abs(fract(r)*pitch-.016),.009,py)*fade;
    }
   }
   if(wk==2.){
   ${/* Folded cladding: one sheet either side of the fold, pressed edges and an open horizontal joint. */''}
   float fy=fract(v/1.18)-.5,sm=max(aal(abs(q.x),.009,px)*step(.8,bw),aal(abs(fy)*1.18,.009,py));
   float sheet=h21(vec2(floor(v/1.18+.5),step(0.,q.x)+seed*5.)),fade=1.-smoothstep(.04,.34,max(px,py));
   pc*=1.+fade*((sheet-.5)*.15-.67*sm+.18*aal(abs(fy*1.18+.020),.009,py));
   pc*=1.-.35*max(aal(bw*.5-abs(q.x),.018,px),aal(min(v,fh-v),.018,py));}if(wk==3.){float rb=abs(fract(um/.22)-.5)*2.;pc*=mix(.62+.5*smoothstep(.2,.7,rb),.9,smoothstep(.03,.10,px));}if(wk==4.){float cr=fract(v/.17+0.),ti=h21(vec2(floor(um/.27+.5*mod(floor(v/.17),2.)),floor(v/.17)));pc*=mix((.72+.4*ti)*(.70+.35*smoothstep(0.,.3,cr)),.9,smoothstep(.04,.12,py));}if(wk==7.){vec2 bp=vW.xz*vec2(5.,10.);bp.x+=.5*mod(floor(bp.y),2.);vec2 bf=abs(fract(bp)-.5);float bn=1.-smoothstep(.03,.12,max(fwidth(vW.x),fwidth(vW.z)));pc*=mix(1.,(.72+.56*h21(floor(bp)))*(1.-.5*max(smoothstep(.44,.5,bf.x),smoothstep(.40,.5,bf.y))),bn);}if(wk==8.){float bd=fract(um/.145);float bn=1.-smoothstep(.02,.08,px);pc*=mix(1.,(.74+.5*h21(vec2(floor(um/.145),seed*41.)))*(1.-.55*smoothstep(.86,1.,bd)),bn);pc*=.72+.28*smoothstep(0.,.35,v);pc=mix(pc,pc*vec3(.80,.95,.72),.5*smoothstep(.5,.0,v));}if(Nw.y>.9&&wk!=2.){vec3 g1=texture(tA,vec3(vW.xz/8.,${WEAR.near}.)).rgb,g2=texture(tA,vec3(vW.zx/48.,${WEAR.far}.)).rgb;pc*=(1.-min(.6,g1.r*.8+g2.r*.8))*(1.-.6*g1.g)*(.80+.3*g2.b);pc=min(pc,vec3(.27,.26,.24));}diffuseColor.rgb=pc;}else diffuseColor.rgb*=1.-gz;}
 if(g0&&gf>3.&&ty!=5.&&shopw){fas=smoothstep(.86,.87,f.y);float fr0=h21(vec2(floor(vF.x/3.),seed*31.));vec3 fc=mix(vec3(.022),mix(vec3(.11,.11,.105),vec3(.02,.06,.05),step(.5,h21(vec2(fr0,2.)))),step(.6,fr0));diffuseColor.rgb=mix(diffuseColor.rgb,fc,fas*nr*.8);}
 }else diffuseColor.rgb=vec3(0.);
 float gvis=facadeLight(vW+Nw,Nw);diffuseColor.rgb*=1.-.2*uWet*(1.-gz);`,
'roughnessmap_fragment':'float roughnessFactor=mix(clamp(sN.z*(lay>1.5?.75:1.),.25,1.),.35,uWet*.5);if(lay<.5)roughnessFactor=max(roughnessFactor,.87-.29*uWet);if(ty==3.)roughnessFactor*=.7;if(ty==7.)roughnessFactor=.48;roughnessFactor=mix(roughnessFactor,.35,max(fr,trimMask*.92));roughnessFactor=mix(roughnessFactor,.95,open*(1.-gz)*(1.-fr));if(part)roughnessFactor=.62;','metalnessmap_fragment':'float metalnessFactor=(lay>1.5&&lay<2.5?.25:0.)*(1.-gz)*(1.-open);if(part)metalnessFactor=0.;',
'normal_fragment_maps':`if(part)normal=normalize((viewMatrix*vec4(Nw,0.)).xyz);else{vec2 bn=(sN.xy*2.-1.)*relief*(1.-max(open,trimMask))*(lay<.5?1.18:1.);vec3 Nb=normalize(Nw+Tg*bn.x+vec3(0.,bn.y,0.));if(bl<.5&&open>.5&&gz<.5&&fr<.5&&far<.5&&gk!=2.&&!bk){vec2 sf=cg-c,q=(hs-sign(sf)*c)/max(abs(sf),vec2(1e-4));Nb=q.x<q.y?normalize(-Tg*sign(c.x)+Nw*.2):normalize(vec3(0.,-sign(c.y),0.)+Nw*.2);}normal=normalize((viewMatrix*vec4(Nb,0.)).xyz);}`,
'aomap_fragment':VIS,
'emissivemap_fragment':`vec3 lampW=vec3(0.);if(uNight>.01){vec2 lp=vW.xz+Nw.xz*1.6,lt=Tg.xz;lampW=lampAt(lp)*.28+(lampAt(lp+lt*1.5)+lampAt(lp-lt*1.5))*.22+(lampAt(lp+lt*3.2)+lampAt(lp-lt*3.2))*.14;lampW=mix(lampW,vec3(dot(lampW,vec3(.34))),.45);}totalEmissiveRadiance+=diffuseColor.rgb*lampW*uNight*.6*exp(-max(v,0.)*.14);if(gf<-.01&&uNight>.01){${/* lamps on a pier: up and down, down only, or a strip under a stone nosing */''}float gl=0.,ax=abs(um-bw*.5),dv=v+gf;if(gf>-50.)gl=exp(-abs(dv)*.85)*smoothstep(.10+.34*abs(dv),.0,ax)*1.7;else if(gf>-90.){dv=-(dv+50.);gl=step(0.,dv)*exp(-dv*.7)*smoothstep(.25+.8*dv,.0,ax)*1.5;}vec3 wm=vec3(1.,.60,.20)*2.4;if(gf<-90.){gl=.45+.55*smoothstep(0.,fh,v);wm=vec3(.80,.33,.03);}totalEmissiveRadiance+=diffuseColor.rgb*wm*gl*uNight;}if(ty==6.)totalEmissiveRadiance+=open*vec3(.9,.95,1.)*uNight*.12;if(fas>.5)totalEmissiveRadiance+=diffuseColor.rgb*uNight*.12;totalEmissiveRadiance+=glowT*vec3(1.,.95,.85)*uNight*.9;
 vec3 gcol=vec3(0.);if(gz>.004){
  if(part&&ty!=11.)cs=vec2(max(bw,1.6),2.6);
  vec3 rd=-Vv;vec3 td=vec3(dot(rd,Tg),rd.y,max(-dot(rd,Nw),.05));vec3 rm=vec3(cs*(ty==2.?vec2(3.,1.):vec2(1.)),ty==2.?9.:g0?6.5:ty==5.?3.6:4.6);vec3 p0=vec3((ty==2.?fract(vF.x/3.)*3.:f.x)*bw,f.y*hh,0.);p0.xy=clamp(p0.xy,vec2(.02),rm.xy-.02);
  vec3 tt=(mix(vec3(0.),rm,step(0.,td))-p0)/td;float tm=min(tt.x,min(tt.y,tt.z));vec3 q=p0+td*tm;vec2 rid=ty==2.?vec2(floor(vF.x/3.),row):id;rid+=floor(seed*211.)*vec2(1.,3.);float rr=h21(rid+seed*13.),rk=h21(rid*1.3+seed*5.+8.);
  vec3 pt=mix(vec3(.62,.58,.52),mix(vec3(.42,.48,.50),vec3(.70,.60,.47),rk),.6),rc;float lit=exp(-q.z*.42);
  if(tm==tt.z){rc=pt;vec2 b=q.xy; ${/* back wall: a doorway, a picture, a bookcase or a sofa */''}
    float dx=rm.x*(.2+.5*rr);rc=mix(rc,vec3(.30,.27,.23),step(abs(b.x-dx),.42)*step(b.y,2.05)*step(.4,rk));rc=mix(rc,mix(vec3(.20,.28,.33),vec3(.45,.30,.17),rr)*(.5+.9*vn(b*6.+rid)),step(abs(b.x-dx-1.1),.36)*step(abs(b.y-1.55),.27));rc=mix(rc,mix(vec3(.13,.15,.18),vec3(.34,.27,.22),rr),step(abs(b.x-rm.x*.55),1.)*step(b.y,.82)*step(rk,.6));}
  else if(tm==tt.y)rc=td.y>0.?vec3(.74):vec3(.27,.19,.13)*(.8+.3*step(.5,fract(q.x*3.+q.z)));else{rc=pt*.82;rc=mix(rc,vec3(.22,.17,.13)*(.5+h21(floor(vec2(q.z*7.,q.y*3.))+rid)),step(abs(q.z-1.9),.7)*step(q.y,1.9)*step(.82,rr));}
  float on=step(1.-(ty==11.?1.:g0?(shopw?.92:.55):ty==2.?.5:ty==3.?.12:ty==5.?.5:.40),h21(rid*vec2(1.,3.1)+seed*53.));vec3 lampC=mix(vec3(1.,.58,.27),vec3(1.,.84,.64),h21(rid+21.));if(ty==2.||g0||part)lampC=vec3(1.,.88,.72);if(fcol>4.5){on=1.;lampC=vec3(1.,.62,.30);}float br=.45+.9*h21(rid+61.),dOn=step(g0?(shopw?.25:.55):.87,h21(rid*2.3+seed*19.))*(1.-uNight);
  vec3 dayL=uAmb*.62*lit*mix(.35,1.,gvis)+uSunC*.05*lit*max(dot(Nw,uSunD),0.);float ld=length(q-vec3(rm.x*.5,rm.y*.94,rm.z*.45));
  vec3 inside=rc*(dayL+lampC*(on*br*uNight*(g0?.85:1.)+dOn*.85)*(.045+.66/(1.+ld*ld*.62)));if(tm==tt.y&&td.y>0.)inside+=lampC*dOn*.8*(g0?step(abs(fract(q.z*.55)-.5),.06)*step(abs(fract(q.x*.7)-.5),.34):smoothstep(.26,.12,length(q.xz-vec2(rm.x*.5,rm.z*.45))));if(tm==tt.y&&td.y>0.)inside+=lampC*on*uNight*(ty==2.?step(abs(fract(q.z*.5)-.5),.05)*step(abs(fract(q.x*.7)-.5),.32)*1.6:smoothstep(.30,.12,length(q.xz-vec2(rm.x*.5,rm.z*.45)))*2.2);
  if(g0&&!part&&ty!=3.&&tm!=tt.x){${/* ground floors are fitted out: a coloured or timber wall to door height, a dark open ceiling with its lights left on */''}
   float zf=1.8+.7*rk;if(tm==tt.z){vec3 wc=rr<.28?vec3(.33,.21,.12):rr<.5?vec3(.09,.15,.14):rr<.7?vec3(.10,.12,.19):rr<.85?vec3(.42,.17,.11):vec3(.58,.55,.49);float sl_=rr<.28?.75+.4*step(.14,fract(q.x*7.)):1.;vec3 up_=mix(vec3(.50,.48,.44),vec3(.07),step(rm.y-.75,q.y));vec3 w2=mix(wc*sl_,up_,step(zf+.4,q.y));float sh_=step(abs(fract(q.x*.46+rk)-.5),.30)*step(.25,q.y)*step(q.y,2.05)*step(.35,h21(rid+121.));float cell=h21(vec2(floor(q.x*8.),floor(q.y*2.9))+rid);w2=mix(w2,mix(vec3(.03),vec3(.55,.42,.28)*(.35+cell)*(.7+.6*vec3(cell,fract(cell*7.),fract(cell*13.))),step(.16,fract(q.y*2.9))*step(fract(q.y*2.9),.30+.6*cell)),sh_);inside*=w2/max(rc,vec3(.05));}
   else if(td.y>0.){inside*=.22;inside+=lampC*(dOn*.9+on*uNight*1.1)*step(abs(fract(q.z*.55)-.5),.045)*step(abs(fract(q.x*.45)-.5),.40);}}
  if(g0&&!part&&ty!=3.){${/* what stands in the room: a sofa and lamp, or desks and screens, or a table, with shelves behind */''}
   inside*=mix(shopw?.7:.55,1.,uNight*on);float fl=0.,kd=h21(rid+91.);vec3 fc_=vec3(.1);float tz=(1.5+1.1*rk)/td.z;vec3 a=p0+td*tz;float lg_=mix(1.,.55,uNight);vec3 li=dayL*.9+lampC*(on*br*uNight*.20+dOn*.18);
   if(tz<tm){float x=a.x-rm.x*(.30+.4*rr),y=a.y;
    if(kd<.34){fl=max(step(abs(x),.95)*step(y,.44)*step(.09,y),step(abs(x),.95)*step(y,.82)*step(.44,y)*step(.0,1.));fl=max(fl,step(abs(abs(x)-.98),.10)*step(y,.62));fc_=mix(vec3(.10,.13,.15),vec3(.30,.24,.19),rr)*(.8+.3*step(.44,y));float cu_=step(abs(abs(x)-.55),.22)*step(abs(y-.62),.16);fc_=mix(fc_,mix(vec3(.45,.30,.12),vec3(.35,.38,.36),rk),cu_);}
    else if(kd<.70){float dx=mod(x+.9,1.8)-.9;float top=step(abs(y-.73),.02);fl=max(top,step(abs(abs(dx)-.7),.02)*step(y,.73));fc_=mix(vec3(.30,.22,.14),vec3(.5),rr);float scr=step(abs(dx),.29)*step(abs(y-1.08),.17);fl=max(fl,max(scr,step(abs(dx),.03)*step(abs(y-.83),.10)));fc_=mix(fc_,vec3(.025),scr);float ch=max(step(abs(dx-.1),.21)*step(abs(y-.72),.24),step(abs(dx-.1),.02)*step(y,.5));fl=max(fl,ch*step(.4,rk));fc_=mix(fc_,vec3(.05,.055,.06),ch*step(.4,rk));}
    else{fl=step(abs(x),.80)*step(abs(y-.74),.022);fl=max(fl,step(abs(abs(x)-.62),.028)*step(y,.74));float ch=step(abs(abs(x)-1.02),.20)*step(abs(y-.46),.022)+step(abs(abs(x)-1.20),.022)*step(abs(y-.62),.30)+step(abs(abs(x)-.86),.018)*step(y,.46);fl=max(fl,min(ch,1.));fc_=mix(vec3(.34,.23,.13),vec3(.12),rr);float vs=step(length(vec2(x*1.6,y-1.02)),.20)*step(.76,y);fl=max(fl,vs);fc_=mix(fc_,vec3(.10,.17,.06)*(.6+vn(vec2(x,y)*28.)),vs);}
    inside=mix(inside,fc_*li*1.5,fl);}}
  {${/* a standing lamp, or a hanging one, half way into the room */''}
   float tl=(rm.z*(.35+.3*rk))/td.z;vec3 lq=p0+td*tl;if(tl<tm&&!g0&&ty!=2.&&!part&&h21(rid+187.)<.64){vec2 lp=lq.xy-vec2(rm.x*(.22+.56*rr),rk>.5?1.45:rm.y-.75);float cone=.13+lp.y*(rk>.5?-.3:-.45),dz=abs(lp.x)/max(.02,cone),sh=smoothstep(py,-py,max(abs(lp.y)-.13,abs(lp.x)-cone)),lo=on*uNight;
    float fold=.93+.07*cos(dz*25.);
    vec3 paper=mix(vec3(.55,.5,.42)*(dayL+.12*uAmb),lampC*1.7,lo)*(.58+.48*sqrt(max(0.,1.-dz*dz)))*fold;
    inside=mix(inside,paper,sh)+lampC*lo*.09*exp(-dot(lp,lp)*25.);if(rk>.5)inside=mix(inside,vec3(.03),step(abs(lp.x),.012)*step(lp.y,-.13));inside+=lampC*lo*.16*exp(-dot(lp,lp)*4.);}}
  if(ty==11.){${/* a staffed lobby: strip lights, timber wall and lift doors, post boxes, a desk with a lit foot, pendants, a sofa and a tall plant */''}
   float lon=.42+.14*uNight;vec3 lw=vec3(1.,.90,.76);float s1=step(abs(fract(q.z*.62)-.5),.055)*step(abs(q.x-rm.x*.5),rm.x*.42);
   if(tm==tt.y&&td.y>0.){inside=vec3(.62,.60,.56)*(.34+.5*lon)+lw*s1*(1.6-.5*uNight);}
   else if(tm==tt.y){vec2 tl=abs(fract(q.xz/vec2(1.2,.6))-.5);inside=vec3(.36,.345,.32)*(.9+.2*h21(floor(q.xz/vec2(1.2,.6))))*(1.-.35*step(.488,max(tl.x,tl.y-.0)))*(.25+.75*lon)+lw*.22*smoothstep(.16,.0,abs(fract(q.z*.62)-.5))*step(abs(q.x-rm.x*.5),rm.x*.42);inside=mix(inside,vec3(.05,.05,.055),step(q.z,1.1)*step(abs(q.x-rm.x*.5),1.2));}
   else if(tm==tt.z){vec2 b=q.xy;float sl=fract(b.x/.11);inside=mix(vec3(.10,.06,.035),vec3(.44,.29,.17)*(.85+.3*h21(vec2(floor(b.x/.11),2.))),smoothstep(.12,.24,sl))*(.30+.8*lon)*(1.-.12*b.y);float lx=rm.x*.70;float ld2=step(abs(b.x-lx),1.05)*step(b.y,2.2);vec3 st=vec3(.42,.43,.44)*(.7+.35*vn(vec2(b.x*9.,b.y*.6)))*(.3+.8*lon);float dg=abs(abs(b.x-lx)-.54);st=mix(vec3(.12),st,step(.012,abs(dg))*step(dg,.46));inside=mix(inside,st,ld2);inside=mix(inside,lw*1.1,step(abs(b.x-lx),.05)*step(abs(b.y-1.15),.09));inside+=lw*.30*exp(-abs(b.y-rm.y)*2.2)*lon;}
   else{inside=vec3(.60,.57,.52)*(.28+.75*lon);if(q.x<.1){vec2 mb=vec2((q.z-.9)/.34,(q.y-.65)/.17);float im=step(0.,min(mb.x,mb.y))*step(mb.x,7.)*step(mb.y,8.);vec2 mf=abs(fract(mb)-.5);inside=mix(inside,mix(vec3(.05),vec3(.30,.31,.32)*(.8+.4*h21(floor(mb))),step(max(mf.x*1.02,mf.y*1.06),.47))*(.3+.8*lon),im);inside=mix(inside,vec3(.03),im*step(abs(mf.y-.22),.035)*step(mf.x,.25));}else inside=mix(inside,vec3(.20,.30,.30)*(.5+.8*vn(q.zy*3.)),step(abs(q.z-2.6),.8)*step(abs(q.y-1.65),.5));}
   float t2=2.9/td.z;if(t2<tm){vec3 a=p0+td*t2;vec2 d2=a.xy-vec2(rm.x*.34,0.);float bd=step(abs(d2.x),1.15)*step(d2.y,1.08);vec3 dc=mix(vec3(.50,.36,.23)*(.75+.25*step(.12,fract(d2.x*6.))),vec3(.75,.74,.71),step(.98,d2.y))*(.3+.75*lon);dc=mix(dc,lw*1.5,step(d2.y,.10)*step(.05,d2.y));inside=mix(inside,dc,bd);vec2 m2=d2-vec2(.35,1.27);inside=mix(inside,vec3(.03,.035,.04),step(abs(m2.x),.27)*step(abs(m2.y),.17));vec2 hd=d2-vec2(-.35,1.45);float per=max(step(length(hd*vec2(1.15,.9)),.115),step(length((hd+vec2(0.,.42))*vec2(.95,1.)),.27)*step(1.08,d2.y));if(seed>.35)inside=mix(inside,mix(vec3(.10,.12,.16),vec3(.40,.26,.19),step(-.12,hd.y))*(.35+.8*lon),per);}
   float t3=2.35/td.z;if(t3<tm){vec3 a=p0+td*t3;for(int k=-1;k<=1;k++){vec2 pd=a.xy-vec2(rm.x*.34+float(k)*.62,min(rm.y-.6,2.45));inside=mix(inside,lw*(1.8-.6*uNight),step(length(pd),.105));inside=mix(inside,vec3(.02),step(abs(pd.x),.008)*step(.10,pd.y));inside+=lw*.10*exp(-dot(pd,pd)*9.);}}
   float t4=1.6/td.z;if(t4<tm){vec3 a=p0+td*t4;vec2 sd2=a.xy-vec2(rm.x*.80,.0);float so=step(abs(sd2.x),.85)*step(sd2.y,.78)*step(.10,sd2.y)*step(sd2.y,.44+.34*step(.64,abs(sd2.x))+.34);inside=mix(inside,vec3(.19,.24,.25)*(.75+.4*step(.44,sd2.y))*(.35+.8*lon),so);vec2 pl=a.xy-vec2(.42,.0);inside=mix(inside,vec3(.45,.43,.40)*(.3+.7*lon),step(abs(pl.x),.17)*step(pl.y,.42));float lf=length((pl-vec2(0.,1.05))/vec2(.38,.68))+(vn(pl*17.)-.5)*1.0;inside=mix(inside,mix(vec3(.03,.07,.025),vec3(.11,.19,.07),vn(pl*30.))*(.6+lon),step(lf,.82));}}
  ${/* what people hang and stand in their windows, just behind the glass */''}
  if((!g0||h21(rid+101.)>(shopw?.35:.0))&&ty!=2.&&ty!=11.&&ty!=3.){vec2 cu=part?vec2(vF.x,v/2.2):cg/hs*.5+.5;float wM=part?1.:ww*bw,hM=part?2.:wh*hh,ck=h21(rid+33.),cur=0.;if(g0)ck=ck<.32?.45:ck<.62?.30:ck<.80?.1:ck<.88?.95:.9;vec3 dl=uAmb*.38*gvis+uSunC*.13*max(dot(Nw,uSunD),0.),nl=lampC*on*br*uNight*.36,cc=vec3(.6);float tn=h21(rid+41.);
   vec3 fab=tn<.45?vec3(.66,.64,.59):tn<.62?vec3(.36,.37,.40):tn<.74?vec3(.24,.30,.36):tn<.84?vec3(.46,.33,.24):vec3(.60,.55,.45);
   float wx=cu.x*wM;
   if(ck<.24||ty==5.&&ck<.5){float w0=.07+.24*rr,w1=.07+.26*r1;float d=cu.x<.5?w0-cu.x:w1-(1.-cu.x);cur=smoothstep(-.004,.004+px*.6,d);cc=fab*mix(.80,.66+.40*sin(wx*46.+sin(cu.y*2.6+rr*6.)*.8)*(.35+.65*vn(vec2(wx*9.,rr*9.)))+.12,1.-smoothstep(.02,.07,px));}
   else if(ck<.43){float hem=(cu.y-1.+.12+.8*r0*r0)*hM;cur=smoothstep(-py,py,hem);cc=mix(vec3(.66,.65,.61),fab,.5);cc*=1.-.40*aal(abs(hem-.028),.021,py);}
   else if(ck<.54){float dn=r1>.4?1.:.35+r1;float sv=fract(cu.y*hM/.055),fine=1.-smoothstep(.012,.035,py);cur=step(1.-dn,cu.y)*mix(.62,smoothstep(.30,.42,sv),fine);cc=vec3(.60,.59,.56)*(.92+.4*(sv-.5)*fine);}
   else if(ck<.65){cur=.62+.12*sin(wx*60.)*(1.-smoothstep(.015,.05,px));cc=vec3(.70,.70,.68);}
   if(g0&&ck>.92){${/* frosted film across the lower part, so people outside see only shapes */''}cur=.80*smoothstep(.012,-.012,cu.y*hM-1.35)*step(.10,cu.y*hM);cc=vec3(.52,.55,.55);nl*=.8;}
   {${/* slats and cloth are lit from one lamp in the room, not evenly */''}nl*=.32+1.0*exp(-dot(vec2(wx-wM*(.25+.5*rr),(cu.y-.82)*hM*.8),vec2(wx-wM*(.25+.5*rr),(cu.y-.82)*hM*.8))*(g0?.55:.9));}
   inside=mix(inside,cc*(dl+nl),cur*(part?.6:1.));
   if(h21(rid+71.)>(ty==5.?.88:.76)&&!part&&hM>1.1){float pcx=.2+.6*r1,pw2=.10+.10*rr;vec2 lp=vec2(wx-pcx*wM,cu.y*hM-.05);float pot=step(abs(lp.x),.075-.02*(1.-lp.y*6.))*step(lp.y,.15);vec2 ga=lp-vec2(0.,.15+pw2*1.2);float lf=length(ga/vec2(pw2,pw2*1.4))+(vn(lp*34.+rr*40.)-.5)*1.1;float leaf=step(lf,.85);inside=mix(inside,mix(vec3(.05,.10,.03),vec3(.13,.22,.07),vn(lp*50.))*(dl*2.+nl),leaf*(1.-smoothstep(.02,.06,px)));inside=mix(inside,mix(vec3(.45,.20,.12),vec3(.6),step(.5,rr))*(dl+nl),pot);}
   else if(h21(rid+81.)>.8&&!part&&!g0)inside=mix(inside,vec3(.12,.13,.17)*(.5+h21(vec2(floor(wx*14.),rr)))*2.*(dl+nl),step(cu.y*hM,.10+.17*h21(vec2(floor(wx*14.),rr+3.)))*step(abs(cu.x-.3-.4*r0),.2));}
  ${/* A roller behind one section of a curtain wall. The hem is recessed, so the head hides it as the rider comes closer. */''}
  if(ty==2.&&!g0&&vC2.r>.009&&r0<.34&&vGr>4.&&dist<135.){
   float hem=wm.y-ho.y+ho.y*(.30+1.5*r1)-vt.y*.085;
   vec3 cloth=vec3(.49,.48,.45)*(uAmb*.33*gvis+lampC*on*br*uNight*.19)*(1.-.48*aal(abs(hem-.032),.024,py));
   inside=mix(inside,cloth,smoothstep(-py,py,hem)*(1.-smoothstep(70.,135.,dist)));}
  ${/* each pane leans and bows by a hair; Fresnel over two surfaces */''}
  vec2 wob=(vec2(vn(vec2(um*1.7,v*1.1)+r0*40.),vn(vec2(um*.9,v*2.1)+r1*40.))-.5)*.0085*nr*mix(1.,.45,uNight);
  vec3 Ng=normalize(Nw+Tg*((r0-.5)*.018+wob.x)+vec3(0.,(r1-.5)*.016+wob.y-.095*tilt,0.));vec3 R=reflect(-Vv,Ng);float nv=max(dot(Vv,Ng),0.);float F0=ty==2.?(vC2.r<.0085?.05:.155)/* small panes in black steel are plain glass */:ty==11.?.13:g0?.09:.105,F=F0+(1.-F0)*pow(1.-nv,5.);
  vec3 rf=glassRef(vW+Nw*1.4,R,dist);
  vec3 tint=ty==2.?mix(vec3(.62,.80,.80),vC2,.12):vec3(.88,.94,.92);
  if(ribbon)tint*=vec3(.59,.67,.75);
  if(!g0&&!part){
   // Light falls away from the opening into the room.
   vec3 corner=min(q,rm-q);
   float rim=tm==tt.y?min(corner.x,corner.z):tm==tt.x?min(corner.y,corner.z):min(corner.x,corner.y);
   inside*=mix(.56,1.,uNight)*mix(.62,1.,smoothstep(0.,.5,rim));
  }
  if(dist<25.&&vGr<14.&&!part){
   // Settled dust at the glazing bead and a few water runs on exposed panes.
   float dirt=smoothstep(.105,.0,min(bx.x,ho.y+wm.y)),dust=.009+.037*dirt;
   float track=smoothstep(.68,.96,vn(vec2(um*25.+r0,v*.53)));
   dust+=track*(.012+.028*uWet);
   inside=mix(inside,vec3(.43,.4,.34)*(uAmb+.20*uSunC),dust*(1.-smoothstep(12.,25.,dist)));
  }
  gcol=mix(inside*tint,uAmb*.11+lampC*br*uNight*.12*step(.6,r0),far*.7)*(1.-F)+rf*F*mix(1.,.30,uNight);if(!part&&!lodge){
   vec2 recess=vec2(bx.x,ho.y-wm.y);
   gcol*=(1.-.83*gap)*(1.-nr*(1.-smoothstep(.02,.20,min(recess.x,recess.y)))*.32);}
  if(wk==7.&&ty==2.)gcol*=mix(vec3(.29,.46,.52),vec3(.83),uNight);
  if(wk==3.&&grp>=4.&&ty==8.)gcol*=mix(.19,.95,uNight);
  if(ty==2.&&vC2.r<.0085){gcol*=.58;
   if(arenaPane){
    // Reuse the directional sky and the existing trace across the square.
    // The high translucent panes scatter light. The lower ones look into
    // the concourse, where the canopy shades the first two metres.
    float upper=step(17.,vW.y),face=step(7.16,vW.y);
    float reflected=mix(.063,.128,face)+upper*.074;
    vec3 haze=uAmb*vec3(.085,.072,.090)*upper;
    gcol+=(rf*reflected*(.86+.28*r0)+haze*(.75+.38*r1))*(1.-uNight);
    // The rolled glass on the high-level windows scatters the sky.
    // Leave the clear foyer glass and its reflections directional.
    float grain=vn(vW.zy*vec2(8.1,5.3)+seed);
    float scatter=vn(vW.zy*vec2(2.5,1.7)+grain*.54);
    float frostVar=(scatter-.50)*.43+(grain-.50)*.23;
    float lum=dot(gcol,vec3(.2126,.7152,.0722));
    vec3 opal=vec3(lum)*vec3(1.095,.964,1.045);
    gcol=mix(gcol,opal,.18+.44*upper);
    gcol*=1.+frostVar*upper*nr*(1.-uNight);
   }
   ${/* the arena's windows after dark, after photographs from the square: behind the gable's one green light, turning blue in the last small ones; in the low front one looks into the foyer, storey by storey: a warm ceiling with small lamps in rows, a blue strip of light under it that turns green to the north, a back wall in broad bays, some of them dim, people near the glass */''}if(uNight>.01&&vW.x<-160.&&vW.x>-178.){vec3 ac;if(vW.y>17.){float am=abs(vW.z+230.7);ac=mix(vec3(0.,.27,.010),vec3(0.,.11,.17),smoothstep(17.,29.,am))*(.62+.22*r0+.16*smoothstep(26.,18.,vW.y));}else{
   float y0=vW.y<7.2?${hT(-160,230).toFixed(2)}:vW.y<10.95?7.25:10.95,H=vW.y<7.2?2.5:3.55,yy=vW.y-y0,au=dot(vW.xz,Tg.xz),at=min(7./td.z,abs(td.y)<1e-3?99.:(td.y>0.?H-yy:-yy)/td.y);vec3 h=vec3(au,yy,0.)+td*at;float bay=h21(vec2(floor(h.x/6.93),y0)),bl=.16+.84*bay*bay*(3.-2.*bay),hz=exp(-h.z*.10),fw=dist*.0016;vec3 blu=mix(vec3(.10,.38,1.),vec3(.08,.85,.25),smoothstep(-6.,9.,-vW.z-231.)*step(y0,7.));
   if(at>=6.99/td.z)ac=vec3(.36,.22,.135)*(.35+.65*h21(vec2(floor(h.x/2.31),y0+3.)))*(.55+.45*h.y/H)+blu*1.1*exp(-abs(h.y-H+.55)*7.);
   else if(td.y>0.){vec2 g2=abs(fract(h.xz/vec2(1.155,1.4))-.5)*vec2(1.155,1.4);float rr2=.06+fw;ac=vec3(.40,.27,.18)*hz+blu*.35*exp(-abs(h.z-6.2)*1.5)+vec3(1.,.86,.62)*2.6*smoothstep(rr2,rr2*.4,length(g2))*(.0036/(rr2*rr2));}
   else ac=vec3(.26,.155,.085)*hz;
   ac*=bl;float t5=(1.1+1.3*bay)/td.z;if(t5<at){vec2 pq=vec2(au,yy)+td.xy*t5;float ci=floor(pq.x/.95),hh=h21(vec2(ci,y0+7.)),px=(fract(pq.x/.95)-.5)*.95+(hh-.5)*.3,ph=1.58+.24*fract(hh*7.);if(hh<.30)ac*=1.-.82*sil_(vec2(px,pq.y),ph,fw);}}
   gcol=mix(gcol,ac*(vW.y>17.?.95:.72)*(1.-F)+rf*F*.3,uNight);}}gcol*=mix(1.,.90+.1*vn(vec2(um*3.,v*1.2)+seed),nr);}`,
'opaque_fragment':'outgoingLight=mix(outgoingLight,gcol,gz);\n#include <opaque_fragment>'};
const mFac=M(0xffffff,.86,0,{vertexColors:true,side:2});mFac.userData.u={uPal:{value:palTex.t},uFtx:{value:FTX}};patch(mFac,'attribute float aF;attribute vec4 aA,aB,aS,aK,aC;'+FAC,/* whole numbers travel as fractions of 65535: a card that cannot read them as they are would keep a second copy as floats */'{vec4 B=floor(aB*65535.+.5),S=floor(aS*65535.+.5);float q=floor(aK.a*255.+.5),x=floor(q/16.);vColor=aK.rgb*aK.rgb*1.25;vC2=aC.rgb*aC.rgb*1.25;vF=vec2(S.z,aF);vGr=S.w*.01-300.;vA=aA;vB=vec4(q-x*16.,uintBitsToFloat((uint(B.x)<<16)|uint(B.y)),B.zw*.01);if(vB.w>499.)vB.w=500.-vB.w;vS=vec4(x,floor(aC.a*255.+.5),S.xy);}vW=transformed;vNw=normal;',FAC+LMG+FACF,facRep);
const mRoof=finishM('roof',0xffffff,.93);
const WALLS=[]; // every wall, also exported for the film
const shopNear=(ax,an,bx,bn)=>{const dx=bx-ax,dn=bn-an,l=dx*dx+dn*dn||1;for(const q of D.shops){const u=clamp(((q[0]-ax)*dx+(q[1]-an)*dn)/l,0,1);if(Math.hypot(q[0]-ax-dx*u,q[1]-an-dn*u)<13)return true}return false};
let shq=0;
const DOORP=[];// every door drawn [x, n, width]
const LENT=[];// glazed entrances, for the people who go in and out (17f)
/* walls and parts: 56 bytes a corner instead of 124, written that way from the start
   position 3 floats | aF height on the wall, float | normal 16 bit | aK colour (its square root, for even steps) + kind + 16 x surface | aC second colour + palette row
   aA width, storey, window width and height as half floats | aB seed as the exact float in two halves, building height and ground floor in centimetres | aS flags, number, bay, height above the ground in centimetres + 300 m */
const half=THREE.DataUtils.toHalfFloat,_f32=new Float32Array(1),_u32=new Uint32Array(_f32.buffer),q8=v=>v<=0?0:Math.min(255,Math.round(Math.sqrt(v*.8)*255)),cm=v=>v<=0?0:v>=655?65500:Math.round(v*100);
class Fac{constructor(){this.p=new Grow();this.v=new Grow();this.n=new Grow(1024,Int16Array);this.c=new Grow(1024,Uint8Array);this.c2=new Grow(1024,Uint8Array);this.a=new Grow(1024,Uint16Array);this.b=new Grow(1024,Uint16Array);this.s=new Grow(1024,Uint16Array);this.i=new Grow(1024,Uint32Array)}
 // what all four corners share, then each corner's own bay (u) and height above the ground
 four(n0,n1,n2,ty,x,c,c2,pi,w,h,ww,wh,sd,H,gf,zk,nn,u,g0,g1,g2,g3){const X=Math.round(n0*32767),Y=Math.round(n1*32767),Z=Math.round(n2*32767),r=q8(c.r),g=q8(c.g),b=q8(c.b),r2=q8(c2.r),G=q8(c2.g),b2=q8(c2.b),t=ty+16*x,A=half(w),B=half(h),C_=half(ww),D_=half(wh);_f32[0]=sd;const s0=_u32[0]>>>16,s1=_u32[0]&65535,h_=cm(H),f_=cm(gf);
  for(let i=0;i<4;i++){this.n.add4(X,Y,Z,0);this.c.add4(r,g,b,t);this.c2.add4(r2,G,b2,pi);this.a.add4(A,B,C_,D_);this.b.add4(s0,s1,h_,f_);this.s.add4(zk,nn,i===1||i===2?u:0,cm((i<2?i?g1:g0:i<3?g2:g3)+300))}
  const k=this.p.length/3;this.i.add3(k,k+1,k+2);this.i.add3(k,k+2,k+3)}
 wall(ax,an,bx,bn,y0,y1,s,v0=0,H=y1-y0){const dx=bx-ax,dn=bn-an,L=Math.hypot(dx,dn);if(L<.05)return;const nb=Math.floor(L/s.bw+.35),bw=nb?L/nb:L,ww=nb&&!s.solid?s.ww:0,N=[dn/L,0,dx/L],c2=s.c2||s.c,pi=palTex.id(s.pal);const lp=s.lg?2*s.lg:0,bpk=s.bal&&H>12?20*(s.bal[1]||1):0,zk=(s.wk||0)+10*(s.grp||0)+100*(s.bn||0)+1000*(s.fc||0),sh=s.t===5?(s.all?1:0):s.shop||s.t===2||shopNear(ax,an,bx,bn)?1:0;if(s.t!==5)shq=lp+bpk;WALLS.push([ax,an,bx,bn,y0,y1,s,v0,H,bw,nb]);if(this.skip){shq=0;return}
  const ga=hT(ax+N[0]*.9,an-N[2]*.9),gb=hT(bx+N[0]*.9,bn-N[2]*.9);this.four(N[0],N[1],N[2],s.t,s.x??3,s.c,c2,pi,bw,s.fh,ww,s.wh,s.seed||0,H,s.gf||0,zk,sh+shq,Math.max(nb,1),y0-ga,y0-gb,y1-gb,y1-ga);shq=0;
  this.p.add3(ax,y0,-an);this.p.add3(bx,y0,-bn);this.p.add3(bx,y1,-bn);this.p.add3(ax,y1,-an);this.v.add4(v0,v0,v0+(y1-y0),v0+(y1-y0))}
 // one flat part of a building: a, b along the foot (left to right from outside), c, d along the top; ty 9 paint, 10 door, 11 lobby, 12 louvres, 13 name, 5 window
 part(P,N,ty,c,c2,w,h,o={}){if(ty>9.5&&ty<12.5)DOORP.push([(P[0][0]+P[1][0])/2,(P[0][2]+P[1][2])/2,w]);c2=c2||c;const[A,B,C_,D_]=P,v0=o.v0||0,n0=N[0];if(ty===11)LENT.push({x:(A[0]+B[0])/2,y:(A[1]+B[1])/2,n:(A[2]+B[2])/2,a:Math.atan2(N[2],n0),w,h,seed:o.seed||0});// Give large vertical infill and brick piers the same pavement datum as a complete wall.
  const foot=ty<=9&&Math.abs(N[1])<.1&&w>.4&&h>.65&&A[1]<12,
   ga=foot?hT(A[0]+n0*.5,A[2]+N[2]*.5):0,gb=foot?hT(B[0]+n0*.5,B[2]+N[2]*.5):0;
  this.four(n0,N[1],-N[2],ty,o.x??3,c,c2,0,w,h,o.ww??0,o.wh??0,o.seed||0,o.H??h*2+2,/* lamps on a part (gl) travel as a ground floor of 500 m and more */o.gl?500+o.gl:0,o.wk||0,o.n||0,1,foot?A[1]-ga:9,foot?B[1]-gb:9,foot?C_[1]-gb:9,foot?D_[1]-ga:9);
  this.p.add3(A[0],A[1],-A[2]);this.p.add3(B[0],B[1],-B[2]);this.p.add3(C_[0],C_[1],-C_[2]);this.p.add3(D_[0],D_[1],-D_[2]);this.v.add4(v0,v0,v0+(o.hr??h),v0+(o.hl??h))}
 mesh(){const g=new THREE.BufferGeometry(),A=(n,a,k,z)=>g.setAttribute(n,a.attr(k,z));A('position',this.p,3);A('aF',this.v,1);A('normal',this.n,4,true);A('aK',this.c,4,true);A('aC',this.c2,4,true);A('aA',this.a,4);g.attributes.aA.isFloat16BufferAttribute=true;A('aB',this.b,4,true);A('aS',this.s,4,true);g.setIndex(this.i.index(this.p.length/3));for(const k in this)if(this[k]instanceof Grow)this[k]=new Grow(4,this[k].a.constructor);/* the mesh has its own copy */const m=new THREE.Mesh(g,mFac);m.castShadow=m.receiveShadow=true;m.userData.x='walls';return m}}
class Soup{constructor(){this.p=this.c=0}
 // to empty a soup, assign anything that is not a Grow
 get p(){return this.P_}set p(v){this.P_=v instanceof Grow?v:new Grow(300)}get c(){return this.C_}set c(v){this.C_=v instanceof Grow?v:new Grow(300)}
 tri(a,b,c,col){const p=this.p,q=this.c,r=col.r,g=col.g,e=col.b;p.add3(a[0],a[1],a[2]);p.add3(b[0],b[1],b[2]);p.add3(c[0],c[1],c[2]);q.add3(r,g,e);q.add3(r,g,e);q.add3(r,g,e)}
 quad(a,b,c,d,col){this.tri(a,b,c,col);this.tri(a,c,d,col)}
 poly(o,h,y,col,up=true){const f=typeof y==='function'?y:()=>y;o=o.slice();h=h.map(r=>r.slice());if(THREE.ShapeUtils.isClockWise(o))o.reverse();h.forEach(r=>{if(!THREE.ShapeUtils.isClockWise(r))r.reverse()});const all=[...o,...h.flat()];for(const t of THREE.ShapeUtils.triangulateShape(o,h)){const[a,b,c]=(up?t:[t[0],t[2],t[1]]).map(i=>[all[i].x,f(all[i].x,all[i].y),-all[i].y]);this.tri(a,b,c,col)}}
 box(cx,cn,y0,w,d,h,a,col){const c=Math.cos(a),s=Math.sin(a),w2=w/2,d2=d/2,P=(u,v,y)=>[cx+u*c-v*s,y,-(cn+u*s+v*c)],y1=y0+h,l=[P(-w2,-d2,y0),P(w2,-d2,y0),P(w2,d2,y0),P(-w2,d2,y0)],t=[P(-w2,-d2,y1),P(w2,-d2,y1),P(w2,d2,y1),P(-w2,d2,y1)];for(let i=0;i<4;i++){const j=(i+1)&3;this.quad(l[i],l[j],t[j],t[i],col)}this.quad(t[0],t[1],t[2],t[3],col)}
 mesh(m){const g=new THREE.BufferGeometry();g.setAttribute('position',this.p.attr(3));g.setAttribute('color',this.c.attr(3));if(!this.keep)this.p=this.c=0;g.computeVertexNormals();const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;return o}}
const RS2=new Soup();const K=(c)=>c instanceof C?c:new C(c),S=(t,c,bw,fh,ww,wh,gf=0)=>({t,x:3,c:K(c),c2:K(c),bw,fh,ww,wh,gf});
const NEARBY=(x,n)=>x>-430&&x<470&&n>-280&&n<920;
// which side of a house faces its street, and how far away the kerb is
const HOUSES=[],inThin=o=>{let L=0;o.forEach((p,i)=>L+=Math.hypot(o[(i+1)%o.length].x-p.x,o[(i+1)%o.length].y-p.y));return Math.abs(THREE.ShapeUtils.area(o))/L<.9},houseFront=(b,o,H,area)=>{let best=null,bs=1e9;for(let i=0;i<o.length;i++){const p=o[i],q=o[(i+1)%o.length],L=Math.hypot(q.x-p.x,q.y-p.y);if(L<2.6)continue;const nx=(q.y-p.y)/L,nn=-(q.x-p.x)/L,mx=(p.x+q.x)/2,mn=(p.y+q.y)/2;let d=34,blk=false;for(let t=1;t<34;t+=1.5){const x=mx+nx*t,n=mn+nn*t;if(bldTop(x,n)>-90){blk=true;break}if(lineGap(x,n,true)<.2){d=t;break}}const s=d+(blk?40:0)-Math.min(L,9)*1.1;if(s<bs){bs=s;best={i,L,ax:p.x,an:p.y,ux:(q.x-p.x)/L,un:(q.y-p.y)/L,nx,nn,d:blk?0:d,H,area}}}return best};
const LMK=new Set(['Novotel London','Brent Civic Centre','Premier Inn London Wembley Stadium']);for(const b of D.B)if(b.i===963009568&&b.t<20)b.n='';/* the hotel's low foot goes by the same name */// drawn volume by volume in 09c
const R0B=(F,p,q,L,u,y0,y1,w,d,c,st)=>{const ux=(q.x-p.x)/L,un=(q.y-p.y)/L,nx=un,nn=-ux,P=(a,o,y)=>[p.x+ux*a+nx*o,y,p.y+un*a+nn*o],a=u-w/2,b=u+w/2,h=y1-y0,o={x:st.x===2?2:st.x,seed:st.seed,H:h*2+9},t=st.x===0?0:8;if(st.fc===4)o.wk=4000;F.part([P(a,d,y0),P(b,d,y0),P(b,d,y1),P(a,d,y1)],[nx,0,nn],t,c,c,w,h,o);F.part([P(a,0,y0),P(a,d,y0),P(a,d,y1),P(a,0,y1)],[-ux,0,-un],t,c,c,d,h,o);F.part([P(b,d,y0),P(b,0,y0),P(b,0,y1),P(b,d,y1)],[ux,0,un],t,c,c,d,h,o);F.part([P(a,d,y1),P(b,d,y1),P(b,0,y1),P(a,0,y1)],[0,1,0],9,c,c,w,d)};
const F=new Fac(),R=new Soup(),bal=[];const roofCols=['#8d8a84','#a19d95','#77756f','#6b6d6e','#9a958a'].map(K),tile=['#7d5344','#6b4a40','#5d544d','#855f4b','#74706a'].map(K);
const tops=[];const kc=new Map(),KC=c=>{let k=kc.get(c);if(!k)kc.set(c,k=new C(c));return k};
for(const b of D.B){const o=pts(b.dp||b.p),x=o.reduce((s,p)=>s+p.x,0)/o.length,n=o.reduce((s,p)=>s+p.y,0)/o.length,H=b.t-b.b,sd=hash(b.i?b.i:b.p.slice(0,4).join());
 if(b.k==='canopy'){R.poly(o,[],b.t,K('#d9dad8'));R.poly(o,[],b.b,K('#9a9b99'),false);for(let i=0;i<o.length;i+=2)if(b.b-hT(o[i].x,o[i].y)<9)R.box(lerp(o[i].x,x,.1),lerp(o[i].y,n,.1),hT(o[i].x,o[i].y),.2,.2,b.b-hT(o[i].x,o[i].y),0,K('#dddddd'));continue}
 const Z=styleOf(b),resi=/apart|resid|dorm|hotel/.test(b.k)||!!Z.bal,area=Math.abs(THREE.ShapeUtils.area(o)),pod=b.b-hT(x,n)>3.5;
 const st={...Z,c:KC(Z.c),c2:KC(Z.c2),seed:sd,gf:pod||H<(NEARBY(x,n)?4.5:9)||b.rf?0:H<Z.gf+Z.fh+1?Math.min(H-.9,8.2):Math.min(Z.gf,H*.8)};
 if(THREE.ShapeUtils.isClockWise(o))o.reverse();const hs=b.h.map(pts);hs.forEach(h=>{if(!THREE.ShapeUtils.isClockWise(h))h.reverse()});
 const f0=b.f0??b.b,Hf=b.t-f0,base=b.foot=pod?b.b:Math.min(b.b-2.5,f0-2.5,(b.gmin??1e9)-.6)/* solid as far down as it is drawn: 20_navigation.js */,W0=WALLS.length,near=NEARBY(x,n);let front=-1,house=null;
 if(Z.t===5){const two=H>4.3;st.fh=two?Math.max(2.3,(H-.15)/2):Math.max(2.35,H-.1);st.wh=two?.46:.5;st.c2=KC(['#d8d0bf','#e4e0d6','#c9bfac'][sd*61%3|0]);st.wk=5;st.gf=0;st.hh=H+1.1;
  if(b.rf&&area>26&&!inThin(o)){house=houseFront(b,o,H,area);if(house){front=house.i;house.b=b;house.st=st;house.sd=sd;house.tile=tile[sd*41%5|0];HOUSES.push(house)}}}
 F.skip=LMK.has(b.n);for(const r of[o,...hs])for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length];if(b.i===CG.id&&CG.front(p,q)||b.hid?.(p,q))continue;if(b.skin)b.skin(p,q,base,st,f0,Hf);else if(Z.tp){/* the top storeys in another brick */const ym=f0+st.gf+(Math.floor((Hf-st.gf-.9)/st.fh)-Z.tp[1])*st.fh;F.wall(p.x,p.y,q.x,q.y,base,ym,st,base-f0,Hf);F.wall(p.x,p.y,q.x,q.y,ym,b.t,{...st,...Z.tp[2],c:KC(Z.tp[0])},ym-f0,Hf);WALLS.pop();WALLS.at(-1)[5]=b.t}else F.wall(p.x,p.y,q.x,q.y,base,b.t,r===o&&i===front?{...st,solid:1}:st,base-f0,st.hh||Hf);
  if(F.skip)continue;const L=Math.hypot(q.x-p.x,q.y-p.y),nb=Math.floor(L/st.bw+.35);
  if(near&&!b.rf&&H>9){const a=Math.atan2(q.y-p.y,q.x-p.x);R.box((p.x+q.x)/2,(p.y+q.y)/2,b.t-.02,L+.3,.42,.12,a,st.t===1?st.c2:K('#a8a7a3'))} // coping
  const fl=Math.floor((Hf-st.gf-.9)/st.fh);
  if(near&&Z.fin&&H>12&&nb>=2){const[fc,ev,fd,fw]=Z.fin,g=(u,y0,y1)=>R0B(F,p,q,L,u,y0,y1,fw,fd,KC(fc),st);for(let k=0;k<=nb;k+=ev)g(clamp(k*L/nb,fw/2,L-fw/2),f0+(Z.finG?-2.4:st.gf+.1),f0+st.gf+fl*st.fh+.5)}
 }
 if(b.rf&&b.n!=='Black Sheep Coffee'){const V=b.rf.v,T=b.rf.t,tc=tile[sd*41%5|0];for(let i=0;i<T.length;i+=3)R.tri(...[0,1,2].map(k=>{const q=T[i+k]*3;return[V[q],V[q+2],-V[q+1]]}),tc);if(area>45&&sd>.15){let q=0;for(let i=0;i<V.length;i+=3)if(V[i+2]>V[q+2])q=i;R.box(V[q],V[q+1],V[q+2]-1.2,1.1,.62,2.2,b.a,K('#8e6350'));R.box(V[q],V[q+1],V[q+2]+1,.7,.25,.35,b.a,K('#a8623f'))}}
 else if(!F.skip)R.poly(o,hs,b.t-(b.rfd||(H>9?.9:.1))/* rfd: how far a roof lies below an open screen */,roofCols[sd*31%5|0]);F.skip=0;
 /* what stands in front of a wall is thrown with one row of dice: its list keeps the foot it had before it was drawn down to the lowest ground, so that a deeper wall moves nobody */if(b.gmin!==undefined&&!pod){const y=Math.min(b.b,f0)-2.5;for(let k=W0;k<WALLS.length;k++){const w=WALLS[k];if(w[4]===base){w[4]=y;w[7]+=y-base}}}
 if(area>140&&H>9&&!b.rf&&!LMK.has(b.n))tops.push([b.dp?(q=>THREE.ShapeUtils.isClockWise(q)?q.reverse():q)(pts(b.p)):o,b.rfd?{...b,t:b.t-b.rfd+.9}:b,sd,x,n]);
}
// warehouse and shed roofs: rows of rooflights, ducts, extract units
for(const b of D.B){if(b.rf||b.k==='canopy'||!NEARBY(b.p[0],b.p[1]))continue;const r0=R.p.length,r1=R.c.length,o=b._q||(b._q=pts(b.p)),area=Math.abs(THREE.ShapeUtils.area(o)),H=b.t-b.b;if(area<520||H>24)continue;const y=b.t-(H>9?.9:.1),a=b.a||0,c=Math.cos(a),s=Math.sin(a);let cx=0,cn=0,U0=1e9,U1=-1e9,W0=1e9,W1=-1e9;for(const p of o){cx+=p.x/o.length;cn+=p.y/o.length}for(const p of o){const u=(p.x-cx)*c+(p.y-cn)*s,w=-(p.x-cx)*s+(p.y-cn)*c;U0=Math.min(U0,u);U1=Math.max(U1,u);W0=Math.min(W0,w);W1=Math.max(W1,w)}
 const holes=(b.h||[]).map(pts),ok=(u,w,e)=>[[0,0],[e,0],[-e,0],[0,e],[0,-e]].every(([i,j])=>{const x=cx+(u+i)*c-(w+j)*s,n=cn+(u+i)*s+(w+j)*c;return inPoly(o,x,n)&&!holes.some(h=>inPoly(h,x,n))&&bldTop(x,n)<=b.t+.05}),at=(u,w,l,d,h,k,lift=0)=>R.box(cx+u*c-w*s,cn+u*s+w*c,y+lift,l,d,h,a,K(k)),shed=H<14&&area>800,sd=hash(b.i||b.p[0]);
 if(shed)for(let u=U0+5;u<U1-4;u+=7.4)for(let w=W0+6;w<W1-5;w+=9.5)if(ok(u,w,4))at(u,w,1.25,5.4,.22,'#aebbc0');
 const n=Math.min(26,area/110|0);for(let i=0;i<n;i++){const u=lerp(U0+3,U1-3,rnd()),w=lerp(W0+3,W1-3,rnd()),q=rnd();if(!ok(u,w,3))continue;if(q<.34){at(u,w,2.4,1.5,1.35,'#b4b8b9');at(u,w,1.2,1.2,.12,'#33373a',1.35);at(u,w-1.4,.5,1.6,.5,'#9fa4a6')}else if(q<.55){at(u,w,.8,.8,.95,'#8f9497');at(u,w,1.05,1.05,.1,'#5d6265',.95)}else if(q<.75)at(u,w,7,.55,.5,'#a7acae',.25);else if(q<.88)for(let k=0;k<3;k++)at(u+k*1.1,w,.9,.9,.75,'#dcdedd');else{at(u,w,3.2,2.6,2.3,'#7f8588');at(u,w-1.32,.9,.04,1.9,'#4b5053')}}if(b.i===CG.id){/* a garden, not a roof: the dice are thrown, nothing is kept */R.p.n=r0;R.c.n=r1}}
// rooftop plant, vents and solar panels
for(const[o_,b,sd]of tops){/* a block that was split keeps the dice of the whole, and its other half throws its own: the rest of the world must not move */const _k=_s;let o=b.whole?pts(b.whole).reverse():o_;const k=Math.min(9,2+Math.sqrt(Math.abs(THREE.ShapeUtils.area(o)))/6|0);for(let i=0;i<k*2;i++){const p=o[rnd()*o.length|0],q=o[rnd()*o.length|0],w=rnd(),x=lerp(p.x,q.x,.25+w*.5),n=lerp(p.y,q.y,.25+w*.5),s=1+rnd()*2.6;if(![[s,s],[-s,s],[s,-s],[-s,-s]].every(e=>inPoly(o,x+e[0],n+e[1])))continue;const h_=.9+rnd()*1.7,g_=rnd()>.5;if(o===o_||inPoly(o_,x+s,n+s)&&inPoly(o_,x-s,n-s))R.box(x,n,b.t-.9,s*1.6,s,h_,b.a,g_?K('#b9bcbd'):K('#83868a'))}if(b===ALAM)_s=_k;o=o_;
 if(NEARBY(o[0].x,o[0].y)&&Math.abs(THREE.ShapeUtils.area(o))>400&&sd>.45){const c=Math.cos(b.a),s=Math.sin(b.a);let cx=0,cn=0;o.forEach(p=>{cx+=p.x/o.length;cn+=p.y/o.length});for(let i=-4;i<5;i++)for(let j=-2;j<3;j++){const x=cx+i*2.4*c-j*3*s,n=cn+i*2.4*s+j*3*c;if(inPoly(o,x,n)&&inPoly(o,x+2,n+2)&&inPoly(o,x-2,n-2))R.box(x,n,b.t-.9,2.1,1.1,.45,b.a,K('#1b2438'))}}}
