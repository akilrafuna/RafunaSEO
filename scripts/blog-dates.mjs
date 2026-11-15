// Re-dates every article from the plan: the first LAUNCH_COUNT on the launch date,
// the rest three a week after it (Wednesday, Friday and Monday when launch is a Monday).
// Usage: node scripts/blog-dates.mjs 2026-12-01      (default: the launch date stored in blog-launch.txt)
import fs from 'node:fs';
import path from 'node:path';
import { plan, LAUNCH_COUNT } from './blog-plan.mjs';

const root = path.resolve(import.meta.dirname, '..');
const store = path.join(root, 'scripts', 'blog-launch.txt');
export const launchDate = () => (fs.existsSync(store) ? fs.readFileSync(store, 'utf8').trim() : '2026-11-16');

export function dateFor(key, launch = launchDate()) {
  const i = plan.findIndex((p) => p.key === key);
  if (i < 0) throw new Error(`Key not in plan: ${key}`);
  const d = new Date(`${launch}T08:00:00Z`);
  if (i >= LAUNCH_COUNT) {
    const j = i - LAUNCH_COUNT;
    d.setUTCDate(d.getUTCDate() + 2 + Math.floor(j / 3) * 7 + [0, 2, 5][j % 3]);
  }
  return d.toISOString().slice(0, 10);
}

if (process.argv[1] && import.meta.filename === path.resolve(process.argv[1])) {
  const launch = process.argv[2] ?? launchDate();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(launch)) throw new Error('Give the launch date as YYYY-MM-DD');
  fs.writeFileSync(store, launch + '\n');
  let n = 0;
  for (const lang of ['sq', 'en', 'de']) {
    const dir = path.join(root, 'src', 'content', 'blog', lang);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
      const file = path.join(dir, f);
      const src = fs.readFileSync(file, 'utf8');
      const key = src.match(/^key:\s*(.+)$/m)?.[1].trim();
      if (!key) continue;
      fs.writeFileSync(file, src.replace(/^date:.*$/m, `date: ${dateFor(key, launch)}`));
      n++;
    }
  }
  const last = dateFor(plan[plan.length - 1].key, launch);
  console.log(`Launch ${launch}: ${LAUNCH_COUNT} articles live on day one, the last one on ${last}. ${n} files re-dated.`);
}
