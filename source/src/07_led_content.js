/* ---------- LED content ---------- */


/* Every word on these screens is read off a photograph of the place or an official page:
   WEMBLEY CONNECTED BY EE (p005, p015) - EXPERIENCE SOMETHING INTIMATE (p012) - WELCOME TO WEMBLEY (p005)
   Match day is the 2026 Emirates FA Cup Final: names and kick-off from wembleystadium.com (11 May 2026), the red marbled look and the lock-up from the
   FA's pictures of Craig Black's artwork (thefa.com, 21 May 2026). Everything is redrawn or generated here; no logo files or photographs are included. */
const LF='"Avenir Next","Gill Sans",Arial',LOGO={
 // each mark is drawn at x = left, y = middle, height h, and returns its width
 txt(g,t,x,y,px,wt=600,al='left',sp=0,fam=LF){g.font=`${wt} ${px}px ${fam}`;g.textAlign=al;g.textBaseline='middle';if('letterSpacing'in g)g.letterSpacing=sp+'px';g.fillText(t,x,y);const w=g.measureText(t).width;if('letterSpacing'in g)g.letterSpacing='0px';return w},
 ee(g,x,y,h,c='#ffe600'){const r=h/10.5,s=h/5;g.fillStyle=c;for(let e=0;e<2;e++)for(let q=0;q<5;q++)for(let k=0;k<4;k++)if(k===0||q===0||q===4||q===2&&k<3){g.beginPath();g.arc(x+r+e*s*4.7+k*s,y-h/2+r+q*(h-2*r)/4,r,0,7);g.fill()}return s*8.6},
// Emirates FA Cup lock-up: the old lidded cup with its two handles, name beside it or underneath
 fcup(g,x,y,h,c='#fff',bg='#7d1016'){const P=(L,f)=>{g.fillStyle=f;g.beginPath();L.forEach((q,i)=>g[i?'lineTo':'moveTo'](x+q[0]*h,y+q[1]*h));g.fill()},E=(a,b,rx,ry,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x+a*h,y+b*h,rx*h,ry*h,0,0,7);g.fill()};
  g.strokeStyle=c;g.lineWidth=h*.030;g.lineCap='round';for(const e of[-1,1]){g.beginPath();g.moveTo(x+e*h*.13,y-h*.20);g.bezierCurveTo(x+e*h*.30,y-h*.27,x+e*h*.27,y-h*.02,x+e*h*.15,y+h*.04);g.stroke();P([[e*.17,.16],[e*.25,.22],[e*.265,.40],[e*.21,.46],[e*.15,.40]],c)}
  P([[-.155,-.28],[.155,-.28],[.13,.02],[.17,.12],[.15,.22],[.07,.28],[.06,.33],[.12,.40],[.15,.48],[-.15,.48],[-.12,.40],[-.06,.33],[-.07,.28],[-.15,.22],[-.17,.12],[-.13,.02]],c);E(0,-.285,.175,.028,c);P([[-.13,-.30],[-.09,-.37],[-.03,-.40],[.03,-.40],[.09,-.37],[.13,-.30]],c);E(0,-.43,.026,.030,c);P([[-.010,-.44],[.010,-.44],[.006,-.50],[-.006,-.50]],c);
  g.strokeStyle=bg;g.lineWidth=h*.013;for(const q of[-.245,.035,.285]){g.beginPath();g.ellipse(x,y+q*h,h*(q<0?.15:q<.1?.14:.075),h*.018,0,0,3.14);g.stroke()}for(let k=-3;k<4;k++){g.beginPath();g.moveTo(x+k*h*.040,y+h*.07);g.lineTo(x+k*h*.026,y+h*.23);g.stroke()}g.lineWidth=h*.010;g.beginPath();g.moveTo(x-h*.055,y-h*.20);g.lineTo(x-h*.045,y+h*.0);g.moveTo(x+h*.06,y-h*.20);g.lineTo(x+h*.05,y+h*.0);g.stroke();g.lineCap='butt'},
 facup(g,x,y,h,stack,c='#fff',bg='#7d1016'){const F1='"Optima","Gill Sans",Georgia,serif',F2='"Avenir Next","Gill Sans",Arial';if(stack){LOGO.fcup(g,x,y-h*.17,h*.66,c,bg);g.fillStyle=c;LOGO.txt(g,'Emirates',x,y+h*.25,h*.165,700,'center',0,F1);LOGO.txt(g,'FA CUP',x,y+h*.41,h*.185,800,'center',0,F2);return h*.8}LOGO.fcup(g,x+h*.3,y,h,c,bg);g.fillStyle=c;LOGO.txt(g,'Emirates',x+h*.68,y-h*.19,h*.36,700,'left',0,F1);LOGO.txt(g,'FA CUP',x+h*.68,y+h*.20,h*.42,800,'left',0,F2);return h*2.5},
  wp(g,x,y,h,c='#fff'){g.fillStyle=c;LOGO.txt(g,'Wembley',x,y-h*.26,h*.46,500,'left',h*.035);LOGO.txt(g,'Park',x,y+h*.26,h*.46,500,'left',h*.035);return h*2.1},
  ws(g,x,y,h,c='#fff'){g.strokeStyle=c;g.lineWidth=h*.055;g.beginPath();g.ellipse(x+h*.7,y+h*.28,h*.66,h*.76,0,Math.PI,0);g.stroke();g.lineWidth=h*.10;g.beginPath();g.ellipse(x+h*.7,y+h*.30,h*.48,h*.20,0,Math.PI,0);g.stroke();g.lineWidth=h*.03;for(let i=0;i<5;i++){const a=.55+i*.51;g.beginPath();g.moveTo(x+h*.7-Math.cos(a)*h*.64,y+h*.28-Math.sin(a)*h*.74);g.lineTo(x+h*.7-Math.cos(a)*h*.40,y+h*.12);g.stroke()}g.fillStyle=c;const w=LOGO.txt(g,'WEMBLEY',x+h*1.6,y-h*.12,h*.56,700,'left',h*.02);LOGO.txt(g,'STADIUM',x+h*1.6,y+h*.33,h*.25,500,'left',h*.13);return h*1.6+w}};
/* one screen shader for every LED surface. Ordinary days then match day,
   wipes between slides and rows of lamps when you approach. */
const LEDS=[];
function ledMat(map,cols,rows,px,py,per,plain=0,portrait=0){
 const n=cols*rows/2,m=new THREE.MeshBasicMaterial({map,side:2,
  // Protect slides on top of their housing where the depth buffer rounds.
  polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-6});
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,U,{uLn:{value:n},uLc:{value:new THREE.Vector2(cols,rows)},
   uLp:{value:new THREE.Vector2(px,py)},uLt:{value:new V3(per,plain,portrait)}});
  s.fragmentShader=`
   uniform float uTime,uMatch,uLn,uNight;
   uniform vec2 uLc,uLp;
   uniform vec3 uLt;
   uniform vec4 uSK;
   float hs(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   vec2 cel(float a,vec2 u){return (vec2(mod(a,uLc.x),uLc.y-1.-floor(a/uLc.x))+clamp(u,.004,.996))/uLc;}
  `+s.fragmentShader.replace('#include <map_fragment>',`{
   vec2 lu=vMapUv;
   float T=uTime/uLt.x+.35,s0=floor(T),f0=fract(T),o0=step(.5,uMatch)*uLn;
   float w0=step(lu.x+sin(lu.y*9.)*.012,smoothstep(.93,1.,f0)*1.05-.02);
   // Take derivatives before the wipe so the narrow transition has the
   // same detail as the pictures either side of it. One atlas sample.
   vec3 c=textureGrad(map,cel(mod(s0+w0,uLn)+o0,lu),dFdx(lu)/uLc,dFdy(lu)/uLc).rgb;
   vec2 px=lu*uLp;float fw=max(length(dFdx(px)),length(dFdy(px))),nk=clamp(1.35-fw*2.6,0.,1.);
   float dd=length(fract(px)-.5);c*=mix(1.,(1.-smoothstep(.20,.52,dd))*2.1+.03,nk);
   vec2 md=floor(px/16.),me=abs(fract(px/16.)-.5);
   float close=1.-smoothstep(5.,13.,fw);
   c*=1.+.063*close*(hs(md)-.5);
   c*=1.-.35*(1.-uLt.y)*max(smoothstep(.485-fwidth(px.x)*.06,.5,me.x),smoothstep(.485-fwidth(px.y)*.06,.5,me.y))*close;
   // The tall, uncovered displays at the crossing remain bright in the
   // afternoon. They dim at night, independent of the wall under glass.
   float white=smoothstep(.34,.92,min(c.r,min(c.g,c.b)));
   float gain=1.+uLt.z*mix(.34+(.64*white-.07)*uSK.w,.15,uNight);
   diffuseColor.rgb*=(c+.012)*gain;
  }`);
 };
 m.customProgramCacheKey=()=>'led';LEDS.push(m);return m;
}
const sheet_=(cw,ch,cols,rows,F_)=>{const[c,g]=canv(cw*cols,ch*rows);F_.forEach((f,i)=>{g.save();g.translate((i%cols)*cw,(i/cols|0)*ch);g.beginPath();g.rect(0,0,cw,ch);g.clip();f(g,cw,ch);g.restore()});return tex(c)};
const LG_=(g,x0,y0,x1,y1,cs)=>{const G=g.createLinearGradient(x0,y0,x1,y1);cs.forEach((c,i)=>G.addColorStop(i/(cs.length-1),c));return G},
 fillG=(g,w,h,cs,dy=0)=>{g.fillStyle=LG_(g,0,0,dy?0:w,h*dy,cs);g.fillRect(0,0,w,h)},
 
 EEBLUE=['#0f86cc','#1a9be0','#1391d8'],DIDOT='"Didot","Bodoni 72","Times New Roman",serif',
 eeWall=(g,w,h)=>{fillG(g,w,h,EEBLUE);g.fillStyle='#fff';/* 54 m wide, capitals 3.1 m high (counted in panes, Oct 2025): narrower and heavier than the font draws them */g.translate(w/2,h*.53);g.scale(w*=.000466,w/.75);LOGO.txt(g,'WEMBLEY CONNECTED BY EE',0,0,124,600,'center',4)},
 intimate=(g,w,h)=>{fillG(g,w,h,['#0c0a1a','#1b1430','#2c2147','#a791bd','#2c2147','#1b1430','#0c0a1a']);g.fillStyle='#fff';g.shadowColor='#1a1030';g.shadowBlur=h*.06;LOGO.txt(g,'EXPERIENCE',w/2,h*.25,h*.33,700,'center',h*.03,DIDOT);LOGO.txt(g,'SOMETHING',w/2,h*.50,h*.11,500,'center',h*.05);LOGO.txt(g,'INTIMATE',w/2,h*.76,h*.33,700,'center',h*.03,DIDOT);g.shadowBlur=0};
// poured paint, from 00i_beside.js. What the helper has sent is here only after the page has looked up for a moment
if(SWIRLJ&&!SWIRL.size)await Promise.race([SWIRLJ,new Promise(r=>setTimeout(r,60))]);
const pour=(g,x,y,w,h,sd=1,wht=.5)=>{const k=[w,h,sd,wht].join();let e=SWIRL.get(k);if(!e){SWIRL.set(k,e=swirls([[w,h,sd,wht]])[0]);if(!mobile)console.info('not painted ahead',k)}const[c,u]=canv(e.W,e.H);u.putImageData(new ImageData(e.d,e.W,e.H),0,0);g.save();g.imageSmoothingQuality='high';g.drawImage(c,x,y,w,h);g.restore()},
 cupWall=(g,w,h)=>{pour(g,0,0,w,h,3,.42);const s=h*.86;g.fillStyle='rgba(84,9,16,.90)';g.fillRect(w*.30,0,w*.40,h);LOGO.facup(g,w/2-s*1.22,h/2,s);g.fillStyle='#fff'},
 cupNames=(g,w,h)=>{pour(g,0,0,w,h,8,.35);g.fillStyle='rgba(84,9,16,.86)';g.fillRect(w*.12,0,w*.76,h);g.fillStyle='#fff';LOGO.txt(g,'CHELSEA v MANCHESTER CITY',w/2,h*.53,Math.min(h*.40,w*.0453),800,'center',h*.01)};
const tRib=sheet_(1024,64,1,1,[(g,w,h)=>{fillG(g,w,h,EEBLUE);g.fillStyle='#fff';LOGO.txt(g,'WEMBLEY CONNECTED BY EE',40,h*.54,34,500,'left',2);LOGO.ee(g,620,h/2,36)}]);tRib.wrapS=tRib.wrapT=THREE.RepeatWrapping;ledRib.forEach(m=>m.material.map=tRib);
{const t=sheet_(1024,360,1,1,[eeWall]);screens.forEach(m=>m.material.map=t)}
const tFacade=sheet_(1760,256,1,8,[eeWall,intimate,eeWall,eeWall,cupWall,eeWall,cupNames,eeWall]);tFacade.wrapS=THREE.RepeatWrapping;/* the panels under the station bridge let it slide past */
const ledExtra=[];let RIBBON;
// the main screen and the two at its sides hang behind the glass and are drawn with it (06: LEDG); here are their pictures, and what goes round them
const ledFac=(()=>{LEDG.uLF.value=tFacade;
 // the dark service band that carries the screen, and the terrace edge above it
 {const B_=new Soup(),N=20,P=(t,r,y)=>[Math.cos(t)*r,y,-(10+Math.sin(t)*r)],dk=K('#25292d'),lt=K('#c9ccca'),ud=K('#1c1f22');for(let i=0;i<N;i++){const a=BA-BM+BM*2*i/N,b=BA-BM+BM*2*(i+1)/N,q=(r0,y0,r1,y1,c)=>B_.quad(P(a,r0,y0),P(b,r0,y0),P(b,r1,y1),P(a,r1,y1),c);
   q(140.5,31.7,140.7,34.6,dk);B_.quad(P(b,140.5,31.7),P(a,140.5,31.7),P(a,130.4,31.7),P(b,130.4,31.7),ud);if(i%2)for(const r of[138.4,134.2])B_.quad(P(a,r,31.66),P(b,r,31.66),P(b,r-.14,31.66),P(a,r-.14,31.66),K('#c9c4b4'));q(140.4,43.5,141.7,43.55,lt);q(141.7,43.55,141.7,44.1,lt);q(141.7,44.1,139,44.1,lt)}
  // the ends of the band
  for(const s of[-1,1]){const t=BA+s*BM;B_.quad(P(t,140.7,31.7),P(t,138.6,31.7),P(t,138.6,44),P(t,140.7,44),dk);/* and the corner beside it, where one looked through at the seats */const u=BA+s*BAY,e=P(t,138.7,31.7),h=P(u,138.7,31.7);B_.quad(e,h,P(u,138.7,44),P(t,138.7,44),dk);B_.quad(e,h,P(u,130.4,31.7),P(t,130.4,31.7),dk)}scene.add(B_.mesh(M(0xffffff,.55,.1,{vertexColors:true,side:2})))}
 // screens behind the glazing either side, in step with the main one
 const blobs=(g,w,h)=>{fillG(g,w,h,EEBLUE);for(const[x,y,r]of[[.16,.3,.13],[.24,.62,.09],[.70,.26,.10],[.78,.66,.15],[.46,.5,.07]]){g.fillStyle='#ffd400';g.beginPath();g.ellipse(x*w,y*h,r*h*1.15,r*h,0,0,7);g.ellipse(x*w+r*h*.6,y*h+r*h*1.15,r*h*.7,r*h*.7,0,0,7);g.fill()}},crowns=(g,w,h)=>{fillG(g,w,h,['#1c2a38','#31485a'],1);for(let i=0;i<3;i++){g.fillStyle='#efdcef';g.beginPath();g.moveTo(w*(.04+i*.30),h*.98);g.lineTo(w*(.20+i*.30),h*.06);g.lineTo(w*(.36+i*.30),h*.98);g.fill()}g.fillStyle='#5a4a66';LOGO.txt(g,'EXPERIENCE',w*.5,h*.62,h*.13,700,'center',1,DIDOT);LOGO.txt(g,'INTIMATE',w*.5,h*.87,h*.13,700,'center',1,DIDOT)};
 const side_=sd=>(g,w,h)=>{pour(g,0,0,w,h,sd,.55);LOGO.facup(g,w/2,h/2,h*.92,true)};
 const art=sheet_(384,196,2,4,[blobs,crowns,blobs,blobs,side_(5),blobs,side_(6),blobs]);
 LEDG.uLA.value=art;
 // the ribbon screen on the podium edge over the entrance
 const wel=(g,w,h)=>{fillG(g,w,h,['#19cdc8','#14b7b6','#19cdc8']);g.fillStyle='#0f989c';g.beginPath();g.moveTo(0,h);g.lineTo(w*.14,h*.1);g.lineTo(w*.30,h);g.moveTo(w*.36,0);g.lineTo(w*.66,h);g.lineTo(w*.84,0);g.fill();g.fillStyle='#7ff4f0';LOGO.txt(g,'WELCOME TO WEMBLEY',w/2,h/2+2,52,900,'center',-1,'"Arial Black",Arial')},cp=sd=>(g,w,h)=>{pour(g,0,0,w,h,sd,.3);for(let i=0;i<4;i++)LOGO.facup(g,58+i*256,h/2,h*.80)};
 const rb=sheet_(1024,72,1,8,[wel,wel,wel,wel,wel,cp(4),wel,cp(9)]);rb.userData.live=1;/* drawn on again at dusk (RIBBON): phones may not put it away */
 const[a,b,n]=GATE,P=[b,19.6,-n,a,19.6,-n,a,21.6,-n,b,19.6,-n,a,21.6,-n,b,21.6,-n],U_=[0,0,1,0,1,1,0,0,1,1,0,1]/* one straight face, 32 by 2 m */;
 const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));rg.setAttribute('uv',new THREE.Float32BufferAttribute(U_,2));const r=new THREE.Mesh(rg,ledMat(rb,1,8,980,60,9,1));r.night=1;/* after dark it stands out by itself */ledExtra.push(r);scene.add(r);
 /* in the evening it is a strong blue with white words; after a match it says goodbye (4c, March 2025) */
 {const blue=(g,w,h,bye)=>{fillG(g,w,h,['#0080c0','#0086c8','#0080c0']);g.fillStyle='#fff';g.save();g.translate(w/2,h*.53);g.scale(bye?.45:.60,1);LOGO.txt(g,bye?'THANKS FOR VISITING WEMBLEY. HAVE A SAFE JOURNEY HOME':'WELCOME TO WEMBLEY',0,0,bye?54:58,900,'center',-1,'"Arial Black",Arial');g.restore()},
  day=[wel,wel,wel,wel,wel,cp(4),wel,cp(9)];let was=0;RIBBON=N=>{const k=N>.45?match?2:1:0;if(k===was)return;was=k;const g=rb.image.getContext('2d');for(let i=0;i<8;i++){g.save();g.translate(0,i*72);g.beginPath();g.rect(0,0,1024,72);g.clip();k?blue(g,1024,72,k===2):day[i](g,1024,72);g.restore()}rb.needsUpdate=true}}
 return{material:{color:LEDG.uLC.value}}})();