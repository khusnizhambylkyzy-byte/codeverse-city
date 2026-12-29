import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { L, li, tr } from '../lib/i18n';
import { hash, shuffle } from '../lib/algo';
import { download } from '../lib/store';
import type { Quiz, T } from '../content';

const IC: Record<string, string> = {
  sound: 'M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11', mute: 'M4 10v4h4l5 4V6L8 10zM16 10l5 5M21 10l-5 5',
  flask: 'M10 3h4M10.500 3v6L5 18.500A1.700 1.700 0 0 0 6.500 21h11a1.700 1.700 0 0 0 1.500-2.500L13.500 9V3M8 15h8', play: 'M7 4.5v15l12-7.500z', stop: 'M6 6h12v12H6z', reset: 'M5 12a7 7 0 1 0 2.500-5.300M5 4v4h4', check: 'M5 12.500l4.500 4.500L19 7.500', x: 'M6 6l12 12M18 6L6 18', up: 'M6 15l6-6l6 6', down: 'M6 9l6 6l6-6', lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',
  full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', step: 'M5 5v14M9 5l10 7l-10 7z', save: 'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6', map: 'M4 6l5-2l6 2l5-2v14l-5 2l-6-2l-5 2zM9 4v14M15 6v14', home: 'M4 11l8-7l8 7v9h-5v-6H9v6H4z', book: 'M5 4h13v16H6.500A1.500 1.500 0 0 1 5 18.500zM5 17h13', game: 'M7 8h10a4 4 0 0 1 4 4v2a3.500 3.500 0 0 1-6.500 1.500h-5A3.500 3.500 0 0 1 3 14v-2a4 4 0 0 1 4-4zM8 10.500v3M6.500 12h3M16 11.500v.01M17.500 13v.01',
  shop: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2', cup: 'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8', folder: 'M4 6h6l2 2h8v11H4z', pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', user: 'M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM5 20a7 7 0 0 1 14 0', gear: 'M12 15a3 3 0 1 0 0-6a3 3 0 0 0 0 6zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100',
  code: 'M9 7l-5 5l5 5M15 7l5 5l-5 5', turtle: 'M5 14a7 6 0 0 1 14 0zM19 13c3-1 3-4 1-4s-2 2-1 4M7 14v3M16 14v3', expo: 'M4 5h16v11H4zM12 16v4M8 20h8', chart: 'M5 20V10M12 20V4M19 20v-7', menu: 'M4 7h16M4 12h16M4 17h16', sun: 'M12 16a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5', moon: 'M19 14.500A8 8 0 0 1 9.500 5a7.500 7.500 0 1 0 9.500 9.500z', out: 'M10 4H5v16h5M14 8l4 4l-4 4M18 12H9', plus: 'M12 5v14M5 12h14', left: 'M15 6l-6 6l6 6', right: 'M9 6l6 6l-6 6', task: 'M5 4h14v16H5zM8.500 9l1.500 1.500L13 8M8.500 15h7', down2: 'M12 4v11M7 11l5 5l5-5M5 20h14', print: 'M7 8V4h10v4M5 8h14v8h-3v4H8v-4H5zM8 13h8', turnl: 'M9 14L4 9l5-5M4 9h9a6 6 0 0 1 6 6v5', turnr: 'M15 14l5-5l-5-5M20 9h-9a6 6 0 0 0-6 6v5', arrow: 'M12 20V5M6 11l6-6l6 6', star: 'M12 3.500l2.600 5.600l6 .7l-4.500 4.100l1.200 6L12 17l-5.300 2.900l1.200-6L3.400 9.800l6-.7z',
};
export const Ic = ({ n, fill }: { n: string; fill?: boolean }) => <svg viewBox="0 0 24 24" className="ic" fill={fill || n === 'play' || n === 'stop' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={IC[n]} /></svg>;
export const Coin = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#e79a1c" /><circle cx="12" cy="11.300" r="9" fill="#ffc94d" /><path d="M10 8l-3 3.500l3 3.500M14 8l3 3.500l-3 3.500" stroke="#8a5200" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>;
export const Xp = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.500l9 5.200v10.600l-9 5.200l-9-5.200V6.700z" fill="#6d47f0" /><path d="M13 5l-6 8h4l-1 6l6-8.500h-4z" fill="#fff" /></svg>;
export const Logo = () => <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l15 8.500v17L20 37L5 28.500v-17z" fill="#5b35e0" /><path d="M20 20l15-8.500v17L20 37z" fill="#3a1fa8" /><path d="M20 20L5 11.500L20 3l15 8.500z" fill="#2fe0c9" /><path d="M12.500 20l-3 2.500l3 5M27.500 20l3 2.500l-3 5" stroke="#fff" strokeWidth="2.400" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
export const Bar = ({ v, label }: { v: number; label?: string }) => <div className="bar" role="progressbar" aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100} aria-label={label}><i style={{ width: `${Math.max(0, Math.min(100, v))}%` }} /></div>;
export const Empty = ({ t, children }: { t: string; children?: ReactNode }) => <div className="note col"><p>{t}</p>{children && <div className="row">{children}</div>}</div>;
export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => { const was = document.activeElement as HTMLElement; r.current?.focus(); return () => was?.focus?.(); }, []);
  // On window: a button that becomes disabled drops the focus, and Escape must still work.
  useEffect(() => { const f = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); }; addEventListener('keydown', f); addEventListener('hashchange', onClose); return () => { removeEventListener('keydown', f); removeEventListener('hashchange', onClose); }; });
  const key = (e: React.KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const f = r.current!.querySelectorAll<HTMLElement>('button:not(:disabled),a[href],input,select,textarea'), a = f[0], z = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === a || document.activeElement === r.current)) { e.preventDefault(); z?.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a?.focus(); }
  };
  return <div className="modal" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}><div role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={r} onKeyDown={key}><div className="row sb"><h2>{title}</h2><button className="b s q" onClick={onClose} aria-label={tr('Жабу', 'Закрыть', 'Close')}><Ic n="x" /></button></div>{children}</div></div>;
}
/** In-page confirmation (the browser's own confirm() is blocked in some viewers). */
export function Sure({ label, q, yes, cls = 'b s', children }: { label: ReactNode; q: string; yes: () => void; cls?: string; children?: ReactNode }) {
  const [o, set] = useState(false);
  return <><button className={cls} onClick={() => set(true)}>{label}</button>{o && <Modal title={q} onClose={() => set(false)}>{children}<div className="row"><button className="b p" onClick={() => { set(false); yes(); }}>{tr('Иә', 'Да', 'Yes')}</button><button className="b" onClick={() => set(false)}>{tr('Жоқ', 'Нет', 'No')}</button></div></Modal>}</>;
}
export const Snip = ({ c }: { c: string }) => <pre className="snip" tabIndex={0}><code><Paint c={c} /></code></pre>;
export function Paint({ c }: { c: string }) {
  const parts = c.split(/(#.*|f?"(?:\\.|[^"\\])*"|f?'(?:\\.|[^'\\])*'|\b(?:for|in|if|elif|else|while|def|return|import|from|and|or|not|break|continue|with|as|True|False|None)\b|\b\d+(?:\.\d+)?\b)/);
  return <>{parts.map((p, i) => i % 2 ? <span key={i} className={p[0] === '#' ? 'cm' : /^f?["']/.test(p) ? 'st' : /^\d/.test(p) ? 'nu' : 'kw'}>{p}</span> : p)}</>;
}
export const DownloadBtn = ({ name, make, children, cls = 'b s' }: { name: string; make: () => string; children: ReactNode; cls?: string }) => {
  const [st, set] = useState<'' | 'ok' | 'no'>('');
  return <button className={cls} onClick={async () => { const ok = await download(name, make()); set(ok ? 'ok' : 'no'); setTimeout(() => set(''), 3000); }}><Ic n="down2" />{st === 'ok' ? tr('Файл дайын', 'Файл готов', 'File ready') : st === 'no' ? tr('Файл сақталмады', 'Файл не сохранён', 'File not saved') : children}</button>;
};
export const readFile = (f: File) => new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = () => no(r.error); r.readAsText(f); });
export function FileBtn({ onText, children }: { onText: (t: string) => void; children: ReactNode }) {
  const r = useRef<HTMLInputElement>(null);
  return <><button className="b s" onClick={() => r.current!.click()}><Ic n="folder" />{children}</button><input ref={r} type="file" accept=".json,application/json" hidden onChange={async e => { const f = e.target.files?.[0]; e.target.value = ''; if (f && f.size < 5e6) onText(await readFile(f)); }} /></>;
}

/** Multiple choice. In the data the first option is right; the screen order is shuffled but stable. */
export function QuizQ({ q, onDone, reveal = true, seed = 1, n }: { q: Quiz; onDone: (ok: boolean) => void; reveal?: boolean; seed?: number; n?: string }) {
  const order = useMemo(() => shuffle(q.opts.map((_, i) => i), hash(JSON.stringify(q.opts)) + seed), [q, seed]), [pick, set] = useState<number | null>(null);
  return <div className="col"><h3>{n && <span className="mut">{n} </span>}{q.q ? L(q.q) : tr('Бұл код не шығарады?', 'Что выведет этот код?', 'What does this code print?')}</h3>{q.code && <Snip c={q.code} />}
    <div className="list" role="group">{order.map(i => { const o = q.opts[i], cls = pick === null ? '' : reveal ? (i === 0 ? ' ok' : i === pick ? ' bad' : '') : i === pick ? ' sel' : '';
      return <button key={i} className={'opt' + cls} disabled={pick !== null} onClick={() => { set(i); onDone(i === 0); }}>{typeof o === 'string' ? <pre><code>{o}</code></pre> : <span>{o[li()]}</span>}{reveal && pick !== null && i === 0 && <Ic n="check" />}</button>; })}</div>
    {reveal && pick !== null && <p role="status" className={'note ' + (pick === 0 ? 'ok' : 'bad')}>{pick === 0 ? tr('Дұрыс!', 'Верно!', 'Correct!') : tr('Дұрыс жауап жасыл түспен белгіленді. Қатеңді «Қателерім» бөлімінде қайталай аласың.', 'Верный ответ выделен зелёным. Повторить ошибку можно в разделе «Мои ошибки».', 'The right answer is green. You can practise this later in “My mistakes”.')}</p>}</div>;
}
/** Reorder by dragging or with the arrow buttons (keyboard friendly). */
export function Sorter({ items, set, code, badAt }: { items: { id: number; s: string }[]; set: (x: { id: number; s: string }[]) => void; code?: boolean; badAt?: number }) {
  const from = useRef<number | null>(null), [over, setOver] = useState<number | null>(null);
  const move = (a: number, b: number) => { if (b < 0 || b >= items.length || a === b) return; const r = [...items]; r.splice(b, 0, ...r.splice(a, 1)); set(r); };
  return <ol className="list">{items.map((it, i) => <li key={it.id} draggable className={'drag' + (over === i ? ' over' : '') + (badAt === i ? ' bad' : '')} onDragStart={e => { from.current = i; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text', ''); }} onDragOver={e => { e.preventDefault(); setOver(i); }} onDragLeave={() => setOver(null)} onDrop={e => { e.preventDefault(); setOver(null); if (from.current !== null) move(from.current, i); }} onDragEnd={() => setOver(null)}>
    {code ? <code>{it.s}</code> : <span>{it.s}</span>}<button onClick={() => move(i, i - 1)} disabled={!i} aria-label={tr('Жоғары', 'Выше', 'Up')}><Ic n="up" /></button><button onClick={() => move(i, i + 1)} disabled={i === items.length - 1} aria-label={tr('Төмен', 'Ниже', 'Down')}><Ic n="down" /></button></li>)}</ol>;
}
export const scramble = (a: string[], seed: number) => { const x = a.map((s, id) => ({ id, s })); let r = shuffle(x, seed); if (a.length > 1 && r.every((v, i) => v.s === a[i])) r = [...r.slice(1), r[0]]; return r; };
/** Two-bin (or many-bin) classification: tap a bin for each card. */
export function Bins({ items, bins, val, set, bad }: { items: string[]; bins: string[]; val: (number | null)[]; set: (v: (number | null)[]) => void; bad?: boolean[]; code?: boolean }) {
  return <div className="list">{items.map((s, i) => <div key={i} className={'drag' + (bad?.[i] ? ' bad' : '')} style={{ cursor: 'default', flexWrap: 'wrap', padding: '8px 10px 8px 14px' }}><span style={{ flex: '1 1 180px' }}>{s}</span><span className="row" role="group" aria-label={s}>{bins.map((b, k) => <button key={k} style={{ width: 'auto', padding: '4px 14px' }} className={'b s' + (val[i] === k ? ' on' : '')} aria-pressed={val[i] === k} onClick={() => set(val.map((v, j) => (j === i ? k : v)))}>{b}</button>)}</span></div>)}</div>;
}
export function MatchQ({ pairs, onDone, reveal = true }: { pairs: [T | string, T | string][]; onDone: (ok: boolean) => void; reveal?: boolean }) {
  const right = useMemo(() => shuffle(pairs.map((_, i) => i), 77), [pairs]), [v, set] = useState<string[]>(pairs.map(() => '')), [done, fin] = useState(false);
  return <div className="col"><div className="list">{pairs.map((p, i) => <label key={i} className={'drag' + (done && reveal && +v[i] !== i ? ' bad' : '')} style={{ cursor: 'default', padding: '6px 6px 6px 14px' }}><span>{L(p[0])}</span><select style={{ flex: 1 }} disabled={done} value={v[i]} onChange={e => set(v.map((x, j) => (j === i ? e.target.value : x)))}><option value="">…</option>{right.map(r => <option key={r} value={r}>{L(pairs[r][1])}</option>)}</select></label>)}</div>
    <button className="b p" disabled={done || v.some(x => !x)} onClick={() => { fin(true); onDone(v.every((x, i) => +x === i)); }}>{tr('Жауап беру', 'Ответить', 'Answer')}</button></div>;
}
export const Chip = ({ lvl }: { lvl: string }) => <span className="tag pri"><Ic n="star" fill />{lvl}</span>;
