/* ---------- phones: the pace is held, the picture gives way ----------
   A phone cannot be asked how fast it is, and it changes: warm, it is a third slower; in Low Power Mode Safari shows only 30 pictures a second, however little there is to do. So this watches two things:
   late    pictures that stood longer than one and a half times the pace
   card    how long the graphics card had the last picture in hand: now and then a marker is sent behind a picture, and its arrival is timed. It tells whether the card is what makes them late
   Late pictures decide; the card's time only bears them out. It cannot decide alone: a card with time to spare lowers its own clock and takes longer over the same work. Measured at an even 60 with
   nothing late: 12 ms for the smallest picture and 8 for the largest (6 for either with the clock held up). And an answer that comes while the page is at the next picture waits until that is made.
   So this moves along PHONE.ladder: down within a second, one step at a time; up after a long calm, by trying: at an unknown clock that is the only way to find out. A climb that had to be taken back
   makes the next one wait half a minute, then a minute, then two, so it never swings.
   At the foot of the ladder, and still late: an even 30, with the better picture that twice the time allows. Even beats fast. */
const GOV={on:!!PHONE&&!Q.has('px'),lv:0,due:null,slow:false,pace:1/60,scr:1/60,cap:false,card:0,C:[],gaps:[],n:0,late:0,sum:0,page:0,t:0,calm:0,wait:9000,up:-1e9,still:0,folk:1,crowd:1e4,
 step:()=>PHONE.ladder[GOV.lv],px:()=>Math.max(PHONE.pxLow,(LITE>1?Math.min(1.1e6,PHONE.px):PHONE.px)*GOV.step().px),
 set(l,slow=GOV.slow){l=clamp(l,0,PHONE.ladder.length-1);if(l===GOV.lv&&slow===GOV.slow)return;GOV.lv=l;GOV.slow=slow;const s=GOV.step();if(!TUNE.fixed)setPx(pxMax());CUT.far=s.far;GOV.C.length=0;GOV.n=GOV.late=GOV.sum=GOV.page=0;try{localStorage.setItem('wpu-pace',JSON.stringify({l,slow,t:Date.now()}))}catch{}},
 /* the last visit knew how fast this phone is: begin one step better than it ended */
 first(){if(!GOV.on)return;try{const a=JSON.parse(localStorage.getItem('wpu-pace')||'null');if(a&&Date.now()-a.t<3*864e5&&!Q.has('shot')){const l=clamp((a.l|0)-1,0,PHONE.ladder.length-1);GOV.lv=GOV.lv0=l;CUT.far=GOV.step().far}}catch{}},
 // called at every refresh of the screen: is it time for a picture?
 skip(now,gap){const r=now-(GOV.r||now);GOV.r=now;if(r>2&&r<60){GOV.gaps.push(r);if(GOV.gaps.length>=40){/* the screen's own beat: slow pictures only make gaps longer, so the shorter ones tell */const g=GOV.gaps.sort((a,b)=>a-b)[8]/1000;GOV.gaps.length=0;GOV.scr=g;GOV.cap=g>.026}}
  // nobody rides, steers or looks round: 30 is plenty, and the phone cools
  const idle=HAND.covered()||now-GOV.still>PHONE.idle*1000&&HAND.standing()&&!SLO.on&&!SLO.film;GOV.pace=Math.max(GOV.slow||idle?1/30:1/60,GOV.scr*Math.max(1,Math.round((1/62)/GOV.scr)));GOV.idle=idle;return gap<GOV.pace-GOV.scr*.45},
 mark(){if(GOV.busy||GOV.k++%20)return;const gl=renderer.getContext(),y=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);if(!y)return;gl.flush();const t=performance.now(),c=GOV.mc||(GOV.mc=new MessageChannel());GOV.busy=true;c.port1.onmessage=()=>{const d=performance.now()-t,s=gl.clientWaitSync(y,0,0);if(s===gl.TIMEOUT_EXPIRED&&d<60){if(d<4||(GOV.w=!GOV.w))c.port2.postMessage(0);else setTimeout(()=>c.port2.postMessage(0),1);return}gl.deleteSync(y);GOV.busy=false;if(s===gl.WAIT_FAILED)return;GOV.C.push(d);if(GOV.C.length>5)GOV.C.shift();GOV.card=GOV.C.slice().sort((a,b)=>a-b)[GOV.C.length>>1]};c.port2.postMessage(0)},k:0,
 // Keep isolated pauses out of the pacing history. On a weak phone
 // *every* frame can take over a quarter second. Discarding them all
 // freezes the governor at the most expensive level indefinitely.
 stalls:0,
 accept(gap,busy){
  if(gap<=.25){GOV.stalls=0;return true}
  if(!GOV.on||busy||!window.READY||GOV.idle||TUNE.fixed||document.hidden||HAND.covered()){
   GOV.stalls=0;return false
  }
  return ++GOV.stalls>=4
 },
 // after every picture. build: the town is still being made beside the ride, so a late picture says nothing about the card
 look(raw,now,build){if(!GOV.on||TUNE.fixed||document.hidden||HAND.covered())return;GOV.mark();/* the crowd comes and goes one by one, not all at once */const s=GOV.step(),e=Math.min(1,raw*.5);GOV.folk+=(s.folk-GOV.folk)*e;GOV.crowd=GOV.crowd>900&&s.crowd<900?400:GOV.crowd+(s.crowd-GOV.crowd)*e;
  /* building sends shapes and pictures to the card all the time: that is not what riding costs. Two steps down at most meanwhile, and when it is over a fresh start */if(!GOV.fresh&&window.READY&&!build){GOV.fresh=true;/* once only: places built on the way later are part of riding */GOV.t0=now+1600;/* by then the screen's own beat is known */GOV.C.length=0;GOV.n=GOV.late=GOV.sum=GOV.page=0;GOV.wait=Math.min(GOV.wait,3000);GOV.trial=null;GOV.up=-1e9;GOV.set(GOV.lv,false);GOV.due=GOV.lv0||0;GOV.calm=GOV.t=now;return}
  /* a larger picture only when nobody is on the move: new memory for it is a stop of its own */const still=SLO.calm()&&!SLO.win&&SLO.rested(700);if(GOV.due!=null&&(still||GOV.lv<=GOV.due)){GOV.set(GOV.due);GOV.due=null;GOV.calm=GOV.t=now;return}const tgt=GOV.pace*1000;GOV.n++;GOV.sum+=raw*1000;GOV.page+=APP.ms[0]+APP.ms[1];if(!build&&raw*1000>Math.max(tgt*1.5,24))GOV.late++;
  if(GOV.sum<750||GOV.n<12)return;const n=GOV.n,late=GOV.late/n,page=GOV.page/n,full=GOV.C.length>=3,c=full?GOV.card:0,since=now-GOV.t;GOV.n=GOV.late=GOV.sum=GOV.page=0;if(GOV.idle)return;if(!GOV.t0)GOV.t0=now+1500;/* the first pictures of a ride are never even */if(now<GOV.t0)return;
  /* 30 a second: is it Low Power Mode, or does the card just miss the 60? A short try two steps lower tells. If nothing changes it is the phone's own wish: back to the better picture, and leave it alone */
  if(!GOV.cap)GOV.known=false;if(GOV.trial){if(now-GOV.trial.t<3500)return;const l=GOV.trial.l;GOV.trial=null;GOV.calm=GOV.t=now;if(GOV.cap){GOV.known=true;GOV.set(l);return}}
  else if(GOV.cap&&!GOV.known&&!GOV.slow&&full){if(c<9||GOV.lv===PHONE.ladder.length-1)GOV.known=true;else{GOV.trial={l:GOV.lv,t:now};GOV.set(GOV.lv+2);return}}
  const over=late>.25||late>.04&&c>tgt*(GOV.slow?.8:.68)||tgt>30&&c>tgt*1.1/* at 30 pictures more than a whole one is no slow clock any more */,rough=late>.6||late>.04&&c>tgt*1.3;/* 30 because Safari says so: nothing is late then */if(over&&since>700){GOV.calm=now;if(build&&GOV.lv>=2)return;const end=GOV.lv===PHONE.ladder.length-1;if(end&&(GOV.slow||GOV.cap||since<2500||late<.08&&c<tgt*.95))return;if(now-GOV.up<15000)GOV.wait=Math.min(240000,Math.max(30000,GOV.wait*2));GOV.up=-1e9;GOV.t=now;GOV.due=null;if(end){const l=Math.max(0,GOV.lv-2);GOV.set(still?l:GOV.lv,true);if(!still)GOV.due=l}else GOV.set(GOV.lv+(rough?2:1));return}
  if(late>.04||GOV.slow&&c>tgt*.5||page>tgt*.6){GOV.calm=now;return}
  if(now-GOV.calm<GOV.wait||since<GOV.wait||!still)return;const k=now-GOV.calm>2*GOV.wait?2:1;/* earned on the way, taken at the first halt */GOV.calm=now;
  if(GOV.slow){/* back to 60 only if there is a good chance of it: a card at 30 pictures has its clock low */if(full&&c<14&&page<8){GOV.up=GOV.t=now;GOV.wait=Math.max(GOV.wait,45000);GOV.set(PHONE.ladder.length-1,false)}else if(GOV.lv&&full)GOV.set(GOV.lv-1)}else if(GOV.lv&&full){GOV.up=GOV.t=now;GOV.set(GOV.lv-k)}},t0:0};
if(GOV.on){for(const k of['pointerdown','pointermove','touchstart','touchmove','keydown'])addEventListener(k,()=>{GOV.still=performance.now()},{passive:true});GOV.first()}
