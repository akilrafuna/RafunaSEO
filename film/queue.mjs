// The render worker. node queue.mjs  (leave it running; add or change jobs/*.json at any time)
// - one picture at a time, always the most wanted one that is still missing (job.prio, then its place in the list)
// - it shares the machine: when something else uses the GPU it draws in small slices with long rests, and it waits
//   while memory is short. Finished pictures are kept, so it can be stopped and started again at any point.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url)), OUT = path.join(here, 'out'), JOBS = path.join(here, 'jobs');
const { chromium } = createRequire(path.join(here, '../package.json'))('playwright-core');
fs.mkdirSync(OUT, { recursive: true });
const log = (...a) => { const s = `${new Date().toTimeString().slice(0, 8)} ${a.join(' ')}`; console.log(s); fs.appendFileSync(path.join(OUT, 'queue.log'), s + '\n'); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const gpu = () => { try { return execFileSync('nvidia-smi', ['--query-gpu=utilization.gpu,memory.free', '--format=csv,noheader,nounits']).toString().split(',').map(Number); } catch { return [0, 9999]; } };
const load = async () => { const s = []; for (let i = 0; i < 3; i++) { s.push(gpu()); await sleep(160); } return { busy: s.map((x) => x[0]).sort((a, b) => a - b)[1], vram: s[2][1], ram: os.freemem() / 1e6 }; };

const jobs = () => fs.readdirSync(JOBS).filter((f) => f.endsWith('.json')).flatMap((f) => { try { return [JSON.parse(fs.readFileSync(path.join(JOBS, f), 'utf8'))].flat(); } catch { return []; } }).sort((a, b) => (a.prio ?? 5) - (b.prio ?? 5));
const file = (j, f) => path.join(OUT, j.name, `${f.n}.png`), key = (j, f) => JSON.stringify([j.init, j.frame, f]);
const metas = {}; const meta = (j) => (metas[j.name] ??= fs.existsSync(path.join(OUT, j.name, 'meta.json')) ? JSON.parse(fs.readFileSync(path.join(OUT, j.name, 'meta.json'), 'utf8')) : {});
const next = () => { for (const j of jobs()) for (const f of j.frames) if (!fs.existsSync(file(j, f)) || meta(j)[f.n]?.key !== key(j, f)) return [j, f]; return null; };

const bundle = async () => (await esbuild.build({ entryPoints: [path.join(here, 'trace.js')], bundle: true, format: 'esm', write: false, target: 'es2022', logLevel: 'error' })).outputFiles[0].text;
let js = ''; const srv = http.createServer((q, r) => { const a = q.url.startsWith('/a.js'); r.setHeader('content-type', a ? 'text/javascript' : 'text/html'); r.end(a ? js : '<!doctype html><body><script type="module" src="/a.js"></script>'); }).listen(0, '127.0.0.1');
await new Promise((r) => srv.once('listening', r));

let b, p, at = '', fails = 0, idleSince = Date.now(), told = '', done = 0; const skip = new Set();
const close = async () => { await b?.close().catch(() => {}); b = p = undefined; at = ''; };
log(`worker started, pid ${process.pid}`);
for (;;) {
  if (fs.existsSync(path.join(OUT, 'stop'))) { fs.unlinkSync(path.join(OUT, 'stop')); log('asked to stop'); break; }
  const job = next();
  if (!job) { if (b) { await close(); log(`nothing left to draw (${done} done)`); } if (Date.now() - idleSince > 45 * 60e3) { log('idle for 45 minutes, leaving'); break; } await sleep(3000); continue; }
  idleSince = Date.now(); const [j, f] = job;
  try {
    const l = await load(); const calm = l.busy <= 55;
    if (l.ram < 700 || l.vram < 320) { const s = `waiting: ${Math.round(l.ram)} MB RAM, ${l.vram} MB video memory free`; if (told !== 'mem') { log(s); told = 'mem'; } await sleep(8000); continue; } told = '';
    const want = JSON.stringify(j.init);
    if (at !== want) { await close(); js = await bundle(); b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-gpu-watchdog', '--mute-audio'] }); p = await b.newPage(); p.setDefaultTimeout(0); p.on('pageerror', (e) => log('page error', String(e).slice(0, 300))); await p.goto(`http://127.0.0.1:${srv.address().port}/`); await p.waitForFunction('window.ready', null, { timeout: 60000 }); await p.evaluate((o) => window.init(o), j.init); at = want; }
    const { n, ...rest } = f, area = (j.init.W * j.init.H) / 460800, pace = calm ? { tiles: Math.max(1, Math.round(area)), rest: 2, back: 0.15 } : { tiles: Math.max(2, Math.round(area * 5)), rest: 14, back: 1.6 };
    const guard = sleep(420000).then(() => { throw new Error('timed out'); }); guard.catch(() => {});
    const r = await Promise.race([p.evaluate((a) => window.frame(a), { ...j.frame, ...rest, ...pace }), guard]); const buf = Buffer.from(r.b64, 'base64');
    if (buf.length < (f.min ?? j.min ?? 12000)) throw new Error(`${j.name}/${n} is only ${buf.length} bytes`);
    fs.mkdirSync(path.join(OUT, j.name), { recursive: true }); fs.writeFileSync(file(j, f), buf); delete r.b64; meta(j)[n] = { ...r, key: key(j, f) }; fs.writeFileSync(path.join(OUT, j.name, 'meta.json'), JSON.stringify(meta(j))); done++; fails = 0;
    log(`${j.name}/${n} ${(r.ms / 1000).toFixed(1)}s ${calm ? 'full speed' : `gentle (GPU ${l.busy}%)`}`);
  } catch (e) { fails++; log('retry', fails, `${j.name}/${f.n}`, String(e).slice(0, 240)); await close(); if (fails > 5) { log('stopping after repeated failures'); break; } await sleep(4000 * fails); }
}
await close(); srv.close(); process.exit(0);
