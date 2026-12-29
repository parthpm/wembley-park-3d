// What is sent to the visitor needs no comments and no indentation: they stay here in the sources. Called by site.py:
//   node --expose-internals strip.cjs < in.js > out.js        with GLSL=1 also inside shader texts (see glsl below)
// It goes by node's own parser, token by token, so it never guesses where a string, a pattern or a shader begins. Afterwards both versions are parsed and compared: if they do not mean
// exactly the same, or there is no parser in this node, the text goes out as it came in.
const fs=require('fs');let A=null;try{A=require('internal/deps/acorn/acorn/dist/acorn')}catch{}
const opt={ecmaVersion:'latest',sourceType:'module',allowAwaitOutsideFunction:true,allowReturnOutsideFunction:true};
const word=c=>c!==undefined&&(/[\w$\\]/.test(c)||c>'\x7f');
function strip(src){const T=[];A.parse(src,{...opt,onToken:t=>T.push(t)});let o='',end=0,prev='',tail='';
 // Read the last byte of the latest token. Reading the last byte of
 // the entire result at each line break repeatedly flattens a string
 // that grows to several megabytes. Empty templates can carry a gap.
 for(const t of T){if(t.start<end)continue;const gap=src.slice(end,t.start),s=src.slice(t.start,t.end);
  // inside a template the text belongs to the string: every character stays
  if(t.type.label==='template'||t.type.label==='invalidTemplate'){o+=gap+s;end=t.end;if(s)prev=tail=s.at(-1);else if(gap)tail=gap.at(-1);continue}
  // a line's end can be the end of a statement, so one stays wherever there was one, unless the line cannot end there
  if(gap){const nl=/[\n\r\u2028\u2029]/.test(gap);if(nl){if(o&&!";,{([".includes(tail))o+='\n'}else if(word(prev)&&word(s[0])||prev&&'+-/<>=!&|*?.'.includes(prev)&&'+-/<>=!&|*?.'.includes(s[0])||/\d/.test(prev)&&s[0]==='.')o+=' '}
  o+=s;end=t.end;if(s)prev=tail=s.at(-1)}
 return o}
const same=(a,b)=>{if(a===b)return true;if(typeof a!=='object'||typeof b!=='object'||!a||!b)return typeof a==='bigint'?a===b:Object.is(a,b);if(a instanceof RegExp)return String(a)===String(b);if(Array.isArray(a))return Array.isArray(b)&&a.length===b.length&&a.every((x,i)=>same(x,b[i]));
 const k=Object.keys(a).filter(k=>k!=='start'&&k!=='end'&&k!=='loc'),l=Object.keys(b).filter(k=>k!=='start'&&k!=='end'&&k!=='loc');return k.length===l.length&&k.every(q=>same(a[q],b[q]))};
const safe=src=>{if(!A)return src;/* what is no program at all is a fault in the sources: say so, publish nothing */if(require.main===module)try{A.parse(src,opt)}catch(e){process.stderr.write('strip.cjs: cannot be read: '+e.message+'\n');process.exit(1)}let o;try{o=strip(src);if(!same(A.parse(src,opt),A.parse(o,opt)))throw Error('not the same program')}catch(e){process.stderr.write('strip.cjs: left as it was: '+e.message+'\n');return src}return o};
module.exports={strip:safe,raw:strip,same:(a,b)=>same(A.parse(a,opt),A.parse(b,opt)),parser:!!A};
if(require.main===module)process.stdout.write(safe(fs.readFileSync(0,'utf8')));
