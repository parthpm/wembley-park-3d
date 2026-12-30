/* ---------- Olympic Way furniture ---------- */
/* a drawn sheet goes to the card at once and its canvas is let go; phones get it at half the size. Only for sheets nobody draws on or reads again */
const sent=(t,k=.5)=>{if(PIC.take(t,k))return t;let c=t.image;if(LITE&&k<1&&c.width*c.height>4e5){const[d,g]=canv(c.width*k|0,c.height*k|0);g.imageSmoothingQuality='high';g.drawImage(c,0,0,d.width,d.height);c.width=c.height=0;t.image=c=d}if(LEAN.keep)return t;const o={width:c.width,height:c.height,depth:1};renderer.initTexture(t);LEAN.mb+=o.width*o.height*4e-6;c.width=c.height=0;t.source.data=o;return t},sheetS=(...a)=>sent(sheet_(...a),1);
/* the columns along the Boulevard by the Outlet: [metres along, [x, n, side] twice] */const BLVM=[96.5,83.8,71.1,58.4,45.7,33,20.3].map(s=>[s,[5.4,-5.6].map(d=>[-281.97+.606*s+.795*d,6+.795*s-.606*d,Math.sign(d)])]);BLVM.on=(x,n)=>{const a=x+281.97,b=n-6,s=.606*a+.795*b;return s>0&&s<108&&Math.abs(.795*a-.606*b)<9};
// The short side of the anti-vehicle blocks faces the Steps. The middle row
// of removable posts has four flared shoes between two flush posts (Olympic Steps,
// London Travel Geek). In the other line the coloured signs take their place.
// Shaft to pair-spacing ratios in "2023 Challenge Cup Final Wembley Stadium
// from Olympic Way 02" and Wembley Park’s Euros photo are 19:867 and
// 15:688. With 16.8 m spacing these suggest a diameter around 37 cm.
const MAST_R=.185,HVM=[],MASTS=[],ZONE_SIGNS=[[6.12,0],[-4.75,1],[-15.85,2],[-27.4,3]];
for(const [n,xs]of [[280.2,[-31.5,-29,-14.77,-3.67,5.04,18.4]],[297,[-31.5,-24.5,-15.45,-5.09,3.7,13.5,18.4]]])for(const x of xs)HVM.push([x,n]);
{// banner artwork. Ordinary days: BOXPARK's pair and Quintain Living. Match days: the 2026 Emirates FA Cup Final artwork
 const cupB=(sd,wh)=>(g,w,h)=>{pour(g,0,0,w,h,sd,wh);const G=LG_(g,0,h*.30,0,h*.72,['rgba(90,10,17,0)','rgba(90,10,17,.92)','rgba(90,10,17,.92)','rgba(90,10,17,0)']);g.fillStyle=G;g.fillRect(0,h*.30,w,h*.42);LOGO.facup(g,w/2,h*.51,w*1.02,true)};
 /* Quintain Living as it hangs there (p000 April 2024, p009 October 2025): the wording high up, the name low with its knot over the last letter and LIVING set to the right under it */
 const mar=L=>(g,w,h)=>{g.fillStyle='#711b29';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font=`800 100px ${LF}`;const px=Math.min(h*.062,84*w/Math.max(...L.map(t=>g.measureText(t).width)));L.forEach((t,i)=>LOGO.txt(g,t,w*.07,h*.135+px*(.5+i*.93),px,800,'left',-1));
  const sp=(t,x1,y,px,wt,al,wd)=>{g.font=`${wt} ${px}px ${LF}`;const k=wd/g.measureText(t).width;g.save();g.translate(x1,y);g.scale(k,1);LOGO.txt(g,t,0,0,px,wt,al);g.restore()};sp('QUINTAIN',w*.09,h*.924,w*.098,800,'left',w*.71);sp('LIVING',w*.80,h*.9525,w*.098,500,'right',w*.39);
  g.strokeStyle='#fff';g.lineWidth=w*.0095;for(let i=0;i<3;i++){g.save();g.translate(w*.866,h*.909);g.rotate(Math.PI/2+i*2.094);g.beginPath();g.ellipse(w*.030,0,w*.031,w*.0175,0,0,7);g.stroke();g.restore()}};
 /* BOXPARK's own pair, white and black in turn, on the southern half (p016 November 2025, also April 2024 and July 2026) */
 const bxp=(ink,pap,T,un)=>(g,w,h)=>{g.fillStyle=pap;g.fillRect(0,0,w,h);const F_='"DIN Condensed","Avenir Next Condensed","Arial Narrow",Arial',ln=(t,y,px,wd)=>{g.font=`800 ${px}px ${F_}`;g.textAlign='left';g.textBaseline='middle';g.save();g.translate(w*.09,y);g.scale(wd/g.measureText(t).width,1);g.fillText(t,0,0);g.restore()};
  g.fillStyle=ink;ln('BOXPARK',h*.040,w*.20,w*.70);ln('WEMBLEY',h*.078,w*.20,w*.70);g.fillRect(w*.09,h*.112,w*.24,w*.012);T.forEach(([t,k],i)=>{const y=h*(.262+i*.0375);ln(t,y,w*.175,w*k);if(un)g.fillRect(w*.09,y+w*.082,w*k,w*.018)});
  const Y=h*.585,P=(...p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i]*w,Y+p[i+1]*w);g.fill()};P(0,0,1,.91,1,1.25,0,.36);P(.49,.28,.69,.28,1,.52,1,.69);P(.82,.28,1,.28,1,.42);P(0,.78,.12,.78,.49,1.14,1,1.56,1,1.77,.0,1.77,0,1.70,.47,1.27,0,.86);P(0,.98,.33,1.27,0,1.56,0,1.40,.14,1.27,0,1.14);
  g.fillStyle=pap;P(.49,.60,.62,.78,.36,.78);P(.49,.94,.49,.78,.34,.78);P(.48,1.45,.80,1.77,.18,1.77);g.fillStyle=ink;P(.49,.62,.49,.78,.62,.78);P(.49,1.61,.49,1.77,.34,1.77)};
 const sh=sheetS(288,1139,9,1,[mar(['YOU','COULD','IF YOU','LIVED','HERE.']),mar(['RENT A','BRAND','NEW','HOME.']),mar(['WITH','GYMS','& WFH','SPACES.']),mar(['STUDIO','1, 2, 3','OR 4','BED','STYLISH','HOMES.']),mar(['LOVE','WHERE','YOU','RENT.']),bxp('#17181a','#e9e7e1',[['STREET',.50],['FOOD,',.40],['BARS &',.52],['EVENTS',.52]]),bxp('#f1efe9','#17181a',[['EAT.',.27],['DRINK.',.46],['PLAY.',.36]],1),cupB(11,.62),cupB(17,.40)]);
 bannerMats=[0].map(()=>{const m=new THREE.MeshStandardMaterial({map:sh,roughness:.72,side:2,emissive:0xffffff,emissiveMap:sh,emissiveIntensity:0});m.customProgramCacheKey=()=>'banner6';m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=`
   attribute vec2 aB;
   varying vec2 vB2;
   uniform float uTime;
   uniform vec3 uBreeze;
   varying float vFo;
  `+s.vertexShader.replace('#include <beginnormal_vertex>',`
   #include <beginnormal_vertex>
   vB2=aB;
   // The crossbars hold both hems. Wind passes the line of masts
   // with the same direction, phase and strength as the planes below.
   vec2 root=instanceMatrix[3].xz,axis=uBreeze.xy;
   float across=dot(root,vec2(-axis.y,axis.x)),ahead=dot(root,axis);
   float gust=.58+.35*sin(uTime*.31-ahead*.058+across*.017)+.21*sin(uTime*.83-ahead*.139);
   float blow=uBreeze.z*gust;
   float t=uTime*(1.32+.62*uBreeze.z)-ahead*.38+across*.37;
   float x=position.x,y=position.y;
   float loose=max(0.,1.-y*y/12.25);
   float slope=1.95*axis.x;
   float q=t+.63*y+slope*x,crease=2.3*t+axis.x*6.6*x-.77*y;
   float gather=4.3*x+sin(root.x*.72+root.y*.43)+.62*y;
   float g=.012*sin(gather)+blow*(.073*sin(q)+.018*sin(crease)-.115*axis.y);
   float dx1=.0516*cos(gather)+blow*(.073*slope*cos(q)+.1188*axis.x*cos(crease));
   float dy1=.00744*cos(gather)+blow*(.04599*cos(q)-.01386*cos(crease));
   // The normal follows the analytic slope of the moving fabric.
   objectNormal=normalize(vec3(-dx1*loose,y*g/6.125-dy1*loose,1.));
   vFo=loose*(.46*cos(gather)+.28*blow*cos(crease));
  `).replace('#include <begin_vertex>',`
   #include <begin_vertex>
   transformed.z+=loose*g;`);
  s.fragmentShader='varying vec2 vB2;varying float vFo;uniform float uMatch,uNight;uniform vec3 uSunC,uSunD;\n'+s.fragmentShader.replace('#include <map_fragment>',`vec2 bu=vec2(gl_FrontFacing?vMapUv.x:1.-vMapUv.x,vMapUv.y);vec2 b1=vec2((clamp(bu.x,.006,.994)+floor(mix(vB2.x,vB2.y,step(.5,uMatch))+.5))/9.,bu.y);diffuseColor*=texture2D(map,b1,-.52);
   float dx=min(bu.x,1.-bu.x),dy=min(bu.y,1.-bu.y);
   float seam=(1.-smoothstep(.018,.028,dx))*smoothstep(.010,.014,dx)+1.-smoothstep(.007,.014,dy);
   float weave=sin(bu.x*772.)*sin(bu.y*3216.)*(1.-smoothstep(.001,.004,fwidth(bu.x)));
   diffuseColor.rgb*=(1.-.20*seam)*(1.+vFo*.112+.049*weave)*(.966+.035*sin(bu.x*11.+sin(bu.y*5.)*2.));
   diffuseColor.rgb*=mix(.68,1.,smoothstep(.0,.064,dy));
   `).replace('#include <emissivemap_fragment>','/* at night the lamps on the arm wash the cloth from above (p016); a low sun shines through it */totalEmissiveRadiance*=diffuseColor.rgb*(.07+2.45*bu.y*bu.y)/(1.+1.5*dot(diffuseColor.rgb,vec3(.3,.6,.1)))/* pale cloth must not burn out: the words are to be read */*vec3(1.20,.91,.46)+emissive*vec3(1.,.80,.46)*.05*pow(bu.y,7.);totalEmissiveRadiance+=diffuseColor.rgb*uSunC*mix(.085,.035,smoothstep(.25,.60,uSunD.y))*(1.-uNight);')};return m});const bg=new THREE.PlaneGeometry(1.8,7,6,14);const heads=[],dim=[],o=new THREE.Object3D(),BL=[];
 /* masts: 13.5 m high, 16.8 m from one of a pair to the other, arm 4.6 m, cloth 7.0 x 1.8 m with its lower edge at 5.3 m. Measured as proportions in four photographs (1a 2a 3b 7b: pair apart 1.24, cloth .52, arm .35 of the mast), which agree with the
    lighting designers' published 13.5 m, with the council's size of the screen on the bridge and with the 17 to 18 m between the walls at the station end. They stand on the walkway side of the trees, midway between trunks, so the row of banners reads clear down the street */
 const MH=13.5,HALF=8.4,ARM=12.75;
 /* Seventeen banner pairs and a pair of screen pylons at the crossing, 24.6 m from one to the next, the first at n 721 by the bridge: seven photographs placed through surveyed buildings alone, without a mast, then 58 sightings of masts read in them. Their middle keeps 1.4 m west of the mapped line,
    from the bridge to the ramp half way between the walls (survey). The one at the cafe's south end hides the corner of its roof in 1a */
 for(let i=0;i<17;i++)for(const s of[-1,1]){const n=721-24.6*i,x=([-22.4,-21.7,-21.79,-21.2][i]||owX(n)-1.4)+s*(i===2?7.81:HALF),y=hT(x,n);PLOB.push([x,n,MAST_R]);MASTS.push([x,n,y,s]);tube(v(x-s*4.6,y+ARM,n),v(x,y+ARM,n),.10);
  // Fourteen identical brackets. The seven live lenses sit below their
  // dark housings. In the Challenge Cup view, the bank spans 125 of the
  // 227 pixels of the arm, with 8–9 pixels between successive centres.
  for(let j=0;j<14;j++){
   const u=x-s*(4.435-j*.17);
   dim.push([u,y+ARM,n]);
   if(!(j&1))heads.push([u,y+ARM-.26,n,.36,.42])
  }
  // from the bridge Quintain Living, in the order photographed; from Fulton Road on BOXPARK's two in turn, the white one first on the east side (2a)
  BL.push([x-s*1.24,y+8.8,n,i>7?5+(i+(s<0))%2:[4,0,1,2,0,3,1,4][i],7+((i+(s>0))&1)]);for(const h of[5.27,12.34])tube(v(x-s*.1,y+h,n),v(x-s*2.2,y+h,n),.05)}
 {const g=bg.clone(),a=new Float32Array(BL.length*2),m=new THREE.InstancedMesh(g,bannerMats[0],BL.length);BL.forEach((b,i)=>{a[i*2]=b[3];a[i*2+1]=b[4];o.position.copy(v(b[0],b[1],b[2]));o.rotation.set(0,Math.PI,0);o.updateMatrix();m.setMatrixAt(i,o.matrix)});g.setAttribute('aB',new THREE.InstancedBufferAttribute(a,2));m.castShadow=true;m.frustumCulled=false;scene.add(m)}
 /* the pools these lamps throw, painted into the shared lamp map right under their arms: a soft core, no carpet of light: in photograph 2a the paving under the lamps is hardly paler than between them */
 {const L=U.uLight.value,im=L.image,g=im.getContext('2d'),k=im.width/GW;g.save();g.globalCompositeOperation='lighter';for(const[x,n,,s,R]of[...MASTS,...BLVM.map(([,[a,b]])=>[(a[0]+b[0])/2,(a[1]+b[1])/2,0,0,9])]){const X=(x-s*3.2-TR.x0)*k,Y=(TR.n0-n)*k,r=(R||22)*k,G=g.createRadialGradient(X,Y,0,X,Y,r);for(const[q,a]of[[0,.46],[.12,.40],[.28,.27],[.45,.18],[.61,.12],[.82,.03],[1,0]])G.addColorStop(q,`rgba(242,232,212,${a})`);g.fillStyle=G;g.fillRect(X-r,Y-r,2*r,2*r)}for(const[x,n,h]of STAIRM){/* small and steep: round spots */const X=(x-TR.x0)*k,Y=(TR.n0-n-1.6)*k,r=(h>14?11:5)*k,G=g.createRadialGradient(X,Y,0,X,Y,r);for(const[q,a]of h>14?/* The five on the stair aim up the flights. Less spill behind them on the approach. */n===266.6?[[0,.25],[.20,.19],[.36,.12],[.60,.055],[1,0]]:[[0,.86],[.20,.74],[.36,.42],[.60,.15],[1,0]]:[[0,.70],[.42,.62],[.66,.20],[1,0]])G.addColorStop(q,`rgba(${h>14?'244,226,196':'222,230,244'},${a})`);g.fillStyle=G;g.fillRect(X-r,Y-r,2*r,2*r)}
  /* the lit bowl lights the terrace at its foot: brightest under the glass, gone some twenty metres out */{const X=-TR.x0*k,Y=(TR.n0-10)*k,a=143.4*k,b=166*k,G=g.createRadialGradient(X,Y,a,X,Y,b);for(const[q,c]of[[0,0],[.002,.62],[.14,.44],[.34,.23],[.62,.08],[1,0]])G.addColorStop(q,`rgba(250,236,198,${c})`);g.fillStyle=G;g.fillRect(X-b,Y-b,2*b,2*b)}
  g.restore();L.needsUpdate=true}

 {const mm=M(0xd9dcdc,.45,.2);flushTubes(mm,10);/* the masts themselves: one piece of the family of surfaces (03b), which knows how high up it is and which side the lamps are on */
  const ms=new THREE.Mesh(mergeGeometries(MASTS.map(([x,n,y])=>{const g=new THREE.CylinderGeometry(MAST_R,MAST_R,MH,18,1,true).translate(0,MH/2,0),P=g.attributes.position,c=new Float32Array(P.count*3).fill(1),e=new Float32Array(P.count);for(let i=0;i<P.count;i++)e[i]=P.getY(i)/MH;g.setAttribute('color',new THREE.BufferAttribute(c,3));g.setAttribute('aE',new THREE.BufferAttribute(e,1));return g.translate(x,y,-n)})),finishM('mast',0xd9dcdc,.45,.2));ms.castShadow=ms.receiveShadow=true;scene.add(ms)}

 // bollards, benches, planters
 const bol=[];
 for(const n of[280.2,297]){
  for(let i=-15;i<23;i++){
   const x=n===297?-7.20+i*1.46:-7.35+i*1.58;
   if(x>21.5||HVM.some(b=>b[1]===n&&Math.abs(b[0]-x)<.84))continue;
   if(n===280.2&&ZONE_SIGNS.some(([a])=>Math.abs(a-x)<1.25))continue;
   bol.push([x,n]);PLOB.push([x,n,.13]);
  }
 }
 // Flat black steel caps and narrow reflective collars, visible in the
 // Wikimedia Commons photograph 2023 Challenge Cup Final Olympic Way Camera Operator.
 const black=M(0x141518,.235,.32),steel=M(0xdde1e3,.32,.24);
 const posts=(list,geometry,material)=>{
  const m=new THREE.InstancedMesh(geometry,material,list.length);
  list.forEach(([x,n],i)=>{o.position.copy(v(x,hT(x,n),n));o.rotation.set(0,0,0);o.scale.set(1,1,1);o.updateMatrix();m.setMatrixAt(i,o.matrix)});
  m.castShadow=material===black;m.receiveShadow=true;scene.add(m);
 };
 posts(bol,new THREE.LatheGeometry([[.12,-.026],[.12,1.025],[.116,1.033],[0,1.033]].map(p=>new THREE.Vector2(...p)),18),black);
 posts(bol,new THREE.CylinderGeometry(.122,.122,.054,18,1,true).translate(0,.927,0),steel);
 posts(bol.filter(([x,n])=>n===297&&x< -8&&x> -14),new THREE.LatheGeometry([[.286,-.025],[.286,.028],[.254,.045],[.126,.156],[.12,.156]].map(p=>new THREE.Vector2(...p)),18),black);
 /* Wembley Park Boulevard beside the Outlet (Wembley Park Boulevard, 19 June 2019, taken apart through its lines): grey columns 7.6 m high, 12.7 m apart, 5.5 m either side of the middle, each pair with a wire across the street and a flat round lamp on it,
    each column with a second lamp low on its outer side. The banners are in 16c */
 const flat=[];for(const[s,P]of BLVM){const L=P.map(([x,n,e])=>{const y=hT(x,n);PLOB.push([x,n,.19]);tube(v(x,y,n),v(x,y+7.6,n),.165);for(const h of[7.32,4.42])tube(v(x,y+h,n),v(x+.795*e*1.08,y+h,n-.606*e*1.08),.025);tube(v(x,y+4.05,n),v(x+.795*e*.5,y+4.1,n-.606*e*.5),.03);flat.push([x+.795*e*.62,y+4.05,n-.606*e*.62]);return[x,y,n]}),m=[0,1,2].map(i=>(L[0][i]+L[1][i])/2);for(const q of L)tube(v(q[0],q[1]+7.4,q[2]),v(m[0],m[1]+6.95,m[2]),.013);flat.push([m[0],m[1]+6.84,m[2]])}
 flushTubes(M(0x79828a,.5,.35),12);
 // street lamps from the light map
 const near=lamps.filter(l=>!BLVM.on(l[0],l[1])).filter(l=>NEARBY(l[0],l[1])||rnd()<.5);for(const[x,n,h,dx,dn]of near){const y=hT(x,n);PLOB.push([x,n,.13,h]);tube(v(x,y,n),v(x,y+h,n),.07);const e=h>6?1.5:.5;tube(v(x,y+h,n),v(x+dx*-e*-1,y+h+.15,n+dn*-e*-1),.045);heads.push([x+dx*e,y+h+.05,n+dn*e])}flushTubes(M(0x4b5054,.5,.5),5);
 // The arm hides the top. A narrow shank meets the reflector halfway
 // down. Use a small indexed profile so the neck, skirt and lower edge
 // of the bank all fit the two existing instanced draws.
 const housing=new THREE.LatheGeometry([[0,-.255],[.101,-.255],[.042,-.165],[.036,-.086]].map(p=>new THREE.Vector2(...p)),4,Math.PI*.25);
 lampMat=M(0x8a9093,.45,.2,{emissive:0xffda96,emissiveIntensity:0});
 for(const[L,m,g]of[[heads,lampMat,new THREE.CylinderGeometry(.103,.194,.19,6)],[dim,M(0x485055,.40,.33),housing]]){
  const hd=new THREE.InstancedMesh(g,m,L.length);
  L.forEach(([x,y,n,size=1,sy=1],i)=>{
   o.position.copy(v(x,y,n));o.rotation.set(0,0,0);o.scale.set(size,size*sy,size);
   o.updateMatrix();hd.setMatrixAt(i,o.matrix)
  });
  scene.add(hd)
 }
 {const hd=new THREE.InstancedMesh(new THREE.CylinderGeometry(.11,.27,.13,14),lampMat,flat.length);flat.forEach((p,i)=>{o.position.copy(v(...p));o.scale.setScalar(1);o.updateMatrix();hd.setMatrixAt(i,o.matrix)});scene.add(hd)}
 const rl=railGlow;for(const[a,b]of rl)tube(a,b,.013);railMat=new THREE.MeshBasicMaterial({color:0xfff0d0});railMesh=flushTubes(railMat,4);railMesh.castShadow=false}

{const m=DK.mesh(mPave(0x9a948a,1));m.userData.x='deck';scene.add(m)}
scene.add(CUT.district(F.mesh()));
{const r=R.mesh(mRoof);r.userData.x='roof';scene.add(CUT.district(r))}

