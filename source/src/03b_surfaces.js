/* ---------- walls, roofs, panels and joinery: one program for a dozen finishes ----------
   Each finish is a few lines of its own. Together in one program (uKd says which) they cost a first visitor one compilation instead of twelve.
   A shape for these needs position, normal and color; uv only with a picture, aE (glow of a sign) only where it glows. */
const FINISH={list:[],add(k,o){FINISH[k]=FINISH.list.push(o)-1}};
FINISH.add('lit',{emis:'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz)*uNight*.4;'});
// mapped roofs: tiles on a slope, felt and patches on the flat
FINISH.add('roof',{col:`bool pit=vNw.y<.97&&vNw.y>.2;vec3 dn=normalize(vec3(vNw.x,.0001,vNw.z));vec2 u=pit?vec2(dot(vW.xz,vec2(-dn.z,dn.x)),vW.y/max(sqrt(1.-vNw.y*vNw.y),.1))/2.2:vW.xz/3.5;float ly=pit?9.:10.;vec3 a=surfA(ly,u);vec3 nr=texture(tN,vec3(u,ly)).rgb;fR=nr.z;diffuseColor.rgb*=pit?mix(vec3(1.),vec3(dot(a,vec3(.33))),.8):mix(vec3(1.),a,.6);diffuseColor.rgb*=.72+.5*fbm(vW.xz*.23);if(!pit&&vNw.y>.9){float po=fbm(vW.xz*.085+17.);diffuseColor.rgb*=1.-.34*smoothstep(.55,.70,po);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.115,.06),.30*smoothstep(.60,.80,fbm(vW.xz*.31+5.)));vec2 pc=floor(vW.xz/vec2(5.,3.4));float ph=h21(pc);if(ph>.90)diffuseColor.rgb*=.80;}
 vec2 rs=abs(fract(vW.xz/vec2(3.,7.5))-.5);if(!pit&&vNw.y>.9)diffuseColor.rgb*=1.-.10*max(smoothstep(.485-fwidth(vW.x)*.34,.5,rs.x),smoothstep(.494-fwidth(vW.z)*.14,.5,rs.y));diffuseColor.rgb*=1.-.3*uWet;`,rough:'roughnessFactor=mix(clamp(fR,.4,1.),.35,uWet);'});
// the stadium's roof sheets
FINISH.add('bowlroof',{col:'vec2 gg=abs(fract(vW.xz/vec2(4.,9.))-.5);float jj=max(smoothstep(.49-fwidth(vW.x)*.25,.5,gg.x),smoothstep(.494-fwidth(vW.z)*.11,.5,gg.y));diffuseColor.rgb*=1.-.22*jj;diffuseColor.rgb*=.80+.3*fbm(vW.xz*.12);diffuseColor.rgb*=mix(vec3(1.),surfA(3.,vW.xz/4.),.5);if(!gl_FrontFacing)diffuseColor.rgb*=.5;',emis:/* after dark lamps on the cornice shine up the skirt, one in every bay between the posts of the lattice, which stands black before it (photograph 4c) */`if(uNight>.01&&vW.y>47.4&&vW.y<66.){float rh=vW.y-47.4,rt=atan(-vW.z-10.,vW.x),rs=sin(rt),re=58.6+6.*rs*rs,ru=(rt-(${(Math.PI/2+6/144).toFixed(5)}))*15.27887,rf_=(fract(ru+.5)-.5)*9.7,rw=1.1+.42*rh,rk=(.15+vn(vec2(ru*1.3,3.5)))*mix(1.,.72+.45*step(.38,fract(vW.y/.62)),clamp(1.6-fwidth(vW.y)*5.,0.,1.));totalEmissiveRadiance+=vec3(1.,.97,.86)*uNight*(.080+.26*diffuseColor.r)*rk*(.22+1.9*exp(-rf_*rf_/(rw*rw))/(1.+.012*rh*rh))*smoothstep(47.5,48.6,vW.y)*smoothstep(re+.4,re-.6,vW.y);}`});
// weathered concrete: board texture, rain streaks from the coping, algae low down, a stained joint every few metres
FINISH.add('concrete',{vis:1,col:'gvis=roofed();vec3 fn=normalize(vNw);vec2 fp=abs(fn.y)>.86?vW.xz:vec2(dot(vW.xz,vec2(-fn.z,fn.x)),vW.y);float fu=fp.x;bool teal=diffuseColor.g>diffuseColor.r*1.25;vec3 fa=surfA(1.,fp/2.6);diffuseColor.rgb*=mix(vec3(1.),vec3(dot(fa,vec3(.333))),teal?.25:.85);float fs=vn(fp*vec2(2.6,.22));diffuseColor.rgb*=1.-(teal?.18:.42)*smoothstep(.52,.86,fs);diffuseColor.rgb*=.86+.26*fbm(fp*vec2(.5,.9));float fj=abs(fract(fu/(teal?2.4:5.2))-.5)*(teal?2.4:5.2);diffuseColor.rgb*=1.-.55*smoothstep(.03+fwidth(fu),.01,fj);if(!teal)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.065,.03),.35*smoothstep(3.2,1.4,vW.y)*smoothstep(.4,.7,fbm(fp*vec2(.8,1.6)+9.)));diffuseColor.rgb*=1.-.3*uWet;',emis:'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz)*uNight*.3;'});
// The concrete of the Empire Pool. Water runs off the sloping gable
// coping, the straight parapet and the canopy at three separate heights.
// See Wembley_Arena_2024-04-15.jpg on Wikimedia Commons, looking north.
FINISH.add('arena',{col:`
 gvis=wallVis(vW+vNw,vNw);
 float au=vW.x+vW.z,ad=length(vW-cameraPosition);
 float cap=30.15-.279*max(abs(vW.z+230.2)-3.3,0.);
 float ag=max((vW.x< -175.&&vW.y>15.35?cap:vW.y<7.30?7.28:15.30)-vW.y,0.);
 gvis*=1.-.35*exp(-ag*.9)*(1.-uNight);
 float board=fbm(vec2(au*.60,vW.y*.20));
 float damp=vn(vec2(au*2.1+7.,vW.y*.16));
 float wash=vn(vec2(au*6.6,ag*.21));
 float trail=vn(vec2(au*16.2,ag*.72));
 float age=smoothstep(.38,.82,.52*wash+.48*trail);
 float stain=(.12+age*.64)*exp(-ag*(1.9+3.2*damp))+.13*age*exp(-ag*.72);
 stain+=.085*smoothstep(.53,.92,damp)+.23*(1.-smoothstep(0.,1.2,vW.y-5.2+.8*wash));
 float atWall=1.-step(.5,abs(vNw.y));
 // Faint horizontal board joins give way to the runoff at street scale.
 float seam=abs(fract(vW.y*3.3+.024*wash)-.5);
 float join=(1.-smoothstep(.005,.048,seam))*(1.-smoothstep(12.,36.,ad));
 diffuseColor.rgb*=vec3(1.,.988,.958)*(.94+.10*board);
 diffuseColor.rgb*=(1.-(stain*vec3(.96,1.,1.075)+join*.15)*atWall);
 diffuseColor.rgb*=(1.-.15*uWet)*(1.-.86*uNight);
`,vis:1,emis:'totalEmissiveRadiance+=diffuseColor.rgb*(lampAt(vW.xz+vNw.xz*2.)*uNight*.20*exp(-max(vW.y-6.,0.)*.5)+uplit(vW,normalize(vNw))*uNight);'});
// station and lineside: painted steel; soffits and rooms under their own lights; rainscreen panels; green-tinted glass that mirrors the street
// Powder coat wears at the base and on the seam. In a low sun the
// streaks run down the shaft, while scuffs run across the finish.
FINISH.add('mast',{col:`
 float lower=step(1.5,vE),h=min(1.,vE-2.*lower)*13.5;
 if(vE>3.5)diffuseColor.rgb*=vE>5.5?vec3(.19,.22,.34):vec3(.53,.52,.47);
 float near=1.-smoothstep(5.,21.,distance(cameraPosition,vW));
 float rim=1.-smoothstep(.075,.210,h),soil=1.-smoothstep(.08,1.2,h);
 diffuseColor.rgb*=mix(vec3(.96,.953,.94),vec3(.62,.55,.50),uNight*lower);
 diffuseColor.rgb*=1.-.30*rim-.085*soil;
 fR=.48+.09*soil;
 if(near>0.){
  float s=atan(vNw.x,vNw.z)*.24;
  vec2 tc=vec2(s+.22*fract((vW.x-vW.z)*.03),h);
  float streak=vn(tc*vec2(39.,1.82)),grain=vn(tc*mat2(167.,-83.,113.,179.));
  float spots=smoothstep(.77,.95,grain)*soil;
  float seam=1.-smoothstep(.001,.003+fwidth(s),abs(s-.187));
  float scratch=smoothstep(.72,.94,vn(tc*mat2(97.,1.2,8.,252.)+streak))*soil;
  float fine=1.-smoothstep(.004,.016,fwidth(vW.y));
  float dirt=(streak-.5)*(.092+.132*soil)+fine*((grain-.5)*.075+.22*spots-.14*scratch);
  diffuseColor.rgb*=1.-near*(dirt+.22*seam);
  fR+=near*(dirt*.39-.14*seam);
 }
 `,rough:'roughnessFactor=clamp(fR-.145*uWet,.14,.74);',emis:`
 // The lens resolves into 26 recessed modules up close. Integrate
 // their dark joins before they get small enough to flicker.
 float s=(vE-4.)*26.,w=max(.0001,fwidth(s));
 if(vE>5.5)totalEmissiveRadiance+=vec3(.26,.53,6.)*uNight;
 else if(vE>3.5){
  float seam=abs(fract(s+.5)-.5);
  float edge=1.-smoothstep(.024,.058+w*.5,seam);
  float line=mix(1.-.78*edge,.935,smoothstep(.07,.54,w));
  totalEmissiveRadiance+=vec3(5.25,2.14,.315)*uNight*line;
 }else{
 float m2=step(1.5,vE),mh=vE-2.*m2;totalEmissiveRadiance+=diffuseColor.rgb*uNight*(vec3(1.,.68,.33)*(mix(.02,.004,m2)+mix(.26,.055,m2)*smoothstep(mix(.10,.45,m2),.93,mh)*(1.-smoothstep(.95,1.,mh)))*mix(.55-.45*vNw.x*sign(vW.x+13.),.45-.55*vNw.z,m2)+lampAt(vW.xz)*mix(.05,.012,m2));}
 `});
FINISH.add('column',{col:'float ka=atan(vNw.z,vNw.x),kj=smoothstep(.030,.012,abs(vE-3.55)),kn=clamp(1.4-length(vW-cameraPosition)*.12,0.,1.);vec2 kp=vec2(ka*24.,vE*53.);kp.x+=.5*step(.5,fract(kp.y*.5));fR=mix(.5,smoothstep(.36,.26,length(fract(kp)-.5)),kn);diffuseColor.rgb*=(vE>7.55?.58:.92)*(1.-.6*kj)*(1.-.40*(fR-.5));',emis:'if(uNight>.01){float ka=atan(vNw.z,vNw.x),kj=smoothstep(.030,.012,abs(vE-3.55)),kq=abs(fract(ka*.6366+.5)-.5)*1.5708;if(vE<7.55)totalEmissiveRadiance+=vec3(.024,.0003,.115)*uNight*(.30+.70*exp(-(vE-1.9)*.30))*(1.-.8*kj)*(.70+.30*smoothstep(.10,.32,kq))*(.86+.28*fR)*smoothstep(7.55,7.40,vE);else{vec2 kl=vec2((abs(fract(ka*.47746)-.5))*.942,vE-8.15);totalEmissiveRadiance+=vec3(1.,.80,.52)*uNight*(2.2*smoothstep(.075,.045,length(kl))+.10*exp(-dot(kl,kl)*9.));}}'});
FINISH.add('steel',{vis:1,col:'gvis=roofed();float gd=fbm(vW.xz*.9+vW.y*1.7),gs=vn(vec2(dot(vW.xz,vec2(1.,.8))*3.,vW.y*.35));fR=gd;diffuseColor.rgb*=(.80+.34*gd)*(1.-.20*smoothstep(.55,.9,gs));',rough:'roughnessFactor=clamp(.40+.42*fR-.2*uWet,.1,1.);',emis:'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz)*uNight*.30;'});
FINISH.add('inside',{vis:1,col:'gvis=roofed();float ig=fbm(vW.xz*.6+vW.y);diffuseColor.rgb*=.86+.24*ig;vec3 il=abs(vNw.y)>.7?vec3(abs(fract(vW.x/2.4+vW.z*.02)-.5),abs(fract(vW.z/2.4)-.5),0.):vec3(0.);diffuseColor.rgb*=1.-.30*step(.492,max(il.x,il.y))*step(length(vW-cameraPosition),60.);',emis:'totalEmissiveRadiance+=diffuseColor.rgb*((uAmb*.42+uSunC*.022)*sqrt(gvis)+vec3(1.,.9,.72)*uNight*.075);'});
FINISH.add('panels',{vis:1,col:`gvis=roofed();vec3 cn=normalize(vNw);
 vec2 cu=vec2(dot(vW.xz,vec2(-cn.z,cn.x)),vW.y)/vec2(1.5,.75);
 ${/* The east return has four columns of terracotta, lined up under the office glass. */''}
 bool terrace=vW.z< -773.&&vW.z> -790.&&vW.x> -60.&&vW.x< -10.&&diffuseColor.r>diffuseColor.g*1.2;
 if(terrace&&abs(cn.z)>.97){
  float s=dot(vW.xz-vec2(-33.4,-764.),vec2(.99768,-.06816));
  cu=s>0.?vec2((s-10.4)/3.,(vW.y-9.2)/1.17):vec2((s+16.8)/2.8,(vW.y-8.7)/1.18);}
 vec2 cf=fract(cu),cw=max(fwidth(cu),vec2(.0001)),w=terrace?vec2(.0035,.008):vec2(.006,.012);
 vec2 gap=(1.-smoothstep(w-cw*.6,w+cw*.6,min(cf,1.-cf)))*min(vec2(1.),2.*w/cw);
 float nearPanel=1.-smoothstep(.09,.42,max(cw.x,cw.y));
 float joint=max(gap.x,gap.y),lip=(1.-smoothstep(.006,.016+cw.y,abs(cf.y-.976)))*min(1.,.021/cw.y);
 float drip=vn(vec2(cu.x*17.,vW.y*.38)),run=smoothstep(.52,.92,drip)*nearPanel;
 if(terrace)run*=.5;
 diffuseColor.rgb*=(1.+.27*(h21(floor(cu))-.5)*nearPanel)*(.82+.34*fbm(vW.xz*1.1+vW.y*.8));
 diffuseColor.rgb*=1.-nearPanel*(.74*joint-.20*lip+.22*run*smoothstep(.45,1.,cf.y))-.12*run-.12*uWet;
 ${/* The paving rises from the stair foot to the terracotta returns. */''}
 if(terrace){
  float base=2.15+.036*(-vW.z-764.);
  diffuseColor.rgb*=1.-nearPanel*(.25*smoothstep(.39+.22*drip,.0,vW.y-base)+.20*smoothstep(.12,0.,vW.y-base));}`,rough:'roughnessFactor=mix(.78,.4,uWet);',emis:'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz)*uNight*.30;'});
FINISH.add('greenglass',{vis:1,col:'gvis=roofed();diffuseColor.rgb*=.62+.3*vn(vW.xz*.4+vW.y*.5);',emis:'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.9,.7)*uNight*.55*(.4+.6*vn(vW.xz*.7+vW.y));',out:`vec3 gv=normalize(vW-cameraPosition),gn=normalize(vNw);
 if(dot(gn,gv)>0.)gn=-gn;
 vec3 gr=reflect(gv,normalize(gn+.02*(vec3(vn(vW.xz*.9),vn(vW.zy*1.1),vn(vW.xy))-.5)));
 float gf=.10+.75*pow(1.-max(dot(-gv,gn),0.),4.);
 if(abs(gn.y)<.5&&length(vW-cameraPosition)<260.){
  vec3 ray=envRay(vW+gn*.6,gr,.5);
  ${/* West stair window in the shadow of the station canopy. The sky
       seen in the top panes is screened by the roof and adjacent tower. */''}
  if(vW.x< -45.12&&vW.x> -51.3&&abs(vW.z+776.82)<.38&&vW.y>8.69&&vW.y<11.61){
   float screen=smoothstep(-.14,.33,gr.y);
   vec3 tint=vec3(.56,.77,.73);
   ray*=tint*mix(.48,.052,screen);
   outgoingLight*=tint*.46;
   outgoingLight+=uAmb*vec3(.012,.022,.02)*(.75+.4*vn(vW.xy*.88));
  }else if(vW.z< -762.9&&vW.z> -781.&&abs(abs(dot(vW.xz-vec2(-33.4,-764.),vec2(.99768,-.06816)))-10.92)<.08){
   ${/* Green laminated glass up both stair returns. From a glancing
       angle its reflection falls across the dark edge and the joints. */''}
   float along=dot(vW.xz-vec2(-33.4,-764.),vec2(-.06816,-.99768));
   const float span=${STN.run.toFixed(6)};
   float part=mod(along,span+1.60);
   float joint=min(abs(part-span),part);
   if(part<span)joint=min(joint,abs(fract(part*4./span+.5)-.5)*span*.25);
   float edge=1.-smoothstep(.014,.028,joint);
   ray*=vec3(.11,.29,.23)*(1.-.45*edge);
   outgoingLight*=vec3(.58,.79,.73)*(1.-.56*edge);
   outgoingLight+=uAmb*vec3(.008,.018,.016)*(.72+.35*vn(vW.zy*1.43));
  }
  outgoingLight=mix(outgoingLight,ray,gf);
 }`});
// shop fronts: joinery, and the signs on it
FINISH.add('shopfront',{col:'gvis=skyAt(vW+vNw*1.3,0.);diffuseColor.rgb*=.90+.16*fbm(vW.xz*1.3+vW.y*1.7);',vis:1,emis:'totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vW.xz+vNw.xz)*uNight*.10+vec3(1.,.86,.64)*max(vE,0.)*(uNight*.62+.05);',rough:'if(vE<-.5)roughnessFactor=1.;'});
FINISH.add('shopsign',{col:'gvis=skyAt(vW+vNw*1.3,0.);if(vE<-.5)diffuseColor.rgb*=.88;',rough:'if(vE<-.5)roughnessFactor=1.;',vis:1,emis:'totalEmissiveRadiance+=diffuseColor.rgb*((vE>9.?(vE-9.)*2.*(1.-uNight*(vE<9.5?.8:.55)):max(vE,0.)*(uNight*.40+.05))+lampAt(vW.xz+vNw.xz)*uNight*.10);'});
// track ballast, stone by stone
FINISH.add('ballast',{col:'vec2 q=mod(vW.xz,vec2(24.))*20.;vec2 ip=floor(q);float md=9.,hv=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 o=ip+vec2(i,j);vec2 c=o+vec2(h21(o),h21(o+7.))-q;float d=dot(c,c);if(d<md){md=d;hv=h21(o+3.);}}float fd=clamp(1.3-length(cameraPosition-vW)*.03,0.,1.);diffuseColor.rgb*=mix(1.,mix(.35,1.55,hv)*smoothstep(.75,.1,md),fd)*(.8+.4*fbm(vW.xz*.4));'});
// the glass light panels of the Olympic Steps (08): speckled glass, jointed, lit from inside after dark. aE is the way up the slope in metres; the way across follows from the place, every 4.52 m one
FINISH.add('steplight',{col:`
 vec2 pg=vec2(vW.x+24.35-4.52*floor((vW.x+23.93)/4.52+.5),vE);
 float gd=length(cameraPosition-vW),nk=clamp(1.4-gd*.045,0.,1.);
 float ft=max(fwidth(pg.x),fwidth(pg.y));
 float grain=vn(pg*170.)*.6+vn(pg*390.)*.4;
 fR=mix(grain,.50,smoothstep(.001,.008,ft));
 diffuseColor.rgb*=mix(.86,.60+.62*fR,nk);
 diffuseColor.rgb*=.86+.20*fbm(vW.xz*1.7);
 float jn=abs(fract(pg.y/1.52)-.5);
 diffuseColor.rgb*=1.-.55*smoothstep(.494-fwidth(pg.y)*.3,.5,jn);
`,emis:`
 float ex=vW.x+24.35-4.52*floor((vW.x+23.93)/4.52+.5);
 float edge=smoothstep(0.,.09,min(ex,.84-ex));
 float h=abs(ex-.42)-.29;
 float seam=abs(fract(vE/1.52)-.5);
 float panel=1.-.45*smoothstep(.491-.25*fwidth(vE),.5,seam);
 float bounce=.039+.14/(1.+64.*h*h);
 vec3 warm=vec3(1.,.51,.18)*bounce+vec3(.013,.017,.021);
 totalEmissiveRadiance+=warm*uNight*panel*(.24+.76*edge)*(.46+1.03*fR)*(.75+.35*vn(vec2(vE*.8,vW.x)));
`});
/* finishM(k, colour, roughness, metalness, o): a surface of the family. All pieces are written out once, on first use */
const finishM=(k,c=0xffffff,r=.8,mt=0,o={})=>{const m=M(c,r,mt,{side:2,vertexColors:true,map:WHITE1,...o}),pick=(key,f)=>FINISH.list.map((e,i)=>e[key]?`if(uKd==${i}){${f?f(e):e[key]}}\n`:'').join('');m.userData.k='finish';m.userData.u={uKd:{value:FINISH[k]}};
 if(!finishM.f)finishM.f={'color_fragment':'#include <color_fragment>\nfloat gvis=1.,fR=0.;\n'+pick('col'),'roughnessmap_fragment':'float roughnessFactor=roughness;\n'+pick('rough'),'aomap_fragment':`if(${FINISH.list.map((e,i)=>e.vis?'uKd=='+i:'').filter(Boolean).join('||')}){${VIS}}${/* the arena's white keeps its shape by day: how steeply the sun meets a wall shows, and what it does not reach is darker with sky blue in it (photograph 5a: 202/209/220 beside 240); near white the camera curve would press that together */''}if(uKd==${FINISH.arena}){vec3 pk=vec3(.3,.6,.1);float pw=smoothstep(.24,.40,dot(diffuseColor.rgb,pk))*(1.-uNight)*(1.-.6*uSK.w),pl=smoothstep(.10,.85,dot(reflectedLight.directDiffuse,pk)/(dot(diffuseColor.rgb*uSunC,pk)*.318+1e-4));reflectedLight.indirectDiffuse*=mix(vec3(1.),mix(vec3(.386,.40,.427),vec3(.88),pl),pw);reflectedLight.directDiffuse*=mix(1.,mix(.45,.84,pl),pw);}`,'emissivemap_fragment':pick('emis'),'opaque_fragment':pick('out')+'#include <opaque_fragment>'};
 return patch(m,'attribute float aE;varying float vE;varying vec3 vW,vNw;','vE=aE;vW=transformed;vNw=normal;','uniform int uKd;varying float vE;varying vec3 vW,vNw;'+LMG+`/* sky on the side that is looked at: out in the open all of it; under a roof, and on the underside of one, what the sides let in */
vec3 uplit(vec3 p,vec3 w){${/* the arena after dark, as Wembley Park's own photographs show it. The low front in warm white: two spotlights stand on the canopy at every fin and shine up its sides and the wall beside it; the entrance has none, and under the canopy it is dark. Colour only on the gable: violet from both its ends, soon lost towards the middle and along the sides, where the green of the windows (04) just reaches the wall */''}
 float n=-p.z,b=max(p.y-${hT(-160,230).toFixed(2)},0.),e=abs(n-230.7);vec3 c=vec3(.012,.014,.020),V=vec3(.17,.008,.80);
 if(p.x<-181.||(abs(w.z)>.7&&e>32.5&&p.x<-175.))return c+vec3(1.,.78,.5)*.10*exp(-b*.3)+V*.45*exp((min(p.x,-177.)+177.)*.16)*smoothstep(4.,12.,b);
 if(p.x>-168.&&p.y<15.4){float h=p.y-7.3,d=abs(fract((n-231.2)/3.465+.5)-.5)*3.465,q=max(-162.3-.0205*(n-194.)-p.x,0.);if(h<0.)return c+vec3(1.,.72,.44)*.16*exp(h*.8);
  float r=.30+.16*h;return c+vec3(1.,.73,.46)*(.06+5.2*exp(-d*d/(r*r))*exp(-h*.30)*smoothstep(-.1,.5,h)*(1.-.45*smoothstep(.5,1.3,abs(q-.6)))*smoothstep(.02,.30,q))*mix(.10,1.,smoothstep(3.2,3.7,abs(n-231.2)));}
 float h=max(p.y-14.8,0.);if(p.x>-176.15&&e>32.5)return c+V*.10*exp(-h*.15)+vec3(.05,.05,.055);return c+V*(p.x<-178.?.26*exp(-abs(p.y-11.)*.13):1.5)*smoothstep(9.,29.,e)*exp(-h*.10)+vec3(.04,.5,.12)*.16*exp(-h*.12)*smoothstep(30.,14.,e);}
float roofed(){vec3 o=vNw;if(dot(o,cameraPosition-vW)<0.)o=-o;vec2 u=gUV(vW.xz+o.xz*1.5);vec4 m=textureLod(uH,u,0.);float dn=smoothstep(-.4,-.8,o.y),c=max(smoothstep(.5,1.6,m.r*${HMAX}.-10.-vW.y)*step(-5.,m.g),dn),g=texture2D(uVis,u).g;return mix(1.,mix(g,min(.20+1.1*g,1.),dn)/* the ground throws light up at a ceiling */,c*(1.-uNight));}`,finishM.f)};

/* ---------- plain surfaces, and the hands and the bike: one more shared program ----------
   Every material without lines of its own gets these (00f_fewer_programs.js hands them out). uPk 0 is truly plain; the others are the rider's gloves, skin and sleeves,
   tyres, the drone, the bike's small screen and the lit arch. */
const PKIND={},plainM=(k,c,r=.8,m=0,o={})=>{const q=M(c,r,m,o);q.userData.pk=PKIND[k];return q};
{const BUMP=`vec3 bumpH(vec3 vp,vec3 n,float h){vec3 a=dFdx(vp),b=dFdy(vp),r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-g);}
float pxOf(vec3 p){return max(length(dFdx(p)),length(dFdy(p)));}`,
 /* vG: x distance to the raised points on the back of the hand (6 mm), y to the seam between cloth and leather (half is on it, above is cloth, 24 mm in all), z how far a finger goes with the brake, w along the wrist (8 cm) */
 GLOVE=`{float px=pxOf(vL),fd=1.-smoothstep(.0003,.0011,px),aw=clamp(px*6.,.002,.05),cuf=1.-smoothstep(.470-aw,.470+aw,vG.w),str=(1.-cuf)*(1.-smoothstep(.706-aw,.706+aw,vG.w)),hnd=(1.-cuf)*(1.-str),sd=(vG.y-.5)*24.,lea=smoothstep(.12+px*600.,-.12-px*600.,sd)*hnd;vec3 p=vL;
 // softshell back: a fine twill; palm and finger sides: grained leather; knitted cuff; webbing strap
 vec2 q=vec2(p.x+p.y*.5,p.z)*1000.;float tw=abs(fract((q.x+q.y)*.62)-.5)*2.,cr=vn(q*1.9);float wv=mix(.5,tw*.65+cr*.35,fd);
 float gr=vn(p.xz*1400.+p.y*900.)*.6+vn(p.xz*3100.-p.y*1700.)*.4;float ath=atan(abs(p.z)-.285,p.y-1.125);float rib=.5+.5*cos(ath*64.);float web=.5+.5*sin(p.x*3600.);
 float nap=fbm(p.xz*70.+p.y*45.);vec3 c=mix(vec3(.056,.038,.025),vec3(.086,.059,.039),mix(.5,wv*.35+gr*.65,fd))*(.80+.40*nap);c=mix(c,vec3(.036,.025,.018)*(.7+.6*gr),lea);c=mix(c,vec3(.018,.019,.021)*(.55+.75*mix(.5,rib,fd)),cuf);c=mix(c,vec3(.040,.042,.045)*(.8+.4*mix(.5,web,fd)),str);
 // The four metacarpals line up with the sewn finger panels. A soft
 // reinforcement over each joint, with a narrow bound edge and vents.
 float z=abs(p.z)-.284;
 float k=floor(z/.023+.025),d=z-.023*(k+.5);
 float h=length(vec2((p.x-.316-.0018*abs(k-.3))/.015,d/.0095));
 float side=(1.-smoothstep(.039,.046,abs(z)))*hnd*smoothstep(1.143,1.155,p.y);
 float aa=max(.05,min(.54,px*52.));
 float pad=(1.-smoothstep(.84-aa,.91+aa,h))*side;
 float edge=(1.-smoothstep(.028,.072+aa,abs(h-.87)))*side;
 c=mix(c,vec3(.041,.028,.018)*(.69+.54*gr+.22*wv),pad);
 c+=vec3(.016,.012,.009)*edge;
 vec2 vents=fract((vec2(p.x,z)+.011)/vec2(.006,.005))-.5;
 float holes=(1.-smoothstep(.06,.24,length(vents)))*pad*fd;
 c*=1.-.65*holes;
 // The leather is paler where the surface stretches, and dark around
 // the piping. The cuff strap carries two strips of reflective yarn.
 float seam=min(abs(sd),vG.x*6.);
 float groove=(1.-smoothstep(.25,1.15+px*180.,seam))*hnd;
 float st=(1.-smoothstep(.34,.52+px*220.,abs(abs(sd)<vG.x*6.?sd-1.1:vG.x*6.)))*smoothstep(.22,.32,fract(p.x*330.+p.y*120.))*hnd*(1.-lea);
 c*=1.-.56*groove;c=mix(c,vec3(.213,.159,.106),st*(.50+.27*fd));
 ${Q.has('plainride')?'':`// Leather wears light over the knuckles. The wrist strap sits
 // proud of the knit, with a narrow soft recess on each side.
 float grip=smoothstep(1.116,1.156,p.y)*hnd;
 float fold=abs(vG.w-.587)-.118;
 float crevice=1.-smoothstep(.003,.024+aw,abs(fold));
 c*=1.-.40*crevice;
 c+=vec3(.020,.014,.009)*grip*smoothstep(.45,.91,nap+.24*pad);
 gH+=.00072*str-.00041*crevice;`}
 float tab=str*(1.-smoothstep(.0012,.0020+px*.45,abs(abs(z+.0018)-.0033)));
 c=mix(c,vec3(.31,.32,.30),tab*.85);
 c*=1.-(.13+.26*nap)*uRideWet;
 gH+=(gr*.00018*hnd+rib*.00047*cuf+web*.00018*str-.00034*holes)*fd+st*.00021-groove*.00040+pad*.00092-edge*.00034;
 gR=mix(.79,.55+.16*gr,lea)-.12*pad-.20*uRideWet;gR=mix(gR,.39,tab);diffuseColor.rgb=c;}`,
 SKIN=`{float s=vG.x*.45,a=(vG.y-.5)*6.28318,px=pxOf(vL),fd=1.-smoothstep(.0003,.0012,px),top_=smoothstep(-.35,.75,cos(a));float mt=fbm(vec2(s*75.,a*2.6)),po=vn(mat2(.8,.6,-.6,.8)*vL.xz*1900.+vL.y*1300.)*.5+vn(mat2(.3,.95,-.95,.3)*vL.xz*3700.-vL.y*2100.)*.5;
 vec3 c=mix(vec3(.295,.150,.085),vec3(.228,.103,.057),top_);c*=.76+.46*mt;c=mix(c,vec3(.36,.15,.095),.38*smoothstep(.45,.8,vn(vec2(s*34.+5.,a*1.4))));c*=1.-.10*fd*po;
 // hairs: thin slanting strokes in staggered cells
 float hr=0.;for(int k=0;k<2;k++){vec2 g=vec2(s*(150.+30.*float(k))+a*1.5,a*21.+float(k)*7.3);vec2 i=floor(g),f=fract(g);float r=h21(i+float(k)*31.);f.y-=.5+(r-.5)*.5+(f.x-.5)*(r-.4)*.9;hr=max(hr,smoothstep(.085,.02,abs(f.y))*smoothstep(0.,.25,f.x)*smoothstep(1.,.55,f.x)*step(.35,r));}c=mix(c,vec3(.050,.028,.018),hr*.26*top_*fd);
 float m1=smoothstep(.0021,.0014,length(vec2(s-.082,(a-.35)*.036)));c=mix(c,vec3(.075,.032,.02),m1*.8);
 // The cuff and the rolled sleeve shelter the skin from the light.
 float wrist=smoothstep(.073,.110,s),sleeve=1.-smoothstep(.170,.216,s);
 c*=.64+.36*wrist*sleeve;
 gH=po*.000041*fd;gR=.61+.12*po-.20*uRideWet;
 ${Q.has('plainride')?'':`// The two extensor ridges follow the sculpture in arm.py. The first
 // has a more visible tributary. Break the mirror symmetry between
 // arms and carry a little colour from the skin under the cuff.
 float lr=sign(vL.z),axis=clamp(s*5.,0.,1.);
 float v1=a-(-.25+.70*axis+.12*sin(s*70.));
 float v2=a-(.35-.40*axis+.12*sin(s*70.+2.));
 float vf=1.-smoothstep(.035,.20+px*9.,min(abs(v1),abs(v2)));
 float patchy=vn(vec2(s*75.+lr*12.,a*1.95+4.));
 c*=.935+.13*patchy;
 c*=1.-vec3(.14,.039,.027)*vf*top_*(.36+.53*patchy)*wrist*sleeve;
 c.r+=.014*(1.-wrist);
 // Small warm and cool marks disappear with the viewing distance.
 float speck=vn(vec2((s+.026*lr)*540.,a*18.));
 c*=1.-.20*smoothstep(.71,.86,speck)*(1.-smoothstep(.0007,.0026,px));
 gR+=.045*(patchy-.5)-.045*vf;`}
 diffuseColor.rgb=c;}`,
 SLEEVE=`{float s=vG.x*.5401,a=vG.y*6.28318,px=pxOf(vL),fd=1.-smoothstep(.0004,.0013,px),cuff=1.-smoothstep(.0300,.0310,s);
 float u=a*.052*620.,w=s*620.;vec2 k=vec2(fract(u)-.5,w);float kn=abs(fract(w+abs(k.x)*1.1)-.5)*2.*smoothstep(.5,.30,abs(k.x));float rib=.5+.5*cos(a*74.);
 vec3 c=vec3(.016,.068,.211)*mix(.80,1.,mix(.6,kn,fd))*mix(.42,1.08,smoothstep(.05,.75,vG.z));c*=.90+.20*vn(vL.xz*46.);c=mix(c,c+vec3(.02),.35*vn(vL.xz*900.+vL.y*700.)*fd);
 c=mix(c,vec3(.016,.017,.020)*(.5+.85*mix(.55,rib,fd)),cuff);float seam=(1.-smoothstep(.0,.0012,abs(s-.0310)));c*=1.-.55*seam;
 // seam down the inside of the arm
 float sl=abs(a-4.35)*.05;c*=1.-.35*(1.-smoothstep(.0003,.0012,sl))*(1.-cuff);
 float thread=(1.-smoothstep(.00025,.00082+px*.46,abs(s-.0340)))*smoothstep(.15,.32,fract(a*83.));
 c=mix(c,vec3(.18,.23,.27),thread*(.24+.41*fd));
 c*=1.-uRideWet*(.21+.16*vn(vL.xy*48.));
 gR=.88-.25*uRideWet;
 gH=thread*.00028+kn*.00016*fd*(1.-cuff)+rib*.0009*cuff*fd-seam*.0010-(1.-smoothstep(0.,.0012,sl))*.0007*(1.-cuff);diffuseColor.rgb=c;}`,
 TYRE=`{
 float v=abs(fract(vMapUv.y+.5)-.5),u=vMapUv.x*120.;
 float px=fwidth(u),fd=1.-smoothstep(.23,.88,px),w=min(.012,.001+.67*fwidth(v));
 // The chevrons meet at a centre strip. Two raised ribs border the silver
 // retroreflective band. At a distance only the average rubber tone remains.
 float tread=1.-smoothstep(.10,.153,v);
 float cut=1.-smoothstep(.04,.12+.21*px,abs(fract(u+v*8.)-.5));
 float slot=1.-smoothstep(.005,.011+w,abs(v-.06));
 float land=1.-min(1.,cut*smoothstep(.006,.028,v)+slot);
 float fleck=vn(vec2(u*6.,v*96.))-.5;
 float tape=smoothstep(.238-w,.238+w,v)*(1.-smoothstep(.271-w,.271+w,v));
 float ridge=1.-smoothstep(.001,.006+w,abs(abs(v-.254)-.028));
 vec3 c=mix(vec3(.014,.015,.016),vec3(.034,.031,.028),tread);
 c*=1.+(.72*fleck-.70*tread*(1.-land))*fd;
 diffuseColor.rgb=mix(c,vec3(.56,.57,.55),tape);
 gR=mix(.84+.09*fleck*fd,.43,tape);
 gH=(tread*land*.00135+.00039*ridge+.00015*fleck)*fd;
}`,
 /* jeans, half a metre from the eye. On the legs vL is metres down the leg, forward, to the side; vG.z how far the knee is bent. Seams inside and outside, cloth heaped behind the bent knee and across the groin,
    rubbed pale over thigh and knee, and a weave as long as a thread is wider than a dot of the picture */
 LAP_=`{bool lg=vG.x>.25;vec3 p=lg?vL:vL*vec3(.115,.075,.168);float an=lg?atan(p.z,p.y):p.z*9.,t=an*.072,s=p.x,px=pxOf(p),fd=1.-smoothstep(.0005,.0016,px),bd=lg?vG.z:.6,fr_=lg?max(cos(an),0.):.6;
 float n1=vn(vec2(s*14.,an*1.6+3.)),kn=exp(-pow((s-.40)/.085,2.)),gn=exp(-pow((s-.03)/.075,2.));
 // folds: heights in metres. Across the back and the sides of the knee, a few long pulls from the knee up the thigh, short ones in the groin
 float w1=vn(vec2(s*34.+sin(an)*2.2*(s<.40?1.:-1.)+n1*2.2,an*1.3)),w2=vn(vec2(s*11.+n1*2.,an*4.2+s*9.)),w3=vn(vec2(s*52.-abs(an)*2.6+n1*2.,an*1.1+7.));
 w1=.5-.5*cos(6.283*w1);w2=.5-.5*cos(6.283*w2);w3=.5-.5*cos(6.283*w3);float back=mix(1.,.16,smoothstep(-.1,.75,cos(an))),H_=w1*w1*.0075*kn*back*(.35+.65*bd)+w2*w2*.0022*(1.-.7*kn)*(lg?.55+.45*back:1.)+w3*w3*.0046*gn;
 // washed: pale where it is stretched and rubbed, blue in the hollows
 float ws=fr_*(.42*smoothstep(.02,.14,s)*smoothstep(.56,.30,s)+.40*exp(-pow((s-.405)/.05,2.)))+.16*(n1-.5)+.10*vn(vec2(s*70.,an*9.))+clamp(H_*70.-.12,0.,.34);
 float warp=vn(vec2(t*1150.,s*46.)),weft=vn(vec2(t*70.,s*1150.)),tw=.5+.5*sin((s*1.+t*1.6)*2600.);float yarn=mix(.5,warp*.45+weft*.20+tw*.35,fd);
 vec3 c=mix(vec3(.0165,.0225,.0300),vec3(.090,.111,.124),clamp(ws*.85+(yarn-.5)*.42,0.,1.));c*=.80+.40*yarn;
 if(lg){float sg=vG.x>.75?1.:-1.,ds=(abs(an)-1.5708)*.072,in_=step(p.z*sg,0.),rd=1.-smoothstep(.0052,.0068,abs(ds)),tw_=max(.00042,px*.75),ln_=(1.-smoothstep(tw_*.45,tw_,abs(abs(ds)-.0032)))*in_*(.00042/tw_),st=ln_*smoothstep(.25,.35,fract(s*290.));
  float rope=vn(vec2(s*190.,ds*300.));c=mix(c,c*(.72+.75*rope),rd*.8);c*=1.-.45*(1.-smoothstep(.0,.0011+px,abs(abs(ds)-.0060)));c=mix(c,vec3(.34,.215,.085),st*mix(.45,.9,fd));H_+=rd*(.0011+.0005*rope)-ln_*.0004;
  float hm=smoothstep(.808,.810,s);c*=1.-.35*(1.-smoothstep(0.,.0012+px,abs(s-.809)));H_+=hm*.0010;}
 gH=H_+yarn*.00016*fd;gR=.90;diffuseColor.rgb=c;}`,
 DRONE=`{float cop=0.,k=vG.x,px=pxOf(vL),fd=1.-smoothstep(.0003,.0014,px),can=smoothstep(.40,.46,k)*(1.-smoothstep(.54,.60,k)),eye=smoothstep(.66,.71,k)*(1.-smoothstep(.79,.84,k)),dk=smoothstep(.90,.97,k),ln=smoothstep(.12,.22,k)*(1.-smoothstep(.28,.36,k)),ao=mix(.30,1.,vG.w);
 float sp=vn(vL.xz*2100.+vL.y*1300.);vec3 c=vec3(.150,.156,.160)*(.88+.24*mix(.5,sp,fd));float bat=step(abs(vL.x),.0330)*step(.010,vL.y)*step(-.0085,vL.z)*(1.-vG.z);c=mix(c,vec3(.098,.103,.107)*(.88+.24*mix(.5,sp,fd)),bat);c=mix(c,vec3(.052,.054,.057),vG.y);{// arms: woven carbon under a satin lacquer, with a moulded wire channel
 vec2 w=vec2(abs(vL.x),vL.z)*1000.;vec2 wa=vec2(w.x*.62+w.y*.78,w.x*.78-w.y*.62)*.62;vec2 wf=fract(wa*.5);float up_=step(.5,fract((floor(wa.x)+floor(wa.y))*.5));float th=mix(abs(fract(wa.x)-.5),abs(fract(wa.y)-.5),up_)*2.;vec3 cb=mix(vec3(.018,.019,.021),vec3(.050,.053,.057),up_*.75+.25*(1.-th));c=mix(c,mix(vec3(.030,.032,.035),cb,fd),vG.z*(1.-can)*(1.-vG.y));}c=mix(c,vec3(.03),ln*.8);
 // printed lettering on the battery deck
 vec2 q=vec2(vL.x,vL.z-.070)*1000.;float pr=0.;if(vL.y>.02&&bat>.5){float r=length(q-vec2(0.,-26.));pr=max(pr,smoothstep(.45,.15,abs(r-5.6)));pr=max(pr,smoothstep(.45,.15,abs(length(q-vec2(0.,-23.))-9.))*step(q.y,-23.));vec2 t=vec2(q.x+12.,q.y+6.);float cl=floor(t.x/2.4),f=fract(t.x/2.4);if(t.y>0.&&t.y<2.6&&cl>=0.&&cl<10.)pr=max(pr,step(.18,f)*step(f,.78)*step(.32,h21(vec2(cl*3.1,floor(t.y/.52)*1.7))));}c=mix(c,vec3(.42),pr*.7*fd);
 {// motor bell: machined rim, slots, and the copper windings showing between them
 bool fr_=vL.z<0.;vec3 mc=fr_?vec3(.205,.012,-.150):vec3(.185,-.012,.175);vec2 mq=vec2(abs(vL.x)-mc.x,vL.z-mc.z);float hy=vL.y-mc.y,an=atan(mq.y,mq.x),rr=length(mq);float slot=smoothstep(.30,.38,abs(fract(an*1.9099)-.5))*smoothstep(.0010,.0022,hy)*smoothstep(.0125,.0112,hy)*step(.0125,rr);float top_=step(.0195,hy);float tw_=.5+.5*sin((hy*1000.+an*3.)*7.);vec3 al=vec3(.34,.35,.36)*(.85+.3*vn(vec2(rr*9000.,an*2.)));al=mix(al,vec3(.55),smoothstep(.0009,.0003,abs(rr-.0158))*top_);float hole=top_*smoothstep(.0021,.0016,length(vec2(rr-.0112,(fract(an*.9549+.25)-.5)*6.2832/6.*.0112)));al*=1.-.92*hole;vec3 cu=vec3(.40,.135,.040)*(.45+.75*tw_);c=mix(c,mix(al,cu,slot),can);cop=slot*can;}c=mix(c,vec3(.012,.013,.016),eye);c=mix(c,vec3(.016),dk);c*=ao;diffuseColor.rgb=c;gR=mix(.56+.12*sp,.28,can);gR=mix(gR,.05,eye);gR=mix(gR,.38,vG.z*(1.-can));gR=mix(gR,.42,cop);gM=can*mix(.92,.6,cop);gH=sp*.00005*fd*(1.-can)*(1.-eye);
 // battery gauge, and a navigation lamp under each arm: red ahead, green behind
 gE=vec3(0.);float zt=step(.098,vL.z);for(int i=0;i<4;i++){float x=-.0072+float(i)*.0048;gE+=zt*vec3(1.,1.,.96)*smoothstep(.0013,.0006,length(vL.xy-vec2(x,.0225)))*(i==3?.05:2.2);}
 vec2 a=abs(vL.xz);bool fr=vL.z<0.;vec3 L=fr?vec3(.205,.012,.150):vec3(.185,-.012,.175);float lamp=smoothstep(.0030,.0010,abs(vL.y-(L.y-.0125)))*step(length(a-L.xz),.0245)*step(.0166,length(a-L.xz));float bl=fr?1.:.12+.88*step(.86,fract(uTime*.9));gE+=lamp*(fr?vec3(2.6,.10,.05):vec3(.10,2.8,.42))*bl;}`;
 ['glove','skin','sleeve','tyre','lap','drone','screen'].forEach((k,i)=>PKIND[k]=i+1);const on=(k,s)=>`if(uPk==${PKIND[k]}){${s}}\n`,near=s=>'#ifndef USE_INSTANCING\n'+s+'#endif\n',noise=LMG.slice(LMG.indexOf('float h21'),LMG.indexOf('float vn('))+VNOWN+'\n';if(!/float fbm/.test(noise))console.error('noise not found');
 PLAIN.u.uRideWet=U.uWet;
 PLAIN.u.uBr.value=new THREE.Vector2();
 PLAIN.u.uReach={value:Array.from({length:4},()=>new THREE.Matrix4())};
 // Bend at the wrist in the flexible knit of the glove. Its edge and
 // the forearm have precisely the same transform. The fingers stay on
 // the grips. At the other end of the sleeve the shoulder stays back.
 // The knit rests along its local wrist axis. Use the positions,
 // which have 0.05 mm precision, for the bend. The quantised fabric
 // pattern alone is too coarse on the small triangles at the join.
 const reach=`if(uPk==${PKIND.glove}&&aG.w<.96){
  mat4 bone=uReach[position.z<0.?0:2];
  vec3 axis=vec3(.9360,.3333,position.z<0. ? .1135 : -.1135);
  vec3 along=position-vec3(.150,1.110,position.z<0.?-.299:.299);
  float x=clamp((dot(axis,along)-.002)/.070,0.,1.),t=x*x*(3.-2.*x);
  vec3 q=(bone*vec4(position,1.)).xyz;
  transformed=mix(q,position,t);
  // The cloth also stretches across the bend. Transform its normal
  // by the cofactor of the derivative, including the weight gradient.
  mat3 J=mat3(bone)*(1.-t)+mat3(t)+outerProduct(position-q,axis*(85.714*x*(1.-x)));
  vec3 n=cross(J[1],J[2])*normal.x+cross(J[2],J[0])*normal.y+cross(J[0],J[1])*normal.z;
  vNormal=normalize(normalMatrix*n);
 }else if((uPk==${PKIND.skin}||uPk==${PKIND.sleeve})&&aG.w>.001){
  int k=position.z<0.?0:2;
  float t=uPk==${PKIND.skin}?0.:max(0.,aG.w*2.-1.);
  mat4 bone=uReach[k]*(1.-t)+uReach[k+1]*t;
  transformed=(bone*vec4(position,1.)).xyz;
  vNormal=normalize(normalMatrix*mat3(bone)*normal);
 }`;
 const head='uniform int uPk;varying vec3 vL;varying vec4 vG;\n',
  VH=head+near('attribute vec4 aG;uniform mat4 uReach[4];uniform vec2 uBr;uniform vec3 uLg[6];\n'),VB='#include <begin_vertex>\nvL=position;vG=vec4(0.);\n'+near('vG=aG;'+reach+/* a leg in its trousers: position is metres down from the hip, forward of the bone, to the side. uLg: hip, knee and ankle, left and right. The bone runs round the knee in a curve, not a corner */on('lap',`if(aG.x>.25){int li=aG.x>.75?3:0;vec3 H=uLg[li],K=uLg[li+1],T_=normalize(K-H),S_=normalize(uLg[li+2]-K);float u=position.x-length(K-H),w=.095,cb=dot(T_,S_),bd=clamp((1.-cb)*.75,0.,1.);vec3 c=u<0.?K+T_*u:K+S_*u,ax=u<0.?T_:S_;if(abs(u)<w){float t=(u+w)/(2.*w);c=mix(mix(K-T_*w,K,t),mix(K,K+S_*w,t),t);ax=normalize(mix(T_,S_,t));}vec3 F_=normalize(cross(vec3(0.,0.,1.),ax)),Z_=cross(ax,F_);float g=exp(-u*u*140.)*bd,a_=position.y*(1.+g*(position.y>0.?.20:-.42));transformed=c+F_*(a_+g*.020)+Z_*position.z*(1.+.05*g);vG.z=bd;vNormal=normalize(normalMatrix*(ax*normal.x+F_*normal.y+Z_*normal.z));}`)+on('glove','/* the index finger goes with the blade it pulls: 8 mm, its middle joint rising a little */float f=(position.z<0.?uBr.x:uBr.y)*aG.z;transformed.x-=.0080*f;transformed.y+=.012*f*(1.-aG.z);')),
  FH=head+'uniform float uTime,uNight,uRideWet;\n'+(LITE?near('uniform vec4 uDl;\n'):'')+noise+BUMP+'\n',
  common='#include <color_fragment>\nfloat gH=0.,gR=roughness,gM=metalness;vec3 gE=vec3(0.);\n'+on('tyre',TYRE),
  R={color_fragment:common+on('glove',GLOVE)+on('skin',SKIN)+on('sleeve',SLEEVE)+on('lap',LAP_)+on('drone',DRONE),
   roughnessmap_fragment:'#include <roughnessmap_fragment>\nif(uPk>0)roughnessFactor=gR;',metalnessmap_fragment:'#include <metalnessmap_fragment>\nif(uPk>0)metalnessFactor=gM;',
   normal_fragment_maps:'#include <normal_fragment_maps>\n'+`if(uPk>0&&uPk<5||uPk==${PKIND.lap}||uPk==${PKIND.drone})normal=bumpH(-vViewPosition,normal,gH);\n`,
   lights_physical_fragment:'#include <lights_physical_fragment>\n'+on('screen','material.specularColor*=.45;material.specularF90=.45;'),
   ...(LITE?{lights_fragment_end:'#include <lights_fragment_end>\n'+near(`if(uDl.w>0.){IncidentLight dq;vec3 dl=(viewMatrix*vec4(uDl.xyz,1.)).xyz+vViewPosition;float dd=length(dl);dq.direction=dl/dd;dq.color=vec3(${new C(0xdfeaff).toArray().map(v=>v.toFixed(4))})*uDl.w*getDistanceAttenuation(dd,1.6,1.4);dq.visible=true;RE_Direct(dq,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}\n`)}:{}),
   emissivemap_fragment:'#include <emissivemap_fragment>\n'+on('drone','totalEmissiveRadiance+=gE*mix(1.,2.4,uNight);')};
 // Of the close-up finishes, only the tyres also occur on instanced
 // geometry (the bike stands). Skip the rest when compiling that program.
 const far={color_fragment:common,roughnessmap_fragment:R.roughnessmap_fragment,metalnessmap_fragment:R.metalnessmap_fragment,
  normal_fragment_maps:'#include <normal_fragment_maps>\n'+on('tyre','normal=bumpH(-vViewPosition,normal,gH);')};
 PLAIN.f=function(s){Object.assign(s.uniforms,{uTime:U.uTime,uNight:U.uNight},PLAIN.u,{uPk:{value:this.userData.pk||0},uVc:{value:this._vc?1:0}});
  // The same program also shades plain materials around town. Upload the
  // four arm matrices only for the materials which actually use them.
  if(this.userData.pk!==PKIND.skin&&this.userData.pk!==PKIND.sleeve&&this.userData.pk!==PKIND.glove)s.uniforms.uReach={value:PLAIN.u.uReach.value,needsUpdate:false};
  const rep=s.instancing?far:R;
  s.vertexShader='uniform float uVc;\n'+VH+s.vertexShader.replace('#include <begin_vertex>',VB).replace('#include <color_vertex>',THREE.ShaderChunk.color_vertex.replace('vColor *= color;','if(uVc>.5)vColor*=color;'));s.fragmentShader=FH+s.fragmentShader;for(const k in rep)s.fragmentShader=s.fragmentShader.replace(`#include <${k}>`,rep[k])}}
/* cards, sheets and small things with a picture that has holes: also one program. kv says which: 0 street furniture and stalls (12b), 1 what is painted on walls and stands on them as letters (09f), 2 the fence along the railway (15d).
   A shape for these needs position, normal, uv, color, and aM: roughness, metal, glow, how far it sways */
const cardM=(kv,map,hole,o={})=>{const m=M(0xffffff,1,0,{vertexColors:true,side:2,map,alphaTest:hole,...o});m.userData.k='card';m.userData.u={uKv:{value:kv}};return patch(m,'attribute vec4 aM;varying vec4 vM;varying vec3 vW;uniform float uTime;','vM=aM;if(aM.w>0.){float sw=sin(uTime*2.1+position.x*1.7+position.z*1.3)+.5*sin(uTime*4.7+position.y*3.);transformed.x+=sw*aM.w*.6;transformed.z+=cos(uTime*1.7+position.x*2.)*aM.w*.5;}vW=transformed;'+/* a picture lies millimetres before its board. Far away the depth cannot tell them apart and they took turns: so it comes towards the eye, along the line of sight, by a few of those steps (11 cm at 240 m, nothing near by, never more than 12). aM.w below nothing: it stays, for something thin stands close before it */'if(uv.x>.0034&&aM.w>-.5){vec3 e=cameraPosition-transformed;float l=length(e);transformed+=e*min(l*2e-6,.12/l);}','varying vec4 vM;varying vec3 vW;uniform float uKv;'+LMG,{
  // Plain metal and concrete have a single, constant white UV at x=6/2048.
  // Sampling with a zero-area anisotropic footprint can yield NaNs on
  // llvmpipe. Skip that read. Printed faces start at x=8/2048 or greater.
  'map_fragment':`#ifdef USE_MAP
   if(uKv>.5||vMapUv.x>.0034){
    #include <map_fragment>
   }
   #endif`,
  'color_fragment':`#include <color_fragment>
  float gvis=1.,gm=.45,kn=0.;vec3 kw=vec3(0.),tilt=vec3(0.);if(uKv>1.5)diffuseColor.rgb*=.7+.5*fbm(vW.xz*.7+vW.y);else if(uKv>.5){kw=normalize((vec4(vNormal,0.)*viewMatrix).xyz);gvis=wallVis(vW+kw,kw);diffuseColor.rgb*=1.-.18*uWet;}else{
  float kd=length(cameraPosition-vW),kn_=clamp(1.25-kd*.03,0.,1.);kn=kn_;gm=fbm(vec2(vW.x+vW.z*.31,vW.z*.95-vW.x*.2)*1.3+vec2(vW.y*.9,vW.y*1.7));diffuseColor.rgb*=1.-.13*smoothstep(.45,.8,gm)*(1.-vM.z)*smoothstep(.15,.5,vM.x);if(kn>0.)diffuseColor.rgb*=1.+(vn(vW.xz*61.+vW.y*83.)-.5)*.14*kn*(1.-vM.z);gvis=skyAt(vW,.35);
   // The exposed aggregate on the two lines of barriers is 1–4 mm
   // across. Here vM.w stores minus two less the foot of the block.
   if(vM.w< -1.5&&kd<24.){
    vec3 N=normalize((vec4(vNormal,0.)*viewMatrix).xyz);
    vec3 T=abs(N.x)>.80?vec3(0.,0.,1.):vec3(1.,0.,0.);
    vec3 B=abs(N.y)>.80?vec3(0.,0.,1.):vec3(0.,1.,0.);
    vec2 uv=vec2(dot(vW,T),dot(vW,B));
    float h=vW.y+vM.w+2.,fac=1.-smoothstep(14.,24.,kd);
    // A skewed grain, in a plane independent of the casting mould.
    // Keep each chip within its own cell even at the eased corners.
    vec2 p=mat2(124.,46.,-46.,124.)*uv;
    float px=max(.01,max(length(dFdx(p)),length(dFdy(p))));
    vec3 st=textureLod(tA,vec3(uv*.58,${LY.conc}.),max(0.,log2(px*3.))).rgb;
    float s=dot(st,vec3(.30,.55,.15));
    float base=1.+.82*(clamp(s,.2,.8)-.5);
    gm=mix(gm,s,.5);
    if(px<1.15){
     vec2 id=floor(p);float a=h21(id),b=h21(id+11.3);
     vec2 d=fract(p)-.5+(vec2(a,b)-.5)*.31;
     d.y*=.91+.40*fract(b*7.);
     float r=.066+.181*fract(a*11.+b*3.);
     float chip=(1.-smoothstep(r-.46*px,r+.54*px,length(d)))*(1.-smoothstep(.40,.94,px));
     float stone=fract(b*19.+a*7.);
     base*=1.+chip*(stone<.58?-.46+.425*stone:.51*stone);
     vec2 grain=mat2(.938,-.348,.348,.938)*d;
     tilt=(T*grain.x+B*grain.y)*chip*.33;
    }
    base*=1.-.32*exp(-max(h,0.)*8.)-.19*smoothstep(.51,.80,gm);
    diffuseColor.rgb*=mix(1.,base*(1.-uWet*.17),fac);
   }
  }`,
  'normal_fragment_maps':`#include <normal_fragment_maps>
  if(uKv<.5&&vM.w< -1.5)normal=normalize(normal+mat3(viewMatrix)*tilt);`,
  'roughnessmap_fragment':'float roughnessFactor=mix(vM.x,vM.x*.55,uWet*(1.-vM.y));roughnessFactor=uKv>.5?vM.x:clamp(roughnessFactor+(gm-.45)*.18*kn,.06,1.);','metalnessmap_fragment':'float metalnessFactor=vM.y;',
  'aomap_fragment':'if(uKv<1.5){'+VIS+'}if(uKv<.5&&uWet>.01){float up=(vec4(normal,0.)*viewMatrix).y;up*=up;reflectedLight.indirectSpecular*=1.-.85*uWet*smoothstep(.8,.97,up);}','emissivemap_fragment':/* metal lying in the paving takes less lamp light when wet, as the paving round it does */'float lk=.5;if(uKv<.5&&uWet>.01&&vM.y>.5){float up=(vec4(normal,0.)*viewMatrix).y;lk*=1.-.66*uWet*step(.8,up*up);}if(uKv<1.5)totalEmissiveRadiance+=diffuseColor.rgb*(uKv>.5?uNight*(lampAt(vW.xz+kw.xz*2.)*.5+vM.z*1.4):vM.z*(.18+uNight*1.5)+lampAt(vW.xz)*uNight*lk);'})};
const cardOn=(g,r,mt=0,glow=null)=>{const n=g.attributes.position.count,a=new Float32Array(n*4),c=new Float32Array(n*3).fill(1);for(let i=0;i<n;i++){a[i*4]=r;a[i*4+1]=mt;a[i*4+2]=glow?glow[i]:0}g.setAttribute('color',new THREE.BufferAttribute(c,3));g.setAttribute('aM',new THREE.BufferAttribute(a,4));return g};
