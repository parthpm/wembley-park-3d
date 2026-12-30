// A compressed texture can still be in several units while three.js
// believes the original handle is bound. Track direct and internal binds.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const s=readFileSync(new URL('../src/01f_squeeze.js',import.meta.url),'utf8');
const a=s.indexOf('function squeezeBindings('),b=s.indexOf('const SQUEEZE=',a);
assert.ok(a>=0&&b>a);
const track=Function(s.slice(a,b)+'return squeezeBindings')();
for(const n of [8,32,192]){
 const T=901,T2=101,TA=102;
 let u=n-2,reads=0,selects=0;
 const bindings={[T2]:Array(n).fill(null),[TA]:Array(n).fill(null)};
 const gl={
  TEXTURE0:T,TEXTURE_2D:T2,TEXTURE_2D_ARRAY:TA,
  TEXTURE_BINDING_2D:201,TEXTURE_BINDING_2D_ARRAY:202,
  ACTIVE_TEXTURE:301,MAX_COMBINED_TEXTURE_IMAGE_UNITS:302,
  activeTexture(k){assert.ok(k>=T&&k<T+n);u=k-T;selects++},
  bindTexture(k,t){assert.equal(this,gl);bindings[k][u]=t},
  deleteTexture(t){
   assert.equal(this,gl);
   for(const list of Object.values(bindings))for(let i=0;i<n;i++)if(list[i]===t)list[i]=null
  },
  getParameter(k){
   reads++;
   if(k===301)return T+u;
   if(k===302)return n;
   return bindings[k-100][u]
  }
 };
 const flat={},array={},other={},out={},aOut={};
 bindings[T2][0]=bindings[T2][n-1]=flat;
 bindings[TA][0]=bindings[TA][n-2]=array;
 const {active,bind,del,cur,swap}=track(gl);
 assert.equal(active(),T+n-2);assert.equal(cur(TA),array);
 assert.equal(cur(T2),null);
 gl.activeTexture(T+n-3);bind(T2,other);bind(TA,array);
 swap(TA,array,aOut);
 assert.equal(active(),T);
 assert.equal(cur(TA),aOut);assert.equal(cur(T2),flat);
 swap(T2,flat,out);
 assert.equal(cur(T2),out);
 assert.deepEqual(bindings[TA].filter(Boolean),[aOut,aOut,aOut]);
 assert.deepEqual(bindings[T2].filter(Boolean),[out,other,out]);
 assert.ok(reads<=2+2*n);
 reads=selects=0;
 const next={};
 swap(TA,aOut,next);
 assert.ok(selects<=4);assert.equal(reads,0);
 del(next);del(out);del(null);
 for(let i=0;i<n;i++){
  gl.activeTexture(T+i);assert.equal(cur(TA),null);assert.equal(cur(T2),i===n-3?other:null);
  assert.equal(active(),T+i)
 }
 assert.equal(reads,0)
}
console.log('Restored and deleted shared texture bindings across 8, 32 and 192 units without repeat queries.');
