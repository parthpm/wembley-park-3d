/* ---------- the small things a bike does ----------
   Back wheel sliding under hard braking and the mark it leaves; water off the tyres in the wet and dust off dry ground; the bike rocking under a sprint;
   pedals held level when coasting, the inner one up in a bend; bars that twitch at walking pace. */
{const R=Math.random,N=220,P=new Float32Array(N*3),A=new Float32Array(N*3),V=Array.from({length:N},()=>({x:0,y:0,z:0,l:0,L:1,s:0,g:1,d:0}));let pi=0;
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(P,3).setUsage(THREE.DynamicDrawUsage));pg.setAttribute('q',new THREE.BufferAttribute(A,3).setUsage(THREE.DynamicDrawUsage));
 const pm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{h:{value:800},lt:{value:new C(1,1,1)}},vertexShader:`attribute vec3 q;uniform float h;varying vec2 k;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;k=q.yz;gl_PointSize=q.y<=0.?0.:clamp(q.x*h/max(.3,-m.z),1.,90.);if(q.y<=0.)gl_Position=vec4(9.);}`,
  fragmentShader:`varying vec2 k;uniform vec3 lt;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;gl_FragColor=vec4(lt*mix(vec3(.80,.84,.88),vec3(.56,.49,.40),k.y),k.x*(1.-r)*(1.-r*.4));}`});
 const pts=new THREE.Points(pg,pm);pts.frustumCulled=false;pts.visible=false;pts.renderOrder=6;scene.add(pts);let alive=0;
 const puff=(x,y,z,vx,vy,vz,s,l,a,g,d)=>{const q=V[pi];P[pi*3]=x;P[pi*3+1]=y;P[pi*3+2]=z;q.x=vx;q.y=vy;q.z=vz;q.l=q.L=l;q.s=s;q.a=a;q.g=g;q.d=d;pi=(pi+1)%N};
 // rubber on the ground: a ring of short flat pieces
 const M=360,mp=new Float32Array(M*12),mi=[];for(let i=0;i<M;i++){const o=i*4;mi.push(o,o+1,o+2,o+1,o+3,o+2)}const mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.BufferAttribute(mp,3).setUsage(THREE.DynamicDrawUsage));mg.setIndex(mi);
 const mark=new THREE.Mesh(mg,new THREE.MeshBasicMaterial({color:0x0a0a0b,transparent:true,opacity:.30,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:2}));mark.frustumCulled=false;mark.visible=false;mark.renderOrder=2;scene.add(mark);let k_=0,lx=0,ln=0,ly=0,on=false;
 const lay=(x,y,n)=>{const dx=x-lx,dn=n-ln,l=Math.hypot(dx,dn);if(on&&l<.05)return;if(on&&l<1.4){const wx=-dn/l*.019,wn=dx/l*.019,o=k_*12;mp.set([lx+wx,ly+.012,-(ln+wn),lx-wx,ly+.012,-(ln-wn),x+wx,y+.012,-(n+wn),x-wx,y+.012,-(n-wn)],o);k_=(k_+1)%M;mg.attributes.position.needsUpdate=true;mark.visible=true}lx=x;ln=n;ly=y;on=true};
 let sk=0,ss=1,rk=0,wb=0,own=0;const pb=placeBike;
 placeBike=function(dt){const b=bk,sp=Math.abs(b.v),dn_=b.air<=0,soft=b.lawn>.5,wet=U.uWet.value;
  if(dt&&sp>.8&&b.cad<.35&&rin.f<=0&&b.ft<.05){// feet at rest: pedals level, or the inner one lifted in a bend
   const t=Math.abs(b.lean)>.13?(b.lean>0?.75:.25):(Math.round(b.crank*2)/2);let q=(t-b.crank)%1;q-=Math.round(q);if(Math.abs(b.lean)<=.13)q=t-b.crank;b.crank+=q*(1-Math.exp(-dt*3.2))}
  if(!dt||!b.on){sk=rk=wb=own=0;on=false}
  const slide=dt&&dn_&&b.skid>.34&&sp>3.6;if(slide&&!own){own=1;ss=Math.abs(b.steer)>.012?Math.sign(b.steer):(b.odo*7|0)%2?1:-1}if(!slide)own=0;
  if(dt)sk+=((slide?ss*.085*b.skid*clamp((sp-3.5)/6,.25,1)*(1+.35*Math.sin(T*9)):0)-sk)*(1-Math.exp(-dt*(slide?5:8)));
  const st0=b.steer;wb+=((dn_&&rin.f>0&&sp>.25&&sp<2.4?1-sp/2.4:0)-wb)*(1-Math.exp(-(dt||.016)*4));b.steer=st0+wb*.055*Math.sin(T*5.3)*(.7+.3*Math.sin(T*2.1))+sk;pb(dt);b.steer=st0;
  if(!dt)return;bike.rotation.y=b.a+sk;const f=dn_&&rin.hard&&b.cad>3?sst(17,8,sp):0;rk+=(f-rk)*(1-Math.exp(-dt*3.5));if(rk>.01)bIn.rotation.x+=Math.sin(b.crank*6.2832)*rk*(b.view?.052:.017);
  const ca=Math.cos(b.a+sk),sa=Math.sin(b.a+sk),slope=Math.sin(b.gs??b.pitch);
  const rx=b.x-ca*.55,rn=b.n-sa*.55;if(slide&&!soft&&wet<.4)lay(rx,b.y-.55*slope,rn);else on=false;
  // what the tyres throw up
  if(b.on&&dn_&&sp>2.4){const w=wet>.35&&!soft;let n=w?dt*Math.min(190,sp*15):slide&&!w?dt*34:soft&&sp>5?dt*9:0;n=(n|0)+(R()<n%1?1:0);for(;n-->0;){const mi_=R()<.22,fr=w&&b.wh<.06&&R()<.35,ox=fr?.60:-.55,a=R()*1.1+.35,u=sp*(w?.34+R()*.30:.10),side=(R()-.5);const X=b.x+ca*ox-sa*side*.06,Nn=b.n+sa*ox+ca*side*.06;
    if(w)puff(X-ca*.10,b.y+slope*ox+.05+R()*.05,-(Nn-sa*.10),ca*(b.v*.55-u*Math.cos(a))-sa*side*1.5,u*Math.sin(a),-(sa*(b.v*.55-u*Math.cos(a))+ca*side*1.5),mi_?.16+R()*.16:.0045+R()*.0065,mi_?.35+R()*.3:.20+R()*.26,mi_?.030:.42,mi_?.12:1,0);
    else puff(X,b.y+slope*ox+.04,-Nn,ca*b.v*.25+(R()-.5)*.8,.25+R()*.5,-(sa*b.v*.25)+(R()-.5)*.8,.10+R()*.16,.5+R()*.5,slide?.12:.07,.06,1)}}
  alive=0;for(let i=0;i<N;i++){const q=V[i];if(q.l<=0){A[i*3+1]=0;continue}q.l-=dt;alive++;q.y-=9.81*q.g*dt;const o=i*3,dr=q.d?Math.exp(-dt*2.2):1;q.x*=dr;q.z*=dr;P[o]+=q.x*dt;P[o+1]+=q.y*dt;P[o+2]+=q.z*dt;if(P[o+1]<b.y-.02&&!q.d)q.l=0;const e=Math.max(0,q.l/q.L);A[o]=q.s*(q.d?2.2-e*1.2:1);A[o+1]=q.a*e;A[o+2]=q.d}
  pts.visible=alive>0;if(alive){pg.attributes.position.needsUpdate=pg.attributes.q.needsUpdate=true;const L=(.14+.86*(1-U.uNight.value))*(wx==='rain'?.66:1);pm.uniforms.lt.value.setRGB(L,L,L);pm.uniforms.h.value=TOWNR.high()/(2*Math.tan(cam.fov*Math.PI/360))}}}
