// Whole matches without drawing: passes, shots, swaps of possession, turning, idle spells.   node source/tests/match_numbers.mjs source/src/17d_match_sim.js 5 7
import fs from 'fs';const s=fs.readFileSync(process.argv[2],'utf8');
for(const seed of process.argv.slice(3)){const FB=new Function(s+';return FB')();FB.seed(+seed);const S=FB.S,h=Math.hypot;FB.restart();let t=0,play=0,n=0;const dt=1/40,dist=new Float64Array(22),px=S.P.map(p=>[p.x,p.z]);let last=null,rec=[],abab=0,idle=0,mxIdle=0,idleAt='',jump=0,jmax=0,jk={},lastV=null,turn=[],hist=[],touch={},far=0,poss=[0,0],kinds={},ld=null,st=0,fast=0,nn=0,over=0,sw=0,mxs=0,spell=[],sp0=0,spT=-1,late=0,maxY=0;const t0=performance.now();
 while(S.phase!=='ft'&&t<7600){if(S.phase==="ht"){FB.second();hist=[]}const b=S.ball,v0=[b.vx,b.vy,b.vz],held=b.held,nh=S.nh,ph=S.phase;FB.step(dt);t+=dt;if(S.phase==='play')play+=dt;
  if(S.nh!==nh){const q=S.hit;if(q){const D=h(q.x-q.p.x,q.z-q.p.z);const k=q.k+(q.a.late?'*':'');const o=touch[k]||(touch[k]={n:0,D:0,m:0});o.n++;o.D+=D;o.m=Math.max(o.m,D)}}
  else if(!b.held&&!held&&S.phase===ph&&ph==='play'){// direction changes with nobody touching: bounces keep heading, so compare heading in plan
   const a=Math.atan2(v0[2],v0[0]),c=Math.atan2(b.vz,b.vx);if(h(v0[0],v0[2])>1.5&&h(b.vx,b.vz)>.5&&Math.abs(FB.angD(a,c))>.12){jump++}}
  if(S.phase==='play'&&S.own&&S.own!==last){const z=S.own;rec.push([S.T,z.i]);if(rec.length>4)rec.shift();if(rec.length===4&&rec[3][0]-rec[0][0]<2&&rec[0][1]===rec[2][1]&&rec[1][1]===rec[3][1]&&S.P[rec[0][1]].t!==z.t)abab++;if(!last||last.t!==z.t)sw++;last=z}
  if(S.phase==='dead'||S.phase==='goal'){const k=S.P.filter(p=>p.spd<.15).length;if(k>=20)idle+=dt;else idle=0;if(idle>mxIdle){mxIdle=idle;idleAt=(S.dead?.k||S.phase)+'@'+S.T.toFixed(0)}}else idle=0;
  if(S.dead&&S.dead!==ld){ld=S.dead;kinds[ld.k]=(kinds[ld.k]||0)+1}if(S.own)poss[S.own.t]+=dt;
  hist.push(S.P.map(p=>[p.x,p.z,p.yaw]));if(hist.length>21)hist.shift();
  S.P.forEach((p,i)=>{const d=h(p.x-px[i][0],p.z-px[i][1]);if(d<1)dist[i]+=d;px[i]=[p.x,p.z];mxs=Math.max(mxs,p.spd);if(i%11){n++;if(p.spd<.4)st++;if(p.spd>5.5)fast++}if(hist.length===21){const w=hist[0][i];if(h(p.x-w[0],p.z-w[1])>.9){const g=Math.abs(FB.angD(p.yaw,w[2]))*57.3;turn.push(g)}}});
  if((t*40|0)%40===0&&S.phase==='play')for(let i=0;i<22;i++){let m=99;for(let j=0;j<22;j++)if(i!==j)m=Math.min(m,h(S.P[i].x-S.P[j].x,S.P[i].z-S.P[j].z));nn++;if(m<.45)over++}}
 let tm=0,t90=0;for(const g of turn){if(g>tm)tm=g;if(g>90)t90++}const of=dist.filter((_,i)=>i%11);
 console.log(JSON.stringify({seed,score:S.score.join('-'),min:(t/60).toFixed(0),play:(play/t).toFixed(2),ms:((performance.now()-t0)/(t/dt)).toFixed(3),abab,idle:mxIdle.toFixed(1)+' '+idleAt,turnMax:tm.toFixed(0),t90:(t90/turn.length*1e4).toFixed(1)+'e-4',free:jump,swaps:sw,km:(of.reduce((a,b)=>a+b)/of.length/1000).toFixed(1),still:(st/n).toFixed(2),fast:(fast/n).toFixed(3),mxs:mxs.toFixed(1),over:(over/nn).toFixed(4),poss:(poss[0]/(poss[0]+poss[1])).toFixed(2),by:S.byT,okp:(S.stats.ok/S.stats.pass).toFixed(2),...S.stats,kinds}));
 console.log('   '+Object.entries(touch).map(([k,o])=>`${k}:${o.n} D${(o.D/o.n).toFixed(2)}/${o.m.toFixed(2)}`).join('  '))}
