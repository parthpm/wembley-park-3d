/* ---------- OVO Arena: 1934 white concrete hall, stepped gable glazing, corner towers ---------- */
{const c=K('#f1f0ec'),x0=-276,x1=-177,n0=193.5,n1=266,nr=229.8,ev=21.6,rg=31.4,g=hT(-160,230),W=(t,bw,fh,ww,wh,gf=0,sd=.3)=>({...S(t,'#f1f0ec',bw,fh,ww,wh,gf),x:3,c2:K('#e4e3de'),seed:sd}),roof=n=>lerp(ev,rg,1-Math.abs(n-nr)/(nr-n0));
 F.wall(x0,n0,x1,n0,g-1,ev,W(8,5.2,6.2,.5,.4,0));F.wall(x1,n1,x0,n1,g-1,ev,W(8,5.2,6.2,.5,.4,0));F.wall(x0,n1,x0,n0,g-1,ev,W(8,6,7,.4,.4,0));
 // low front range: white piers, two bands of glazing
 F.wall(-163.5,196.5,-164.5,267,g-1,15.6,W(1,3.1,3.6,.70,.74,4.4,.55),-1,18.0);F.wall(x1,n0,-163.5,196.5,g-1,15.6,W(8,3.4,4,.6,.6,0));F.wall(-164.5,267,x1,n1,g-1,15.6,W(8,3.4,4,.6,.6,0));F.wall(x0,n1,-290,264,g-1,15,W(8,5,5,.3,.4,0));F.wall(-290,264,-288,192.5,g-1,15,W(8,5,5,.3,.4,0));F.wall(-288,192.5,x0,n0,g-1,15,W(8,5,5,.3,.4,0));
 R.poly(pts([x1,n0,-163.5,196.5,-164.5,267,x1,n1]),[],15.1,K('#c9c8c3'));R.poly(pts([x0,n1,-290,264,-288,192.5,x0,n0]),[],14.6,K('#c9c8c3'));
 // gable: windows step up under the roof slope
 const nw=15,w=(n1-n0)/nw;for(let i=0;i<nw;i++){const a=n0+i*w,b=a+w,t=Math.min(roof(a),roof(b));F.wall(x1+.05,a,x1+.05,b,15,t,{...W(8,w,(t-15-.92)*.999,.78,.74),seed:.1+i*.03});R.quad([x1+.05,t,-a],[x1+.05,t,-b],[x1+.05,roof(b),-b],[x1+.05,roof(a),-a],c)}
 R.tri([x0,ev,-n1],[x0,ev,-n0],[x0,rg,-nr],c);const rc=K('#b9bcbb');R.quad([x0,ev,-n0],[x1+.6,ev,-n0],[x1+.6,rg,-nr],[x0,rg,-nr],rc);R.quad([x1+.6,ev,-n1],[x0,ev,-n1],[x0,rg,-nr],[x1+.6,rg,-nr],rc);
 for(let i=0;i<=15;i++){const x=lerp(x0,x1-4,i/15);for(const n of[n0-1.6,n1+1.6])R.box(x,n,g-1,1.1,3.4,ev+2.6-g,0,c)}
 for(const n of[n0+1.5,n1-1.5]){R.box(x1+1.5,n,g-1,5.6,5.6,27.5-g+1,0,c);R.box(x1+1.5,n,26.5,3.2,3.2,4.2,0,c);R.box(x1+1.5,n,30.7,5.2,5.2,.8,0,c)}
 const s1=sign('OVO ARENA WEMBLEY',26,2.1,{bg:'none',fg:'#123a8c',wt:700});s1.position.copy(v(-163.1,14.35,231));s1.rotation.y=Math.PI/2;labels.set('OVO Arena Wembley',[-220,35,229])}
{let s=sign('BOXPARK WEMBLEY',26,2.6,{bg:'none',fg:'#f4f4f2',wt:800});s.position.copy(v(-27.6,8.4,495));s.rotation.y=Math.PI/2;
 const z=(()=>{const[c,g]=canv(1024,384);g.fillStyle='#17181a';g.fillRect(0,0,1024,384);g.fillStyle='#efefec';for(let i=0;i<12;i++){for(let k=0;k<5;k++){g.beginPath();const x=i*96-20,y=k*96-40;g.moveTo(x,y+60);g.lineTo(x+48,y);g.lineTo(x+96,y+60);g.lineTo(x+96,y+92);g.lineTo(x+48,y+32);g.lineTo(x,y+92);g.fill()}}return tex(c)})();
 const m=new THREE.Mesh(new THREE.PlaneGeometry(17,5.6),M(0xffffff,.6,0,{map:z}));m.position.copy(v(-45,6.4,461.2));m.rotation.y=0;m.position.z+=.15;scene.add(m);
 s=sign('BRENT CIVIC CENTRE',18,1.5,{bg:'none',fg:'#fff'});const L=labels.get('Brent Civic Centre');s.position.copy(v(L[0]+48.2,12,L[2]));s.rotation.y=Math.PI/2;s=sign('NOVOTEL',12,2.2,{bg:'none',fg:'#ffffff',wt:700});s.position.copy(v(8.6,30,566));s.rotation.y=-Math.PI/2;
 // real shop names at their mapped positions, on the nearest shopfront
 let k=0;const used=[];for(const[x,n,nm]of D.shops){if(!NEARBY(x,n)||k>=(mobile?20:58))continue;let best=null,bd=14;for(const w of WALLS){const[a,b,c,d,,,st]=w;if(!(st.gf>2.8))continue;const L=Math.hypot(c-a,d-b);if(L<4)continue;const u=clamp(((x-a)*(c-a)+(n-b)*(d-b))/L/L,2.2/L,1-2.2/L),px=a+(c-a)*u,pn=b+(d-b)*u,q=Math.hypot(px-x,pn-n);if(q<bd&&!used.some(z=>Math.hypot(z[0]-px,z[1]-pn)<6)){bd=q;best=[px,pn,(d-b)/L,-(c-a)/L,w,L]}}
  if(!best)continue;const[px,pn,ox,on,w,L]=best;used.push([px,pn]);const wd=clamp(nm.length*.42,2.4,Math.min(L-.6,6.4)),y=w[4]-w[7]+w[6].gf*.927;const s=sign(nm,wd,.62,{bg:'none',fg:'#f6f4ee',wt:600,k:.8});s.position.copy(v(px+ox*.2,y,pn+on*.2));s.rotation.y=Math.atan2(ox,-on);k++}}
labels.set('Wembley Stadium',[0,158,99]);labels.set('Wembley Park station',[-38,24,790]);labels.set('Olympic Steps',[-6,16,250]);labels.set('Bobby Moore Bridge',[-30,12,745]);labels.set('Olympic Way',[-14,20,520]);
