// After a merge that git found nothing wrong with: does the script still use a name, or ask for an element of the page, that somebody else took out? Called by check.sh:
// node --expose-internals source/names.cjs <src dir>   -> says which, and ends with 1. Without node's own parser it says nothing.
const fs=require('fs'),path=require('path'),R=process.argv[2];let parse;try{parse=require('internal/deps/acorn/acorn/dist/acorn').parse}catch{process.exit(0)}
const files=fs.readdirSync(R).filter(f=>/^\d.*\.js$/.test(f)).sort(),text=files.map(f=>fs.readFileSync(path.join(R,f),'utf8')),all=text.join('\n'),page=fs.readFileSync(path.join(R,'page.html'),'utf8')+fs.readFileSync(path.join(R,'keep.js'),'utf8'),html=page.replace(/<style>[\s\S]*?<\/style>/g,''),lost=new Map(),say=(k,w)=>(lost.get(k)||lost.set(k,new Set()).get(k)).add(w);
// what the browser brings along
const WEB=new Set(('window document navigator location localStorage sessionStorage matchMedia innerWidth innerHeight devicePixelRatio addEventListener removeEventListener requestAnimationFrame cancelAnimationFrame '+
 'createImageBitmap Image ImageData ImageBitmap HTMLElement HTMLImageElement HTMLCanvasElement HTMLVideoElement FileReader MediaRecorder getComputedStyle screen history requestIdleCallback cancelIdleCallback OffscreenCanvas Path2D '+
 'FontFace arguments AudioContext webkitAudioContext WebGL2RenderingContext WebGLRenderingContext Element Worker VideoFrame DOMMatrix ResizeObserver claude caches indexedDB').split(' '));
const given=new Set([...`${all}\n${page}`.matchAll(/(?:window|globalThis)\??\.([A-Za-z_$][\w$]*)|defineProperty\((?:window|globalThis),'([\w$]+)'/g)].map(m=>m[1]||m[2]));
for(const d of[path.join(R,'../../data')])if(fs.existsSync(d))for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.js'))){for(const m of fs.readFileSync(path.join(d,f),'latin1').matchAll(/window\.([A-Za-z_$][\w$]*)/g))given.add(m[1])}
const scope=(up,fn)=>({up,fn,m:new Set()}),top=scope(null,true),home=s=>{while(!s.fn)s=s.up;return s};let where='';
const names=(p,s)=>{if(!p)return;switch(p.type){case'Identifier':s.m.add(p.name);break;case'ObjectPattern':p.properties.forEach(q=>names(q.argument||q.value,s));break;case'ArrayPattern':p.elements.forEach(q=>names(q,s));break;case'AssignmentPattern':names(p.left,s);break;case'RestElement':names(p.argument,s)}};
// a var belongs to the whole function, wherever it stands
const vars=(n,s)=>{if(!n||typeof n!=='object')return;if(Array.isArray(n))return n.forEach(q=>vars(q,s));if(/Function/.test(n.type||''))return;if(n.type==='VariableDeclaration'&&n.kind==='var')n.declarations.forEach(d=>names(d.id,s));for(const k in n)if(n[k]&&typeof n[k]==='object')vars(n[k],s)};
const hoist=(b,s)=>b.forEach(q=>{if(q.type==='VariableDeclaration')q.declarations.forEach(d=>names(d.id,q.kind==='var'?home(s):s));else if(/^(Function|Class)Declaration$/.test(q.type))s.m.add(q.id.name);else if(q.type==='ImportDeclaration')q.specifiers.forEach(i=>s.m.add(i.local.name))});
const use=(n,s)=>{for(let q=s;q;q=q.up)if(q.m.has(n))return;if(!WEB.has(n)&&!given.has(n)&&!(n in globalThis))say(n,where)};
const walk=(n,s)=>{if(!n||typeof n!=='object')return;if(Array.isArray(n))return n.forEach(q=>walk(q,s));switch(n.type){
 case'Identifier':return use(n.name,s);case'ImportDeclaration':case'BreakStatement':case'ContinueStatement':case'MetaProperty':return;case'LabeledStatement':return walk(n.body,s);
 case'MemberExpression':walk(n.object,s);if(n.computed)walk(n.property,s);return;case'Property':case'PropertyDefinition':case'MethodDefinition':if(n.computed)walk(n.key,s);return walk(n.value,s);
 case'FunctionDeclaration':case'FunctionExpression':case'ArrowFunctionExpression':{const q=scope(s,true);if(n.id)q.m.add(n.id.name);n.params.forEach(p=>names(p,q));vars(n.body,q);walk(n.params,q);if(n.body.type==='BlockStatement'){hoist(n.body.body,q);return walk(n.body.body,q)}return walk(n.body,q)}
 case'BlockStatement':case'StaticBlock':{const q=scope(s);hoist(n.body,q);return walk(n.body,q)}case'ForStatement':case'ForInStatement':case'ForOfStatement':{const q=scope(s),d=n.init||n.left;if(d?.type==='VariableDeclaration')hoist([d],q);for(const k of['init','left','test','update','right','body'])walk(n[k],q);return}
 case'SwitchStatement':{walk(n.discriminant,s);const q=scope(s);n.cases.forEach(c=>hoist(c.consequent,q));n.cases.forEach(c=>{walk(c.test,q);walk(c.consequent,q)});return}case'CatchClause':{const q=scope(s);names(n.param,q);return walk(n.body,q)}
 case'ClassDeclaration':case'ClassExpression':{const q=scope(s);if(n.id)q.m.add(n.id.name);walk(n.superClass,q);return walk(n.body.body,q)}
 case'CallExpression':{const a=n.arguments[0],c=n.callee;if(a?.type==='Literal'&&typeof a.value==='string'&&(c.name==='$'||/^(querySelector|getElementById)$/.test(c.property?.name||''))){const id=c.property?.name==='getElementById'?a.value:(a.value.match(/^#([\w-]+)/)||[])[1];
  // an element counts if the page has it or some file makes it
  if(id&&!html.includes(`id="${id}"`)&&!new RegExp(`(\\.id=|id[:=] ?)["'\`]${id}["'\`]|id=\\\\?"${id}`).test(all))say('#'+id,where)}}}
 for(const k in n)if(n[k]&&typeof n[k]==='object')walk(n[k],s)};
const ast=text.map((t,i)=>{try{return parse(t,{ecmaVersion:'latest',sourceType:'module',allowAwaitOutsideFunction:true,allowReturnOutsideFunction:true}).body}catch(e){console.log('CANNOT READ '+files[i]+': '+e.message);process.exit(1)}});
ast.forEach(b=>{vars(b,top);hoist(b,top)});ast.forEach((b,i)=>{where=files[i];walk(b,top)});
for(const[k,w]of lost)console.log(`GONE BUT STILL USED: ${k} in ${[...w].join(', ')}`);process.exit(lost.size?1:0);
