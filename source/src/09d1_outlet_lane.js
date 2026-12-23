/* ---------- the lane to the Outlet: roof edges, York House's end wall with its one column of windows, the dark tiles and doors of the painted building ---------- */
{const G=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);return[BAT(BNEAR(...a),a[0],a[1],(b[0]-a[0])/L,(b[1]-a[1])/L,0),L]},MET=K('#33383b'),WH=K('#e3e2dd'),R_=LANE.roof;
 {const A=[-360.6,70.1],B=[-376.1,68],[g,L]=G(A,B);F.wall(...A,...B,10.8,67,{t:8,x:1,c:WH,c2:WH,bw:20,fh:9,ww:0,wh:0,gf:0,seed:.3,wk:0,solid:1,bare:1},0,99);g.box(-.1,L+.1,0,.16,66.7,67.1,K('#c4c3be'),1);
  // measured on the photograph: 9.1 m from the corner on the street, 2.43 m from one to the next
  for(let y=24.1;y<65;y+=2.43){g.box(5.98,7.10,0,.05,y-.56,y+.56,MET);g.face(6.04,7.04,.06,y-.5,y+.5,5,MET,MET,{ww:.97,wh:.97,wk:1,seed:hash('yk'+y),n:1,H:9})}}
 for(const[a,b]of[[LANE.C,LANE.S],[LANE.E,LANE.C]]){const[g,L]=G(a,b);g.box(-.18,L+.18,0,.2,R_-.36,R_+.06,MET,1)}
 {const[g]=G(LANE.C,LANE.S);g.box(2.1,2.16,0,.07,12.9,15.2,MET);g.box(4.02,4.12,0,.07,12.9,15.2,K('#9b9d9c'));g.box(2.1,4.12,0,.07,15.17,15.24,MET);g.box(8.62,8.72,0,.07,12.9,15.2,K('#9b9d9c'));for(const u of[3.0,3.17,7.6,7.77])g.box(u,u+.03,.03,.09,13.75,14.4,K('#b9bcbc'))}
 for(const[a,b,t]of[[[-372.6,78.6],[-372.9,68.5],21.6],[[-361.2,79],[-372.6,78.6],21.6],[LANE.wall[0],LANE.wall[1],18.2]]){const[g,L]=G(a,b);g.box(-.12,L+.12,0,.14,t-.16,t+.05,MET,1)}}
