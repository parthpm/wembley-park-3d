// ES 3.00 section 3.6. Catch a reserved declaration in a shader string
// during packaging, before anyone has to start the town and compile it.
// This quick check supplements a full WebGL2 run. It cannot see a name
// assembled from multiple expressions or every comma-separated declarator.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const dir=process.argv[2]||fileURLToPath(new URL('../src/',import.meta.url));
const reserved=new Set((`attribute varying coherent volatile restrict readonly writeonly
atomic_uint layout centroid flat smooth noperspective patch sample
subroutine common partition active asm class union enum typedef template
this resource goto inline noinline public static extern external interface
long short half fixed unsigned superp input output hvec2 hvec3 hvec4
fvec2 fvec3 fvec4 sampler3DRect filter sizeof cast namespace using`).split(/\s+/));
const declarations=/\b(?:float|u?int|bool|[bui]?vec[234]|mat[234](?:x[234])?|(?:[iu]?sampler)(?:2D|Cube|3D)(?:Array)?(?:Shadow)?|void|struct)\s+([a-zA-Z_]\w*)\s*(?=[,;=\[/({)])/g;
const failures=[];
for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.js'))){
 const text=fs.readFileSync(path.join(dir,file),'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,c=>c.replace(/[^\n]/g,' '));
 for(const m of text.matchAll(declarations)){
  if(reserved.has(m[1]))failures.push(file+':'+text.slice(0,m.index).split('\n').length+' reserved GLSL identifier '+m[1])
 }
}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1}
