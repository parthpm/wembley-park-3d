/* Optional conditions for the site, never the player's location. A late
   answer cannot undo a scene change or take over the cinematography. */
{
 const btn=$('#liveSky'),credit=$('#meteo');
 let request=null,prior=null,again=0,suspended=false;
 const paint=()=>{
  const w=LONDON.now;
  btn.querySelector('span').textContent=w?w.clock+'  '+w.temp+'°C':request?'Checking…':'Live weather';
  btn.setAttribute('aria-pressed',String(!!w));
  btn.title=w?'London time and temperature. Restore previous light':request?'Cancel weather check':'Use the current time and weather at Wembley Park';
  btn.setAttribute('aria-label',btn.title);
  credit.hidden=!w
 };
 LONDON.stop=restore=>{
  clearTimeout(again);again=0;suspended=false;
  request?.abort();request=null;LONDON.now=null;
  if(restore&&prior)lightTo(prior[0],prior[1],match);
  prior=null;paint()
 };
 const schedule=ms=>{clearTimeout(again);again=setTimeout(check,ms)};
 async function check(){
  again=0;
  if(document.hidden){suspended=true;return}
  if(mode==='cine'||!window.RIDE||LIGHT.busy||LIGHT.on){schedule(1200);return}
  const ctrl=request=new AbortController(),timer=setTimeout(()=>ctrl.abort(),6500);
  paint();
  try{
   const url='https://api.open-meteo.com/v1/forecast?latitude=51.556&longitude=-0.279&current=temperature_2m,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m&timezone=Europe%2FLondon';
   const r=await fetch(url,{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});
   if(!r.ok)throw Error('Weather unavailable');
   const w=LONDON.read(await r.json(),Date.now());
   if(request!==ctrl)return;
   if(document.hidden){suspended=true;return}
   if(mode==='cine'){schedule(15000);return}
   prior??=[tod,wx];
   LONDON.now=w;
   lightTo(w.hr,w.wx,match);
   schedule(900e3)
  }catch{
   if(request!==ctrl)return;
   if(mode==='cine'){schedule(15000);return}
   LONDON.stop(true);toast('Live weather unavailable')
  }finally{
   clearTimeout(timer);if(request===ctrl){request=null;paint()}
  }
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&request){
   request.abort();request=null;suspended=true;paint()
  }else if(!document.hidden&&suspended){suspended=false;check()}
 });
 btn.onclick=()=>{if(request||LONDON.now||again||suspended)LONDON.stop(true);else check()};
 paint();
 if(Q.has('live'))schedule(100)
}
