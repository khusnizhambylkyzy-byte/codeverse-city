// Records live in this browser (localStorage). When config.js names a database, lib/cloud.ts keeps them in step with it.
import { useSyncExternalStore } from 'react';
import { setLang, type Lang } from './i18n';
import { BADGES, KTP, SHOP, objectivesOf, type Grade } from '../content/meta';
import type { Quiz, T } from '../content/dsl';
import type { Flow } from './algo';

export interface Avatar { skin: number; hair: number; tone: number; suit: number; face: number; acc: string }
export interface MissionRec { ok: boolean; tries: number; hints: number; code: string; at: number }
export interface Reflection { a: string[]; at: number }
export interface LessonRec { inquiry?: string; theory?: number; pseudo?: number; flow?: number; code?: number; ex?: string; missions: Record<number, MissionRec>; reflection?: Reflection; doneAt?: number }
export interface SumRec { score: number; max: number; at: number; detail: { key: string; ok: boolean }[]; codes: string[] }
export interface Feedback { key: string; text: string; at: number; by: string }
export interface ProjectRec { fields: Record<string, string>; flow?: Flow; code: string; codeOk?: boolean; status: 'draft' | 'sent' | 'approved' | 'returned'; note?: string; at?: number }
export interface Mistake { key: string; kind: 'quiz' | 'mission'; g: number; w: number; n: number; at: number; fixed?: boolean }
export interface TaskWork { code: string; ok?: boolean; score?: number; max?: number; at: number }
export interface Student {
  id: string; name: string; grade: Grade; classId?: string; avatar: Avatar; lang: Lang; level: number; levelLock?: boolean; streak: number;
  diag?: { score: number; max: number; level: number; at: number; detail: { q: number; ok: boolean }[] };
  xp: number; coins: number; got: Record<string, 1>; lessons: Record<string, LessonRec>; sums: Record<string, SumRec>; owned: string[]; badges: Record<string, number>;
  games: Record<string, { best: number; wins: number; at: number }>; programs: { id: string; name: string; code: string; at: number }[]; mistakes: Mistake[]; project?: ProjectRec;
  feedback: Feedback[]; myp: Record<string, { v: number; note: string }>; work: Record<string, TaskWork>; week: { id: string; lessons: number; games: number; notes: number; claimed?: boolean }; mlog: number[]; made: number; demo?: boolean;
}
export interface Klass { id: string; name: string; grade: Grade; code: string }
export interface Task { id: string; classId: string; kind: 'code' | 'quiz' | 'homework'; title: string; text: string; sol?: string; tests?: string[]; quiz?: Quiz[]; due?: string; week?: number; at: number }
export interface LessonEdit { note?: string; extra?: string; ask?: T; date?: string }
export interface Settings { lang: Lang; theme: 'auto' | 'light' | 'dark'; sky: 'auto' | 'day' | 'night'; motion: boolean; font: number; sound?: boolean }
export interface Root { v: 1; students: Record<string, Student>; current?: string; teacher?: { name: string; salt: string; hash: string }; classes: Klass[]; access: Record<string, 'open' | 'closed'>; tasks: Task[]; edits: Record<string, LessonEdit>; settings: Settings; demo?: boolean; expo?: Student[] }

const KEY = 'cvc.v1', DEMO = 'cvc.demo', DESK = 'cvc.desk'; // DESK: the signed-in teacher's copy of the shared database
const fresh = (): Root => ({ v: 1, students: {}, classes: [], access: {}, tasks: [], edits: {}, settings: { lang: 'kk', theme: 'auto', sky: 'auto', motion: true, font: 15 } });
let space: string = KEY, storageOk = true;
const read = (k: string): Root | null => { try { const s = localStorage.getItem(k); if (!s) return null; const r = JSON.parse(s); return r?.v === 1 ? { ...fresh(), ...r, settings: { ...fresh().settings, ...r.settings } } : null; } catch { return null; } };
let root: Root = fresh(), ver = 0, teacherIn = false;
try { const p = sessionStorage.getItem('cvc.space'); if (p === DEMO && read(DEMO)) space = DEMO; if (p === DESK && read(DESK) && sessionStorage.getItem('cvc.ttoken')) { space = DESK; teacherIn = true; } } catch {}
root = read(space) ?? fresh(); setLang(root.settings.lang);
const subs = new Set<() => void>();
const save = () => { try { localStorage.setItem(space, JSON.stringify(root)); storageOk = true; } catch { storageOk = false; } };
/** Every change goes through act(): mutate, save, redraw. */
export function act(f: (r: Root) => void) { f(root); ver++; save(); subs.forEach(s => s()); }
export const useStore = () => { useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f); }; }, () => ver); return root; };
export const getRoot = () => root;
export const inDesk = () => space === DESK;
/** Shared-database teachers work in their own space, so pupils' records never mix with a pupil profile on the same device. */
export function enterDesk() { const st = root.settings; space = DESK; root = fresh(); root.settings = { ...st }; teacherIn = true; try { sessionStorage.setItem('cvc.space', DESK); } catch {} act(() => {}); }
export const localRoot = () => read(KEY);
export const canSave = () => storageOk;
export const me = (): Student | undefined => (root.current ? root.students[root.current] : undefined);
export const actMe = (f: (s: Student, r: Root) => void) => act(r => { const s = r.current && r.students[r.current]; if (s) f(s, r); });
export const isTeacher = () => teacherIn;
export const setTeacher = (v: boolean) => { teacherIn = v; ver++; subs.forEach(s => s()); };
export const inDemo = () => space === DEMO;
export function enterDemo(make: () => Root) { const st = root.settings; space = DEMO; root = make(); root.settings = { ...st }; try { sessionStorage.setItem('cvc.space', DEMO); } catch {} act(() => {}); }
export function leaveDemo() { const st = root.settings, was = space; space = KEY; teacherIn = false; try { if (was !== KEY) localStorage.removeItem(was); sessionStorage.removeItem('cvc.space'); } catch {} root = read(KEY) ?? fresh(); root.settings = st; act(() => {}); }
export const changeLang = (l: Lang) => { setLang(l); act(r => { r.settings.lang = l; const s = r.current && r.students[r.current]; if (s) s.lang = l; }); };
export function loginStudent(id: string) { act(r => { r.current = id; const s = r.students[id]; if (s) { r.settings.lang = s.lang; setLang(s.lang); } }); }
export const logout = () => { teacherIn = false; act(r => { r.current = undefined; }); };

export const digits = (n: number) => { let s = ''; while (s.length < n) { const v = crypto.getRandomValues(new Uint8Array(1))[0]; if (v < 250) s += v % 10; } return s; };
export const uid = (n = 8) => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');
export const weekId = (d = new Date()) => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return `${x.getFullYear()}-${x.getMonth() + 1}-${x.getDate()}`; };
export const newStudent = (id: string, name: string, grade: Grade, lang: Lang, avatar?: Avatar): Student => ({ id, name, grade, lang, avatar: avatar ?? { skin: 1, hair: 0, tone: 0, suit: 0, face: 0, acc: '' }, level: 1, streak: 0, xp: 0, coins: 50, got: {}, lessons: {}, sums: {}, owned: [], badges: {}, games: {}, programs: [], mistakes: [], feedback: [], myp: {}, work: {}, week: { id: weekId(), lessons: 0, games: 0, notes: 0 }, mlog: [], made: Date.now() });

// ---- progress rules ----
export const XP = { theory: 20, pseudo: 30, flow: 20, code: 50, mission: 100, reflect: 20, extra: 50, game: 15, project: 200 } as const;
export const lk = (g: number, w: number) => `${g}-${w}`;
export const rec = (s: Student, g: number, w: number): LessonRec => (s.lessons[lk(g, w)] ??= { missions: {} });
export const peek = (s: Student, g: number, w: number): LessonRec => s.lessons[lk(g, w)] ?? { missions: {} };
export const missionDone = (r: LessonRec) => Object.values(r.missions).some(m => m.ok);
export const STAGES = ['inquiry', 'theory', 'pseudo', 'flow', 'code', 'mission', 'reflect'] as const;
/** 0–3 stars: one for finishing a level, more for the quality of its stages (best results count, so a replay can add stars). */
export const starsOf = (r: LessonRec) => { if (!r.doneAt) return 0; const q = (r.theory ?? 0) * .25 + (r.pseudo ?? 0) * .2 + (r.flow ?? 0) * .2 + (r.code ?? 0) * .35; return q >= .9 ? 3 : q >= .7 ? 2 : 1; };
export type Stage = typeof STAGES[number];
export const stageDone = (r: LessonRec, s: Stage) => ({ inquiry: r.inquiry !== undefined, theory: r.theory !== undefined, pseudo: r.pseudo !== undefined, flow: r.flow !== undefined, code: r.code !== undefined, mission: missionDone(r), reflect: !!r.reflection })[s];
export const stagesDone = (r: LessonRec) => STAGES.filter(s => stageDone(r, s)).length;
export const lessonState = (s: Student, g: number, w: number): 'done' | 'work' | 'open' | 'locked' => {
  const r = peek(s, g, w), n = stagesDone(r); if (n === 7) return 'done'; if (n) return 'work'; return unlocked(s, g, w) ? 'open' : 'locked';
};
/** Start of the calendar week from the KTP (dates like "11.01–15.01", school year 2026–2027). */
export const weekStart = (g: number, w: number) => { const e = root.edits[lk(g, w)]?.date; if (e) return new Date(e + 'T00:00').getTime(); const [d, m] = KTP.find(l => l.grade === g && l.week === w)!.dates.split('–')[0].split('.').map(Number); return new Date(2027, m - 1, d).getTime(); };
/** A lesson opens when the previous city mission is done, when its calendar week starts, or when the teacher opens it. Finished work is never locked. */
export function unlocked(s: Student, g: number, w: number) {
  const a = (s.classId && root.access[`${s.classId}:${lk(g, w)}`]) || undefined;
  if (stagesDone(peek(s, g, w))) return true; if (a) return a === 'open';
  return w === 1 || missionDone(peek(s, g, w - 1)) || Date.now() >= weekStart(g, w);
}
export const cityPct = (s: Student, g: number = s.grade) => Math.round(Array.from({ length: 10 }, (_, i) => stagesDone(peek(s, g, i + 1))).reduce((a, b) => a + b, 0) / 70 * 100);
export const doneCount = (s: Student, g: number = s.grade) => Array.from({ length: 10 }, (_, i) => +(lessonState(s, g, i + 1) === 'done')).reduce((a, b) => a + b, 0);
export const nextLesson = (s: Student) => { for (let w = 1; w <= 10; w++) if (lessonState(s, s.grade, w) !== 'done') return w; return 10; };
export const rank = (xp: number) => { const n = Math.floor(Math.sqrt(xp / 60)) + 1; return { n, from: 60 * (n - 1) ** 2, to: 60 * n ** 2 }; };

export interface Toast { id: number; k: 'xp' | 'badge' | 'level' | 'info'; text?: string; xp?: number; coins?: number; badge?: string; level?: number }
let toasts: Toast[] = [], tn = 0; const tsubs = new Set<() => void>();
export const toast = (t: Omit<Toast, 'id'>) => { const x = { ...t, id: ++tn }; toasts = [...toasts.slice(-2), x]; tsubs.forEach(f => f()); setTimeout(() => { toasts = toasts.filter(y => y !== x); tsubs.forEach(f => f()); }, 4200); };
export const useToasts = () => useSyncExternalStore(f => { tsubs.add(f); return () => { tsubs.delete(f); }; }, () => toasts);

/** Gives XP and coins once per key, so repeating a task cannot farm rewards. */
export function award(s: Student, key: string, xp: number, coins = Math.round(xp / 5)) { if (s.got[key]) return false; s.got[key] = 1; s.xp += xp; s.coins += coins; toast({ k: 'xp', xp, coins }); return true; }
const thisWeek = (s: Student) => { if (s.week.id !== weekId()) s.week = { id: weekId(), lessons: 0, games: 0, notes: 0 }; return s.week; };
export const bumpWeek = (s: Student, k: 'lessons' | 'games' | 'notes') => { thisWeek(s)[k]++; };
export const weekGoals = (s: Student) => { const w = s.week.id === weekId() ? s.week : { lessons: 0, games: 0, notes: 0, claimed: false }; return { ...w, done: w.lessons >= 1 && w.games >= 2 && w.notes >= 1 }; };
export function checkBadges(s: Student, quiet = false) {
  const L = Object.entries(s.lessons), M = L.flatMap(([, r]) => Object.entries(r.missions)).filter(([, m]) => m.ok), dn = Math.max(...[5, 6, 7, 8, 9].map(g => doneCount(s, g)));
  const T: Record<string, boolean> = { first: M.length > 0, half: dn >= 5, mayor: dn >= 10, debug: M.filter(([k]) => k === '4').length >= 5, solo: M.filter(([, m]) => !m.hints).length >= 5, retry: M.some(([, m]) => m.tries >= 3), gamer: Object.values(s.games).filter(g => g.wins).length >= 9, writer: L.filter(([, r]) => r.reflection).length >= 5, master: M.some(([k]) => k === '5'), expo: !!s.project && s.project.status !== 'draft' };
  for (const b of BADGES) if (T[b.id] && !s.badges[b.id]) { s.badges[b.id] = Date.now(); s.coins += 20; if (!quiet) toast({ k: 'badge', badge: b.id }); }
}
/** Two strong missions in a row raise the level, two weak ones lower it. A teacher lock switches this off. */
export function adapt(s: Student, m: MissionRec, lvl: number) {
  const strong = m.ok && m.tries <= 2 && m.hints <= 1 && lvl >= s.level, weak = m.tries >= 4 || m.hints >= 3;
  s.streak = strong ? Math.max(1, s.streak + 1) : weak ? Math.min(-1, s.streak - 1) : 0;
  if (s.levelLock) return; const was = s.level;
  if (s.streak >= 2 && s.level < 5) { s.level++; s.streak = 0; } else if (s.streak <= -2 && s.level > 1) { s.level--; s.streak = 0; }
  if (s.level !== was) toast({ k: 'level', level: s.level });
}
export function finishStage(s: Student, g: number, w: number, st: Stage) {
  const r = rec(s, g, w), k = lk(g, w); if (st !== 'inquiry' && st !== 'mission') award(s, `${k}:${st}`, XP[st as 'theory']);
  if (stagesDone(r) === 7 && !r.doneAt) { r.doneAt = Date.now(); s.coins += 25; bumpWeek(s, 'lessons'); }
  checkBadges(s);
}
export const saveMistake = (s: Student, kind: Mistake['kind'], g: number, w: number, n: number, ok: boolean) => {
  const key = `${kind}:${g}-${w}-${n}`, m = s.mistakes.find(x => x.key === key);
  if (ok) { if (m) m.fixed = true; } else if (m) { m.fixed = false; m.at = Date.now(); } else s.mistakes.push({ key, kind, g, w, n, at: Date.now() });
};
/** Mastery of an objective, 0–100, averaged over every lesson that teaches it. Missing evidence counts as zero; `seen` tells how much exists. */
export function mastery(s: Student, code: string) {
  const ls = KTP.filter(l => l.objectives.some(o => o.code === code)); let sum = 0, seen = 0;
  for (const l of ls) {
    const r = peek(s, l.grade, l.week), ms = Object.entries(r.missions).filter(([, m]) => m.ok).map(([k, m]) => Math.min(1, (.6 + +k * .08) * (m.hints >= 4 ? .6 : m.hints >= 2 ? .85 : 1)));
    const v = (r.theory ?? 0) * .2 + (r.pseudo ?? 0) * .15 + (r.flow ?? 0) * .15 + (r.code ?? 0) * .25 + (ms.length ? Math.max(...ms) : 0) * .25;
    if (stagesDone(r)) seen++; sum += v;
  }
  return { pct: Math.round(sum / ls.length * 100), seen, of: ls.length };
}
export const avgMastery = (s: Student) => { const o = objectivesOf(s.grade).map(c => mastery(s, c)).filter(m => m.seen); return o.length ? Math.round(o.reduce((a, m) => a + m.pct, 0) / o.length) : 0; };
export const buy = (id: string) => actMe(s => { const it = SHOP.find(i => i.id === id)!; if (s.owned.includes(id) || s.coins < it.cost) return; s.coins -= it.cost; s.owned.push(id); if (it.kind === 'avatar') s.avatar.acc = id; });

// ---- teacher PIN: kept as a salted PBKDF2 hash on this device ----
export async function hashPin(pin: string, salt: string) {
  const e = new TextEncoder(), k = await crypto.subtle.importKey('raw', e.encode(pin), 'PBKDF2', false, ['deriveBits']);
  const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: e.encode(salt), iterations: 210000 }, k, 256);
  return Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, '0')).join('');
}
// ---- files that carry work between devices ----
export const exportStudent = (s: Student) => JSON.stringify({ cvc: 'student', v: 1, student: s });
export const exportClass = (c: Klass) => JSON.stringify({ cvc: 'class', v: 1, klass: c, access: Object.fromEntries(Object.entries(root.access).filter(([k]) => k.startsWith(c.id + ':'))), tasks: root.tasks.filter(t => t.classId === c.id), edits: root.edits, roster: Object.values(root.students).filter(s => s.classId === c.id).map(s => ({ id: s.id, name: s.name, level: s.level, levelLock: s.levelLock, feedback: s.feedback, myp: s.myp, project: s.project && { status: s.project.status, note: s.project.note } })) });
export function importFile(text: string, as: 'teacher' | 'student'): 'student' | 'class' | null {
  let d: any; try { d = JSON.parse(text); } catch { return null; }
  if (d?.cvc === 'student' && typeof d.student?.id === 'string' && [5, 6, 7, 8, 9].includes(d.student.grade) && d.student.lessons) {
    const base = newStudent(d.student.id, String(d.student.name).slice(0, 40), d.student.grade, d.student.lang), st: Student = { ...base, ...d.student };
    act(r => { const old = r.students[st.id]; if (old && as === 'teacher') { st.feedback = old.feedback; st.myp = old.myp; st.classId = old.classId ?? st.classId; if (old.levelLock) { st.level = old.level; st.levelLock = true; } if (old.project && st.project && old.project.status !== 'sent' && (old.project.at === st.project.at)) { st.project.status = old.project.status; st.project.note = old.project.note; } } r.students[st.id] = st; }); return 'student';
  }
  if (d?.cvc === 'class' && d.klass?.id) {
    act(r => {
      r.classes = [...r.classes.filter(c => c.id !== d.klass.id), d.klass]; r.access = { ...r.access, ...d.access }; r.tasks = [...r.tasks.filter(t => t.classId !== d.klass.id), ...d.tasks]; r.edits = { ...r.edits, ...d.edits };
      for (const x of d.roster ?? []) { const s = (r.students[x.id] ??= newStudent(x.id, x.name, d.klass.grade, r.settings.lang)); s.classId = d.klass.id; s.feedback = x.feedback ?? []; s.myp = x.myp ?? {}; if (x.levelLock) { s.level = x.level; s.levelLock = true; } if (x.project && s.project && x.project.status !== 'draft') { s.project.status = x.project.status; s.project.note = x.project.note; } }
    }); return 'class';
  }
  return null;
}
/** File download that works on a normal site and inside the Claude artifact viewer. */
export async function download(name: string, text: string, type = 'application/json') {
  const c = (window as any).claude;
  if (c?.use) try { const d = await c.use('downloads'); if (!d) return false; await d.save({ filename: name, data: text }); return true; } catch { return false; }
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); return true; } catch { return false; }
}
export const csv = (rows: (string | number)[][]) => '\ufeff' + rows.map(r => r.map(c => { let s = String(c ?? ''); if (/^[=+\-@\t]/.test(s) && typeof c === 'string') s = "'" + s; return /[";\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s; }).join(';')).join('\r\n');
