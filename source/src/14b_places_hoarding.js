/* ---------- site hoardings: painted ply in 1.22 m sheets ----------
   Along Olympic Way: black and white slanted stripes (photographs p051, p056, p097). Elsewhere: blue paint, rolled over again in patches, with notices (p122).
   The notices are plain coloured boards with the standard safety symbols; no wording could be read, so none is written. One mesh, one draw call. */
{const P=[],Nn=[],U_=[],C_=[],SITE=PLK('site').map(s=>({s,q:ringOf(s)})),face=(a,b,y0,y1,nx,nn,u0,u1,kind,sd)=>{const v=[[a,y0,u0,0],[b,y0,u1,0],[b,y1,u1,y1-y0],[a,y0,u0,0],[b,y1,u1,y1-y0],[a,y1,u0,y1-y0]];for(const[p,y,u,h]of v){P.push(p[0],y,-p[1]);Nn.push(nx,0,-nn);U_.push(u,h);C_.push(kind,sd)}};
 let u=0,last=null;for(const w of SOLQ){if(w[4]!==.09||w.length!==7||Math.abs(w[6]-w[5]-3.6)>1e-6)continue;const[x0,n0,x1,n1]=w,L=Math.hypot(x1-x0,n1-n0),mx=(x0+x1)/2,mn=(n0+n1)/2,near=(q,x,n)=>{let d=99;for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],e=b.x-a.x,f=b.y-a.y,t=clamp(((x-a.x)*e+(n-a.y)*f)/(e*e+f*f||1),0,1);d=Math.min(d,Math.hypot(a.x+e*t-x,a.y+f*t-n))}return d};
  let S=null,bd=8;for(const z of SITE){const d=near(z.q,mx,mn);if(d<bd){bd=d;S=z}}if(!S||S.s.i===1487306455||S.s.i===163591337)continue;
  if(!last||Math.hypot(last[0]-x0,last[1]-n0)>.2)u=Math.ceil(u/1.22)*1.22+1.22*7;last=[x1,n1];
  const y=w[5]+1.2,dh=Math.abs(hP(x0,n0)-hP(x1,n1)),tx=(x1-x0)/L,tn=(n1-n0)/L;for(const sg of[1,-1]){const nx=tn*sg,nn=-tx*sg,out=!inPoly(S.q,mx+nx*.7,mn+nn*.7),o=.0315,A=[x0+nx*o,n0+nn*o],B=[x1+nx*o,n1+nn*o],way=out&&Math.abs(mx-owX(mn))<44&&mn>268&&mn<722&&(owX(mn)-mx)*nx>.5;
   // seen from the side it faces, u must run to the right
   sg>0?face(A,B,y-.12,y+2.43+dh,nx,nn,u,u+L,out?(way?1:0):2,(S.s.i%97)/97):face(B,A,y-.12,y+2.43+dh,nx,nn,900-u-L,900-u,out?(way?1:0):2,(S.s.i%97)/97)}u+=L}
 if(P.length){const g=new THREE.BufferGeometry();for(const[k,a,n]of[['position',P,3],['normal',Nn,3],['aU',U_,2],['aK',C_,2]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,n));
  const m=patch(M(0xffffff,.62,0,{side:0}),'attribute vec2 aU,aK;varying vec2 vU,vK;varying vec3 vW,vNw;','vU=aU;vK=aK;vW=transformed;vNw=normal;','varying vec2 vU,vK;varying vec3 vW,vNw;'+LMG,{'color_fragment':`#include <color_fragment>
   float u=vU.x,v=vU.y,px=fwidth(u)+1e-4,py=fwidth(v)+1e-4,sh=floor(u/1.22),h=h21(vec2(sh,3.+vK.y*50.)),h2=h21(vec2(sh,11.)),jx=min(fract(u/1.22),1.-fract(u/1.22))*1.22;vec3 wr=texture(tA,vec3(u/8.,-v/8.+h*.02,${WEAR.wall}.)).rgb,nr_=texture(tA,vec3(vU/3.1,${WEAR.near}.)).rgb;float g=dot(texture(tA,vec3(vec2(v,u*.35)/1.3+h,3.)).rgb,vec3(.333));vec3 c;float up=smoothstep(.0,.05,v);
   if(vK.x<.5){c=mix(vec3(.012,.118,.345),vec3(.020,.150,.390),h);c=mix(c,vec3(.018,.098,.27),step(.84,h2));
    // rolled over again where something was scraped off, not quite the same blue
    vec2 rc=vec2(fract(u/1.22+.13*h)-.5,v-.7-1.1*h2);float ro=step(.62,h21(vec2(sh,29.)))*smoothstep(.02,-.02,max(abs(rc.x)-.26-.05*vn(vec2(v*9.,sh)),abs(rc.y)-.30-.10*h-.06*vn(vec2(u*12.,sh))));c=mix(c,mix(vec3(.05,.20,.45),vec3(.30,.38,.46),step(.8,h)),ro*.8);
    c=mix(c,c*1.5+vec3(.03),.5*smoothstep(.2,.6,vn(vec2(u*.35,v*.5)+7.)));}
   else if(vK.x<1.5){float st=fract((u-v*1.06)/1.72);float e=(px+py)*.5;float w=smoothstep(.5+e,.5-e,abs(st-.5)*2.);c=mix(vec3(.022,.022,.024),vec3(.70,.69,.66),w);}
   else{c=mix(vec3(.34,.245,.15),vec3(.42,.31,.19),h)*(.75+.5*g);float bt=min(abs(v-.35),min(abs(v-1.2),abs(v-2.1)));c=mix(c,vec3(.36,.27,.17)*(.8+.4*h),smoothstep(.055,.045,bt));c*=1.-.35*smoothstep(.09,.05,bt)*smoothstep(.045,.055,bt);}
   // sheet joints, screw heads, a bowed board now and then
   c*=1.-.62*smoothstep(.006+px,.002,jx)*min(1.,.02/px);vec2 sc=vec2(abs(jx-.05),abs(fract(v/.40)-.5)*.40);c*=1.-.45*smoothstep(.008+px,.004,length(sc))*(1.-smoothstep(.006,.016,px));
   // rain, splash, scuffs, bill-poster ghosts
   c*=1.-wr.r*vec3(.50,.50,.48);c=mix(c,c*1.2+.035,wr.b*.8);c=mix(c,c+.05,nr_.b*.5);c*=1.-.5*nr_.r*smoothstep(1.4,.2,v);float ft=.16+.32*vn(vec2(u*1.6,2.))+.12*vn(vec2(u*7.,5.));c=mix(c,vec3(.17,.145,.11),.72*smoothstep(ft+.28,ft*.4,v));
   {vec2 gp=vec2((fract(u/1.22)-.5)*1.22,v-1.45);float gh=step(.80,h21(vec2(sh,41.)))*step(vK.x,1.5)*smoothstep(.012+px,.0,abs(max(abs(gp.x)-.30,abs(gp.y)-.42)));c=mix(c,vec3(.55,.53,.48),gh*.5*smoothstep(.35,.7,vn(vU*14.)));}
   float brd=0.;if(vK.x<.5){// boards: white notice, yellow warning triangle, blue must-wear disc
    float k=h21(vec2(sh,71.));vec2 q=vec2((fract(u/1.22)-.5)*1.22,v-1.55);float aa=max(px,py);vec2 bs=k>.9?vec2(.30,.42):vec2(.30,.20);brd=step(.74,k)*smoothstep(aa,-aa,max(abs(q.x)-bs.x,abs(q.y)-bs.y));vec3 b=vec3(.74,.73,.70);
    if(k>.9){float ry=(q.y+.42)/.84;b=ry>.72?vec3(.64,.47,.03):ry>.44?vec3(.02,.13,.42):ry>.20?vec3(.50,.03,.03):vec3(.03,.27,.10);b=mix(b,vec3(.78),smoothstep(aa,-aa,max(abs(q.x)-.27,abs(abs(fract(ry*4.)-.5)-.5)+.0-.02))*.0);vec2 d=vec2(q.x+.19,(fract((ry-.06)*3.9)-.5)*.21);float di=smoothstep(.068+aa,.068-aa,length(d));b=mix(b,vec3(.80,.79,.76),di*.9);b=mix(b,vec3(.05),smoothstep(.04+aa,.04-aa,length(d))*.8);}
    else if(k>.82){b=vec3(.68,.50,.03);vec2 t=vec2(abs(q.x+.16),q.y+.09);float tr=max(t.x*.866+t.y*.5-.095,-t.y);b=mix(b,vec3(.02),smoothstep(aa,-aa,abs(tr+.012)-.011));b=mix(b,vec3(.02),smoothstep(.012+aa,.012-aa,abs(q.x+.16))*step(abs(q.y+.045),.035));}
    float ln=step(abs(q.x-.09),.15)*step(.45,fract(q.y*15.))*step(abs(q.y),bs.y-.05)*(k>.9?0.:1.)*(1.-smoothstep(.006,.03,py));b=mix(b,vec3(.13),ln*.55);b*=1.-wr.r*.4;c=mix(c,b,brd);}
   c*=mix(.55,1.,up);diffuseColor.rgb=c;float gvis=texture2D(uVis,gUV(vW.xz+vNw.xz*1.3)).r;diffuseColor.rgb*=1.-.25*uWet;`,'roughnessmap_fragment':'float roughnessFactor=mix(mix(.55,.72,h)+.2*wr.r,.32,uWet*.7);if(vK.x>1.5)roughnessFactor=.9;roughnessFactor=mix(roughnessFactor,.4,brd);',
   'normal_fragment_maps':'{vec3 T_=vec3(vNw.z,0.,-vNw.x);float bw_=(fract(u/1.22)-.5)*(h-.5)*.06+(vn(vU*1.6+h*9.)-.5)*.03;float ed=smoothstep(.03,.0,jx)*sign(fract(u/1.22)-.5)*.16;normal=normalize((viewMatrix*vec4(normalize(vNw+T_*(bw_-ed)+vec3(0.,(vn(vU*vec2(1.1,2.)+3.)-.5)*.03,0.)),0.)).xyz);}','aomap_fragment':VIS,'emissivemap_fragment':'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz+vNw.xz)*uNight*.4;'});
  const o=new THREE.Mesh(g,m);o.receiveShadow=true;o.userData.x='hoard';scene.add(o);console.info('hoarding',P.length/9)}}
