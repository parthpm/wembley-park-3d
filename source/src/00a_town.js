/* ---------- the town as it is measured: outlines, roofs, roads, rails and the ground ----------
   data/data.js carries them as whole numbers in one deflated block (source/pipeline/town_pack.py): each number is the step from its neighbour, low bytes first, high bytes after.
   Here they are put back where everything expects them, each exactly the number that was measured. */
/* a block of number lists (WEMBLEY.z, and z in far.js and life.js: source/pipeline/numbers_pack.py): NUMS(z) unpacks it beside the page and gives a function that hands out one list after the other */
const NUMS=async([N,z])=>{let u;
 if(Uint8Array.fromBase64)u=Uint8Array.fromBase64(z);
 else{const s=atob(z);u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i)}
 const b=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());let k=0,at=0;
 return()=>{const n=N[k++],a=new Int32Array(n);for(let i=0;i<n;i++){const v=b[at+i]|b[at+n+i]<<8;a[i]=v>>>1^-(v&1)}at+=2*n;return a}},
 // steps along the rows and down the columns of a sheet w wide, back to heights
 ungrid=(g,w,t=new Int16Array(g.length))=>{for(let i=0;i<t.length;i++)t[i]=g[i]+(i>=w?t[i-w]:0)+(i%w?t[i-1]:0)-(i>=w&&i%w?t[i-w-1]:0);return t};
if(D.z){const get=await NUMS(D.z);delete D.z;
 const paths=st=>{const n=get(),a=get(),d=get(),m=a.length/st,M=d.length/st,p=new Int32Array(st),L=[];let i=0,j=0;for(const c of n){const l=new Array(c*st);if(c){for(let q=0;q<st;q++){let v=p[q]+=a[i+q*m];l[q]=v/10;for(let e=1;e<c;e++){v+=d[j+e-1+q*M];l[e*st+q]=v/10}}i++;j+=c-1}L.push(l)}return L},
 outlines=A=>{paths(2).forEach((p,i)=>A[i].p=p);const n=get(),h=paths(2);let i=0;n.forEach((c,j)=>{A[j].h=h.slice(i,i+=c)})};
 outlines(D.B);const R=D.B.filter(q=>q.rf),V=paths(3),n=get(),c=get();let i=0;R.forEach((q,j)=>{const t=new Array(n[j]);let h=0;for(let e=0;e<t.length;e++){const v=t[e]=h-c[i++];if(v>=h)h=v+1}q.rf.v=V[j];q.rf.t=t});
 outlines(D.areas);paths(2).forEach((p,i)=>D.lines[i].p=p);get();D.chains=paths(3);
 D.ter.th=ungrid(get(),D.ter.nx)}
