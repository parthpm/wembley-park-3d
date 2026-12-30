// Draw sizes and order from the first street and the later kit. The same
// drawings can be reused by geometry that first appears after both uploads.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/14a_kit.js',import.meta.url),'utf8');
const start=source.indexOf(' PRINT=(()=>'),end=source.indexOf('/* corners go straight',start);
assert.ok(start>0&&end>start);
const make=Function('LITE','canv','tex','LEAN','const '+source.slice(start,end)+'return PRINT');
const pages=[
 [[384,144,5],[420,64],[96,96],[420,150],[120,188],[96,120],[160,420],[296,218],[256,48],[160,160,7],[384,72],[256,128],[64,160],[64,80],[180,120],[136,170],[868,428],[1320,363],[672,42],[250,96,2],[160,112],[72,560],[760,300],[620,64],[1000,300],[420,376],[296,394],[72,132,12],[256,128],[512,330],[512,120,11],[150,240,39],[1024,1024],[300,560],[260,896],[48,42],[96,128],[220,352],[200,296,2]],
 [[300,560],[1024,1024],[260,896],[40,52],[256,248],[128,100,2],[256,248],[128,100],[256,248],[128,100],[256,248],[128,100,2],[220,352],[200,296,20]]
].map(page=>page.flatMap(([w,h,n=1])=>Array.from({length:n},()=>[w,h])));
for(const keep of [false,true])for(const lite of [0,1]){
 const z=lite?.5:1;
 let height=0,copy=false,copied;
 const canv=(w,h)=>{
  assert.equal(w,4096*z);if(!copy)assert.ok(h>height);
  const prev=height;height=h;
  return [{width:w,height:h},{
   scale(x,y){assert.equal(x,z);assert.equal(y,z)},
   fillRect(){},save(){},beginPath(){},clip(){},restore(){},
   translate(x,y){this.x=x;this.y=y},
   rect(x,y,w,h){assert.equal(x,0);assert.equal(y,0);this.w=w;this.h=h},
   drawImage(c,x,y,w,h,...d){
    if(copy){
     assert.equal(d[2],w);assert.equal(d[3],h);
     assert.ok(x>=0&&y>=0&&x+w<=c.width&&y+h<=c.height);
     assert.ok(d[0]>=0&&d[1]>=0&&d[0]+w<=4096*z&&d[1]+h<=height);
     assert.ok([x,y,w,h,...d].every(Number.isInteger));
     copied.push([x,y,w,h,...d]);return
    }
    assert.equal(x,0);assert.equal(y,0);assert.equal(c.width,w*z);assert.equal(c.height,h*z);assert.equal(c.height,prev)}
  }]
 };
 const P=make(lite,canv,c=>({source:{data:c}}),{keep});
 for(const [index,page] of pages.entries()){
  const records=[];
  let n=0,x=0,y=0,row=0;
  height=0;copy=false;copied=[];
  for(const [w,h] of page){
   const key=n;
   if(x+w+4>4096){x=0;y+=row+4;row=0}
   const pos=P.add(key,w,h,(g,a,b)=>{
    assert.equal(n++,key);
    assert.equal(w,a);assert.equal(h,b);assert.equal(w,g.w);assert.equal(h,g.h);
    assert.equal(g.x,x);assert.equal(g.y,y);
    assert.ok(g.x>=0&&g.y>=0&&g.x+w<=4096&&(g.y+h)*z<=height)
   });
   const u=pos[0]*4096,v=(1-pos[1])*4096-h;
   assert.equal(Math.abs(u-x)%16,0);assert.equal(Math.abs(v-y)%16,0);
   for(const [X,Y,W,H] of records){
    assert.ok(u+w+12<=X||X+W+12<=u||v+h+12<=Y||Y+H+12<=v,'overlap or lost gutter')
   }
   records.push([u,v,w,h,x,y]);x+=w+4;row=Math.max(row,h);
   assert.equal(P.add(key,w,h,assert.fail),pos);
   assert.deepEqual(pos,[u/4096,1-(v+h)/4096,w/4096,h/4096])
  }
  assert.equal(n,page.length);
  copy=true;
  const {t,k,memo}=P.tex(),c=t.source.data;
  assert.equal(copied.length,records.length);
  for(const [i,[u,v,w,h,x,y]] of records.entries()){
   const X=Math.floor(x*z),Y=Math.floor(y*z),W=Math.ceil((x+w)*z)-X,H=Math.ceil((y+h)*z)-Y;
   assert.deepEqual(copied[i],[X,Y,W,H,X+(u-x)*z,Y+(v-y)*z,W,H])
  }
  assert.equal(memo.size,page.length);assert.ok(P.used<=height/z);
  assert.equal(height/z,4096/k);assert.ok(height/z<=[2560,1024][index]);
  P.held=memo;
  for(const [i,[w,h]] of page.entries())assert.equal(P.add(i,w,h,assert.fail),memo.get(i));
  P.held=null;
  t.onUpdate();
  assert.equal(t.source.data.width,4096*z);assert.equal(t.source.data.height,height);
  assert.equal(c.width,keep?4096*z:0)
 }
}
console.log('All 145 sign placements keep their dimensions, raster grid and gutters in desktop, phone and export modes.');
