import { useEffect, useMemo, useState } from 'react';
import { L, tr } from '../lib/i18n';
import { hash } from '../lib/algo';
import { pyCheck, Stopped, type CheckRes } from '../lib/py';
import { hintFor, reqText } from '../lib/tutor';
import { siteCheck, siteGoals, siteOn, siteSimple } from '../lib/site';
import type { Lesson, Mission } from '../content';
import { Bins, Ic, Snip, Sorter, scramble } from './kit';
import { CodeLab, ErrBox, PyStatus, TurtleCanvas } from './CodeLab';

export const vis = (s: string) => (s === '' ? tr('(бос)', '(пусто)', '(empty)') : s);
export function TestReport({ r, open }: { r: CheckRes; open?: boolean }) {
  const bad = r.tests.find(t => !t.ok), draw = bad && bad.draw === false;
  return <div className="col" role="status">
    {r.ok ? <p className="note ok"><b>{open ? tr('Талаптардың бәрі орындалды!', 'Все требования выполнены!', 'All requirements are met!') : tr(`Барлық тест өтті: ${r.tests.length}/${r.tests.length}`, `Все тесты пройдены: ${r.tests.length}/${r.tests.length}`, `All tests passed: ${r.tests.length}/${r.tests.length}`)}</b></p>
      : <div className="note bad"><b>{tr(`Өткен тест: ${r.tests.filter(t => t.ok).length}/${r.tests.length}`, `Пройдено тестов: ${r.tests.filter(t => t.ok).length}/${r.tests.length}`, `Tests passed: ${r.tests.filter(t => t.ok).length}/${r.tests.length}`)}</b>{open && !bad?.err && !r.missing.length && <p>{tr('Бағдарлама ештеңе шығармады. Нәтижені көрсет.', 'Программа ничего не вывела. Покажи результат.', 'The program produced nothing. Show a result.')}</p>}</div>}
    {!!r.missing.length && <p className="note warn">{tr('Кодта әлі жоқ: ', 'В коде пока нет: ', 'Still missing from the code: ')}<b>{r.missing.map(reqText).join(', ')}</b></p>}
    {bad?.err && <ErrBox e={bad.err} />}
    {bad && !bad.err && !open && <div className="scroll"><table className="tests"><tbody>
      {!!bad.inp.length && <tr><th>{tr('Енгізу', 'Ввод', 'Input')}</th><td>{bad.inp.join('\n')}</td></tr>}
      {(bad.want || bad.got) && <><tr><th>{tr('Керек нәтиже', 'Нужный результат', 'Expected')}</th><td>{vis(bad.want)}</td></tr><tr><th>{tr('Сенің нәтижең', 'Твой результат', 'Your output')}</th><td>{vis(bad.got)}</td></tr></>}
      {bad.filesok === false && Object.entries(bad.wantFiles ?? {}).map(([k, v]) => <tr key={k}><th>{k}</th><td>{tr('Керек', 'Нужно', 'Expected')}:{'\n' + v}{'\n'}{tr('Сенде', 'У тебя', 'Yours')}:{'\n' + vis(bad.files?.[k] ?? '')}</td></tr>)}</tbody></table></div>}
    {draw && <p className="note warn">{tr('Сурет үлгіден өзгеше. Сызық ұзындығын, түсін, қалыңдығын және бояуды салыстыр.', 'Рисунок отличается от образца. Сравни длину линий, цвета, толщину и заливку.', 'The drawing is different from the model. Compare line lengths, colours, width and fill.')}</p>}</div>;
}
const useTarget = (m: Mission) => { const [c, set] = useState<any[] | null>(null); const need = /turtle/.test(m.sol) && m.kind !== 'open'; useEffect(() => { let on = true; if (need) pyCheck(m.sol, { ...m, req: undefined }).then(r => on && set(r.tests[0].cmds ?? [])).catch(() => {}); return () => { on = false; }; }, [m]); return c; };
/** Goals beside the scene: one per test, then what the code has to use. */
export const goalsOf = (m: { in?: string[]; req?: string[]; sol?: string; kind?: string }) => [...(m.in?.length ? m.in.map((x, i) => (x ? `${i + 1}. ${tr('Дерек', 'Данные', 'Input')}: ${x.split('|').join(', ')}` : `${i + 1}. ${tr('Нәтиже дұрыс', 'Результат верный', 'The result is right')}`)) : [/turtle/.test(m.sol ?? '') ? tr('Сурет дұрыс шықты', 'Рисунок верный', 'The drawing is right') : tr('Нәтиже дұрыс', 'Результат верный', 'The result is right')])];
export const noteOf = (r: CheckRes) => (r.missing.length ? `${tr('Кодта әлі жоқ', 'В коде пока нет', 'Still missing')}: ${r.missing.map(reqText).join(', ')}` : undefined);
export interface MRes { ok: boolean; tries: number; hints: number; code: string }
/** One mission of any kind. `once` = a single answer with no feedback (diagnostic and summative work). */
export function MissionView({ m, le, start, onTry, once, hintsOn = true, onCode }: { m: Mission; le: Lesson; start?: string; onTry: (r: MRes) => void; once?: boolean; hintsOn?: boolean; onCode?: (c: string) => void }) {
  const seed = hash(m.goal[2] + m.sol.length), isT = /turtle/.test(m.sol);
  const lines = useMemo(() => (m.steps ? m.steps.map(L) : m.sol.split('\n').filter(l => l.trim())), [m]);
  const [ord, setOrd] = useState(() => scramble(lines, seed)), parts = useMemo(() => (m.gap ?? '').split(/⟦([\s\S]*?)⟧/), [m]);
  const [gaps, setGaps] = useState<string[]>(() => parts.filter((_, i) => i % 2).map(() => '')), [bins, setBins] = useState<(number | null)[]>(() => (m.items ?? []).map(() => null));
  const begin = m.kind === 'debug' ? m.bug! : isT ? 'from turtle import *\n\n' : m.kind === 'open' ? `# ${tr('Осы жерге кодыңды жаз', 'Пиши код здесь', 'Write your code here')}\n` : '';
  const [code, setCode] = useState(start || begin), [r, setR] = useState<CheckRes | null>(null), [ok, setOk] = useState<boolean | null>(null), [busy, setBusy] = useState(false), [tries, setT] = useState(0), [hints, setH] = useState(0), [msg, setMsg] = useState(''), [done, fin] = useState(false), target = useTarget(m);
  useEffect(() => { onCode?.(code); }, [code]); useEffect(() => { if (once || !siteOn()) return; siteGoals(goalsOf(m)); return () => siteGoals([]); }, [m]);
  const report = (good: boolean, src: string) => { const t = tries + 1; setT(t); setOk(good); if (once) fin(true); onTry({ ok: good, tries: t, hints, code: src }); };
  const src = m.kind === 'order' ? ord.map(x => x.s).join('\n') : m.kind === 'gap' ? parts.map((p, i) => (i % 2 ? gaps[(i - 1) / 2] : p)).join('') : code;
  const check = async () => {
    setMsg('');
    if (m.steps) { const good = ord.every((x, i) => x.s === lines[i]); if (!once) siteSimple(good); return report(good, src); }
    if (m.kind === 'sort') { const good = m.items!.every((it, i) => bins[i] === it[1]); if (!once) siteSimple(good); return report(good, JSON.stringify(bins)); }
    setBusy(true);
    try { const x = await pyCheck(src, m); setR(once ? null : x); report(x.ok, src); if (!once) await siteCheck(src, x, m.files, isT, noteOf(x)); } catch (e) { setMsg(e instanceof Stopped ? tr('Тексеру тоқтатылды: бағдарлама тым ұзақ жұмыс істеді.', 'Проверка остановлена: программа работала слишком долго.', 'Checking stopped: the program ran too long.') : String((e as Error).message)); }
    setBusy(false);
  };
  const ed = m.kind === 'code' || m.kind === 'debug' || m.kind === 'open', wrongStep = m.steps && ok === false ? ord.findIndex((x, i) => x.s !== lines[i]) : undefined;
  return <div className="col">
    <p style={{ fontSize: 18 }}><b>{L(m.goal)}</b></p>
    {m.kind === 'open' && <p className="mut">{tr('Кодта болуы керек: ', 'В коде должны быть: ', 'The code must include: ')}{m.req!.map(reqText).join(', ')}</p>}
    {ed && !m.kind.startsWith('open') && m.in && <p className="mut">{tr('Код бірнеше түрлі дерекпен тексеріледі.', 'Код проверяется на нескольких наборах данных.', 'Your code is tested with several inputs.')}</p>}
    {!!target?.length && <figure style={{ margin: 0, maxWidth: 260 }}><figcaption className="mut">{tr('Үлгі сурет', 'Рисунок-образец', 'Model drawing')}</figcaption><div className="side" style={{ border: '1px solid var(--line)', borderRadius: 12, overflow: 'hidden' }}><TurtleCanvas cmds={target} instant label={tr('Үлгі сурет', 'Рисунок-образец', 'Model drawing')} /></div></figure>}
    {m.kind === 'order' && <Sorter items={ord} set={x => { if (!done) { setOrd(x); setOk(null); } }} code={!m.steps} badAt={wrongStep} />}
    {m.kind === 'gap' && <pre className="snip" style={{ lineHeight: 2.300 }}>{parts.map((p, i) => i % 2 ? <input key={i} className="gapin" disabled={done} style={{ display: 'inline-block', width: `calc(${Math.max(5, p.length + 3)}ch + 18px)`, minHeight: 34, padding: '2px 8px', font: 'inherit', background: '#fff', color: '#1d1548' }} autoCapitalize="off" autoComplete="off" spellCheck={false} aria-label={`${tr('Бос орын', 'Пропуск', 'Gap')} ${(i + 1) / 2}`} value={gaps[(i - 1) / 2]} onChange={e => { setGaps(gaps.map((g, k) => (k === (i - 1) / 2 ? e.target.value : g))); setOk(null); }} /> : p)}</pre>}
    {m.kind === 'sort' && <Bins items={m.items!.map(i => L(i[0]))} bins={m.bins!.map(L)} val={bins} set={v => { if (!done) { setBins(v); setOk(null); } }} bad={ok === false && !once ? m.items!.map((it, i) => bins[i] !== it[1]) : undefined} />}
    {ed && <CodeLab start={begin} code={code} onChange={setCode} files={m.files} turtle={isT} onCheck={done ? undefined : check} checking={busy} />}
    {!ed && <><PyStatus /><div className="row"><button className="b p" onClick={check} disabled={busy || done || ok === true || (m.kind === 'sort' && bins.includes(null)) || (m.kind === 'gap' && gaps.some(g => !g))}><Ic n="check" />{busy ? tr('Тексерілуде…', 'Проверяю…', 'Checking…') : once ? tr('Жауап беру', 'Ответить', 'Answer') : tr('Тексеру', 'Проверить', 'Check')}</button></div></>}
    {once && ed && !done && <button className="b" style={{ justifySelf: 'start' }} onClick={() => report(false, code)}>{tr('Өткізіп жіберу', 'Пропустить', 'Skip')}</button>}
    {msg && <p className="note bad">{msg}</p>}
    {r ? <TestReport r={r} open={m.kind === 'open'} /> : ok !== null && !once && <p role="status" className={'note ' + (ok ? 'ok' : 'bad')}>{ok ? tr('Дұрыс!', 'Верно!', 'Correct!') : tr('Әзірге дұрыс емес. Белгіленген жерді қарап шық.', 'Пока неверно. Посмотри на отмеченное место.', 'Not yet. Look at the marked place.')}</p>}
    {hintsOn && !once && <Hints m={m} le={le} n={hints} more={() => setH(hints + 1)} />}
  </div>;
}
export function Hints({ m, le, n, more }: { m: Mission; le: Lesson; n: number; more: () => void }) {
  return <div className="col">{Array.from({ length: n }, (_, i) => { const h = hintFor(m, le, i + 1); return <div key={i} className="note cy col" style={{ gap: 8 }}><b>{h.h}</b>{h.p && <p>{h.p}</p>}{h.code && <Snip c={h.code} />}{h.lines && <div className="scroll"><table><tbody>{h.lines.map(([a, b], k) => <tr key={k}><td><code style={{ whiteSpace: 'pre' }}>{a}</code></td><td>{b}</td></tr>)}</tbody></table></div>}</div>; })}
    {n < (m.sol ? 4 : 3) && <button className="b" style={{ justifySelf: 'start' }} onClick={more}>{n ? tr('Келесі кеңес', 'Следующая подсказка', 'Next hint') : tr('CODEBOT-тан кеңес сұрау', 'Попросить подсказку у CODEBOT', 'Ask CODEBOT for a hint')}</button>}</div>;
}
