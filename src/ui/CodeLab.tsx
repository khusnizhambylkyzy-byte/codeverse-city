import { useEffect, useRef, useState, type ReactNode } from 'react';
import { EditorState, StateEffect, StateField, Compartment } from '@codemirror/state';
import { Decoration, EditorView, keymap, type DecorationSet } from '@codemirror/view';
import { basicSetup } from 'codemirror';
import { indentWithTab } from '@codemirror/commands';
import { indentUnit } from '@codemirror/language';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { tr } from '../lib/i18n';
import { explainErr } from '../lib/tutor';
import { onPy, pyRun, pyState, retry, stop, Stopped, warm, type Cmd, type PyErr, type RunRes } from '../lib/py';
import { siteOn, siteRun, useSite } from '../lib/site';
import { act, actMe, me, uid, useStore } from '../lib/store';
import { Ic, Modal } from './kit';

export const usePy = () => { const [s, set] = useState(pyState()); useEffect(() => { warm(); set(pyState()); return onPy(() => set(pyState())); }, []); return s; };
export function PyStatus() {
  const s = usePy();
  if (s === 'failed') return <p className="note bad row"><span className="grow">{tr('Python жүктелмеді. Интернетті тексеріп, қайта көр.', 'Python не загрузился. Проверь интернет и попробуй снова.', 'Python did not load. Check the connection and try again.')}</span><button className="b s" onClick={retry}>{tr('Қайталау', 'Повторить', 'Try again')}</button></p>;
  return s === 'loading' || s === 'idle' ? <p className="row mut" role="status"><span className="spin1" />{tr('Python жүктеліп жатыр…', 'Python загружается…', 'Loading Python…')}</p> : null;
}
const mark = StateEffect.define<{ line: number; cls: string } | null>();
const markF = StateField.define<DecorationSet>({ create: () => Decoration.none, update(d, t) { if (t.docChanged) d = Decoration.none; for (const e of t.effects) if (e.is(mark)) d = e.value && e.value.line > 0 && e.value.line <= t.state.doc.lines ? Decoration.set([Decoration.line({ class: e.value.cls }).range(t.state.doc.line(e.value.line).from)]) : Decoration.none; return d; }, provide: f => EditorView.decorations.from(f) });
export function Editor({ code, onChange, hl, label, ro }: { code: string; onChange?: (s: string) => void; hl?: { line: number; cls: string } | null; label?: string; ro?: boolean }) {
  const el = useRef<HTMLDivElement>(null), v = useRef<EditorView>(null), cb = useRef(onChange); cb.current = onChange;
  useEffect(() => {
    const lock = new Compartment();
    v.current = new EditorView({ parent: el.current!, state: EditorState.create({ doc: code, extensions: [basicSetup, keymap.of([indentWithTab]), indentUnit.of('    '), python(), oneDark, markF, EditorView.lineWrapping, lock.of(EditorState.readOnly.of(!!ro)), EditorView.contentAttributes.of({ 'aria-label': label ?? tr('Python код редакторы', 'Редактор кода Python', 'Python code editor') }), EditorView.updateListener.of(u => { if (u.docChanged) cb.current?.(u.state.doc.toString()); })] }) });
    return () => v.current!.destroy();
  }, []);
  useEffect(() => { const e = v.current!; if (e.state.doc.toString() !== code) e.dispatch({ changes: { from: 0, to: e.state.doc.length, insert: code } }); }, [code]);
  useEffect(() => { v.current!.dispatch({ effects: mark.of(hl ?? null) }); }, [hl?.line, hl?.cls, code]);
  return <div className="ed" ref={el} style={{ '--ef': useStore().settings.font + 'px' } as React.CSSProperties} />;
}

/** Plays turtle drawing commands in real time. */
export function TurtleCanvas({ cmds, instant, label }: { cmds: Cmd[]; instant?: boolean; label?: string }) {
  const ref = useRef<HTMLCanvasElement>(null), [n, again] = useState(0), still = instant || !useStore().settings.motion;
  useEffect(() => {
    const cv = ref.current!, K = 2, W = 480, H = 400; cv.width = W * K; cv.height = H * K;
    const main = cv.getContext('2d')!, ink = document.createElement('canvas'); ink.width = cv.width; ink.height = cv.height; const g = ink.getContext('2d')!;
    let mx = 1, my = 1; for (const c of cmds) for (const [a, b] of c[0] === 'line' ? [[c[2], c[3]], [c[4], c[5]]] : c[0] === 'dot' ? [[Math.abs(c[2]) + c[4] / 2, Math.abs(c[3]) + c[4] / 2]] : []) { mx = Math.max(mx, Math.abs(a)); my = Math.max(my, Math.abs(b)); }
    const sc = Math.min(1, (W / 2 - 14) / mx, (H / 2 - 14) / my), base = (c: CanvasRenderingContext2D) => c.setTransform(K * sc, 0, 0, -K * sc, W * K / 2, H * K / 2);
    let bg = '#ffffff'; const T: Record<number, { x: number; y: number; h: number; v: boolean; s: string; c: string; sp: number; seg: any[] | null }> = {};
    const seg = (a: number[], x: number, y: number, c: CanvasRenderingContext2D) => { c.strokeStyle = a[6] as any; c.lineWidth = a[7]; c.lineCap = 'round'; c.beginPath(); c.moveTo(a[2], a[3]); c.lineTo(x, y); c.stroke(); };
    const shape = (c: CanvasRenderingContext2D, x: number, y: number, h: number, s: string, col: string) => { c.save(); c.translate(x, y); c.rotate(h * Math.PI / 180); c.fillStyle = col; c.strokeStyle = col === 'black' || col === '#000000' ? '#2fe0c9' : '#140d3a'; c.lineWidth = 1.200;
      if (s === 'turtle') { for (const [a, b, r] of [[9, 7, 3.500], [9, -7, 3.500], [-7, 7, 3], [-7, -7, 3], [14, 0, 4.500]]) { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(0, 0, 11, 8.500, 0, 0, 7); c.fill(); c.stroke(); }
      else if (s === 'circle') { c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill(); c.stroke(); } else if (s === 'square') { c.fillRect(-9, -9, 18, 18); c.strokeRect(-9, -9, 18, 18); }
      else { c.beginPath(); c.moveTo(11, 0); c.lineTo(-8, 8); if (s !== 'triangle') c.lineTo(-4, 0); c.lineTo(-8, -8); c.closePath(); c.fill(); c.stroke(); } c.restore(); };
    const run = (c: any[]) => {
      const t = (T[c[1]] ??= { x: 0, y: 0, h: 0, v: true, s: 'classic', c: 'black', sp: 3, seg: null }); base(g);
      switch (c[0]) {
        case 'new': t.v = c[3]; t.s = c[2]; break; case 'line': seg(c, c[4], c[5], g); t.seg?.push(c); t.x = c[4]; t.y = c[5]; t.c = c[6]; break; case 'move': t.x = c[4]; t.y = c[5]; break; case 'turn': t.h = c[2]; break;
        case 'dot': g.fillStyle = c[5]; g.beginPath(); g.arc(c[2], c[3], c[4] / 2, 0, 7); g.fill(); break; case 'stamp': shape(g, c[2], c[3], c[4], c[6], c[5]); break; case 'bf': t.seg = []; break;
        case 'fill': g.fillStyle = c[3]; g.beginPath(); c[2].forEach((p: number[], i: number) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.fill(); t.seg?.forEach(q => seg(q, q[4], q[5], g)); t.seg = null; break;
        case 'text': g.save(); g.translate(c[2], c[3]); g.scale(1, -1); g.fillStyle = c[5]; g.font = `${Math.round(c[7] * 1.300)}px system-ui`; g.textAlign = c[6]; g.fillText(c[4], 0, 0); g.restore(); break;
        case 'clear': g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, ink.width, ink.height); break; case 'shape': t.s = c[2]; break; case 'speed': t.sp = c[2]; break; case 'vis': t.v = c[2]; break; case 'bg': bg = c[2]; break;
      }
    };
    const paint = (cur?: any[], k = 1) => {
      main.setTransform(1, 0, 0, 1, 0, 0); main.fillStyle = '#fff'; main.fillRect(0, 0, cv.width, cv.height); main.fillStyle = bg; main.fillRect(0, 0, cv.width, cv.height); main.drawImage(ink, 0, 0); base(main);
      for (const [i, t] of Object.entries(T)) { let { x, y } = t; if (cur && +i === cur[1] && cur.length > 5) { x = cur[2] + (cur[4] - cur[2]) * k; y = cur[3] + (cur[5] - cur[3]) * k; if (cur[0] === 'line') seg(cur, x, y, main); } if (t.v) shape(main, x, y, t.h, t.s, t.c); }
    };
    if (!cmds.some(c => c[0] === 'new')) run(['new', 0, 'classic', true]);
    if (still) { cmds.forEach(run); paint(); return; }
    let i = 0, k = 0, last = performance.now(), raf = 0; const slow = Math.max(1, cmds.length / 700);
    const tick = (now: number) => {
      let dt = Math.min(60, now - last) * slow; last = now;
      while (dt > 0 && i < cmds.length) {
        const c = cmds[i], sp = T[c[1]]?.sp ?? 3, need = sp === 0 ? 0 : c[0] === 'line' || c[0] === 'move' ? Math.hypot(c[4] - c[2], c[5] - c[3]) * 6 / (sp + 1) : c[0] === 'turn' ? 300 / (sp + 1) : c[0] === 'dot' ? 200 / (sp + 1) : 0;
        if (k + dt >= need) { dt -= need - k; k = 0; run(c); i++; } else { k += dt; dt = 0; paint(c, k / need); }
      }
      if (i >= cmds.length) paint(); else { if (!k) paint(); raf = requestAnimationFrame(tick); }
    };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [cmds, n, still]);
  return <div><canvas ref={ref} role="img" aria-label={label ?? tr('Тасбақа суреті', 'Рисунок черепашки', 'Turtle drawing')} />{cmds.length > 0 && !instant && <div className="row" style={{ padding: 8 }}><button className="b s q" onClick={() => again(n + 1)}><Ic n="reset" />{tr('Қайта көрсету', 'Повторить показ', 'Replay')}</button></div>}</div>;
}
export const ErrBox = ({ e }: { e: PyErr }) => { const x = explainErr(e); return <div className="note bad col" style={{ margin: 12, gap: 6 }} role="alert"><b>{e.line ? `${tr('Жол', 'Строка', 'Line')} ${e.line}: ` : ''}{x.t}</b><span>{x.d}</span>{e.msg && <small><code>{e.type}: {e.msg}</code></small>}</div>; };

export const lastErr: { code: string; err: PyErr | null } = { code: '', err: null };
interface P { start: string; code: string; onChange: (s: string) => void; files?: Record<string, string>; turtle?: boolean; onRun?: (r: RunRes) => void; onCheck?: () => void; checking?: boolean; extra?: ReactNode; world?: object; demo?: string; canSave?: boolean }
/** Editor + console + drawing + variables. Python really runs, in a separate worker. */
export function CodeLab({ start, code, onChange, files, turtle, onRun, onCheck, checking, extra, world, canSave = true }: P) {
  const st = usePy(), s = useStore().settings, site = useSite(), onSite = siteOn() && !world, [res, setRes] = useState<RunRes | null>(null), [ins, setIns] = useState<string[]>([]), [msg, setMsg] = useState(''), [full, setFull] = useState(false), [step, setStep] = useState(-1), [val, setVal] = useState(''), [sv, setSv] = useState<string | null>(null), [run, setRun] = useState(false), seed = useRef(1), inRef = useRef<HTMLInputElement>(null);
  const isT = turtle ?? /\bturtle\b/.test(code), busy = run || !!checking;
  const go = async (inputs: string[], trace = false) => {
    if (!inputs.length) seed.current = Math.floor(Math.random() * 1e6); setMsg(''); setStep(-1); setRun(true); setIns(inputs);
    try { const r = await pyRun(code, { inputs, files, seed: seed.current, trace: trace || onSite, world }); setRes(r); if (onSite && !trace && !r.need) siteRun(code, inputs, r, isT); lastErr.code = code; lastErr.err = r.err; if (trace && r.steps.length) setStep(0); if (!r.need) onRun?.(r); else setTimeout(() => inRef.current?.focus(), 30); }
    catch (e) { setRes(null); setMsg(e instanceof Stopped ? (e.why === 'user' ? tr('Бағдарлама тоқтатылды.', 'Программа остановлена.', 'Program stopped.') : tr('Бағдарлама жауап бермеді, сондықтан тоқтатылды.', 'Программа не отвечала и была остановлена.', 'The program did not answer and was stopped.')) : String((e as Error).message)); }
    setRun(false);
  };
  useEffect(() => { if (!full) return; const f = (e: KeyboardEvent) => { if (e.key === 'Escape') setFull(false); }; addEventListener('keydown', f); return () => removeEventListener('keydown', f); }, [full]);
  const cur = res && step >= 0 ? res.steps[step] : null, out = cur ? res!.out.slice(0, cur[2]) : res?.out ?? '', changed = res ? Object.entries(res.files).filter(([k, v]) => files?.[k] !== v) : [];
  const hl = cur ? { line: cur[0], cls: 'cm-hl' } : onSite && site.line && site.show?.code === code ? { line: site.line, cls: 'cm-hl' } : res?.err?.line ? { line: res.err.line, cls: 'cm-er' } : null;
  return <div className={'lab' + (full ? ' full' : '')} onKeyDown={e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); if (!busy) go([]); } }}>
    <div className="labbar">
      <button className="b s p" onClick={() => go([])} disabled={busy || st === 'failed'} title="Ctrl+Enter"><Ic n="play" />{tr('Іске қосу', 'Запустить', 'Run')}</button>
      <button className="b s" onClick={() => stop()} disabled={!busy}><Ic n="stop" />{tr('Тоқтату', 'Стоп', 'Stop')}</button>
      {onCheck && <button className="b s" style={{ borderColor: 'var(--ok)', color: 'var(--ok)' }} onClick={onCheck} disabled={busy || st === 'failed'}><Ic n="check" />{checking ? tr('Тексерілуде…', 'Проверяю…', 'Checking…') : tr('Тексеру', 'Проверить', 'Check')}</button>}
      <button className="b s" onClick={() => go([], true)} disabled={busy}><Ic n="step" />{tr('Қадамдап', 'По шагам', 'Step')}</button>
      <button className="b s q" onClick={() => { onChange(start); setRes(null); setMsg(''); }}><Ic n="reset" />{tr('Бастапқы код', 'Сбросить', 'Reset')}</button>
      <span className="grow" />
      <button className="b s q" onClick={() => act(r => { r.settings.font = Math.max(12, s.font - 1); })} aria-label={tr('Қаріпті кішірейту', 'Меньше шрифт', 'Smaller text')}>A−</button><button className="b s q" onClick={() => act(r => { r.settings.font = Math.min(28, s.font + 1); })} aria-label={tr('Қаріпті үлкейту', 'Больше шрифт', 'Larger text')}>A+</button>
      {canSave && me() && <button className="b s q" onClick={() => setSv('')} aria-label={tr('Портфолиоға сақтау', 'Сохранить в портфолио', 'Save to portfolio')}><Ic n="save" /></button>}
      <button className="b s q" onClick={() => setFull(!full)} aria-label={tr('Толық экран', 'На весь экран', 'Full screen')} aria-pressed={full}><Ic n={full ? 'x' : 'full'} /></button>
    </div>
    <div className="labin"><Editor code={code} onChange={onChange} hl={hl} />
      <div className="side">
        {(st === 'loading' || st === 'failed') && <div style={{ padding: 12 }}><PyStatus /></div>}
        {isT && !onSite && <TurtleCanvas cmds={res?.cmds.filter(c => c[0] !== 'r') ?? NONE} />}
        {files && Object.entries(files).map(([k, v]) => <details key={k} style={{ padding: '8px 14px' }}><summary><code>{k}</code></summary><pre>{v}</pre></details>)}
        {((!isT && !onSite) || out || run || (res && !isT)) && <div className="con" role="log" aria-label={tr('Консоль', 'Консоль', 'Console')} tabIndex={0}>{out || <span className="mut">{run ? tr('Орындалуда…', 'Выполняется…', 'Running…') : res && !res.err && !res.need ? tr('Бағдарлама ештеңе шығармады.', 'Программа ничего не вывела.', 'The program printed nothing.') : tr('Нәтиже осында шығады.', 'Результат появится здесь.', 'Output appears here.')}</span>}</div>}
        {res?.need && <form className="askin" onSubmit={e => { e.preventDefault(); const v = val; setVal(''); go([...ins, v]); }}><input ref={inRef} value={val} onChange={e => setVal(e.target.value)} aria-label={tr('Бағдарламаға дерек енгізу', 'Ввод для программы', 'Input for the program')} placeholder={tr('Мән енгіз…', 'Введи значение…', 'Type a value…')} /><button className="b p s">Enter</button></form>}
        {msg && <p className="note warn" style={{ margin: 12 }}>{msg}</p>}{res?.err && step < 0 && <ErrBox e={res.err} />}
        {!!changed.length && step < 0 && <div style={{ padding: '4px 14px 12px' }}><b>{tr('Өзгерген файлдар', 'Изменённые файлы', 'Changed files')}</b>{changed.map(([k, v]) => <div key={k}><code>{k}</code><pre className="note">{v}</pre></div>)}</div>}
        {cur && res && <div className="col" style={{ padding: 14, borderTop: '1px solid var(--line)' }}><div className="row"><button className="b s" onClick={() => setStep(Math.max(0, step - 1))} disabled={!step}><Ic n="left" />{tr('Артқа', 'Назад', 'Back')}</button><b>{step + 1} / {res.steps.length}</b><button className="b s" onClick={() => setStep(Math.min(res.steps.length - 1, step + 1))} disabled={step === res.steps.length - 1}>{tr('Келесі', 'Дальше', 'Next')}<Ic n="right" /></button><button className="b s q" onClick={() => setStep(-1)}>{tr('Аяқтау', 'Закончить', 'Finish')}</button></div>
          <small className="mut">{cur[0] ? tr(`${cur[0]}-жол орындалғалы тұр. Айнымалылар:`, `Сейчас выполнится строка ${cur[0]}. Переменные:`, `Line ${cur[0]} runs next. Variables:`) : tr('Бағдарлама аяқталды. Айнымалылар:', 'Программа завершена. Переменные:', 'The program has finished. Variables:')}</small>
          <table><tbody>{Object.entries(cur[1]).map(([k, v]) => <tr key={k}><td><code>{k}</code></td><td><code>{v}</code></td></tr>)}</tbody></table></div>}
        {extra}
      </div></div>
    {sv !== null && <Modal title={tr('Портфолиоға сақтау', 'Сохранить в портфолио', 'Save to portfolio')} onClose={() => setSv(null)}><form className="col" onSubmit={e => { e.preventDefault(); actMe(m => { m.programs.unshift({ id: uid(), name: sv.trim() || tr('Атаусыз', 'Без названия', 'Untitled'), code, at: Date.now() }); m.programs = m.programs.slice(0, 60); }); setSv(null); }}><label className="f">{tr('Бағдарлама атауы', 'Название программы', 'Program name')}<input value={sv} maxLength={50} onChange={e => setSv(e.target.value)} /></label><button className="b p">{tr('Сақтау', 'Сохранить', 'Save')}</button></form></Modal>}
  </div>;
}
const NONE: Cmd[] = [];
