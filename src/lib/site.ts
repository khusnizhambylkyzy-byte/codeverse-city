// What the building site shows: goals, the running line and the robot's deliveries. The lesson's right side writes, the scene reads.
import { useSyncExternalStore } from 'react';
import { pyRun, type CheckRes, type Cmd, type PyErr, type RunRes } from './py';

/** One crate for the machine. `ok` is undefined for a free run, which is not judged. */
export interface Crate { inp: string[]; got: string; want?: string; ok?: boolean; err?: PyErr | null; steps?: RunRes['steps']; bad?: string }
export interface Show { id: number; code: string; crates: Crate[]; draw?: Cmd[]; ok?: boolean; note?: string }
interface S { goals: string[]; marks: (boolean | undefined)[]; show?: Show; line: number }
const empty: S = { goals: [], marks: [], line: 0 };
let cur = empty, on = 0, n = 0; const subs = new Set<() => void>();
const set = (x: Partial<S>) => { cur = { ...cur, ...x }; subs.forEach(f => f()); };
export const useSite = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f); }; }, () => cur);
export const siteOn = () => on > 0;
export const siteMount = () => { on++; return () => { on--; cur = empty; }; };
export const siteLine = (line: number) => { if (cur.line !== line) set({ line }); };
export const siteMark = (i: number, v: boolean) => set({ marks: Object.assign([...cur.marks], { [i]: v }) });
export const siteGoals = (goals: string[]) => set({ goals, marks: [], show: undefined, line: 0 });
export const siteShow = (s: Omit<Show, 'id'>) => { if (on) set({ show: { ...s, id: ++n }, line: 0, marks: s.ok === undefined ? cur.marks : [] }); };
const last = (s: string) => s.trim().split('\n').pop() ?? '';
export function siteRun(code: string, inp: string[], r: RunRes, turtle: boolean) { siteShow({ code, crates: [{ inp, got: last(r.plain), err: r.err, steps: r.steps }], draw: turtle ? r.cmds : undefined }); }
/** Shows a checked answer. The first crate and the first wrong one are traced, so the running line can be followed. */
export async function siteCheck(code: string, r: CheckRes, files?: Record<string, string>, turtle = false, note?: string) {
  if (!on) return;
  const bad = r.tests.findIndex(t => !t.ok), steps: Record<number, RunRes['steps']> = {};
  if (!turtle) for (const i of new Set([0, bad])) { const t = r.tests[i]; if (t && !/Limit/.test(t.err?.type ?? '')) try { steps[i] = (await pyRun(code, { inputs: t.inp, files, trace: true })).steps; } catch { /* the report below the code still explains it */ } }
  siteShow({ code, ok: r.ok, note, draw: turtle ? r.tests[0]?.cmds : undefined, crates: r.tests.map((t, i) => ({ inp: t.inp, got: last(t.got), want: last(t.want), ok: t.ok, err: t.err, steps: steps[i] })) });
}
/** Answers without a program (sorting, ordering steps). */
export const siteSimple = (ok: boolean) => siteShow({ code: '', ok, crates: [{ inp: [], got: '', ok }] });
