import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { BUILDINGS, DISTRICT, type Grade } from '../content';
import { L, tr } from '../lib/i18n';

const U = 20, Z = 18;
const P = (x: number, y: number, z = 0) => [(x - y) * U, (x + y) * U / 2 - z * Z] as const;
const pt = (...p: (readonly [number, number])[]) => p.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ');
export const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const lite = (c: string, k = .35) => mix(c, '#ffffff', k), dark = (c: string, k = .35) => mix(c, '#140d3a', k);

interface BoxP { x: number; y: number; z?: number; w: number; d: number; h: number; c: string; win?: [number, number, number]; top?: string }
/** One lit block: light from the left, shadow on the right. win = [columns left, columns right, rows]. */
function Box({ x, y, z = 0, w, d, h, c, win, top }: BoxP) {
  const x2 = x + w, y2 = y + d, t = z + h, wins: string[] = [];
  if (win) for (let s = 0; s < 2; s++) for (let i = 0; i < win[s]; i++) for (let r = 0; r < win[2]; r++) {
    if ((i * 7 + r * 3 + s * 5) % 6 === 5) continue;
    const a = (i + .24) / win[s], b = (i + .76) / win[s], p = z + h * (r + .25) / win[2], q = z + h * (r + .72) / win[2];
    const f = (k: number, v: number) => (s ? P(x2, y2 - d * k, v) : P(x + w * k, y2, v));
    wins.push('M' + pt(f(a, p), f(b, p), f(b, q), f(a, q)) + 'Z');
  }
  return <g><polygon points={pt(P(x, y2, z), P(x2, y2, z), P(x2, y2, t), P(x, y2, t))} fill={c} /><polygon points={pt(P(x2, y2, z), P(x2, y, z), P(x2, y, t), P(x2, y2, t))} fill={dark(c)} />
    <polygon points={pt(P(x, y, t), P(x2, y, t), P(x2, y2, t), P(x, y2, t))} fill={top ?? lite(c)} />{win && <path d={wins.join('')} className="win" />}</g>;
}
const Roof = ({ x, y, z, w, d, h, c }: { x: number; y: number; z: number; w: number; d: number; h: number; c: string }) => {
  const r1 = P(x, y + d / 2, z + h), r2 = P(x + w, y + d / 2, z + h);
  return <g><polygon points={pt(P(x, y, z), r1, r2, P(x + w, y, z))} fill={lite(c, .2)} /><polygon points={pt(P(x, y + d, z), r1, r2, P(x + w, y + d, z))} fill={c} /><polygon points={pt(P(x + w, y, z), r2, P(x + w, y + d, z))} fill={dark(c, .45)} /></g>;
};
const Disc = ({ x, y, z = 0, r, c, ...o }: { x: number; y: number; z?: number; r: number; c: string; stroke?: string; strokeWidth?: number; className?: string }) => { const [a, b] = P(x, y, z); return <ellipse cx={a} cy={b} rx={r * U * 1.2} ry={r * U * .6} fill={c} {...o} />; };
const Cyl = ({ x, y, z = 0, r, r2 = r, h, c, waist }: { x: number; y: number; z?: number; r: number; r2?: number; h: number; c: string; waist?: number }) => {
  const [a, b] = P(x, y, z), [, t] = P(x, y, z + h), A = r * U * 1.2, B = r2 * U * 1.2, m = (b + t) / 2, k = waist ?? (A + B) / 2;
  const side = (s: number) => `Q${a + s * k * (waist ? .8 : 1)} ${m}`;
  return <g><path d={`M${a - A} ${b}${side(-1)} ${a - B} ${t}L${a + B} ${t}${side(1)} ${a + A} ${b}A${A} ${A / 2} 0 0 1 ${a - A} ${b}`} fill={c} /><path d={`M${a + A * .15} ${b + A * .48}L${a + B * .15} ${t}L${a + B} ${t}${side(1)} ${a + A} ${b}A${A} ${A / 2} 0 0 1 ${a + A * .15} ${b + A * .48}`} fill={dark(c, .3)} /><ellipse cx={a} cy={t} rx={B} ry={B / 2} fill={lite(c, .3)} /></g>;
};
const Dome = ({ x, y, z, r, c, k = 1 }: { x: number; y: number; z: number; r: number; c: string; k?: number }) => { const [a, b] = P(x, y, z), R = r * U * 1.2; return <g><path d={`M${a - R} ${b}A${R} ${R * k} 0 0 1 ${a + R} ${b}A${R} ${R / 2} 0 0 1 ${a - R} ${b}`} fill={c} /><path d={`M${a + R * .1} ${b - R * k * .99}A${R} ${R * k} 0 0 1 ${a + R} ${b}A${R} ${R / 2} 0 0 1 ${a + R * .25} ${b + R * .48}Q${a + R * .6} ${b - R * .4} ${a + R * .1} ${b - R * k * .99}`} fill={dark(c, .25)} /></g>; };
const Tree = ({ x, y, s = 1, c = '#1fae7a' }: { x: number; y: number; s?: number; c?: string }) => { const [a, b] = P(x, y); return <g><ellipse cx={a + 3} cy={b} rx={8 * s} ry={3.5 * s} className="sh" /><rect x={a - 1.4 * s} y={b - 9 * s} width={2.8 * s} height={9 * s} fill="#6b4a3a" /><circle cx={a} cy={b - 15 * s} r={8.5 * s} fill={dark(c, .25)} /><circle cx={a - 2 * s} cy={b - 17 * s} r={7 * s} fill={c} /><circle cx={a - 4 * s} cy={b - 19 * s} r={3 * s} fill={lite(c, .25)} /></g>; };
const Lamp = ({ x, y, c = '#ffe08a' }: { x: number; y: number; c?: string }) => { const [a, b] = P(x, y); return <g><path d={`M${a} ${b}v-20h5`} stroke="#5b5f86" strokeWidth="1.6" fill="none" /><circle cx={a + 5} cy={b - 19} r="9" className="glow" fill={c} /><circle cx={a + 5} cy={b - 19} r="2.2" fill={c} /></g>; };
const Car = ({ c, bus }: { c: string; bus?: boolean }) => <g>{bus ? <><Box x={0} y={0} z={.1} w={1.9} d={.62} h={.85} c={c} win={[5, 1, 1]} /></> : <><Box x={0} y={0} z={.1} w={1.05} d={.55} h={.32} c={c} /><Box x={.22} y={.05} z={.42} w={.58} d={.45} h={.28} c="#cfe9ff" /></>}</g>;
const Bot = ({ x, y, c }: { x: number; y: number; c: string }) => { const [a, b] = P(x, y); return <g className="bob"><ellipse cx={a} cy={b} rx="7" ry="3" className="sh" /><rect x={a - 5} y={b - 12} width="10" height="9" rx="3" fill={c} /><rect x={a - 4.4} y={b - 20} width="8.800" height="7" rx="2.6" fill={lite(c, .55)} /><circle cx={a - 1.8} cy={b - 16.500} r="1.100" fill="#140d3a" /><circle cx={a + 1.8} cy={b - 16.500} r="1.100" fill="#140d3a" /><path d={`M${a} ${b - 20}v-4`} stroke={c} strokeWidth="1.200" /></g>; };

type Draw = (h: string, h2: string) => ReactNode;
/** Ten buildings on 4 × 4 plots; [drawing, height in z units]. */
const DRAW: [Draw, number][] = [
  [(a, b) => <><Box x={.3} y={.3} w={3.4} d={3.4} h={.3} c="#c9c4e6" /><Box x={.7} y={.7} z={.3} w={2.6} d={2.6} h={1.9} c="#f1ecff" win={[5, 5, 1]} /><Box x={.5} y={.5} z={2.2} w={3} d={3} h={.25} c={lite(a, .3)} /><Cyl x={2} y={2} z={2.45} r={.75} h={.6} c="#e4dcff" /><Dome x={2} y={2} z={3.05} r={.75} c={a} /><path d={`M${P(2, 2, 3.8)[0]} ${P(2, 2, 3.8)[1]}v-22l14 5l-14 5`} fill={b} stroke="#8a86b8" strokeWidth="1.300" /></>, 5.3],
  [(a, b) => <><Box x={0} y={1.3} w={4} d={1.2} h={.06} c="#4b4f7c" /><Box x={.2} y={.4} w={.3} d={.3} h={1.500} c="#9a9cc9" /><Box x={3.400} y={.4} w={.3} d={.3} h={1.500} c="#9a9cc9" /><Box x={1.4} y={0} z={1.300} w={1.1} d={4} h={.2} c="#5a5f92" top="#6b70a8" /><Box x={1.5} y={3.300} w={.8} d={.4} h={1.300} c="#9a9cc9" /><path d={`M${P(1.95, .2, 1.500)}L${P(1.95, 3.800, 1.500)}`.replaceAll(',', ' ')} stroke="#ffe08a" strokeWidth="1.500" strokeDasharray="6 5" /><g transform={`translate(${P(.5, 1.6)})`}><Car c={b} /></g><g transform={`translate(${P(2.900, 1.700)})`}><Car c={a} /></g>{[[.6, 3.200], [3.300, 3]].map(([x, y], i) => { const [q, w] = P(x, y); return <g key={i}><path d={`M${q} ${w}v-26`} stroke="#5b5f86" strokeWidth="2" /><rect x={q - 3.500} y={w - 41} width="7" height="17" rx="3" fill="#251c5c" />{['#ff5d73', '#ffd05c', '#35e0a1'].map((c, k) => <circle key={c} cx={q} cy={w - 37.500 + k * 4.600} r="1.700" fill={c} className={'tl tl' + k} />)}</g>; })}</>, 2.800],
  [(a, b) => <>{([[.3, .3, a], [2.2, .4, b], [.4, 2.3, '#38bdf8'], [2.300, 2.300, '#f59e8b']] as [number, number, string][]).map(([x, y, c], i) => <g key={i}><Box x={x} y={y} w={1.300} d={1.300} h={1 + i % 2 * .55} c="#fdf4ec" win={[2, 2, 1 + i % 2]} /><Roof x={x - .1} y={y - .1} z={1 + i % 2 * .55} w={1.500} d={1.500} h={.75} c={c} /></g>)}<Tree x={1.900} y={2} s={.7} /><Tree x={3.900} y={2.100} s={.6} /></>, 3],
  [(a, b) => <><Box x={.3} y={.3} w={1.700} d={1.700} h={5.200} c={dark(a, .1)} win={[4, 4, 9]} /><Box x={2.200} y={1.200} w={1.500} d={1.500} h={3.700} c={lite(a, .25)} win={[3, 3, 6]} /><Box x={.500} y={2.300} w={1.500} d={1.400} h={1.200} c={b} win={[4, 3, 1]} /><Box x={.4} y={3.700} z={.7} w={1.700} d={.250} h={.15} c="#ffffff" /></>, 5.600],
  [(a, b) => <><Cyl x={1.100} y={1.100} r={.850} r2={.62} h={2.900} waist={11} c="#e8e6f7" /><g className="puff">{[0, 1, 2].map(i => <circle key={i} cx={P(1.100, 1.100, 3.200 + i * .5)[0] + i * 5} cy={P(1.100, 1.100, 3.200 + i * .5)[1]} r={6 + i * 2} fill="#fff" opacity={.6 - i * .16} />)}</g>{[.2, 1.500, 2.800].map(x => <g key={x}><polygon points={pt(P(x, 3.700, .15), P(x + 1.050, 3.700, .15), P(x + 1.050, 2.600, .8), P(x, 2.600, .8))} fill="#23357e" /><path d={`M${pt(P(x + .52, 3.700, .15), P(x + .52, 2.600, .8))}M${pt(P(x, 3.150, .47), P(x + 1.050, 3.150, .47))}`} stroke="#7fc6ff" strokeWidth="1" /></g>)}{(() => { const [q, w] = P(3.100, 1, 0); return <g><path d={`M${q - 2} ${w}L${q - .8} ${w - 78}h1.600L${q + 2} ${w}`} fill="#f4f2ff" /><g className="spin" style={{ transformOrigin: `${q}px ${w - 78}px` }}>{[0, 120, 240].map(d => <path key={d} d={`M${q} ${w - 78}q5 -14 0 -32q-3 16 0 32`} fill={a} transform={`rotate(${d} ${q} ${w - 78})`} />)}</g><circle cx={q} cy={w - 78} r="2.500" fill={b} /></g>; })()}</>, 6.300],
  [(a, b) => <><polygon points={pt(P(.1, .1), P(3.900, .1), P(3.900, 3.900), P(.1, 3.900))} fill="#39c58c" /><path d={`M${pt(P(.1, 2), P(3.900, 2))}M${pt(P(2, .1), P(2, 3.900))}`} stroke="#f0dfb6" strokeWidth="6" /><Tree x={.8} y={.7} /><Tree x={3} y={.6} s={1.100} c="#2fc08c" /><Disc x={2} y={2} r={.95} c="#e6e1fa" /><Disc x={2} y={2} r={.75} c="#38bdf8" /><Cyl x={2} y={2} r={.180} h={.5} c="#ffffff" /><g className="jet"><path d={`M${P(2, 2, .5)}q-12 -20 -14 2M${P(2, 2, .5)}q12 -20 14 2M${P(2, 2, .5)}v-16`.replaceAll(',', ' ')} stroke="#d4f1ff" strokeWidth="2" fill="none" strokeLinecap="round" /></g><Tree x={.7} y={3.100} s={1.100} c="#23b083" /><Tree x={3.300} y={2.900} s={.9} c={mix('#23b083', b, .35)} /><Tree x={3.200} y={3.600} s={.7} c={mix('#23b083', a, .3)} /></>, 2.200],
  [(a, b) => <><Box x={.3} y={.4} w={3.300} d={2.300} h={1.700} c={lite(a, .15)} win={[6, 4, 1]} />{[0, 1, 2].map(i => <Roof key={i} x={.3 + i * 1.100} y={.4} z={1.700} w={1.100} d={2.300} h={.6} c={i % 2 ? b : dark(a, .1)} />)}<Cyl x={3.100} y={.7} z={1.700} r={.24} h={2.100} c="#ff8a7a" /><g className="puff">{[0, 1].map(i => <circle key={i} cx={P(3.100, .7, 4.100 + i * .5)[0] + i * 4} cy={P(3.100, .7, 4.100 + i * .5)[1]} r={5 + i * 2} fill="#fff" opacity=".5" />)}</g><Box x={.3} y={3} w={3.200} d={.5} h={.35} c="#5a5f92" />{[.6, 1.600, 2.600].map((x, i) => <Box key={x} x={x} y={3.080} z={.35} w={.4} d={.34} h={.34} c={[a, b, '#ffd05c'][i]} />)}<Bot x={.2} y={3.900} c={b} /><Bot x={3.700} y={3.800} c={a} /></>, 5],
  [(a, b) => <><Box x={.4} y={.4} w={3.100} d={1.500} h={2.100} c="#eef2ff" win={[6, 3, 2]} /><Cyl x={1.500} y={2.700} r={1} h={.7} c={lite(a, .2)} /><Dome x={1.500} y={2.700} z={.7} r={1} c={lite(b, .35)} /><path d={`M${P(1.500, 2.700, 2)}`.replace(',', ' ') + 'q-14 14 -20 30M' + `${P(1.500, 2.700, 2)}`.replace(',', ' ') + 'q14 14 20 30'} stroke="#fff" opacity=".6" fill="none" /><Box x={3} y={2.700} w={.3} d={.3} h={1.200} c="#9a9cc9" />{(() => { const [q, w] = P(3.150, 2.850, 1.700); return <g><ellipse cx={q} cy={w} rx="17" ry="12" fill="#fff" transform={`rotate(-32 ${q} ${w})`} /><ellipse cx={q + 2} cy={w - 2} rx="13" ry="8" fill={lite(a, .5)} transform={`rotate(-32 ${q} ${w})`} /><path d={`M${q} ${w}l10 -13`} stroke={a} strokeWidth="2" /><circle cx={q + 10} cy={w - 13} r="2.500" fill={b} /></g>; })()}</>, 3.300],
  [(a, b) => <><Box x={.500} y={.500} w={3} d={3} h={.7} c={dark(a, .2)} win={[6, 6, 1]} /><Box x={.9} y={.9} z={.7} w={2.200} d={2.200} h={3} c={a} win={[4, 4, 6]} /><Box x={1.200} y={1.200} z={3.700} w={1.600} d={1.600} h={2.400} c={mix(a, b, .4)} win={[3, 3, 5]} /><Box x={1.500} y={1.500} z={6.100} w={1} d={1} h={1.600} c={b} win={[2, 2, 3]} /><path d={`M${P(2, 2, 7.700)[0]} ${P(2, 2, 7.700)[1]}v-26`} stroke="#fff" strokeWidth="2" /><circle cx={P(2, 2)[0]} cy={P(2, 2, 7.700)[1] - 27} r="12" className="glow" fill={b} /><circle cx={P(2, 2)[0]} cy={P(2, 2, 7.700)[1] - 27} r="3" fill="#fff" className="blink" /></>, 9.600],
  [(a, b) => <><Disc x={2} y={2} r={2} c={lite(a, .6)} /><Disc x={2} y={2} r={1.700} c={dark(a, .15)} /><Cyl x={1.200} y={1.200} r={.550} r2={.4} h={4.800} c={lite(a, .3)} /><Dome x={1.200} y={1.200} z={4.800} r={.4} c={b} k={1.600} /><Cyl x={3} y={1.500} r={.45} r2={.55} h={3.300} c="#e9e4ff" /><Dome x={3} y={1.500} z={3.300} r={.55} c="#38e0c0" /><Cyl x={2.100} y={2.700} r={.62} r2={.42} h={6} c={mix(a, b, .5)} /><Dome x={2.100} y={2.700} z={6} r={.42} c="#ffffff" k={2} />{(() => { const [q, w] = P(2.100, 2.700, 4.400); return <g><ellipse cx={q} cy={w} rx="34" ry="13" fill="none" stroke={b} strokeWidth="4" /><path d={`M${q - 34} ${w}a34 13 0 0 0 68 0`} fill="none" stroke="#fff" strokeWidth="2" opacity=".7" /></g>; })()}<Tree x={.6} y={2.900} s={.7} /><Tree x={3.600} y={3} s={.7} /></>, 8.500],
];
const plot = (w: number) => [1 + ((w - 1) % 5) * 5.2, w <= 5 ? 1 : 8.300] as const;

type XY = [number, number];
/** Where the hero stands for week w: the pavement (upper row) or the front walk (lower row). */
const stop = (w: number): XY => [plot(w)[0] + 2, w <= 5 ? 5.35 : 13.1];
export const heroXY = (w: number) => P(...stop(w));
function route(a: number, b: number) {
  const A = stop(a), B = stop(b), R = 6.1; let p: XY[];
  if ((a <= 5) === (b <= 5)) p = a <= 5 ? [A, [A[0], R], [B[0], R], B] : [A, B];
  else { const x = [5.55, 15.95, 21.25].sort((m, n) => Math.abs(m - A[0]) + Math.abs(m - B[0]) - Math.abs(n - A[0]) - Math.abs(n - B[0]))[0]; p = a <= 5 ? [A, [A[0], R], [x, R], [x, 13.1], B] : [A, [x, 13.1], [x, R], [B[0], R], B]; }
  return p;
}
/** The pupil's avatar. Without `at` it stands at the origin. */
export function Hero({ a, at, still }: { a: import('../lib/store').Avatar; at?: number; still?: boolean }) {
  const ref = useRef<SVGGElement>(null), was = useRef(at), tf = ([x, y]: readonly [number, number]) => `translate(${x}px,${y}px)`, su = SU[a.suit % 6], sk = SK[a.skin % 5];
  useLayoutEffect(() => {
    const el = ref.current!, from = was.current; was.current = at; if (at === undefined || from === undefined || from === at || still || document.documentElement.hasAttribute('data-still') || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const p = route(from, at).map(q => P(...q)), d = [0]; for (let i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    const len = d[d.length - 1], an = el.animate(p.map((q, i) => ({ transform: tf(q), offset: d[i] / len })), { duration: Math.min(1900, 400 + len * 3) });
    el.classList.add('walk'); an.onfinish = an.oncancel = () => el.classList.remove('walk'); return () => an.cancel();
  }, [at, still]);
  return <g ref={ref} className="heroA" style={at === undefined ? undefined : { transform: tf(heroXY(at)) }} aria-hidden="true"><ellipse rx="15" ry="6" className="sh" /><g className="hbody"><rect className="lg1" x="-8" y="-13" width="6.500" height="13" rx="3" fill="#2a2360" /><rect className="lg2" x="1.500" y="-13" width="6.500" height="13" rx="3" fill="#2a2360" /><rect x="-15" y="-29" width="6" height="15" rx="3" fill={sk} /><rect x="9" y="-29" width="6" height="15" rx="3" fill={sk} /><rect x="-10.500" y="-32" width="21" height="21" rx="7" fill={su} /><path d="M-3.500 -24l-3 3l3 3M3.500 -24l3 3l-3 3" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" /><g transform="translate(-24 -72)"><Face a={a} size={48} bare /></g></g></g>;
}
/** One building site on its own: k stages of 7 are built. */
function Site({ grade, w, k, bare }: { grade: Grade; w: number; k: number; bare?: boolean }) {
  const id = useId().replace(/\W/g, ''), D = DISTRICT[grade], [draw, H] = DRAW[w - 1], art = draw(D.hue, D.hue2), base = P(4, 4)[1], top = P(0, 0, H)[1] - 40, y = base - (base - top) * (k >= 7 ? 1.2 : k ? .1 + k / 7 * .8 : 0), [q, c] = P(4, .6), t0 = Math.min(top, -84);
  const all = <><polygon points={pt(P(-.25, -.25), P(4.250, -.25), P(4.250, 4.250), P(-.25, 4.250))} className="pad" /><g opacity=".22" className="ghost">{art}</g><clipPath id={id}><rect x={-140} width={280} y={y} height={500} style={{ transition: 'y .8s' }} /></clipPath><g clipPath={`url(#${id})`}>{art}</g>{k < 7 && <><path d={`M${q} ${c}v-86M${q - 46} ${c - 80}h62M${q} ${c - 90}l-40 10M${q} ${c - 90}l14 10`} stroke="#ffc14d" strokeWidth="2.600" fill="none" /><path className="hook" d={`M${q - 34} ${c - 80}v24`} stroke="#8a86b8" strokeWidth="1.200" /><rect className="hook" x={q - 38} y={c - 56} width="8" height="6" fill={D.hue2} /></>}</>;
  return bare ? all : <svg viewBox={`-100 ${t0 - 8} 200 ${base - t0 + 24}`} className="site" aria-hidden="true">{all}</svg>;
}
/** Forest around the district in the full-screen view: [x, y, size] on the screen plane. */
const WOOD = Array.from({ length: 150 }, (_, i) => [-900 + (i * 397) % 2300, 70 + (i * 211) % 560, .9 + i % 4 * .22] as const).filter(([x, y]) => { const a = (x / 20 + y / 10) / 2, b = (y / 10 - x / 20) / 2; return !(a > -2.5 && a < 29.5 && b > -2.5 && b < 16) && !(Math.abs(x + 235) < 170 && Math.abs(y - 345) < 75) && y > 78 - x * .05; }).sort((a, b) => a[1] - b[1]);
export type PlotState = 'done' | 'work' | 'open' | 'locked';
/** The isometric city. `n` = stages finished (0–7) for each of the ten weeks. */
export function City({ grade, states, n, night, onPick, sel, owned = [], still, game, stars, hero, at = 1, next }: { game?: boolean; stars?: number[]; hero?: import('../lib/store').Avatar; at?: number; next?: number; grade: Grade; states: PlotState[]; n: number[]; night: boolean; onPick?: (w: number) => void; sel?: number; owned?: string[]; still?: boolean }) {
  const id = useId().replace(/\W/g, ''), D = DISTRICT[grade], built = states.filter(s => s === 'done').length, has = (k: string) => owned.includes(k);
  const lamps = built >= 1 || has('lamps');
  const Plot = (w: number) => {
    const [ox, oy] = plot(w), [tx, ty] = P(ox, oy), st = states[w - 1], [draw, H] = DRAW[w - 1], k = n[w - 1] / 7, base = P(4, 4)[1], top = P(0, 0, H)[1] - 14, art = draw(D.hue, D.hue2);
    const label = `${tr('Апта', 'Неделя', 'Week')} ${w}: ${L(BUILDINGS[w - 1])}. ${st === 'done' ? tr('Салынды', 'Построено', 'Built') : st === 'work' ? tr('Құрылыс жүріп жатыр', 'Идёт стройка', 'Under construction') : st === 'open' ? tr('Ашық', 'Открыто', 'Open') : tr('Жабық', 'Закрыто', 'Locked')}`;
    const G2 = game && onPick, [px, py] = P(2, 2, st === 'done' ? H : Math.min(H, 3)), pin = [px, py - 22];
    return <g key={w} transform={`translate(${tx} ${ty})`} className={`plot ${st}${sel === w ? ' sel' : ''}`} {...(onPick ? { role: 'button', tabIndex: 0, 'aria-label': label, onClick: () => onPick(w), onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(w); } } } : {})}>
      <polygon points={pt(P(-.25, -.25), P(4.250, -.25), P(4.250, 4.250), P(-.25, 4.250))} className="pad" />
      {st === 'done' ? <><polygon points={pt(P(.3, 4.100), P(4.100, 4.100), P(4.100, .4), P(4.900, .9), P(4.900, 4.700), P(1, 4.700))} className="sh" />{art}</> : <>
        <g opacity={st === 'locked' ? .16 : .3} className="ghost">{art}</g>
        {st === 'work' && <><clipPath id={`${id}c${w}`}><rect x={-100} width={200} y={base - (base - top) * Math.max(.16, k)} height={400} /></clipPath><g clipPath={`url(#${id}c${w})`}>{art}</g>{(() => { const [q, y] = P(4, .6); return <g className="crane"><path d={`M${q} ${y}v-86M${q - 46} ${y - 80}h62M${q} ${y - 90}l-40 10M${q} ${y - 90}l14 10`} stroke="#ffc14d" strokeWidth="2.600" fill="none" /><path className="hook" d={`M${q - 34} ${y - 80}v24`} stroke="#d8d4f5" strokeWidth="1.200" /><rect className="hook" x={q - 38} y={y - 56} width="8" height="6" fill={D.hue2} /></g>; })()}</>}
        <polygon points={pt(P(0, 0), P(4, 0), P(4, 4), P(0, 4))} className="plan" /></>}
      <g className={'pin' + (next === w ? ' nx' : '')} transform={`translate(${pin[0]} ${pin[1]})${game ? ' scale(1.35)' : ''}`}>{next === w && G2 && <circle r="12" className="ping" />}<path d="M0 14l-6 -7h12z" /><circle r="12" />{st === 'locked' ? <path d="M-4 -1h8v6h-8zM-2.500 -1v-2.500a2.500 2.500 0 0 1 5 0v2.500" className="lock" /> : st === 'done' ? <path d="M-5 0l3.500 4l6.500 -7.500" className="tick" /> : <text y="4.500" textAnchor="middle">{w}</text>}{game && !!stars?.[w - 1] && <g transform="translate(-18 -29)">{[0, 1, 2].map(i => <path key={i} transform={`translate(${i * 12.5} ${i === 1 ? -3 : 0}) scale(.5)`} d="M12 2.500l2.900 6.100l6.600 .8l-4.900 4.500l1.300 6.600L12 17.200l-5.900 3.300l1.300-6.600L2.500 9.400l6.600-.8z" style={{ fill: i < stars[w - 1] ? '#ffc94d' : '#ffffff', stroke: '#6b3d00', strokeWidth: 2.4 }} />)}</g>}</g>
    </g>;
  };
  const road = states[1] === 'done' || built >= 2;
  return <svg viewBox={game ? '-330 -195 930 740' : '-290 -208 860 632'} className={`city${night ? ' night' : ''}${still ? ' still' : ''}`} role="group" aria-label={tr('Қала картасы', 'Карта города', 'City map')}>
    <defs><linearGradient id={id + 's'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="sky1" /><stop offset="1" className="sky2" /></linearGradient></defs>
    <rect x="-1200" y="-700" width="2700" height="1700" fill={`url(#${id}s)`} />
    {night ? <g fill="#fff">{Array.from({ length: 46 }, (_, i) => <circle key={i} cx={(i * 197) % 1500 - 600} cy={(i * 83) % 250 - 260} r={.7 + i % 3 * .5} opacity={.35 + i % 4 * .15} />)}<circle cx="430" cy="-130" r="30" fill="#f3e9ff" /><circle cx="418" cy="-138" r="27" className="moonbite" /></g>
      : <g><circle cx="430" cy="-130" r="34" fill="#ffe9a8" /><g fill="#fff" opacity=".85" className="cloud"><path d="M-190 -120q6 -22 28 -16q14 -20 34 -2q22 -4 22 18z" /><path d="M180 -165q6 -18 24 -13q12 -16 28 -1q19 -3 19 14z" /></g></g>}
    <g className="far">{Array.from({ length: 34 }, (_, i) => { const h = 34 + (i * 53) % 74 + (i > 12 && i < 21 ? 22 : 0); return <rect key={i} x={-700 + i * 48} y={110 - h - (i % 5) * 4} width={26 + (i * 7) % 20} height={h + 200} rx="2" />; })}</g>
    {game && <g className="mount"><path d="M-900 140L-640 -40L-520 40L-400 -70L-180 130ZM420 130L610 -50L700 20L840 -90L1100 140Z" /><path className="snow" d="M-640 -40l-42 29l22 6l18 -9l22 12l14 -13zM-400 -70l-40 36l24 0l16 -10l20 14l22 -14zM610 -50l-38 36l24 2l14 -9l16 11l16 -13zM840 -90l-46 30l26 4l18 -9l20 12l18 -13z" /></g>}
    <path d="M-1200 90Q-400 40 140 -10T1500 60V1000H-1200Z" className="hill" />{game && <><ellipse cx="-235" cy="345" rx="150" ry="58" className="lake" /><ellipse cx="-250" cy="338" rx="110" ry="38" fill="#fff" opacity=".14" />{WOOD.map(([x, y, z], i) => <g key={i} transform={`translate(${x} ${y})`}><Tree x={0} y={0} s={z} c={['#1fae7a', '#2fc08c', '#189a6b'][i % 3]} /></g>)}</>}
    <polygon points={pt(P(-1, -1, -.6), P(27.500, -1, -.6), P(27.500, 14, -.6), P(-1, 14, -.6))} className="edge" /><polygon points={pt(P(-1, -1), P(27.500, -1), P(27.500, 14), P(-1, 14))} className="land" />
    <polygon points={pt(P(-1, 5.700), P(27.500, 5.700), P(27.500, 7.800), P(-1, 7.800))} className={road ? 'road' : 'dirt'} />
    {[5.300, 15.700, 21].map(x => <polygon key={x} points={pt(P(x - .1, -1), P(x + .600, -1), P(x + .600, 14), P(x - .1, 14))} className={built >= 3 ? 'road thin' : 'dirt'} />)}
    {road && <path d={`M${pt(P(-1, 6.750), P(27.500, 6.750))}`} className="lane" />}
    {[.4, 10.900, 16.500, 26.600].map((x, i) => <Tree key={x} x={x} y={.2 + i % 2 * .5} s={.8} />)}
    {has('observatory') && <g transform={`translate(${P(25.900, 2.800)})`}><Cyl x={0} y={0} r={.7} h={1.300} c="#dcd6ff" /><Dome x={0} y={0} z={1.300} r={.7} c="#8b5cf6" /><path d="M2 -44l16 -12" stroke="#fff" strokeWidth="5" /></g>}
    {[1, 2, 3, 4, 5].map(Plot)}
    {has('trees') && [2, 4, 8, 13, 18, 23].map(x => <Tree key={x} x={x} y={5.450} s={.65} />)}
    {lamps && [0, 5, 10.500, 15.600, 20.800, 26].map(x => <Lamp key={x} x={x} y={5.650} c={has('lamps') ? D.hue2 : '#ffe08a'} />)}
    {road && !still && <g className="cars"><g className="car1"><Car c={D.hue2} /></g><g className="car2"><Car c="#ff7d8f" /></g>{built >= 4 && <g className="car3"><Car c={D.hue} bus /></g>}</g>}
    {has('tram') && <g className={still ? '' : 'tram'} transform={still ? `translate(${P(12, 6)})` : undefined}><Box x={0} y={0} z={.1} w={3.400} d={.7} h={1} c="#34d6c6" win={[8, 1, 1]} /></g>}
    {has('park') && <g transform={`translate(${P(25.400, 9)})`}><polygon points={pt(P(0, 0), P(1.700, 0), P(1.700, 2.500), P(0, 2.500))} fill="#39c58c" /><Tree x={.5} y={.6} s={.7} /><Tree x={1.200} y={1.700} s={.8} /></g>}
    {has('kiosk') && <g transform={`translate(${P(10.500, 7.900)})`}><Box x={0} y={0} w={.7} d={.7} h={.8} c="#ffb86b" win={[1, 1, 1]} /><Roof x={-.1} y={-.1} z={.8} w={.9} d={.9} h={.4} c="#e8505b" /></g>}
    {[6, 7, 8, 9, 10].map(Plot)}
    {has('fountain') && <g transform={`translate(${P(5.550, 12.900)})`}><Disc x={0} y={0} r={.7} c="#e6e1fa" /><Disc x={0} y={0} r={.5} c="#38bdf8" /><path d="M0 0v-14M0 -12q-8 -4 -9 8M0 -12q8 -4 9 8" stroke="#e6f7ff" strokeWidth="1.800" fill="none" className="jet" /></g>}
    {has('arcade') && <g transform={`translate(${P(20.700, 12.500)})`}><Box x={0} y={0} w={1.100} d={1.100} h={1.300} c="#ec4899" win={[2, 2, 2]} /><Box x={-.1} y={-.1} z={1.300} w={1.300} d={1.300} h={.2} c="#38e0ff" /></g>}
    {built >= 7 && <><Bot x={7} y={8} c={D.hue} /><Bot x={18} y={8} c={D.hue2} /></>}
    {(has('drone') || built >= 8) && <g className={still ? '' : 'drone'}><path d="M-14 -4h28M-14 -4v-3M14 -4v-3" stroke="#e8e4ff" strokeWidth="2" /><ellipse cx="-14" cy="-8" rx="9" ry="1.800" fill="#fff" opacity=".7" /><ellipse cx="14" cy="-8" rx="9" ry="1.800" fill="#fff" opacity=".7" /><rect x="-7" y="-5" width="14" height="8" rx="3" fill={D.hue2} /><rect x="-4" y="5" width="8" height="7" fill="#f6c98b" /></g>}
    {has('balloon') && <g className="balloon"><path d="M0 0c-26 0 -30 -52 0 -56c30 4 26 56 0 56" fill={D.hue} /><path d="M0 0c-9 0 -11 -52 0 -56c11 4 9 56 0 56" fill={D.hue2} /><path d="M-6 0l2 11h8l2 -11" stroke="#fff" fill="none" /><rect x="-5" y="11" width="10" height="7" rx="1.500" fill="#8a5a3c" /></g>}
    {hero && <Hero a={hero} at={at} still={still} />}
  </svg>;
}

/** The same building drawn large inside another scene: it stands on the point (205, 385). */
export function SiteArt({ grade, w, k }: { grade: Grade; w: number; k: number }) { const top = Math.min(P(0, 0, DRAW[w - 1][1])[1] - 40, -84), z = Math.min(2.7, 345 / (P(4, 4)[1] - top)); return <svg x={205 - 110 * z} y={392 - (P(4.25, 4.25)[1] - top + 8) * z} width={220 * z} height={(P(4.25, 4.25)[1] - top + 8) * z} viewBox={`-110 ${top - 8} 220 ${P(4.25, 4.25)[1] - top + 8}`} overflow="visible"><Site grade={grade} w={w} k={k} bare /></svg>; }
City.Site = Site;
const SK = ['#ffe0c7', '#f3c6a0', '#d99f75', '#a86f4b', '#6f4630'], HC = ['#2a1b3d', '#5b3a26', '#b8743a', '#e5b567', '#7c5cff', '#22b8a7'], SU = ['#7c5cff', '#0ea5e9', '#10b981', '#f472b6', '#f59e0b', '#334155'];
export const AV = { skin: SK, tone: HC, suit: SU, hair: 6, face: 4 };
export function Face({ a, size = 44, bare }: { bare?: boolean; a: import('../lib/store').Avatar; size?: number }) {
  const sk = SK[a.skin % 5], h = HC[a.tone % 6], s = SU[a.suit % 6];
  return <svg viewBox="0 0 100 100" width={size} height={size} className="face" aria-hidden="true">{!bare && <circle cx="50" cy="50" r="50" fill={mix(s, '#ffffff', .72)} />}<clipPath id="fc"><circle cx="50" cy="50" r="50" /></clipPath><g clipPath="url(#fc)">
    {a.hair === 1 && <path d="M24 46c-4 30 0 40 -4 50h60c-4 -12 0 -22 -4 -50z" fill={mix(h, '#000000', .2)} />}{a.hair === 4 && <><circle cx="21" cy="54" r="11" fill={h} /><circle cx="79" cy="54" r="11" fill={h} /></>}
    {!bare && <><path d="M14 104c2 -24 16 -30 36 -30s34 6 36 30z" fill={s} /><path d="M41 66h18v12q-9 8 -18 0z" fill={mix(sk, '#7a3b1d', .22)} /><path d="M43 76l7 8l7 -8l8 28h-30z" fill="#fff" opacity=".85" /></>}
    <ellipse cx="50" cy="48" rx="23" ry="25" fill={sk} /><circle cx="27" cy="50" r="5" fill={sk} /><circle cx="73" cy="50" r="5" fill={sk} />
    {a.hair === 0 && <path d="M26 46c-2 -26 12 -32 26 -31c16 0 24 10 22 31c-5 -4 -6 -14 -12 -16c-10 4 -22 2 -29 0c-3 4 -3 12 -7 16z" fill={h} />}{a.hair === 1 && <path d="M25 50c-4 -28 10 -37 25 -36s29 8 25 36c-4 -12 -10 -20 -25 -22c-13 2 -21 10 -25 22z" fill={h} />}{a.hair === 2 && <path d="M27 40c0 -20 12 -26 23 -26s23 6 23 26c-12 -7 -34 -7 -46 0z" fill={h} />}{a.hair === 3 && <g fill={h}>{[[31, 28], [41, 19], [53, 17], [65, 21], [72, 32], [27, 39]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="10" />)}</g>}{a.hair === 4 && <path d="M26 44c0 -24 12 -30 24 -30s24 6 24 30c-6 -10 -14 -14 -24 -20c-6 8 -16 12 -24 20z" fill={h} />}{a.hair === 5 && <path d="M22 66c-6 -40 8 -55 28 -55s34 15 28 55c-3 -14 -4 -26 -14 -34c-9 -3 -19 -3 -28 0c-10 8 -11 20 -14 34z" fill={s} />}
    <g fill="#2a1b3d"><ellipse cx="41" cy="50" rx="3" ry={a.face === 2 ? 1.200 : 3.800} /><ellipse cx="59" cy="50" rx="3" ry="3.800" /></g><path d="M36 42q5 -3 9 -1M55 41q5 -2 9 1" stroke={mix(h, '#000000', .2)} strokeWidth="2.200" fill="none" strokeLinecap="round" />
    <path d={['M42 60q8 7 16 0', 'M41 59q9 13 18 0z', 'M42 61q9 4 15 -2', 'M44 62h12'][a.face % 4]} stroke="#8c3b3b" strokeWidth="2.200" fill={a.face === 1 ? '#fff' : 'none'} strokeLinecap="round" />
    {a.acc === 'glasses' && <g stroke="#251c5c" strokeWidth="2.600" fill="#fff" fillOpacity=".25"><circle cx="40" cy="50" r="8.500" /><circle cx="60" cy="50" r="8.500" /><path d="M48.500 50h3" /></g>}{a.acc === 'headset' && <g><path d="M25 50c-2 -46 52 -46 50 0" stroke="#251c5c" strokeWidth="5" fill="none" /><rect x="19" y="44" width="10" height="17" rx="5" fill="#22d3c5" /><rect x="71" y="44" width="10" height="17" rx="5" fill="#22d3c5" /><path d="M24 60q4 13 18 11" stroke="#251c5c" strokeWidth="2.600" fill="none" /></g>}
    {a.acc === 'cap' && <g><path d="M25 36c0 -20 12 -25 25 -25s25 5 25 25z" fill={s} /><path d="M50 36h36q-4 -8 -14 -9z" fill={mix(s, '#000000', .25)} /></g>}{a.acc === 'helmet' && <g><path d="M22 38c0 -22 14 -28 28 -28s28 6 28 28z" fill="#ffc14d" /><rect x="17" y="35" width="66" height="6" rx="3" fill="#e79a1c" /><path d="M46 10h8v26h-8z" fill="#ffdc8a" /></g>}{a.acc === 'takiya' && <g><path d="M27 34q0 -19 23 -19t23 19q-23 -7 -46 0z" fill="#2541b2" /><path d="M29 31q21 -7 42 0" stroke="#ffd05c" strokeWidth="3" strokeDasharray="5 3" fill="none" /></g>}{a.acc === 'visor' && <g><rect x="28" y="42" width="44" height="15" rx="7" fill="#22d3ee" opacity=".88" /><path d="M32 47h22" stroke="#fff" strokeWidth="2.500" strokeLinecap="round" /></g>}
  </g></svg>;
}
