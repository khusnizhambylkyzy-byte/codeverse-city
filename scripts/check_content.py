import sys, json, os, tempfile
sys.path.insert(0, 'runtime'); import cvc_runtime as R
D = json.load(open(sys.argv[1])); os.chdir(tempfile.mkdtemp()); bad = n = 0
def fail(*a):
    global bad; bad += 1; print('FAIL', *a)
def T3(t, w):
    if not (isinstance(t, list) and len(t) == 3 and all(isinstance(x, str) and x.strip() for x in t)): fail(w, 'translation', t)
for G, L in D.items():
    if len(L) != 10: fail(G, 'lessons', len(L))
    for w, l in enumerate(L, 1):
        W = f'G{G} W{w}'; T3(l['ask'], W)
        if len(l['ms']) != 5: fail(W, 'missions', len(l['ms']))
        if len(l['quiz']) < 3: fail(W, 'quiz')
        for c in l['cards']:
            T3(c['h'], W); T3(c['p'], W)
            if c.get('code'):
                r = R.run(c['code'], ['5'] * 5, {'data.txt': '4 8 15\n16 23 42\n'})
                if r['err'] or r['need']: fail(W, 'card', c['code'], r['err'])
        e = l.get('exo') or {}
        r = R.check(l['ex'], l['ex'], e.get('in'), e.get('files'), e.get('req'))
        if not r['ok']: fail(W, 'ex', r)
        for q in l['quiz']:
            if len(set(map(str, q['opts']))) != len(q['opts']): fail(W, 'dup opts', q)
            if q.get('code') and not q.get('q'):
                r = R.run(q['code']); n += 1
                got = R.norm(r['plain']) if not r['err'] else r['err']['type']
                if got != R.norm(q['opts'][0]): fail(W, 'predict', repr(q['code']), 'real:', repr(got), 'keyed:', repr(q['opts'][0]))
        for i, m in enumerate(l['ms'], 1):
            M = f'{W} L{i} {m["kind"]}'; T3(m['goal'], M); n += 1
            if m['kind'] == 'sort' or m.get('steps'): continue
            r = R.check(m['sol'], m['sol'], m.get('in'), m.get('files'), m.get('req'), compare=m['kind'] != 'open')
            if not r['ok']: fail(M, 'solution', r['missing'], [(t['err'], t['got'][:80]) for t in r['tests']])
            if not any(t['got'].strip() or t['cmds'] or t['files'] for t in r['tests']): fail(M, 'no effect')
            if m['kind'] == 'debug':
                if R.check(m['bug'], m['sol'], m.get('in'), m.get('files'), m.get('req'))['ok']: fail(M, 'bug not detected')
            if m['kind'] == 'gap' and '⟦' not in m['gap']: fail(M, 'no gaps')
            if m['kind'] == 'open' and i != 5: fail(M, 'open at level', i)
print(f'{n} items checked, {bad} failures')
sys.exit(bool(bad))
