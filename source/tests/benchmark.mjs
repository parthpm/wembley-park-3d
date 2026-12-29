// A real cold visit, a ride down Olympic Way and a return in the same browser.
// node source/tests/benchmark.mjs [published URL or game folder] [phone]
// PW points at a project with Playwright. BROWSER can name a Chromium binary.
// WIDTH, HEIGHT, DPR, FRAMES, VISITS and TIMEOUT (ms per phase) can be varied.
// QUERY=full (optional) loads all details together for a diagnostic visit.
// Keep QUERY empty for the ordinary entry experience.
// Set PROGRESS=1 for a status line every 15 seconds on long software runs.
// Writes JSON lines to stdout. Diagnostic messages go to stderr.
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {createServer} from 'node:http';
import {createReadStream, statSync} from 'node:fs';
import path from 'node:path';
const {chromium} = createRequire(process.env.PW || import.meta.url)('playwright');
const opts = process.env, phone = process.argv.includes('phone');
const input = process.argv[2] || fileURLToPath(new URL('../..', import.meta.url));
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
    const errors = [], failed = [];
    let navigations = 0;
    page.on('framenavigated', f => {
      if (f === page.mainFrame() && ++navigations > 1) errors.push('Game navigated again during benchmark');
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
      const atRide = await page.evaluate(() => {
        const r = APP.x.renderer, gl = r.getContext(), ext = gl.getExtension('WEBGL_debug_renderer_info');
        const net = performance.getEntriesByType('resource').filter(r => r.name.startsWith('http'));
        return {
          fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,
          // Some older ?full builds assign the PLAY mode predicate to RIDE.
          // The matching scene timestamp is still captured on that same line.
          firstScene:window.PLAY, control:typeof window.RIDE==='number'?window.RIDE:null, whole:APP.SLO.t2,
          gpu:ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
          dimensions:[gl.drawingBufferWidth, gl.drawingBufferHeight], lite:APP.LITE, eco:!!APP.ECO,
          resources:net.length, bytes:net.reduce((n,r) => n+r.transferSize, 0),
          programs:r.info.programs.length, pacing:APP.PACE.log
        };
      });
      console.error('Riding', JSON.stringify(atRide));
      phase = 'ride';
      await page.keyboard.down('w');
      const measured = await page.evaluate(async ({frames, timeout}) => {
        const start = performance.now(), {x,n} = APP.bk;
        const ft = [], step = [], draw = [];
        let last = start, previous = APP.fr;
        while (ft.length < frames) {
          await new Promise(requestAnimationFrame);
          const now = performance.now();
          if (now-start > timeout) throw Error('Timed out during ride after '+ft.length+' frames');
          if (APP.fr === previous) continue;
          previous = APP.fr;
          ft.push(now-last);
          last = now;
          step.push(APP.ms[0]);
          draw.push(APP.ms[1]);
        }
        const gl = APP.x.renderer.getContext();
        const stats = a => {
          const t = a.slice().sort((a,b) => a-b);
          const q = x => t[Math.max(0,Math.ceil(x*t.length)-1)];
          return {p50:q(.5), p95:q(.95), p99:q(.99), max:t.at(-1)};
        };
        const metres = Math.hypot(APP.bk.x-x, APP.bk.n-n);
        return {metres, mode:APP.dbg().mode, nans:window.NANS, failures:window.HULLS||[], frames:ft.length, fps:ft.length*1000/(last-start),
          frameMs:stats(ft), stepMs:stats(step), submitMs:stats(draw), stalls:ft.filter(x=>x>50).length,
          endSize:[gl.drawingBufferWidth, gl.drawingBufferHeight], rawMs:ft.map(x=>+x.toFixed(2))};
      }, {frames:+opts.FRAMES || 240, timeout});
      await page.keyboard.up('w');
      if (measured.nans || measured.failures.length || !(measured.metres>0) || measured.mode !== 'ride') errors.push('Did not complete a valid ride');
      console.log(JSON.stringify({...tag, elapsed, navigations, ...atRide, ...measured, errors, failed}));
      if (errors.length || failed.length) process.exitCode = 1;
    } catch (error) {
      console.log(JSON.stringify({...tag, failed, errors, phase, elapsed:Date.now()-begin, error:error.message}));
      process.exitCode = 1;
      break;
    } finally {
      clearTimeout(watchdog);
      await page.close();
    }
  }
} finally {
  await browser?.close();
  server?.close();
}
