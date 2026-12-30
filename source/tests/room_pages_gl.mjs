// Reuse a room slot several times after the first draw. Every attribute
// in the graphics buffer must match an ordinary CPU cache byte for byte.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const part=(file,start,end)=>{
 const s=readFileSync(new URL('../src/'+file+'.js',import.meta.url),'utf8');
 const i=s.indexOf(start),j=s.indexOf(end,i);
 assert.ok(i>=0&&j>i,'Cannot locate '+start);
 return s.slice(i,j)
};
const bindings=readFileSync(new URL('../src/00j_uploads.js',import.meta.url),'utf8');
const source=part('00c_memory','const gone=','/* A list that is written')+
 part('16d_rooms',' const roomPages=',' const g=new THREE.BufferGeometry(),putRoom=')+'({roomPages,roomIndices})';
const browser=await chromium.launch({executablePath:process.env.BROWSER||undefined});
try{
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',e=>{if(e.type()==='error'||/INVALID_/.test(e.text()))errors.push(e.text())});
 await page.addScriptTag({path:fileURLToPath(new URL('../../data/renderer.js',import.meta.url))});
 const result=await page.evaluate(([source,bindings])=>{
  const THREE=WPRenderer,renderer=new THREE.WebGLRenderer(),gl=renderer.getContext(),N=6144;
  const uploadBuffer=eval(bindings+'\nuploadBindings')(gl);
  renderer.setSize(8,8);
  const run=(LITE,keep)=>{
   const LEAN={keep,mb:0},{roomPages,roomIndices}=eval(source),g=new THREE.BufferGeometry(),write=roomPages(g,N);
   const attrs=Object.values(g.attributes),expected=attrs.map(a=>new a.array.constructor(a.array.length));
   const buffers=new Map(),data=attrs.map(a=>new a.array.constructor(4*900));
   for(const a of attrs){
    const f=a.onUploadCallback;
    a.onUpload(function(){buffers.set(a,gl.getParameter(gl.ARRAY_BUFFER_BINDING));f.call(a)})
   }
   const ia=new THREE.BufferAttribute(new Uint32Array(3000),1);
   ia.setUsage(THREE.DynamicDrawUsage);g.setIndex(ia);
   // Room coordinates are local to each pane. Match the manual bound on the real mesh.
   g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e6);
   const indices=roomIndices(ia,keep),indexData=new Uint32Array(ia.count);
   const put=(i,n,v)=>{
    const page=Uint32Array.from({length:n},(_,k)=>k%12);
    indexData.set(page.map(q=>q+v),i);
    const slot={i,n,v};indices.write(slot,page);
    return slot
   };
   const callback=ia.onUploadCallback;
   ia.onUpload(function(){buffers.set(ia,gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING));callback.call(ia)});
   const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,1,.1,10);
   const mesh=new THREE.Mesh(g,new THREE.MeshBasicMaterial());
   mesh.frustumCulled=false;scene.add(mesh);cam.position.z=2;
   const paint=(off,n,k)=>{
    for(let i=0;i<data.length;i++){
     const d=data[i];
     for(let j=0;j<d.length;j++)d[j]=(i*37+k+j*331)%49999-25000;
     expected[i].set(d.subarray(0,n*4),off*4)
    }
    write(off*4,n*4,...data)
   };
   const check=slots=>{
    const order=[];
    const n=indices.order(slots,order);
    if(n!==slots.reduce((sum,s)=>sum+s.n,0)||order.some((x,i)=>x!==slots[i]))throw Error('changed room order');
    g.setDrawRange(0,n);
    renderer.render(scene,cam);
    if(!buffers.has(ia))throw Error('missing index buffer');
    const contents=new Uint32Array(ia.count);
    gl.bindBuffer(gl.COPY_READ_BUFFER,buffers.get(ia));
    gl.getBufferSubData(gl.COPY_READ_BUFFER,0,contents);
    gl.bindBuffer(gl.COPY_READ_BUFFER,null);
    let at=0;
    for(const s of slots)for(let k=0;k<s.n;k++){
     const pos=s.i+k;
     if(contents[keep?at++:pos]!==indexData[pos])throw Error('stale index at '+pos);
    }
    if(ia.array.length!==(!LITE&&!keep?0:ia.count))throw Error('unexpected index retention');
    if(gl.getParameter(gl.COPY_WRITE_BUFFER_BINDING)!==null)throw Error('left copy buffer bound');
    for(let i=0;i<attrs.length;i++){
     const a=attrs[i],out=new expected[i].constructor(N*4);
     if(!buffers.has(a))throw Error('missed attribute '+i);
     gl.bindBuffer(gl.COPY_READ_BUFFER,buffers.get(a));
     gl.getBufferSubData(gl.COPY_READ_BUFFER,0,out);
     gl.bindBuffer(gl.COPY_READ_BUFFER,null);
     for(let j=0;j<out.length;j++)if(out[j]!==expected[i][j])throw Error('wrong page '+i+' at '+j);
     if(a.count!==N||a.array.length!==(!LITE&&!keep?0:N*4))throw Error('invalid page length')
    }
   };
   paint(0,900,11);paint(1024,257,14);
   const a=put(0,111,500),b=put(1024,600,100);check([a,b]);
   paint(512,800,29);paint(1024,77,43);paint(4096,0,7);
   const c=put(0,87,800);check([b,c]);check([b]);
   paint(N-73,73,12);paint(0,40,45);
   const d=put(2904,96,5100);check([b,c,d]);check([d,b]);
   g.dispose();mesh.material.dispose();
   return {LITE,keep,freed:Math.round(LEAN.mb*1e6),expected:N*28+ia.count*4,error:gl.getError()}
  };
  const data=[run(0,false),run(0,true),run(1,false)];
  renderer.dispose();return data
 },[source,bindings]);
 for(const {LITE,keep,freed,expected,error} of result){
  assert.equal(error,0);assert.equal(freed,LITE||keep?0:expected)
 }
 assert.deepEqual(errors,[]);
 console.log('All room page uploads and slot replacements match on desktop, phone and export paths.')
}finally{await browser.close()}
