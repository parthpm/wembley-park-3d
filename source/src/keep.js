/* ---------- never twice ----------
   Every file of the published page carries a print of its content in its name (H below, written by site.py: name -> print and length). What has been loaded once is kept in the browser's own store under
   that name, so a second visit asks the line for nothing but this small page, and after a release only for what has changed. The page itself is never kept: it always comes from the server and says by itself
   which files belong together, so an old and a new version cannot be mixed. Where the store is missing, full or refused, or the page is opened from disk (H is empty then), files load as they always did. */
window.KEEP=(()=>{const H=/*PRINTS*/{},NAME='wembley-park-1',on=Object.keys(H).length>0&&/^http/.test(location.protocol),now=()=>performance.now(),wait=ms=>new Promise(r=>setTimeout(r,ms)),got=new Map(),ran=new Map(),
 log=[],K={H,on,log,ver:(H['app.js']||[document.lastModified])[0],kept:0,sent:0,busy:0,
 url:f=>H[f]?f.replace(/(\.\w+)$/,'.'+H[f][0]+'$1'):f,
 /* files that phones have in their own size, written by source/pipeline/phone_pictures.py and people_split.py: <name>-p.js sets the same window.W... as <name>.js. Whoever needs one asks for it by its plain name */
 small:/^data\/(tex|rider|nature|rooms|faces|crowd|people1-\d+)\.js$/,pick:f=>K.phone?f.replace(K.small,'data/$1-p.js'):f,
 /* tries of this browser that did not live to the end (00_imports.js counts them), and whether this page is the light one */
 fails:(()=>{try{const a=JSON.parse(localStorage.getItem('wpu-try')||'null');return a&&Date.now()-a.t<9e5?a.n:0}catch{return 0}})()};
{const q=new URLSearchParams(location.search);K.phone=q.has('lite')?true:matchMedia('(pointer:coarse)').matches||K.fails>0}
/* a store that never answers must not hold up the start: after a while the line is asked instead. The time counts only while the page is free: in steps, because a page that has been busy building for two seconds would
   find its own alarm before the answer that has long been there, and load everything again. A store that has answered once is given four times as long */
let alive=0;const soon=async(p,n=30)=>{let done=0;const q=Promise.resolve(p).then(v=>{done=1;alive=1;return v},e=>{done=1;log.push(['store',e?.name])});return Promise.race([q,(async()=>{for(let i=0;!done&&i<(alive?4*n:n);i++)await wait(100);if(!done)log.push(['store','no answer'])})()])};
let box=null;const store=()=>box||(box=(async()=>{/* asking for it can throw at once, where the browser allows no storage */try{if(on&&window.caches)return await soon(caches.open(NAME))}catch(e){log.push(['store',e.name])}})());
/* one try: read piece by piece, so that a line that has gone quiet is noticed (20 s without a byte) and the speed is known. A file that is not exactly as long as it should be does not count */
const fetch_=async(f,high)=>{const c=window.AbortController?new AbortController():null;let q=0;const quiet=()=>{clearTimeout(q);q=setTimeout(()=>c?.abort(),20000)};K.busy++;quiet();try{
 const r=await fetch(K.url(f),{priority:high?'high':'auto',signal:c?.signal});if(!r.ok)throw Error(r.status);const type=r.headers.get('content-type')||'';let b;
 if(r.body?.getReader){const d=r.body.getReader(),P=[];for(;;){const{done,value}=await d.read();if(done)break;P.push(value);quiet()}b=new Blob(P,{type})}else b=await r.blob();
 if(b.size!==H[f][1])throw Error('length '+b.size);K.sent+=+r.headers.get('content-length')||b.size;return b}finally{clearTimeout(q);K.busy--}};
/* into the store, one after another, and only what is what its name says */
let row=Promise.resolve();const put=(f,b)=>{row=row.then(async()=>{const s=await store();if(!s)return;if(window.crypto?.subtle){const h=new Uint8Array(await crypto.subtle.digest('SHA-256',await b.arrayBuffer()));if([...h.slice(0,5)].map(x=>x.toString(16).padStart(2,'0')).join('')!==H[f][0])return log.push([f,'not what it should be'])}
 await s.put(K.url(f),new Response(b,{headers:{'content-type':b.type||'application/octet-stream'}}))}).catch(e=>log.push([f,'not kept',e.name]))};
const find=async f=>{try{return await find_(f)}catch(e){log.push([f,'store',e.name]);return null}},find_=async f=>{const s=await store(),r=s&&await soon(s.match(K.url(f))),b=r&&await soon(r.blob(),60);if(!b)return null;if(b.size===H[f][1])return b;s.delete(K.url(f)).catch(()=>{});return null};
/* the content of a file, asked for once: from the store, else from the line, three tries. null: not to be had now; whoever asks again later gets a new try */
K.get=(f,high)=>{if(!got.has(f)){const p=(async()=>{const t=now();let b=await find(f);if(b){K.kept+=b.size;log.push([f,'kept',Math.round(t),Math.round(now())]);return b}
 for(let i=0;i<3;i++){try{b=await fetch_(f,high);log.push([f,'line',Math.round(t),Math.round(now())]);put(f,b);return b}catch(e){log.push([f,'try '+(i+1),e.message]);if(i<2)await wait(400+1600*i)}}got.delete(f);return null})();got.set(f,p)}return got.get(f)};
/* run a script file; answers true when it has run, false when it could not be had */
const tag=(src,done)=>new Promise(r=>{const s=document.createElement('script');s.src=src;s.onload=()=>{done?.();s.remove();r(true)};s.onerror=()=>{done?.();s.remove();r(false)};document.head.append(s)});
K.run=f=>{f=K.pick(f);if(!ran.has(f)){const p=(async()=>{let ok=false;if(!on||!H[f])for(let i=0;i<3&&!ok;i++){if(i)await wait(400+1600*i);ok=await tag(K.url(f))}else{const b=await K.get(f);got.delete(f);if(b){const u=URL.createObjectURL(b.slice(0,b.size,'text/javascript'));ok=await tag(u,()=>URL.revokeObjectURL(u))}}if(!ok)ran.delete(f);return ok})();ran.set(f,p)}return ran.get(f)};
/* the picture in front of everything is asked for by the page itself, before anything else, and goes into the store out of what the browser has just loaded. The film is not kept: who comes back does without */
K.hold=async(f,o)=>{if(!on)return;try{const s=await store();if(!s||await s.match(K.url(f)))return true;const b=await(await fetch(K.url(f),o)).blob();if(b.size!==H[f][1])return;put(f,b);return true}catch{}};
const tall=matchMedia('(max-aspect-ratio:7/10)').matches,PIC='data/intro-'+(tall?'tall':'wide')+'.jpg',R=document.documentElement.style,mark=v=>{try{return v?localStorage.setItem('wpu-pic',v):localStorage.getItem('wpu-pic')}catch{}};
const front=()=>{const l=document.createElement('link');l.rel='preload';l.as='image';l.href=K.url(PIC);l.fetchPriority='high';document.head.append(l)};
if(on&&mark()===K.url(PIC)){R.setProperty('--pic','none');find(PIC).then(b=>{if(b)K.kept+=b.size;if(!K.shown)R.setProperty('--pic',`url(${b?URL.createObjectURL(b):K.url(PIC)})`)})}else front();
/* once the town stands, old versions go */
K.sweep=async()=>{if(!on)return;try{const s=await store();if(!s)return;const L=new Set(Object.keys(H).map(f=>new URL(K.url(f),location).href));for(const q of await s.keys())if(!L.has(q.url))await s.delete(q)}catch{}};
/* the first files, all asked for at once by this page itself: the town and its code before everything else, the rest as soon as those are here */
K.first=['tex','rider','nature','kit','people','cars','car-suv','car-van','car-fiat','wheels','shops','rooms'];
if(H['app.js']){const A=['app.js','data/data.js','data/styles.js','data/street.js','data/places.js'];if(on)Promise.all(A.map(f=>K.get(f,1))).then(()=>{K.first.forEach(f=>K.get(K.pick('data/'+f+'.js')));/* the picture in front, out of what the browser has just shown */if(mark()!==K.url(PIC))setTimeout(async()=>{if(await K.hold(PIC,{cache:'force-cache'}))mark(K.url(PIC))},3000)});
 K.app=async M=>{const p=K.run('app.js');await Promise.all(A.slice(1).map(async f=>{await K.run(f);window.LP?.()}));if(!await p)throw Error('The town did not arrive. Is there a connection?');const f=window.WPAPP;delete window.WPAPP;return f(...M)}}
return K})();
