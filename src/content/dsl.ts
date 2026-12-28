// Compact authoring helpers. All learner-facing text is [kk, ru, en].
export type T = [string, string, string];
export type Kind = 'order' | 'gap' | 'code' | 'debug' | 'open' | 'sort';
export interface Opt { in?: string[]; req?: string[]; files?: Record<string, string> }
export interface Mission extends Opt {
  kind: Kind; goal: T; sol: string; gap?: string; bug?: string;
  steps?: T[]; bins?: [T, T]; items?: [T, 0 | 1][];
}
export interface Quiz { q?: T; code?: string; opts: (T | string)[] } // opts[0] is correct; shuffled on screen
export interface Card { h: T; p: T; code?: string }
export interface Lesson {
  ask: T; cards: Card[]; voc: [string, T][]; algo: string; ex: string; exo?: Opt; runOnly?: boolean;
  quiz: Quiz[]; ms: Mission[];
}
export const t = (kk: string, ru: string, en: string): T => [kk, ru, en];
export const R = String.raw;
export const o = (goal: T, sol: string, x: Opt = {}): Mission => ({ kind: 'order', goal, sol, ...x });
export const steps = (goal: T, s: T[]): Mission => ({ kind: 'order', goal, sol: '', steps: s });
export const g = (goal: T, gap: string, x: Opt = {}): Mission => ({ kind: 'gap', goal, gap, sol: gap.replace(/[⟦⟧]/g, ''), ...x });
export const c = (goal: T, sol: string, x: Opt = {}): Mission => ({ kind: 'code', goal, sol, ...x });
export const d = (goal: T, sol: string, reps: [string, string][], x: Opt = {}): Mission => ({
  kind: 'debug', goal, sol, bug: reps.reduce((s, [a, b]) => s.replace(a, () => b), sol), ...x });
export const x = (goal: T, sol: string, req: string[], y: Opt = {}): Mission => ({ kind: 'open', goal, sol, req, ...y });
export const s = (goal: T, a: T, b: T, items: [T, 0 | 1][]): Mission => ({ kind: 'sort', goal, sol: '', bins: [a, b], items });
export const p = (code: string, ...opts: string[]): Quiz => ({ code, opts });
export const m = (q: T, ...opts: (T | string)[]): Quiz => ({ q, opts });
