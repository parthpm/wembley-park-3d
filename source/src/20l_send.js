/* ---------- send this view ----------
   A link that opens where you are now, on the same thing, looking the same way, in the same light. A phone hands it to its own list of friends and apps with the picture of this moment;
   a computer copies it. Read in page.html (SENT), carried out like the same tab loaded again (comeBack in 20d_guide.js) */
{const b=$('#send'),r=(v,k)=>+(+v||0).toFixed(k),turn=a=>Math.atan2(Math.sin(a),Math.cos(a));
 const link=()=>{const V=viewNow(),n=[r(V.b[0],1),r(V.b[1],1),r(turn(V.b[2]),3),r(V.b[3],1),V.b[4]|0,...V.c.map(q=>r(q,1)),r(turn(V.l[0]),3),r(V.l[1],3),r(V.l[2],3),...V.w.map(q=>r(q,1)),r(V.tod,2),Math.max(0,['clear','rain','cloud'].indexOf(V.wx)),V.match?1:0];return location.origin+location.pathname+'#at='+V.m[0]+n.map(q=>'_'+q).join('')};
 const picture=()=>new Promise(y=>{try{comp.render();const k=Math.min(1,1600/Math.max(el.width,el.height)),c=document.createElement('canvas');c.width=el.width*k|0;c.height=el.height*k|0;c.getContext('2d').drawImage(el,0,0,c.width,c.height);c.toBlob(q=>y(q&&new File([q],'wembley-park.jpg',{type:'image/jpeg'})),'image/jpeg',.88)}catch{y(null)}});
 let busy=false;b.onclick=async()=>{if(busy||!window.RIDE)return;busy=true;const url=link();el.focus();try{
   if(touch&&navigator.share){const f=await picture(),d={title:'Wembley Park',url};if(f&&navigator.canShare?.({...d,files:[f]}))d.files=[f];try{await navigator.share(d)}catch(e){/* put away again: nothing to say. Not allowed: copy it */if(e.name!=='AbortError')throw e}}
   else{await navigator.clipboard.writeText(url);toast('Link to this view copied')}
  }catch{try{await navigator.clipboard.writeText(url);toast('Link to this view copied')}catch{toast('The link could not be copied')}}busy=false};
 /* the address is used once: from here on the tab remembers where one is by itself */
 if(window.SENT)try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
 // A second link in the same tab needs a separate document. A fragment-only
 // reload can make Back switch the saved state while leaving the new game live.
 // keep.js removes the temporary version query as the new page opens.
 addEventListener('hashchange',()=>{
  if(!/^#at=/.test(location.hash))return;
  const u=new URL(location.href);u.searchParams.set('v',Date.now());location.replace(u)
 });
}
