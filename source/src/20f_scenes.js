/* ---------- scenes: every light and weather is one key away, and always on show ---------- */
const SCENES=[['Day',16,'clear',0],['Golden hour',18.7,'clear',0],['Night',22,'clear',0],['Rain',17,'rain',0],['Match day',14.2,'clear',1],['Film']];let scOn=0,scFrom='ride';
function scene_(i){const s=SCENES[i];if(!s||mode==='intro')return;if(i===5){if(mode==='cine'&&cs.film)return;scFrom=mode==='drone'||mode==='walk'?mode:'ride';if(document.pointerLockElement)document.exitPointerLock();playShot(0,true);return}
 // a blink, so the light is new when your eyes open
 const b=$('#blink');b.style.opacity=1;setTimeout(()=>{tod=s[1];wx=s[2];press('#wx',wx);$('#tod').value=tod;if(match!==!!s[3])setMatch(!!s[3]);setSky(true);scMark();setTimeout(()=>b.style.opacity=0,70)},170)}
function scMark(){let k=-1;SCENES.forEach((s,i)=>{if(i<5&&Math.abs(tod-s[1])<.02&&wx===s[2]&&match===!!s[3])k=i});if(k===scOn)return;scOn=k;document.querySelectorAll('#scenes button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k))}
SCENES.forEach((s,i)=>{const b=document.createElement('button'),k=document.createElement('kbd');k.textContent=i+1;b.append(k,s[0]);b.setAttribute('aria-pressed',i===0);b.onclick=()=>{scene_(i);el.focus();audioOn();if(i<5)capture()};$('#scenes').append(b)});
function endFilm(){stopCine();setMode(scFrom);capture()}
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.repeat||/INPUT|SELECT/.test(e.target.tagName)&&e.target.type!=='range')return;if(mode==='cine'&&cs.film&&!/^(Shift|Alt|Meta|Control)/.test(e.code)){e.preventDefault();e.stopImmediatePropagation();endFilm();return}const m=/^(?:Digit|Numpad)([1-6])$/.exec(e.code);if(m)scene_(m[1]-1)},true);
el.addEventListener('pointerdown',()=>{if(mode==='cine'&&cs.film)endFilm()});
{const s=setSky;setSky=function(f){s(f);scMark()}}
