// Which files does the page ask for?  node source/files.cjs <project folder>  -> ["data/tex.js", ...]; stops with 1 when one of them is not there, or when a name is put together in a way this script does not know.
// Called by check.sh, and by site.py, which sends out these and nothing else: a note or a picture left in data/ stays at home, and a name that was mistyped is noticed here and not by a visitor
const fs=require('fs'),path=require('path'),vm=require('vm'),P=process.argv[2]||path.join(__dirname,'..'),R=P+'/source/src/',bad=[],want=new Set();
const read=f=>fs.readFileSync(R+f,'utf8'),src=fs.readdirSync(R).filter(f=>/^\d.*\.js$|^(keep\.js|page\.html)$/.test(f)).map(f=>[f,read(f)]),data=n=>{const w={};w.window=w;vm.runInNewContext(fs.readFileSync(`${P}/data/${n}.js`,'utf8'),w);return w};
// names made of a beginning and a part: the parts are in the data itself
const people=()=>data('people').WPPL.av.map((_,i)=>i),PARTS={'car-':()=>data('cars').WCARS.map(c=>c.k),'wheels-':()=>Object.keys(data('wheels').WWHEEL.m),'people1-':people,'people2-':people,'intro-':()=>[]};
for(const[f,t]of src){
 // written out in full
 for(const m of t.matchAll(/["'`(](data\/[\w-]+\.(?:js|jpg|webp|png|mp4|webmanifest|woff2))["'`)]/g))want.add(m[1]);
 for(const m of t.matchAll(/["'`](data\/)([\w-]*)(["'`$])/g)){const[,,p,e]=m;if(t.startsWith('$1',m.index+6))continue;/* the pattern of the phone names, below */if(e!=='$'&&PARTS[p]){for(const k of PARTS[p]())want.add(`data/${p}${k}.js`);continue}
  // 'data/'+f+'.js' for each f of a list that stands just before it, or is KEEP.first
  const before=t.slice(Math.max(0,m.index-160),m.index),list=before.match(/\[((?:'[\w-]+',?)+\])[^[\]]*(?:\[[^\]]*\])?[^[\]]*$|(?:K|KEEP)\.first\b[^;]*$/);
  if(e==='$'||p||!list||!/^\w+\s*=>|=>/.test(before.slice(list.index))){bad.push(`${f}: a name put together in a way files.cjs does not know: ${t.slice(m.index,m.index+40)}`);continue}
  const L=list[1]||(read('keep.js').match(/K\.first=\[([^\]]+)\]/)||[])[1];for(const k of L.matchAll(/'([\w-]+)'/g))want.add(`data/${k[1]}.js`)}
 // a script asked for by its address comes past the store, and is sent twice
 for(const m of t.matchAll(/KEEP\.url\('(data\/[\w-]+\.js)'/g))bad.push(`${f}: ${m[1]} is asked for past the store: SLO.file runs it, KEEP.ahead has it ready`)}
// the film and the picture in front of it
for(const a of['tall','wide'])for(const e of['.jpg','.mp4','-hevc.mp4'])want.add(`data/intro-${a}${e}`);
// what phones have in their own size
{const m=read('keep.js').match(/small:\/(.+?)\/,/);if(!m)bad.push('keep.js: no list of the phone files');else for(const f of[...want]){const p=f.replace(new RegExp(m[1]),'data/$1-p.js');if(p!==f)want.add(p)}}
if(fs.existsSync(P+'/data/app.webmanifest'))for(const i of JSON.parse(fs.readFileSync(P+'/data/app.webmanifest','utf8')).icons||[])want.add('data/'+path.basename(i.src));
for(const f of want){const s=fs.lstatSync(P+'/'+f,{throwIfNoEntry:false});if(!s)bad.push(f+' is asked for and is not there');else if(!s.isFile())bad.push(f+' is not a file of its own (a link?)');else if(!s.size)bad.push(f+' is empty')}
if(bad.length){console.error(bad.join('\n'));process.exit(1)}
console.log(JSON.stringify([...want].sort()));
