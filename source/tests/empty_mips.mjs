// Empty texture storage is filled over several turns. Three still allocates
// all mip levels, but should skip the first filter until there is data.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const text=readFileSync(new URL('../src/00c_memory.js',import.meta.url),'utf8');
const skip=Function(text.slice(text.indexOf('const skipEmptyMips='),text.indexOf('/* Phones: a picture larger'))+'return skipEmptyMips')();
for(const isDataArrayTexture of [false,true]){
 const events=[],gl={TEXTURE_2D:1,TEXTURE_2D_ARRAY:2,generateMipmap(k){assert.equal(this,gl);events.push(k)}};
 const mip=gl.generateMipmap,target=isDataArrayTexture?2:1;
 const r={
  getContext:()=>gl,
  initTexture(t){
   assert.equal(this,r);
   if(t.fail)throw Error('cancelled');
   if(t.generateMipmaps)gl.generateMipmap(t.isDataArrayTexture?2:1);
   t.onUpdate?.();
   return 'ok'
  }
 };
 const filled={source:{dataReady:true},generateMipmaps:true,isDataArrayTexture};
 const empty={...filled,source:{dataReady:false}};
 skip(r);
 assert.equal(r.initTexture(empty),'ok');
 assert.equal(gl.generateMipmap,mip);
 assert.deepEqual(events,[]);
 gl.generateMipmap(target);
 r.initTexture(filled);
 r.initTexture({...empty,onUpdate:()=>r.initTexture(filled)});
 assert.deepEqual(events,[target,target,target]);
 assert.throws(()=>r.initTexture({...empty,fail:true}),/cancelled/);
 assert.equal(gl.generateMipmap,mip);
 assert.equal(r.initTexture({...empty,generateMipmaps:false}),'ok');
 assert.deepEqual(events,[target,target,target]);
}
console.log('Empty filtering skipped for strips and layers. Real uploads, nested callbacks and cancellation preserve GL state.');
