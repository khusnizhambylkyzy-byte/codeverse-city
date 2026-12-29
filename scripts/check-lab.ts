// The picture and the Python program of every lab experiment must agree, and both goals must be reachable.
import { spawnSync } from 'node:child_process';
import { bubble, CODE, flight, LAB, look, TARGET, waterState } from '../src/content/lab.ts';
let bad = 0, n = 0; const ok = (c: unknown, m: string) => { n++; if (!c) { bad++; console.log('FAIL', m); } }, J: [string, string][] = [], add = (c: string, w: string) => J.push([c, w]);
for (const x of [-30, -1, 0, 1, 99, 100, 150]) add(CODE.water(x), waterState(x));
for (const [v, a, g] of [[17, 45, 9.8], [30, 60, 1.6], [11, 30, 3.7], [5, 80, 9.8]]) add(CODE.throw(v, a, g), flight(v, a, g).x.toFixed(1));
for (const l of [[5, 2, 8, 1, 7, 3, 6, 4], [1, 2, 3, 4, 5, 6, 7, 8], [8, 7, 6, 5, 4, 3, 2, 1]]) { const f = bubble(l); add(CODE.sort(l), `[${f.at(-1)!.a.join(', ')}] ${f.length}`); }
for (const x of [1, 2, 50, 75, 100, 37]) for (const b of [true, false]) add(CODE.search(x, b), String(look(x, b).length));
const r = spawnSync('python3', ['-I', '-c', 'import json,sys,io,contextlib\nfor c in json.load(sys.stdin):\n    o=io.StringIO()\n    with contextlib.redirect_stdout(o): exec(c,{})\n    print(json.dumps(o.getvalue().strip()))'], { input: JSON.stringify([...J.map(j => j[0]), CODE.dice(1000)]), encoding: 'utf8' }); const out = r.stdout.trim().split('\n').map(x => JSON.parse(x)); if (r.stderr) console.log(r.stderr);
J.forEach(([c, w], i) => ok(out[i] === w, `python "${out[i]}" picture "${w}"\n${c}`)); ok(out.at(-1).split('\n').length === 6, 'dice program');
for (const g of [9.8, 3.7]) { let k = 0; for (let v = 5; v <= 30; v++) for (let a = 10; a <= 80; a++) if (Math.abs(flight(v, a, g).x - TARGET) <= 1) k++; ok(k > 5, `target reachable at g=${g}: ${k}`); }
ok(bubble([1, 2, 3, 4, 5, 6, 7, 8]).length === 7, 'sorted list: 7 comparisons'); for (const e of LAB) for (const x of [e.name, e.about, ...e.goals, e.quiz.q!]) ok(x.length === 3 && x.every(Boolean), 'translation ' + e.id);
console.log(`lab: ${n - bad}/${n} checks passed`); process.exit(bad ? 1 : 0);
