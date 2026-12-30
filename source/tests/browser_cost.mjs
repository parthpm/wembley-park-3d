// Optional Chromium/DevTools counters for benchmark.mjs. Count CPU seconds
// of all reported browser processes. Keep the last reading from children
// which have since exited. A short-lived process can fall between samples.
// PSS includes the GPU process and divides shared pages among their owners.
// Only available for a local Linux browser with readable smaps_rollup.
import {readFile} from 'node:fs/promises';

async function pss(id) {
  try {
    const s = await readFile('/proc/'+id+'/smaps_rollup','utf8');
    return Number(s.match(/^Pss:\s+(\d+)\s+kB/m)[1]) / 1024;
  } catch {
    return null;
  }
}
const round = x => Math.round(x*1000)/1000;
const median = a => {
  if(!a.length)return null;
  a.sort((x,y)=>x-y);
  return round((a[(a.length-1)>>1]+a[a.length>>1])/2);
};

export function accumulator() {
  let sum = 0;
  const byKind = {}, previous = new Map(), samples = [];
  function add(kind,procs,pages,t) {
    for (const p of procs) {
      const key = p.type+'-'+p.id;
      const old = previous.get(key) || 0;
      previous.set(key,p.cpuTime);
      const inc = p.cpuTime<old ? p.cpuTime : p.cpuTime-old;
      sum += inc;
      byKind[p.type] = (byKind[p.type]||0) + inc;
    }
    const mem = pages.length && pages.every(Number.isFinite) ? round(pages.reduce((a,b)=>a+b,0)) : null;
    const row = {kind, t, seconds:sum, byKind:{...byKind}, pssMiB:mem};
    samples.push(row);
    return row;
  }
  function report(blank,start,end) {
    function span(a,b) {
      const ram = samples.slice(samples.indexOf(a),samples.indexOf(b)+1)
        .map(x=>x.pssMiB).filter(Number.isFinite);
      const cpu = Object.entries(b.byKind).map(([k,v])=>[k,round(v-(a.byKind[k]||0))]);
      return {wallSeconds:round((b.t-a.t)/1000), cpuSeconds:round(b.seconds-a.seconds),
        cpuByProcess:Object.fromEntries(cpu), pssSamples:ram.length,
        medianPssMiB:median(ram), peakPssMiB:ram.length ? Math.max(...ram) : null};
    }
    return {blankPssMiB:blank.pssMiB, controlPssMiB:start.pssMiB,
      launch:span(blank,start), inputThroughRide:span(start,end),
      // Anchor the series on control. Preserve missing readings so
      // comparisons need not assume that collection ran on schedule.
      samples:samples.map(row=>({
        secondsFromInput:round((row.t-start.t)/1e3),
        cpuSeconds:round(row.seconds-blank.seconds),
        pssMiB:row.pssMiB
      }))};
  }
  return {add, report};
}

export async function trackBrowser(browser,ms=1800) {
  const session = await browser.newBrowserCDPSession();
  const {add, report} = accumulator();
  let busy, error;
  const measure = async kind => {
    const t = performance.now();
    const {processInfo} = await session.send('SystemInfo.getProcessInfo');
    const pages = process.platform==='linux' ? await Promise.all(processInfo.map(p=>pss(p.id))) : [];
    return add(kind,processInfo,pages,t);
  };
  const blank = await measure('blank');
  const timer = setInterval(()=>{
    if (!busy && !error)
      busy = measure('during').catch(e=>{error=e}).finally(()=>{busy=null});
  },ms);
  let start;
  function mark(kind) {
    if (error) throw error;
    busy = measure(kind);
    return busy.finally(()=>{busy=null});
  }
  return {
    async arm(){await busy;start=await mark('input')},
    async finish(){
      clearInterval(timer);
      await busy;
      return report(blank,start,await mark('finish'))
    },
    async close(){
      clearInterval(timer);
      await busy;
      await session.detach().catch(()=>{})
    }
  };
}
