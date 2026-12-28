import { execFileSync } from 'node:child_process'; import { writeFileSync } from 'node:fs';
import { MAZES, ROBOT, TRAFFIC, simulate, walkMaze, lockCode } from '../src/content/games.ts';
import { LESSONS } from '../src/content/index.ts'; import { flowOf, compareFlow, parse } from '../src/lib/algo.ts';
let bad = 0; const t = (n: string, ok: boolean, x?: unknown) => { if (!ok) { bad++; console.log('FAIL', n, x ?? ''); } };
MAZES.forEach((m, i) => t('maze ' + (i + 1), walkMaze(m.map, ...m.sol).ok && m.sol[0].length <= m.max));
TRAFFIC.forEach((T, i) => { const s = simulate(i, T.sol.r, T.sol.other), z = simulate(i, [], 'keep'); t(`traffic ${i + 1} reference`, s.ok, [s.avg, s.worst]); t(`traffic ${i + 1} idle rules must fail`, !z.ok, z.avg); console.log(`traffic ${i + 1}: reference queue ${s.avg.toFixed(2)}, wait ${s.worst}; no rules ${z.avg.toFixed(1)}`); });
for (const g of [5, 6, 7, 8, 9]) LESSONS[g].forEach((l, w) => { const f = flowOf(l.algo); t(`flow ${g}-${w + 1}`, compareFlow(f, f).ok && f.nodes.every(n => n.t === 'end' || f.edges.some(e => e.a === n.id)) && f.nodes.every(n => n.t === 'start' || f.edges.some(e => e.b === n.id)), f); t('has io/do ' + g + w, parse(l.algo).length > 0); });
const locks = [5, 6, 7, 8, 9].flatMap(g => [0, 1, 2, 3].flatMap(n => [0, 1, 2, 3, 4, 5].map(k => lockCode(g, n, (a, b) => a + (k * 7 + n) % (b - a + 1)))));
writeFileSync('/tmp/cvc-g.json', JSON.stringify({ robot: ROBOT, locks }));
const py = `import json,sys\nsys.path.insert(0,'runtime')\nimport cvc_runtime as R,os,tempfile\nd=json.load(open('/tmp/cvc-g.json'));os.chdir(tempfile.mkdtemp());b=0\nfor i,r in enumerate(d['robot']):\n  for w in r['worlds']:\n    x=R.run(r['sol'],world=w)\n    if x['err'] or (x['robot'] or {}).get('left')!=0: b+=1;print('FAIL robot',i+1,x['err'],x['robot'])\n    y=R.run(r['start'],world=w)\n    if (y['robot'] or {}).get('left')==0: b+=1;print('FAIL robot start already solves',i+1)\nfor c in d['locks']:\n  x=R.run(c)\n  if x['err'] or not x['plain'].strip().isdigit(): b+=1;print('FAIL lock',c,x['plain'],x['err'])\nprint(len(d['locks']),'lock programs,',b,'failures');sys.exit(b>0)`;
try { execFileSync('python3', ['-c', py], { stdio: 'inherit' }); } catch { bad++; }
console.log(bad ? `${bad} failures` : 'games: all checks passed'); process.exit(bad ? 1 : 0);
