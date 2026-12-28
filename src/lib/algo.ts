// The lesson algorithm mini-language → pseudocode in three languages, input/process/output roles and a flowchart.
import { tr } from './i18n';
export interface Line { i: number; k: 'in' | 'out' | 'do' | 'if' | 'else' | 'loop' | 'while'; x: string; d: number }
export const parse = (src: string): Line[] => src.split('\n').filter(l => l.trim()).map((l, i) => {
  const d = (l.length - l.trimStart().length) / 2, s = l.trim(), m = /^(in|out|do|if|else|loop|while)\b\s*(.*)$/.exec(s)!;
  return { i, k: m[1] as Line['k'], x: m[2], d };
});
export const KW = () => ({
  start: tr('БАСЫ', 'НАЧАЛО', 'START'), end: tr('СОҢЫ', 'КОНЕЦ', 'END'), in: tr('ЕНГІЗУ', 'ВВОД', 'INPUT'), out: tr('ШЫҒАРУ', 'ВЫВОД', 'OUTPUT'),
  if: tr('ЕГЕР', 'ЕСЛИ', 'IF'), then: tr('ОНДА', 'ТО', 'THEN'), else: tr('ӘЙТПЕСЕ', 'ИНАЧЕ', 'ELSE'), loop: tr('ҚАЙТАЛАУ', 'ПОВТОРИТЬ', 'REPEAT'), while: tr('ӘЗІРШЕ', 'ПОКА', 'WHILE'),
});
export const pseudo = (l: Line): string => {
  const k = KW();
  return { in: `${k.in} ${l.x}`, out: `${k.out} ${l.x}`, do: l.x, if: `${k.if} ${l.x} ${k.then}`, else: k.else, loop: `${k.loop}: ${l.x}`, while: `${k.while} ${l.x}` }[l.k];
};
export interface FNode { id: string; t: 'start' | 'end' | 'io' | 'proc' | 'cond'; x: string }
export interface FEdge { a: string; b: string; l: '' | 'yes' | 'no' }
export interface Flow { nodes: FNode[]; edges: FEdge[] }
export function flowOf(src: string): Flow {
  const L = parse(src), k = KW(), nodes: FNode[] = [{ id: 's', t: 'start', x: k.start }], edges: FEdge[] = [];
  type Ex = [string, FEdge['l']];
  const join = (from: Ex[], b: string) => from.forEach(([a, l]) => edges.push({ a, b, l }));
  const block = (i: number, d: number, from: Ex[]): [number, Ex[]] => {
    while (i < L.length && L[i].d >= d) {
      const l = L[i], id = 'n' + l.i;
      if (l.k === 'in' || l.k === 'out' || l.k === 'do') { nodes.push({ id, t: l.k === 'do' ? 'proc' : 'io', x: pseudo(l) }); join(from, id); from = [[id, '']]; i++; }
      else if (l.k === 'if') {
        nodes.push({ id, t: 'cond', x: l.x + ' ?' }); join(from, id);
        let [j, yes] = block(i + 1, d + 1, [[id, 'yes']]), no: Ex[] = [[id, 'no']];
        if (L[j]?.k === 'else' && L[j].d === d) [j, no] = block(j + 1, d + 1, no);
        from = [...yes, ...no]; i = j;
      } else {
        nodes.push({ id, t: 'cond', x: (l.k === 'loop' ? k.loop + ': ' : k.while + ' ') + l.x + ' ?' }); join(from, id);
        const [j, out] = block(i + 1, d + 1, [[id, 'yes']]); join(out, id); from = [[id, 'no']]; i = j;
      }
    }
    return [i, from];
  };
  const [, last] = block(0, 0, [['s', '']]);
  nodes.push({ id: 'e', t: 'end', x: k.end }); join(last, 'e');
  return { nodes, edges };
}
/** Walks both charts together from START, so equal blocks are interchangeable. Returns the id of the first wrong student block. */
export function compareFlow(want: Flow, got: Flow): { ok: boolean; at?: string; l?: string } {
  const map = new Map<string, string>(), node = (f: Flow, id: string) => f.nodes.find(n => n.id === id)!;
  const walk = (w: string, g: string): { ok: boolean; at?: string; l?: string } => {
    if (map.has(w)) return map.get(w) === g ? { ok: true } : { ok: false, at: g };
    const a = node(want, w), b = node(got, g);
    if (a.t !== b.t || a.x !== b.x) return { ok: false, at: g };
    map.set(w, g);
    for (const e of want.edges.filter(e => e.a === w)) {
      const m = got.edges.filter(q => q.a === g && q.l === e.l);
      if (m.length !== 1) return { ok: false, at: g, l: e.l };
      const r = walk(e.b, m[0].b); if (!r.ok) return r.at === m[0].b && !map.has(e.b) ? { ok: false, at: g, l: e.l } : r;
    }
    return { ok: true };
  };
  return walk('s', got.nodes.find(n => n.t === 'start')!.id);
}
/** Structure rules for a free flowchart (projects and sandbox). */
export function lintFlow(f: Flow): string[] {
  const e: string[] = [], out = (id: string) => f.edges.filter(x => x.a === id), st = f.nodes.filter(n => n.t === 'start'), en = f.nodes.filter(n => n.t === 'end');
  if (st.length !== 1) e.push(tr('Дәл бір «Басы» блогы болуы керек.', 'Нужен ровно один блок «Начало».', 'There must be exactly one Start block.'));
  if (!en.length) e.push(tr('«Соңы» блогы жоқ.', 'Нет блока «Конец».', 'There is no End block.'));
  for (const n of f.nodes) {
    const o = out(n.id), nm = `«${n.x}»`;
    if (n.t === 'cond' && !(o.some(x => x.l === 'yes') && o.some(x => x.l === 'no') && o.length === 2)) e.push(tr(`${nm}: шарттан «иә» және «жоқ» жолдары шығуы керек.`, `${nm}: из условия должны выходить пути «да» и «нет».`, `${nm}: a decision needs one yes path and one no path.`));
    if (n.t === 'end' && o.length) e.push(tr(`${nm}: соңынан жол шықпайды.`, `${nm}: из конца стрелка не выходит.`, `${nm}: nothing leaves the End block.`));
    if (n.t !== 'cond' && n.t !== 'end' && o.length !== 1) e.push(tr(`${nm}: дәл бір жол шығуы керек.`, `${nm}: должен выходить ровно один путь.`, `${nm}: exactly one path must leave this block.`));
  }
  if (st.length === 1) {
    const seen = new Set([st[0].id]), q = [st[0].id]; while (q.length) for (const x of out(q.pop()!)) if (!seen.has(x.b)) { seen.add(x.b); q.push(x.b); }
    for (const n of f.nodes) if (!seen.has(n.id)) e.push(tr(`«${n.x}» блогына басынан жету мүмкін емес.`, `До блока «${n.x}» нельзя дойти от начала.`, `The block «${n.x}» cannot be reached from Start.`));
  }
  return e;
}
export function shuffle<X>(a: X[], seed = Math.random() * 1e9): X[] {
  const r = [...a]; let s = (seed | 0) || 1; const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  for (let i = 0; i < 9; i++) rnd();
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
export const hash = (s: string) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h) || 1; };
