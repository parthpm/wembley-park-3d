/* Solar coordinates at Wembley. The match-day clock is frozen on
   16 May 2026. Only the optional weather feed changes that date.
   Fractional-year equations from NOAA's General Solar Position Calculations.
   All angles are in radians. 12.96 is local solar noon in BST on match day. */
const LONDON=(()=>{
 const lat=rad(51.556),lon=-.279;
 const may={dec:rad(19.1),noon:12.96};
 const local=ms=>{
  const day=new Date(ms),year=day.getUTCFullYear(),start=Date.UTC(year,0,1);
  const g=Math.PI*2*(ms-start-432e5)/(Date.UTC(year+1,0,1)-start);
  const c=Math.cos,s=Math.sin;
  const eq=229.18*(.000075+.001868*c(g)-.032077*s(g)-.014615*c(2*g)-.040849*s(2*g));
  const dec=.006918-.399912*c(g)+.070257*s(g)-.006758*c(2*g)+.000907*s(2*g)-.002697*c(3*g)+.00148*s(3*g);
  return {dec,noon:12-(eq+4*lon)/60,hr:day.getUTCHours()+day.getUTCMinutes()/60,clock:day.toISOString().slice(11,16)}
 };
 function sun(t,day){
  const {dec,noon}=day||may,h=rad((t-noon)*15);
  const el=Math.asin(Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(h));
  const az=Math.atan2(-Math.cos(dec)*Math.sin(h),Math.sin(dec)*Math.cos(lat)-Math.cos(dec)*Math.sin(lat)*Math.cos(h));
  return {el,az}
 }
 function read({current:w,utc_offset_seconds:offset},now){
  if(!w||![0,3600].includes(offset)||![w.temperature_2m,w.weather_code,w.precipitation,w.cloud_cover,w.wind_speed_10m,w.wind_direction_10m].every(Number.isFinite))throw Error('Missing conditions');
  const stamp=Date.parse(w.time+'Z')-offset*1e3;
  if(!(now-stamp>=-60e3&&now-stamp<=45*60e3))throw Error('Outdated conditions');
  const day=local(now+offset*1e3);day.noon+=offset/3600;
  const wet=w.precipitation>0||w.weather_code>=51,cloudy=w.cloud_cover>=55||[3,45,48].includes(w.weather_code);
  const wind=Math.min(5,w.wind_speed_10m/3.6*.48),a=rad(w.wind_direction_10m);
  return {...day,wx:wet?'rain':cloudy?'cloud':'clear',temp:Math.round(w.temperature_2m),cover:clamp(w.cloud_cover,0,100),
   dx:-wind*Math.sin(a),dz:wind*Math.cos(a),amount:clamp(.25+w.precipitation,.25,1)}
 }
 // The film keeps its photographed clouds. On the clear afternoon use
 // the second daylight sampler to reveal the high blue sky. Fade it out
 // before the lower sun needs that sampler for the golden hour instead.
 function blue(elevation,match,live){
  const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
  return mode==='cine'?0:ease((elevation-30)/12)*(live?ease((50-live.cover)/40):+!match)
 }
 // Wind at the street uses the same sheltered speed as falling rain.
 // Wind direction is where it comes from. In scene coordinates east
 // is +x and south is +z. The gust amplitude is limited at high speeds.
 function breeze(out,w,rain){
  if(!w)return rain?out.set(-1,0,1.06):out.set(1,0,1);
  const speed=Math.hypot(w.dx,w.dz);
  return speed<.001?out.set(1,0,0):out.set(w.dx/speed,w.dz/speed,Math.min(1.7,speed*.46))
 }
 return {read,sun,blue,breeze,now:null,active:()=>LONDON.now&&mode!=='cine'?LONDON.now:null}
})();
