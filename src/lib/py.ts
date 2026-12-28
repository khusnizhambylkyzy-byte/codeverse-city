// Main-thread side of the Python sandbox. A watchdog replaces the worker if it stops answering.
export interface PyErr { type: string; msg: string; line: number }
export type Cmd = any[];
export interface RunRes { out: string; plain: string; err: PyErr | null; need: boolean; cmds: Cmd[]; files: Record<string, string>; steps: [number, Record<string, string>, number][]; unclosed?: number | boolean; robot?: any }
export interface TestRes { ok: boolean; inp: string[]; got: string; want: string; err: PyErr | null; cmds?: Cmd[]; files?: Record<string, string>; draw?: boolean; filesok?: boolean; wantFiles?: Record<string, string> }
export interface CheckRes { ok: boolean; missing: string[]; tests: TestRes[] }
export type PyState = 'idle' | 'loading' | 'ready' | 'busy' | 'failed';
let w: Worker | null = null, id = 0, state: PyState = 'idle';
const subs = new Set<() => void>(), wait = new Map<number, { ok: (v: any) => void; no: (e: Error) => void; timer: number }>();
let boot: Promise<void> | null = null;
const set = (s: PyState) => { state = s; subs.forEach(f => f()); };
export const pyState = () => state;
export const onPy = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export class Stopped extends Error { constructor(public why: 'user' | 'time') { super(why); } }
function start() {
  set('loading');
  boot = new Promise((ok, no) => {
    const me = w = new Worker(new URL('py/worker.js', document.baseURI), { type: 'module' });
    me.onmessage = ({ data }) => {
      if (w !== me) return;
      if (data.ready) { set('ready'); ok(); }
      else if (data.fatal) { set('failed'); boot = null; no(new Error(data.fatal)); }
      else { const p = wait.get(data.id); if (!p) return; clearTimeout(p.timer); wait.delete(data.id); if (!wait.size) set('ready'); data.error ? p.no(new Error(data.error)) : p.ok(data.res); }
    };
    me.onerror = e => { if (w !== me) return; set('failed'); boot = null; no(new Error(e.message || 'worker')); };
  });
  boot.catch(() => {});
  return boot;
}
export const warm = () => { if (!boot) start(); };
export const retry = () => { w?.terminate(); boot = null; start(); };
export function stop(why: 'user' | 'time' = 'user') {
  if (!wait.size) return;
  w?.terminate(); for (const p of wait.values()) { clearTimeout(p.timer); p.no(new Stopped(why)); } wait.clear(); boot = null; start();
}
async function call<X>(req: object): Promise<X> {
  await (boot ?? start());
  return new Promise((ok, no) => {
    const n = ++id; set('busy');
    wait.set(n, { ok, no, timer: window.setTimeout(() => stop('time'), 20000) });
    w!.postMessage({ id: n, req });
  });
}
export const pyRun = (code: string, o: { inputs?: string[]; files?: Record<string, string>; seed?: number; trace?: boolean; world?: object } = {}) =>
  call<RunRes>({ kind: 'run', code, inputs: o.inputs ?? [], files: o.files ?? {}, seed: o.seed ?? 1, trace: !!o.trace, world: o.world ?? null });
export const pyCheck = (code: string, m: { sol: string; in?: string[]; files?: Record<string, string>; req?: string[]; kind?: string }) =>
  call<CheckRes>({ kind: 'check', code, sol: m.sol, tests: m.in ?? null, files: m.files ?? null, req: m.req ?? null, compare: m.kind !== 'open' });
export const pyFeatures = (code: string) => call<Record<string, number>>({ kind: 'features', code });
