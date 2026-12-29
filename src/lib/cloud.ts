// Keeps this device in step with the shared database (backend/database.sql). One server function, cvc_api, does all the work.
// Pupils: their own record goes up a few seconds after a change; the teacher's marks and the class come down with every sync.
// Offline work stays on the device and is merged with work from other devices later.
import { useSyncExternalStore } from 'react';
import { act, enterDesk, getRoot, inDemo, inDesk, isTeacher, leaveDemo, localRoot, me, newStudent, useStore, type Klass, type LessonRec, type Student, type Task } from './store';
import { setLang } from './i18n';

const C = (window as any).CVC_CONFIG ?? {}, URL_ = String(C.url ?? '').trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, ''), KEY = String(C.key ?? '').trim(), AUTH = String(C.auth ?? '').trim().replace(/\/+$/, '');
export const cloudOn = () => /^https?:\/\//.test(URL_) && !!(KEY || AUTH);
export class Offline extends Error {}
// Neon: every visitor gets a short-lived anonymous pass. It only opens cvc_api; who the visitor is, cvc_api decides from the code. (Supabase: the public key does the same.)
let pass = '', passEnd = 0;
async function headers(signal: AbortSignal): Promise<Record<string, string>> {
  if (!AUTH) return { apikey: KEY, ...(KEY.startsWith('sb_') ? {} : { authorization: `Bearer ${KEY}` }) };
  if (Date.now() > passEnd - 30000) { const r = await fetch(`${AUTH}/token/anonymous`, { signal }); if (!r.ok) throw Error('pass ' + r.status); const d = await r.json(), e = Number(d.expires_at) || 0; pass = d.token; passEnd = Math.min(e > 1e12 ? e : e * 1000, Date.now() + 36e5); }
  return { authorization: `Bearer ${pass}` };
}
export async function api(action: string, p: object = {}): Promise<any> {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 25000);
  try {
    for (let i = 0; ; i++) {
      const r = await fetch(`${URL_}/rest/v1/rpc/cvc_api`, { method: 'POST', signal: stop.signal, headers: { 'content-type': 'application/json', ...await headers(stop.signal) }, body: JSON.stringify({ action, p }) });
      if (r.status === 401 && AUTH && !i) { passEnd = 0; continue; } if (!r.ok) throw Error(`${r.status} ${(await r.text()).slice(0, 200)}`); return await r.json();
    }
  } catch (e) { console.warn('database', (e as Error).message); throw new Offline(String((e as Error).message)); } finally { clearTimeout(t); }
}
export type SyncState = 'off' | 'ok' | 'busy' | 'offline' | 'auth';
let state: SyncState = 'off'; const subs = new Set<() => void>(), setS = (s: SyncState) => { if (s !== state) { state = s; subs.forEach(f => f()); } };
export const useSync = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f); }; }, () => state);

// ---- pupil side ----
interface Link { token: string; rev: number; xp: number; coins: number; sent: string; sig?: string }
const LK = 'cvc.links'; let links: Record<string, Link> = {}; try { links = JSON.parse(localStorage.getItem(LK) ?? '{}'); } catch {}
const keep = () => { try { localStorage.setItem(LK, JSON.stringify(links)); } catch {} };
export const linked = (id?: string) => !!id && !!links[id];
/** What the pupil owns: everything except the teacher's marks. */
const own = (s: Student) => { const { feedback: _f, myp: _m, classId: _c, levelLock: _l, demo: _d, ...o } = s; return o; };
const H = (t: string) => { let h = 0, g = 7; for (let i = 0; i < t.length; i++) { h = (Math.imul(h, 31) + t.charCodeAt(i)) | 0; g = Math.imul(g ^ t.charCodeAt(i), 16777619); } return `${t.length}:${h}:${g}`; }, mark = (s: Student) => H(JSON.stringify(own(s)));
/** Records come from other devices, so give every field the right shape before the screens use it. */
export function clean(d: any): Student {
  const base = newStudent(String(d?.id), String(d?.name ?? '').slice(0, 40) || '?', ([5, 6, 7, 8, 9] as const).find(g => g === d?.grade) ?? 5, ['kk', 'ru', 'en'].includes(d?.lang) ? d.lang : 'kk'), out: any = { ...base };
  for (const k of Object.keys(d ?? {})) if (k in base ? Array.isArray(d[k]) === Array.isArray((base as any)[k]) && typeof d[k] === typeof (base as any)[k] && d[k] !== null : ['diag', 'project'].includes(k) && typeof d[k] === 'object') out[k] = d[k];
  out.id = base.id; out.name = base.name; out.grade = base.grade; out.lang = base.lang; out.level = Math.min(5, Math.max(1, Math.round(out.level) || 1)); out.avatar = { ...base.avatar, ...out.avatar };
  out.lessons = Object.fromEntries(Object.entries(out.lessons as Record<string, LessonRec>).filter(([k, r]) => /^[5-9]-(\d|10)$/.test(k) && r && typeof r === 'object').map(([k, r]) => [k, { ...r, missions: r.missions && typeof r.missions === 'object' ? r.missions : {} }]));
  if (out.project && !(out.project.fields && typeof out.project.code === 'string')) delete out.project; return out;
}
interface Marks { level?: number; lock?: boolean; feedback?: Student['feedback']; myp?: Student['myp']; project?: { status: 'approved' | 'returned'; note?: string; at?: number } }
const marksOf = (s: Student): Marks => ({ ...(s.levelLock ? { lock: true, level: s.level } : {}), feedback: s.feedback, myp: s.myp, ...(s.project && (s.project.status === 'approved' || s.project.status === 'returned') ? { project: { status: s.project.status, note: s.project.note, at: s.project.at } } : {}) });
function putMarks(s: Student, t: Marks, classId?: string | null) {
  s.classId = classId ?? undefined; s.feedback = Array.isArray(t?.feedback) ? t.feedback : []; s.myp = t?.myp ?? {}; s.levelLock = !!t?.lock; if (t?.lock && t.level) s.level = t.level;
  const p = s.project; if (!p || p.status === 'draft') return; // the decision is the teacher's: a status inside the pupil's own record does not count
  if (t?.project && p.at === t.project.at) { p.status = t.project.status; if (t.project.note) p.note = t.project.note; else delete p.note; } else { p.status = 'sent'; delete p.note; }
}
interface Pack { klass: Klass; access: Record<string, 'open' | 'closed'>; tasks: Task[] }
const putPack = (r: ReturnType<typeof getRoot>, p?: Pack | null, edits?: any) => { if (edits) r.edits = edits; if (!p?.klass) return; const id = p.klass.id; r.classes = [...r.classes.filter(c => c.id !== id), p.klass]; r.access = { ...Object.fromEntries(Object.entries(r.access).filter(([k]) => !k.startsWith(id + ':'))), ...p.access }; r.tasks = [...r.tasks.filter(t => t.classId !== id), ...(p.tasks ?? [])]; };

/** Two devices changed the same record: keep the best of both. XP and coins: the other device's total plus what was earned here since the last sync. */
export function merge(mine: Student, other: Student, base: { xp: number; coins: number }): Student {
  const max = (a?: number, b?: number) => (a === undefined ? b : b === undefined ? a : Math.max(a, b)), late = <V extends { at: number }>(a: Record<string, V>, b: Record<string, V>) => { const o = { ...b }; for (const k in a) if (!o[k] || a[k].at >= o[k].at) o[k] = a[k]; return o; };
  const lessons: Record<string, LessonRec> = { ...other.lessons };
  for (const [k, a] of Object.entries(mine.lessons)) {
    const b = lessons[k]; if (!b) { lessons[k] = a; continue; } const ms = { ...b.missions };
    for (const [n, m] of Object.entries(a.missions)) { const q = ms[+n]; if (!q || (m.ok && !q.ok) || (m.ok === q.ok && m.at >= q.at)) ms[+n] = m; }
    const r: LessonRec = { ...b, ...a, theory: max(a.theory, b.theory), pseudo: max(a.pseudo, b.pseudo), flow: max(a.flow, b.flow), code: max(a.code, b.code), inquiry: a.inquiry || b.inquiry, missions: ms, reflection: !a.reflection || (b.reflection && b.reflection.at > a.reflection.at) ? b.reflection : a.reflection, doneAt: a.doneAt && b.doneAt ? Math.min(a.doneAt, b.doneAt) : a.doneAt ?? b.doneAt };
    lessons[k] = Object.fromEntries(Object.entries(r).filter(([, v]) => v !== undefined)) as unknown as LessonRec;
  }
  const by = <V,>(a: V[], b: V[], id: (v: V) => string) => { const m = new Map(b.map(v => [id(v), v])); for (const v of a) { const o: any = m.get(id(v)); if (!o || ((v as any).at ?? 0) >= (o.at ?? 0)) m.set(id(v), v); } return [...m.values()]; };
  const games = { ...other.games }; for (const [k, a] of Object.entries(mine.games)) { const b = games[k]; games[k] = b ? { best: Math.max(a.best, b.best), wins: Math.max(a.wins, b.wins), at: Math.max(a.at, b.at) } : a; }
  const P = mine.project, Q = other.project;
  return { ...other, ...mine, lessons, games, sums: late(mine.sums, other.sums), work: late(mine.work, other.work), got: { ...other.got, ...mine.got }, badges: { ...mine.badges, ...other.badges }, owned: [...new Set([...other.owned, ...mine.owned])], programs: by(mine.programs, other.programs, p => p.id), mistakes: by(mine.mistakes, other.mistakes, p => p.key),
    diag: (mine.diag?.at ?? 0) >= (other.diag?.at ?? 0) ? mine.diag ?? other.diag : other.diag, project: !P ? Q : !Q ? P : (Q.at ?? 0) > (P.at ?? 0) ? Q : P, xp: Math.max(0, other.xp + mine.xp - base.xp), coins: Math.max(0, other.coins + mine.coins - base.coins) };
}
/** Any code: a pupil's or teacher's one signs in, a class one returns the class to register in. */
export async function enter(code: string): Promise<{ in?: boolean; teacher?: boolean; klass?: Klass; error?: string }> {
  const r = await api('enter', { code }); if (r.error) return { error: r.error }; if (r.klass) return { klass: r.klass }; if (r.teacher) { await openDesk(r); return { teacher: true }; }
  const s = clean(r.data), old = getRoot().students[s.id], l = links[s.id], use = old && l && mark(old) !== l.sent ? merge(old, s, l) : s; putMarks(use, r.t, r.classId);
  links[s.id] = { token: r.token, rev: r.rev, xp: s.xp, coins: s.coins, sent: mark(s), sig: r.sig }; keep();
  act(R => { R.students[s.id] = use; R.current = s.id; R.settings.lang = use.lang; putPack(R, r.pack, r.edits); }); setLang(use.lang); queue(100); return { in: true };
}
export async function join(s: Student, klass: string, code: string): Promise<string | null> {
  const r = await api('join', { klass, code, data: own(s) }); if (r.error) return r.error; links[s.id] = { token: r.token, rev: r.rev, xp: s.xp, coins: s.coins, sent: mark(s), sig: r.sig }; keep();
  act(R => { putMarks(s, {}, r.classId); R.students[s.id] = s; R.current = s.id; putPack(R, r.pack, r.edits); }); setS('ok'); return null;
}
export const changeCode = async (code: string) => { const l = links[me()?.id ?? '']; if (!l) return 'auth'; return (await api('code', { token: l.token, code })).error ?? null; };
export async function loadExpo() { const l = links[me()?.id ?? '']; if (!l || !cloudOn()) return; const r = await api('expo', { token: l.token }).catch(() => null); if (r?.list) act(R => { R.expo = r.list.map(clean); }); }

let running: Promise<boolean> | null = null, timer = 0;
async function syncPupil(s: Student): Promise<boolean> {
  const l = links[s.id]; if (!l) { setS('off'); return true; }
  for (let i = 0; i < 4; i++) {
    const cur = getRoot().students[s.id]; if (!cur) return true; const m = mark(cur), dirty = m !== l.sent, xp = cur.xp, coins = cur.coins;
    const r = await api('sync', { token: l.token, rev: l.rev, sig: l.sig, ...(dirty ? { data: own(cur) } : {}) }); if (r.error === 'auth') { setS('auth'); return false; } if (r.error) throw new Offline(r.error);
    if (inDemo() || inDesk()) return false; const live = getRoot().students[s.id]; if (!live) return true;
    if (r.same) Object.assign(r, { t: marksOf(live), classId: live.classId ?? null }); else l.sig = r.sig;
    if (r.data) { const o = clean(r.data), changed = mark(live) !== l.sent, use = changed ? merge(live, o, l) : o; Object.assign(l, { rev: r.rev, xp: o.xp, coins: o.coins, sent: mark(o) }); act(R => { putMarks(use, r.t, r.classId); R.students[s.id] = use; putPack(R, r.pack, r.edits); }); keep(); if (!changed) return true; continue; }
    if (dirty) Object.assign(l, { rev: r.rev, xp, coins, sent: m }); keep(); if (r.same) { if (mark(live) === l.sent) return true; continue; } const now = JSON.stringify([marksOf(live), live.classId, getRoot().edits, r.classId && getRoot().tasks.filter(t => t.classId === r.classId), getRoot().access]);
    const next = structuredClone(live); putMarks(next, r.t, r.classId); const probe: any = structuredClone({ classes: getRoot().classes, access: getRoot().access, tasks: getRoot().tasks, edits: getRoot().edits }); putPack(probe, r.pack, r.edits);
    if (JSON.stringify([marksOf(next), next.classId, probe.edits, r.classId && probe.tasks.filter((t: Task) => t.classId === r.classId), probe.access]) !== now) act(R => { putMarks(R.students[s.id], r.t, r.classId); putPack(R, r.pack, r.edits); });
    if (mark(getRoot().students[s.id]) === l.sent) return true;
  }
  return true;
}
// ---- teacher side ----
const TT = 'cvc.ttoken'; let since: string | null = null, sentC: Record<string, string> = {}, sentT: Record<string, string> = {}, sentE = '', pulled = false;
export interface Made { id: string; name: string; code: string }
let made: Made[] = []; export const newCodes = () => made; export const clearCodes = () => { made = []; subs.forEach(f => f()); act(() => {}); };
const token = () => { try { return sessionStorage.getItem(TT) ?? ''; } catch { return ''; } };
const packOf = (c: Klass) => { const r = getRoot(); return { klass: c, access: Object.fromEntries(Object.entries(r.access).filter(([k]) => k.startsWith(c.id + ':')).sort()), tasks: r.tasks.filter(t => t.classId === c.id) }; };
const canon = (v: any): any => (Array.isArray(v) ? v.map(canon) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().filter(k => v[k] !== undefined).map(k => [k, canon(v[k])])) : v), cj = (v: any) => H(JSON.stringify(canon(v))); // the database reorders object keys
const tKey = (s: Student) => cj([marksOf(s), s.classId ?? null]), SENT = 'cvc.sent', keepSent = () => { try { sessionStorage.setItem(SENT, JSON.stringify({ since, sentC, sentT, sentE })); } catch {} };
if (inDesk()) try { const o = JSON.parse(sessionStorage.getItem(SENT)!); ({ since, sentC, sentT, sentE } = o); pulled = !!since; } catch {}
if (!inDesk() && !token()) try { localStorage.removeItem('cvc.desk'); } catch {}
async function push() {
  const R = getRoot(), t = token(), cl = R.classes.map(packOf), dirtyC = cl.filter(p => cj(p) !== sentC[p.klass.id]), all = Object.values(R.students), create = all.filter(s => !(s.id in sentT)), dirtyT = all.filter(s => s.id in sentT ? tKey(s) !== sentT[s.id] : s.feedback.length || Object.keys(s.myp).length || s.levelLock), delS = Object.keys(sentT).filter(i => !R.students[i]), delC = Object.keys(sentC).filter(i => !R.classes.some(c => c.id === i)), e = cj(R.edits), dirtyE = e !== sentE;
  if (!dirtyC.length && !create.length && !dirtyT.length && !delS.length && !delC.length && !dirtyE) return true;
  const snapC = dirtyC.map(p => [p.klass.id, cj(p)]), snapT = [...create, ...dirtyT].map(s => [s.id, tKey(s)]);
  const r = await api('tpush', { token: t, ...(dirtyE ? { edits: R.edits } : {}), classes: dirtyC, create: create.map(s => ({ data: own(s), classId: s.classId ?? null })), students: dirtyT.map(s => ({ id: s.id, t: marksOf(s), classId: s.classId ?? null })), delStudents: delS, delClasses: delC });
  if (r.error === 'auth') { setS('auth'); return false; } if (r.error) throw new Offline(r.error); if (dirtyE) sentE = e; for (const [k, v] of snapC) sentC[k] = v; for (const [k, v] of snapT) sentT[k] = v; delS.forEach(i => delete sentT[i]); delC.forEach(i => delete sentC[i]);
  if (r.made?.length) { made = [...made, ...r.made]; act(() => {}); } return true;
}
async function pull() {
  const r = await api('tpull', { token: token(), since }); if (r.error === 'auth') { setS('auth'); return false; } if (r.error) throw new Offline(r.error); if (!inDesk()) return false; const first = !pulled; pulled = true; since = r.now;
  if (!first && !r.students.length && r.classes.length === Object.keys(sentC).length && r.classes.every((p: Pack) => cj(p) === sentC[p.klass.id]) && cj(r.edits) === sentE && r.ids.length === Object.keys(sentT).length) return true;
  act(R => {
    if (R.teacher?.name !== r.name) R.teacher = { name: r.name, salt: '', hash: '' };
    if (first || cj(R.edits) === sentE) { R.edits = r.edits ?? {}; sentE = cj(R.edits); }
    for (const p of r.classes as Pack[]) { const c = R.classes.find(x => x.id === p.klass.id), clean_ = first || !c || cj(packOf(c)) === sentC[p.klass.id]; if (c ? clean_ : !(p.klass.id in sentC)) { const at = R.classes.findIndex(x => x.id === p.klass.id); putPack(R, p); if (at >= 0) { const k = R.classes.pop()!; R.classes.splice(at, 0, k); } } sentC[p.klass.id] ??= ''; if (c ? clean_ : true) sentC[p.klass.id] = cj(p); }
    for (const id of Object.keys(sentC)) if (!r.classes.some((p: Pack) => p.klass.id === id)) { delete sentC[id]; R.classes = R.classes.filter(c => c.id !== id); }
    for (const x of r.students) { const s = clean(x.data), old = R.students[x.id], own_ = !first && old && x.id in sentT && tKey(old) !== sentT[x.id]; if (!old && x.id in sentT) continue; putMarks(s, own_ ? marksOf(old) : x.t, own_ ? old.classId : x.classId); if (!own_) sentT[x.id] = tKey(s); R.students[x.id] = s; }
    const ids = new Set(r.ids as string[]); for (const id of Object.keys(R.students)) if (id in sentT && !ids.has(id)) { delete R.students[id]; delete sentT[id]; }
  }); return true;
}
/** New teacher account: returns the 10-digit code, shown once. */
export async function register(name: string, key: string): Promise<{ code?: string; error?: string }> { const r = await api('treg', { name, key }); if (r.error) return { error: r.error }; await openDesk(r, true); return { code: r.code }; }
export const teacherName = async (name: string) => { const r = await api('tset', { token: token(), name }); if (!r.ok) throw new Offline(r.error); act(R => { R.teacher = { name: name.trim(), salt: '', hash: '' }; }); };
export const teacherCode = async (): Promise<string> => { const r = await api('tset', { token: token() }); if (!r.code) throw new Offline(r.error); return r.code; };
async function openDesk(r: { token: string; name: string }, fresh = false) {
  sessionStorage.setItem(TT, r.token); since = null; sentC = {}; sentT = {}; sentE = ''; pulled = false; made = []; const local = localRoot(); enterDesk(); act(R => { R.teacher = { name: r.name, salt: '', hash: '' }; }); await flush();
  // A teacher who worked on this device before the database existed: bring their classes along on registration.
  if (fresh && local?.teacher && local.classes.length) { act(R => { R.classes = local.classes; R.tasks = local.tasks; R.access = local.access; R.edits = local.edits; for (const s of Object.values(local.students)) if (s.classId && !links[s.id]) R.students[s.id] = s; }); await flush(); }
}
export const resetCode = async (id: string): Promise<string> => { await flush(); const r = await api('treset', { token: token(), id }); if (!r.code) throw new Offline(r.error); return r.code; };

/** Sync now. Resolves to true when everything on this device is safely in the database. */
export function flush(): Promise<boolean> {
  if (!cloudOn() || inDemo()) { setS('off'); return Promise.resolve(true); } const s = me(); if (!inDesk() && (!s || !links[s.id])) { setS('off'); return Promise.resolve(true); }
  if (running) return running.then(() => flushOnce()); return flushOnce();
}
function flushOnce(): Promise<boolean> {
  if (running) return running; clearTimeout(timer); timer = 0; setS('busy');
  running = (async () => { try { const s = me(), ok = inDesk() ? pulled ? (await push()) && (await pull()) : (await pull()) && (await push()) : s ? await syncPupil(s) : true; if (inDesk()) keepSent(); if (ok) { setS('ok'); if (!idle()) queue(3000); } return !!ok; } catch (e) { if (!(e instanceof Offline)) console.warn('sync', e); setS('offline'); return false; } finally { running = null; } })(); return running;
}
function queue(ms: number) { if (!timer) timer = window.setTimeout(() => { timer = 0; flush(); }, ms); }
/** Leaves this device. Returns false when unsent work would be lost and `force` is not set. */
export async function leave(force = false): Promise<boolean> {
  const s = me(), desk = inDesk(), l = s && links[s.id]; if (!cloudOn() || inDemo() || (!desk && !l)) return true; const ok = await flush(); if (!ok && !force && state !== 'auth') return false;
  if (desk) { api('out', { token: token() }).catch(() => {}); try { sessionStorage.removeItem(TT); sessionStorage.removeItem(SENT); } catch {} leaveDemo(); } else if (s && l) { if (ok) { api('out', { token: l.token }).catch(() => {}); delete links[s.id]; keep(); act(R => { delete R.students[s.id]; R.current = undefined; }); } else act(R => { R.current = undefined; }); }
  setS('off'); return true;
}
export async function deleteMe() { const s = me(), l = s && links[s.id]; if (l) { const r = await api('delete_me', { token: l.token }); if (r.error && r.error !== 'auth') throw new Offline(r.error); delete links[s!.id]; keep(); } }
/** Watches the store: a change is sent after 3 s, news are fetched every 45 s while the page is open. */
export function CloudWatch() { useStore(); if (cloudOn() && !inDemo() && !running && (isTeacher() ? inDesk() : linked(me()?.id)) && !idle()) queue(3000); return null; }
const idle = () => { if (inDesk()) { const R = getRoot(); return pulled && R.classes.every(c => cj(packOf(c)) === sentC[c.id]) && cj(R.edits) === sentE && Object.values(R.students).every(s => tKey(s) === sentT[s.id]) && Object.keys(sentT).every(i => R.students[i]) && Object.keys(sentC).every(i => R.classes.some(c => c.id === i)); } const s = me(), l = s && links[s.id]; return !l || mark(s) === l.sent; };
if (cloudOn()) { setInterval(() => { if (document.visibilityState === 'visible' && !running) flush(); }, 45000); addEventListener('online', () => { flush(); }); addEventListener('offline', () => { if (state !== 'off') setS('offline'); }); document.addEventListener('visibilitychange', () => { flush(); }); setTimeout(flush, 50); }
