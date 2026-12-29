// node source/tests/people_pockets.mjs
// Exercise the actual wardrobe/arm selectors and carried-item selection, including
// match-day variants where the day outfit was swapped for a kit and scarf.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>fs.readFileSync('source/src/'+f+'.js','utf8');
const source=read('17a_crowd'),shader=read('17_people');
const part=(a,b)=>{
 const i=source.indexOf(a),j=source.indexOf(b,i+1);
 assert(i>=0&&j>i,a);return source.slice(i,j)
};
const PST={},f=851;
const {habit,ARMS,PR_,swing,item}=Function('PST','f',[
 part('const PR_=','\n'),
 "const T=43.46296666667,MV={wet:false},SUNNY={on:false},STN={s:()=>0},PB={FK:f};",
 "const CROWD={shirt:new Set([0,3,5,8,11,18,22]),suit:new Set([12]),bare:new Set([15,20,23]),COATS:[1,2,4,6,7,9,10,11,15,16,19,21]};",
 "const stationPose=()=>{PST.I=.006},clamp=(x,a,b)=>Math.max(a,Math.min(b,x));",
 part('const ARMS=[0,0]','const telling='),
 part('const q_=d2=>','\n'),
 'function swing(p,A,k,pr,n,d2=9){let hy=0,x=0,ph=0;',
 part(' if(p&&n>761&&n<783&&d2<1521)',' if(d2<729&&!shadow)'),
 'return PST.I}',
 'function item(p,k,wu){const dq=901;',
 part('  const rd_=',';VF.put('),
 'return p.carry}',
 'return {habit,ARMS,PR_,swing,item}'
].join('\n'))(PST,f);
const model={cl:{tx:{f0:418},i1:{f0:196}},g:'m'};
const actor=(a=5,mode=2,pattern=1,shorts=0)=>{
 const w=new Float32Array(16);w[3]=mode;w[8]=pattern;w[13]=shorts;
 return {a,ad:a,am:a,w,wm:w,mf:true,k:0,ls:43.46869656372289,
  gn:510.22,gx:-12.84,tip:0,re:0,cv:0,fu:0,yaw:-1.562,hy:0,pr:0,pm:0,ax:0,axm:0}
};
function select(p,pr=0,k='w2'){habit(p,model,k,pr);return ARMS.slice()}
const pocket=q=>q===f||q===f+1;
const kit=actor(),tee=actor(5,1),coat=actor(1,1,6),suit=actor(12,1),skirt=actor(15,1),hood=actor(18,1,5);
assert.deepEqual(select(kit),[0,0]);
assert.deepEqual(select({...kit,mf:false}),[0,0]);
assert.deepEqual(select({...kit,wm:coat.wm,am:1}),[f+1,f+1]);
let inCoat=0,oneArm=0,gestures=0,straps=0;
for(let j=0;j<128;j++){
 const ls=(j+.39)*.732;
 for(const p of [kit,tee,skirt,actor(10,3,6),actor(10,1,6,2),actor(0,2,4,1)])
  for(const k of ['w1','i1','i2','ls','wt','tx'])
   for(const pr of [0,PR_.SCARF,PR_.PACK,PR_.PHONE,PR_.BAG]){
    const a=select({...p,ls,k:k[0]==='i'?1:0},pr,k);
    assert(!a.some(pocket),'fingers in a shirt or shorts');
    if(a.includes(f+2)){assert(pr&PR_.PACK);straps++}
    if(a.includes(f+4)||a.includes(f+5))gestures++;
   }
 for(const p of [coat,suit,hood]){
  const a=select({...p,ls});if(a.some(pocket))inCoat++;
  if(a.some(pocket)&&!a.every(pocket))oneArm++;
  assert(!select({...p,ls,gn:771}).some(pocket));
  for(const k of ['ws','i1','i2'])assert(!select({...p,ls},0,k).some(pocket));
  for(const q of [{sit:1},{jog:1},{act:1},{bug:1},{dog:{}},{cv:.9},{rk:1},{tip:.2},{handPair:{child:{kd:1}}}])
   assert.deepEqual(select({...p,ls,...q}),[0,0]);
  for(const k of ['xr','xk','dr','ph','wp','wd'])assert.deepEqual(select({...p,ls},PR_.SCARF,k),[0,0]);
  assert.deepEqual(select({...p,ls},-1),[0,0]);
 }
 const bare=select({...kit,ls,fol:1,chat:-1});
 if(bare[1])assert([f+4,f+5,f+7].includes(bare[1]));
}
assert(inCoat>100&&oneArm>20&&straps>30&&gestures>25);
for(const [k,expected] of [['wt',4],['wp',4],['tx',4],['ph',4],['wd',8],['dr',8],['w1',0]]){
 const p={...kit,pm:PR_.SCARF};
 assert.equal(item(p,k,false),PR_.SCARF|expected);
 assert.equal(item(p,k,true),-1);
 assert.equal(p.pm,PR_.SCARF);
}
const angle=(p={},k='w2',pr=0,n=510,arm=0)=>{
 Object.assign(PST,{L:arm,R:0,I:.1});return swing({...kit,...p},model,k,pr,n)
};
for(const a of [{sit:1},{act:1},{bug:1},{dog:{}},{inside:1},{fu:.4},{rk:2},{cv:.2},{tip:.25},{handPair:{}}])
 assert.equal(angle(a),.1);
for(const k of ['xr','xk','wt','tx','wd','wp','dr','wb','st'])assert.equal(angle({},k),.1);
for(const pr of [-1,PR_.CUP,PR_.PHONE,PR_.BAG,PR_.TOTE,PR_.DOG])assert.equal(angle({},'w1',pr),.1);
assert.equal(angle({},'w1',0,771),.006);
assert.equal(angle({},'w2',0,510,f+2),.1);
{
 assert(angle() < 0);
 assert(Math.abs(1+angle()-.022)<1e-9);
 assert(shader.includes('aY.w<0.?1.+aY.w:fract(aY.w)'));
 assert(shader.includes('aY.w<0.?0.:ar'));
}
console.log(JSON.stringify({inCoat,oneArm,gestures,straps}));
