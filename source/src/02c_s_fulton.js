/* ---------- north of the Pixar yard: the tower with the black balconies, and the building site beside it ----------
   The laser survey is older than both. From photograph New_developments_at_Wembley_Park_2026-10-18 (Wikimedia Commons, CC BY 4.0; only looked at), its camera solved from Scape and Barnard Point
   in the laser survey (good to about 2 m), over the outlines in OpenStreetMap (ways 963034214 and 329960241):
   the tower has two pale slabs in front, 61 m, and a red-brown one behind, 75 m, 60 at its east end. On the plot stand two bare lift cores, about 70 and 58 m, a low concrete frame between them and a block being built in the west corner,
   38 m, brick behind scaffolding. The cranes and the frame: 14b_l_fulton.js. The site changes from month to month: this is October 2026 */
{const b=D.B.find(b=>b.i===963034214),ST=(c,o)=>({t:0,x:0,c,c2:'#3b3d3e',bw:3.1,fh:3.1,ww:.40,wh:.64,gf:4.2,bal:null,pal:null,wk:0,...o}),BK=['#15171a',2,1,1.35,1,'#1a1c1e'];
 if(b){const g=b.b,add=(p,t)=>D.B.push({p,h:[],b:g,t,n:'',k:'yes',a:1.01,r:0,i:963034214,unit:1,_s:ST('#6a463c',{bal:BK})});
  b.t=61;b.p=[187,541.2,195.1,554,211.6,543.2,206.6,532.3,198.1,539.6,196.3,533.2];b.h=[];b._s=ST('#a59e91',{bal:BK});
  add([195.1,554,211.6,543.2,213.1,542.3,229.4,568,212.1,578.9,205,567.7],75);add([229.4,568,234.2,575.6,225.5,581.2,223.3,577.8,214.8,583.1,212.1,578.9],60);add([191.2,566.2,188.7,567.8,193.3,575,205,567.7,195.1,554,186.8,559.3],48)}
 const box=(x,n,l,w,h,s,i)=>{const c=.84,q=-.542,P=[[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([a,e])=>[x+a*l/2*c-e*w/2*q,n+a*l/2*q+e*w/2*c]),g=.2;D.B.push({p:P,h:[],b:g,t:h,n:'',k:'yes',a:-.573,r:0,i,unit:1,_s:s})},
  core=ST('#9f9a8f',{x:1,bw:9,fh:3.15,ww:.13,wh:.40,gf:3.4,c2:'#9f9a8f'});
 box(244.6,519.6,9.6,8.4,69.3,core,329960241);box(272.4,497.3,10,8.4,58,core,329960242);box(228.8,523.6,13.5,13,19.9,ST('#7d3427',{bw:3.2,fh:3.1,ww:.42,wh:.5,gf:3.4}),329960243)
 /* and what else the two views of that day show otherwise than we had it: Scape's low wing is orange brick and its white tower goes down to the ground; Barnard Point is yellow brick; the hall is black, 12 m high (planning case 25/3070);
    the north end of the long block behind the pale tower on Luna Gardens is terracotta brick, about 37 m high, not white and 68 */
 const[w,tw]=[0,1].map(i=>D.B.filter(b=>b.i===561808534).sort((a,b)=>a.b-b.b)[i]);
 if(w&&tw){const s=ST('#87492f',{fh:3.05,bw:3.2,ww:.44,wh:.60});w.p=[84.1,544.1,105.7,544.7,105.3,558.7,108.1,561.7,83.6,561];w._s=s;tw._s=styleOf(tw);tw.b=w.b;D.B.push({...w,p:[112.8,565.8,112.3,581.5,127.4,582,127.9,566.6],q:undefined,unit:1,_s:ST('#8b8983',{fh:3.05,bw:3.2,ww:.44,wh:.60})})}
 for(const b of D.B)if(b.i===963034215)b._s={...styleOf(b),c:'#b0935f'};
 {const b=D.B.find(b=>b.i===1493469833);if(b){b.t=b.b+12;b._s={...styleOf(b),c:'#14161a',c2:'#1b1e22'}}}
 {const b=D.B.find(b=>b.i===1314249471);if(b){const s=styleOf(b);b._s=s;b.p=[78.6,302,77.2,346,96.1,346,97.6,302.7];D.B.push({...b,p:[77.2,346,76.6,363.6,95.6,364.2,96.1,346],q:undefined,t:37,unit:1,_s:ST('#7b4333',{fh:3.15,bw:3.1,ww:.46,wh:.62,gf:4})})}}}
