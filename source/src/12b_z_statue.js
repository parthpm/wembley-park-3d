/* ---------- the bronze footballer on the terrace ----------
   One closed skin, modelled as a solid (pipeline/statue) after openly licensed photographs: arms folded, his left boot on the ball, the shirt, shorts and turned-down socks of 1966. The face is nobody's.
   From far off seven plain forms stand for him. Within reach come statue.js (him in three sizes, the men in relief and the caps, and the code that unpacks them) and, not on phones, statue2.js for standing before him.
   All of it wears the material of the street kit. The bronze as it stands there now: brown in the hollows, weathered grey-green, paler where rain and hands have worn it. */
{const S=STATUE,at=()=>{const l=new THREE.LOD();l.position.set(MOORE[0],POD,-MOORE[1]);scene.add(l);return l},him=at(),put=(m,d,l=him)=>{m.position.set(-MOORE[0],-POD,MOORE[1]);l.addLevel(m,d)};
 {const k=new STREETKIT.Kit(),f=STREETKIT.at(k,MOORE[0],MOORE[1],Math.PI,POD+S.H+.18),c=S.tone(.36,0);for(const[x,y,z,a,b,d]of[[-.14,3.42,-.1,.2,.28,.22],[-.1,2.6,-.13,.44,.52,.33],[-.08,2.48,.2,.52,.2,.2],[-.06,1.85,-.12,.42,.42,.34],[-.12,.85,-.2,.17,.95,.19],[.28,1,.45,.17,.62,.24],[.3,.23,.5,.23,.23,.23]])f.ball([x,y,z],a,b,d,c,S.M,6);put(k.mesh(),0)}
 let B=null;const more=async()=>{if(!await SLO.file('data/statue.js'))return 0;const D=window.WSTATUE;window.WSTATUE=null;const b=D.make({THREE,S,D,MOORE,POD,NUMS,canv,tex,cardM,lerp,mat:STREETKIT.mat}),T=await Promise.all([b.body(D.tiny),b.body(D.mid),b.relief()]);
  him.levels[0].distance=260;put(T[0],mobile?70:110);put(T[1],mobile?0:25);const r=at();put(T[2],0,r);r.addLevel(new THREE.Object3D(),120);B=b;return 1},
 fine=async()=>{if(!B||!await SLO.file('data/statue2.js'))return 0;const D=window.WSTATUE2;window.WSTATUE2=null;put(await B.body(D),0);return 1},
 near=()=>{const e=SLO.eye();return Math.hypot(e.x-MOORE[0],e.z+MOORE[1])},rest=ms=>new Promise(r=>setTimeout(r,ms)),
 come=async(r,s,f)=>{for(;;){if(window.RIDE&&!document.hidden&&near()<SLO.reach(r,s)){if(await f())return;await rest(20000)}await rest(500)}},
 /* whatever goes wrong with a statue stays with the statue */
 go=async()=>{if(SLO.full){await more();if(!mobile)await fine();return}await come(260,4,more);if(!mobile&&!KEEP.lean)await come(70,3,fine)},all=go().catch(e=>console.error('statue',e));if(SLO.full)await all}
