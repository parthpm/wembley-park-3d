// A real cold visit, a ride down Olympic Way and a return in the same browser.
// node source/tests/benchmark.mjs [published URL or game folder] [phone]
// PW points at a project with Playwright. BROWSER can name a Chromium binary.
// WIDTH, HEIGHT, DPR, FRAMES, VISITS and TIMEOUT (ms per phase) can be varied.
// SIM_SECONDS=2.4 replaces the frame count with a duration on the bike clock.
// RIDE_SECONDS=98 uses elapsed seconds after motion instead.
// Compare all modes. Intervals, metres, and overshoot are reported independently.
// QUERY=full (optional) loads all details together for a diagnostic visit.
// Keep QUERY empty for the ordinary entry experience.
// Set PROGRESS=1 for a status line every 15 seconds on long software runs.
// Set COST=1 to sample browser CPU and (on Linux) proportional memory.
// Writes JSON lines to stdout. Diagnostic messages go to stderr.
// firstMotion and control are separate navigation-relative timestamps.
// Frame intervals start at the first moving render observed after input.
// They measure the game's frame submissions, not scan-out on a physical display.
import {trackBrowser} from './browser_cost.mjs';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {createServer} from 'node:http';
import {createReadStream, statSync} from 'node:fs';
import path from 'node:path';
const {chromium} = createRequire(process.env.PW || import.meta.url)('playwright');
const opts = process.env, phone = process.argv.includes('phone');
const input = process.argv[2] || fileURLToPath(new URL('../..', import.meta.url));
const simWindow = Math.max(0,+opts.SIM_SECONDS||0), rideWindow = Math.max(0,+opts.RIDE_SECONDS||0);
if (simWindow && rideWindow) throw Error('Use only one duration at a time');
const timeout = +opts.TIMEOUT || 12 * 60 * 1000;
const viewport = {width: +opts.WIDTH || (phone ? 390 : 960), height: +opts.HEIGHT || (phone ? 844 : 540)};
const deviceScaleFactor = +opts.DPR || 1;
const contentTypes = {js:'text/javascript', html:'text/html', mp4:'video/mp4', jpg:'image/jpeg',
  webp:'image/webp', png:'image/png', woff2:'font/woff2', webmanifest:'application/manifest+json'};
let server;
async function host(root) {
  server = createServer((req, res) => {
    const name = new URL(req.url, 'http://localhost').pathname.slice(1) || 'index.html';
    const mime = contentTypes[path.extname(name).slice(1)];
    const fail = status => res.writeHead(status).end();
    if (!mime || !/^(data\/)?[a-zA-Z0-9_-][.\w-]*$/.test(name)) return fail(404);
    const file = path.join(root, name);
    const size = statSync(file, {throwIfNoEntry:false})?.size;
    if (size == null) return fail(404);
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
    const start = range ? +range[1] : 0, end = range?.[2] ? Math.min(+range[2], size-1) : size-1;
    if (start > end) return fail(416);
    if (range) res.setHeader('Content-Range', 'bytes '+start+'-'+end+'/'+size);
    res.writeHead(range ? 206 : 200, {'Content-Type':mime,'Content-Length':end-start+1,
      'Cache-Control':name.endsWith('.html')?'no-cache':'max-age=600', 'Accept-Ranges':'bytes'});
    const stream = createReadStream(file, {start, end});
    res.on('close', () => stream.destroy());
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return 'http://127.0.0.1:' + server.address().port + '/';
}
const address = new URL(/^https?:/.test(input) ? input : await host(path.resolve(input)));
if (opts.QUERY) address.search = opts.QUERY;
const url = address.href;
let browser;
try {
  browser = await chromium.launch({executablePath:opts.BROWSER || undefined, args:['--mute-audio']});
  const context = await browser.newContext({viewport, deviceScaleFactor, isMobile:phone, hasTouch:phone});
  for (let visit = 1; visit <= (+opts.VISITS || 2); visit++) {
    const page = await context.newPage();
    const client = await context.newCDPSession(page);
    const errors = [], failed = [];
    let navigations = 0;
    // The first release of a thumbstick installs a Back-button guard
    // with pushState(). This is still the same document. Count real
    // main-frame commits so a reload cannot pass as a successful ride.
    await client.send('Page.enable');
    client.on('Page.frameNavigated', ({frame}) => {
      if (!frame.parentId && ++navigations > 1) errors.push('Game navigated again during benchmark');
    });
    await page.addInitScript(() => addEventListener('webglcontextlost', e => {
      if (e.target === document.getElementById('c')) console.error('Game lost WebGL context');
    }, true));
    if (opts.PROGRESS) {
      await page.addInitScript(() => {
        const t = setInterval(() => {
          const a = window.APP;
          if (window.RIDE && window.READY) clearInterval(t);
          console.debug('benchmark', JSON.stringify({
            ms:Math.round(performance.now()), label:document.querySelector('#msg')?.textContent,
            play:window.PLAY, ride:window.RIDE, whole:a?.SLO?.t2, draws:a?.PRE?.drawn,
            files:a?.SLO?.made, places:a?.ZONE?.done, stage:a?.PRE?.tm?.at(-1),
            programs:a?.x?.renderer?.info?.programs?.length,
            at:a?.SLO?.at, queue:a?.SLO?.go?.length, waiting:a?.SLO?.bt?.length, frames:a?.fr,
            state:document.visibilityState, complete:window.READY
          }));
        },15000);
      });
      page.on('console', m => {
        if (m.text().startsWith('benchmark ') || m.type() === 'error') console.error(m.text().slice(0,350));
      });
    }
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => {
      if (m.type() === 'error' && !/favicon|net::ERR_ABORTED/.test(m.text())) errors.push(m.text().slice(0, 300));
    });
    page.on('requestfailed', r => {
      if (!r.url().startsWith('data:') && !r.url().includes('.mp4')) failed.push(r.url().slice(0, 160));
    });
    const tag = {input, query:address.search, visit, phone, viewport, deviceScaleFactor, browser:browser.version()};
    const meter = opts.COST === '1' ? await trackBrowser(browser) : null;
    const begin = Date.now();
    let phase = 'load';
    const watchdog = setTimeout(() => {
      console.log(JSON.stringify({...tag, failed, errors, timeout:phase, elapsed:Date.now()-begin}));
      process.exit(2);
    }, timeout * 2);
    try {
      await page.goto(url, {waitUntil:'commit', timeout});
      if (phone) {
        await page.waitForSelector('#load', {state:'attached', timeout});
        await page.touchscreen.tap(viewport.width/2, viewport.height/2);
      }
      await page.waitForFunction(() => window.STOPPED || (window.RIDE && window.READY), null, {timeout, polling:100});
      const stopped = await page.evaluate(() => window.STOPPED && document.getElementById('msg')?.textContent);
      if (stopped) throw Error(stopped);
      const elapsed = Date.now() - begin;
      phase = 'ride';
      // Arm before the trusted event. With a long compositor stall, an
      // observer installed after keyboard.down() can miss several frames.
      // Asking GL for its renderer string can itself wait for queued draws.
      const atRide = await page.evaluate(({phone, frames, seconds, duration}) => {
        const net = performance.getEntriesByType('resource').filter(r => r.name.startsWith('http'));
        const target = phone && document.querySelector('#pad')?.getBoundingClientRect();
        if (phone && !target?.width) throw Error('No thumbstick');
        const type = phone ? 'pointerdown' : 'keydown';
        const test = window.__wpRun = {ft:[], cpu:[], submit:[], started:false};
        function start(e) {
          if (!e.isTrusted || (phone ? e.pointerType !== 'touch' : e.code !== 'KeyW')) return;
          test.delivered = performance.now();
          test.requested = e.timeStamp;
          test.target = e.target.id || e.target.nodeName;
          test.started = true;
          removeEventListener(type, start, true);
          const {x,n} = APP.bk;
          let previous = APP.fr;
          function sample() {
            const now = performance.now();
            if (APP.fr !== previous) {
              previous = APP.fr;
              const distance = Math.hypot(APP.bk.x-x, APP.bk.n-n);
              if (!test.first && distance > .0001 && Math.abs(APP.bk.v) > .01) {
                test.first = test.last = now;
                test.x = APP.bk.x;
                test.n = APP.bk.n;
                test.sim = APP.dbg().T;
              } else if (test.first) {
                test.ft.push(now-test.last);
                test.cpu.push(APP.ms[0]);
                test.submit.push(APP.ms[1]);
                test.last = now;
              }
              if (!test.metre && distance >= 1) test.metre = now;
              if (test.ft.length && (seconds > 0 ?
                APP.dbg().T-test.sim+1e-7 >= seconds : duration > 0 ? now-test.first >= duration*1000 : test.ft.length >= frames)) {
                test.metres = Math.hypot(APP.bk.x-test.x, APP.bk.n-test.n);
                test.simSeconds = APP.dbg().T-test.sim;
                test.mode = APP.dbg().mode;
                test.done = true;
                return;
              }
            }
            requestAnimationFrame(sample);
          }
          requestAnimationFrame(sample);
        }
        addEventListener(type, start, true);
        return {
          fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,
          firstScene:window.PLAY, control:typeof window.RIDE==='number'?window.RIDE:null, whole:APP.SLO.t2,
          observed:performance.now(), memory:navigator.deviceMemory, software:APP.SOFTWARE, compression:!!APP.SQUEEZE,
          dimensions:[APP.x.renderer.domElement.width, APP.x.renderer.domElement.height], lite:APP.LITE, eco:!!APP.ECO,
          resources:net.length, bytes:net.reduce((n,r) => n+r.transferSize, 0),
          programs:APP.x.renderer.info.programs.length, pacing:APP.PACE.log,
          thumb:phone ? {x:target.x+target.width/2, y:target.y+target.height/2-50} : null
        };
      }, {phone,seconds:simWindow,duration:rideWindow,frames:Math.max(1,+opts.FRAMES || 240)});
      console.error('Riding', JSON.stringify(atRide));
      await meter?.arm();
      if (phone) {
        await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[atRide.thumb]});
      } else await page.keyboard.down('w');
      let cost;
      try {
        await page.waitForFunction(() => window.__wpRun?.done || window.STOPPED, null, {timeout,polling:100});
        cost = await meter?.finish();
      } finally {
        if (phone) await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        else await page.keyboard.up('w');
      }
      const measured = await page.evaluate(() => {
        const t = window.__wpRun;
        if (!t?.done) throw Error('The page stopped before completing the ride');
        const gl = APP.x.renderer.getContext(), ext = gl.getExtension('WEBGL_debug_renderer_info');
        const stats = a => {
          const values = a.slice().sort((a,b) => a-b);
          const q = x => values[Math.max(0,Math.ceil(x*values.length)-1)];
          const middle = Math.floor(values.length / 2);
          const p50 = (values[middle]+values[values.length-1-middle])*.5;
          return {p50, p95:q(.95), p99:q(.99), max:values.at(-1)};
        };
        return {inputTarget:t.target, inputRequested:t.requested, inputDelivered:t.delivered,
          inputDelay:t.delivered-t.requested, firstMotion:t.first, inputToMotion:t.first-t.requested,
          firstMetre:t.metre??null, simSeconds:t.simSeconds, elapsedRideMs:t.last-t.first, metres:t.metres, mode:t.mode,
          nans:window.NANS, failures:window.HULLS||[], frames:t.ft.length, fps:t.ft.length*1000/(t.last-t.first),
          frameMs:stats(t.ft), stepMs:stats(t.cpu), submitMs:stats(t.submit), stalls:t.ft.filter(x=>x>50).length,
          gpu:ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
          endSize:[gl.drawingBufferWidth, gl.drawingBufferHeight], rawMs:t.ft.map(x=>+x.toFixed(2))};
      });
      if (measured.nans || measured.failures.length || !(measured.metres>0) || measured.mode !== 'ride') errors.push('Did not complete a valid ride');
      const targetSeconds = simWindow;
      const overshoot = targetSeconds ? measured.simSeconds-targetSeconds : null;
      console.log(JSON.stringify({...tag, elapsed, navigations, ...atRide, ...measured, targetSeconds, targetWallSeconds:rideWindow, overshoot, cost, errors, failed}));
      if (errors.length || failed.length) process.exitCode = 1;
    } catch (error) {
      console.log(JSON.stringify({...tag, failed, errors, phase, elapsed:Date.now()-begin, error:error.message}));
      process.exitCode = 1;
      break;
    } finally {
      clearTimeout(watchdog);
      await meter?.close();
      await client?.detach().catch(() => {});
      await page.close();
    }
  }
} finally {
  await browser?.close();
  server?.close();
}
