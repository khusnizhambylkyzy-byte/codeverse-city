// The building site: the left half of every lesson. Code results become something the robot does.
import { useEffect, useRef, useState } from 'react';
import { L, tr } from '../lib/i18n';
import { actMe, me, useStore } from '../lib/store';
import { siteLine, siteMark, siteMount, useSite } from '../lib/site';
import { sfx } from '../lib/sound';
import { explainErr } from '../lib/tutor';
import { DISTRICT, type Grade } from '../content';
import { GAMES } from '../content/games';
import { LAB } from '../content/lab';
import { Hero, SiteArt } from './City';
import { TurtleCanvas } from './CodeLab';
import { GameBox } from './Games';
import { Experiment } from './Lab';
import { Ic } from './kit';
import { useNight } from './Student';

/** Which game (and experiment) belongs to which building. All nine games and six experiments are used once. */
const ON: { game?: string; lab?: string }[] = [{ game: 'maze' }, { game: 'traffic' }, { game: 'pseudo' }, { game: 'predict', lab: 'dice' }, { game: 'flow', lab: 'water' }, { game: 'data', lab: 'pattern' }, { game: 'robot' }, { game: 'debug', lab: 'search' }, { game: 'escape', lab: 'sort' }, { lab: 'throw' }];
export const siteKey = (g: number, w: number) => `site:${g}-${w}`;
export const siteName = (w: number) => { const o = ON[w - 1]; return L(o.game ? GAMES.find(x => x.id === o.game)!.name : LAB.find(x => x.id === o.lab)!.name); };
/** The game that opens in the middle of the building work. */
export function SiteGame({ g, w, next }: { g: Grade; w: number; next: () => void }) {
  useStore(); const s = me()!, o = ON[w - 1], [tab, setTab] = useState<'game' | 'lab'>(o.game ? 'game' : 'lab'), wins = o.game ? s.games[o.game]?.wins ?? 0 : +!!s.got['lab:' + o.lab], was = useRef(wins), key = siteKey(g, w), done = !!s.got[key];
  useEffect(() => { if (wins > was.current && !done) actMe(m => { m.got[key] = 1; }); }, [wins]);
  const ex = LAB.find(x => x.id === o.lab);
  return <><h2>{siteName(w)}</h2><p className="mut">{o.game ? L(GAMES.find(x => x.id === o.game)!.about) : L(ex!.about)}</p>
    {o.game && ex && <div className="row" role="group" aria-label={tr('Алаң ойындары', 'Игры на стройке', 'Site games')}><button className={'b s' + (tab === 'game' ? ' on' : '')} aria-pressed={tab === 'game'} onClick={() => setTab('game')}><Ic n="game" />{siteName(w)}</button><button className={'b s' + (tab === 'lab' ? ' on' : '')} aria-pressed={tab === 'lab'} onClick={() => setTab('lab')}><Ic n="flask" />{L(ex.name)}</button></div>}
    {tab === 'game' ? <GameBox id={o.game!} g={g} w={w} /> : <Experiment id={o.lab!} />}
    <div className="row"><button className={done ? 'b p big' : 'b'} onClick={next}>{done ? tr('Құрылысты жалғастыру', 'Продолжить стройку', 'Go on building') : tr('Кейін ойнаймын', 'Сыграю позже', 'Play it later')}<Ic n="right" /></button></div></>;
}

type Ph = 'idle' | 'walk' | 'run' | 'out' | 'end';
const cut = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
const Courier = ({ c, down }: { c: string; down?: boolean }) => <g className={'cou' + (down ? ' down' : '')}><rect x="-20" y="-46" width="40" height="36" rx="11" fill={c} /><rect x="-15" y="-79" width="30" height="27" rx="9" fill="#efeaff" /><rect x="-11" y="-73" width="22" height="13" rx="6" fill="#1a1147" />{down ? <path d="M-8 -70l5 6M-3 -70l-5 6M3 -70l5 6M8 -70l-5 6" stroke="#ff7d8f" strokeWidth="2" /> : <><circle cx="-5" cy="-66.500" r="2.600" fill="#2fe0c9" /><circle cx="5" cy="-66.500" r="2.600" fill="#2fe0c9" /></>}<path d="M0 -79v-9" stroke="#2fe0c9" strokeWidth="3" /><circle cy="-90" r="4" fill="#ffc94d" /><circle cx="-11" cy="-6" r="8" fill="#1a1147" /><circle cx="11" cy="-6" r="8" fill="#1a1147" /></g>;

export function SiteScene({ g, w, k }: { g: Grade; w: number; k: number }) {
  const root = useStore(), s = me()!, { goals, marks, show } = useSite(), night = useNight(), D = DISTRICT[g], [i, setI] = useState(0), [ph, setPh] = useState<Ph>('idle'), [st, setSt] = useState(0);
  const still = !root.settings.motion || matchMedia('(prefers-reduced-motion:reduce)').matches, cr = show?.crates[i], steps = cr?.steps ?? [], fast = still ? .12 : i ? .6 : 1, by = Math.max(1, Math.ceil(steps.length / 26));
  useEffect(siteMount, []);
  useEffect(() => { setI(0); setSt(0); setPh(show ? 'walk' : 'idle'); }, [show?.id]);
  useEffect(() => {
    if (!show || !cr || ph === 'idle' || ph === 'end') return; let t = 0; const later = (f: () => void, ms: number) => { t = window.setTimeout(f, ms * fast); };
    if (ph === 'walk') later(() => { setSt(0); setPh('run'); }, 850);
    else if (ph === 'run') { if (st < steps.length) { siteLine(steps[st][0]); later(() => setSt(st + by), still ? 20 : Math.max(90, Math.min(260, 2600 / Math.ceil(steps.length / by)))); } else later(() => { setPh('out'); siteLine(cr.err?.line ?? 0); if (cr.ok !== undefined) siteMark(i, cr.ok); sfx(cr.ok ? 'coin' : 'step'); }, 350); }
    else later(() => { if (cr.ok && i < show.crates.length - 1) { setI(i + 1); setSt(0); setPh('walk'); } else setPh('end'); }, 1000);
    return () => clearTimeout(t);
  }, [show?.id, ph, i, st]);
  const said = ph === 'out' || ph === 'end', bad = said && (cr?.ok === false || !!cr?.err), good = said && !bad, vars = ph === 'run' ? Object.entries(steps[Math.min(st, steps.length - 1)]?.[1] ?? {}).slice(-3) : [];
  const sign = !cr ? '' : cr.err ? tr('Қате!', 'Ошибка!', 'Error!') : cr.got || (cr.ok === undefined ? '…' : cr.ok ? tr('Дайын!', 'Готово!', 'Done!') : tr('Қате', 'Неверно', 'Wrong')), rx = ph === 'idle' ? 590 : ph === 'walk' ? 505 : good ? 300 : 505;
  const talk = !show ? '' : ph !== 'end' && !said ? '' : cr?.err ? `${cr.err.line ? `${tr('Жол', 'Строка', 'Line')} ${cr.err.line}: ` : ''}${explainErr(cr.err).t}` : cr?.ok === false ? (cr.want ? tr(`Маған «${cut(cr.want, 24)}» керек еді, «${cut(cr.got || '—', 24)}» шықты.`, `Мне нужно «${cut(cr.want, 24)}», а вышло «${cut(cr.got || '—', 24)}».`, `I needed “${cut(cr.want, 24)}” but got “${cut(cr.got || '—', 24)}”.`) : tr('Мынау дұрыс емес. Тағы бір көрейік!', 'Здесь что-то не так. Попробуем ещё!', 'Something is off. Let’s try again!')) : ph === 'end' && show.ok === false && show.note ? show.note : ph === 'end' && show.ok ? tr('Керемет! Бәрі жұмыс істеп тұр!', 'Отлично! Всё работает!', 'Brilliant! Everything works!') : '';
  return <div className={'scene' + (night ? ' night' : '') + (ph === 'end' && show?.ok ? ' yes' : '')}>
    <svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><rect x="-1500" y="-1500" width="3600" height="2600" className="sc-sky" />{night ? <g fill="#fff">{Array.from({ length: 40 }, (_, j) => <circle key={j} cx={(j * 197) % 1100 - 230} cy={(j * 83) % 520 - 260} r={1 + j % 3 * .5} opacity=".6" />)}</g> : <g fill="#fff" opacity=".85" className="cloud"><path d="M60 60q9 -32 42 -24q21 -30 50 -3q33 -6 33 27z" /><path d="M430 20q9 -27 36 -20q18 -24 42 -2q28 -4 28 22z" /></g>}
      <g className="far">{Array.from({ length: 30 }, (_, j) => { const h = 50 + (j * 53) % 90; return <rect key={j} x={-420 + j * 50} y={300 - h} width={30 + (j * 7) % 16} height={h + 30} rx="3" />; })}</g><path d="M-1500 310Q100 270 320 292T2100 300V1200H-1500Z" className="sc-hill" /><path d="M-1500 392H2100V446H-1500Z" className="sc-road" /><path d="M-1500 419H2100" className="sc-lane" />
      <g className="art"><SiteArt grade={g} w={w} k={ph === 'end' && show?.ok ? Math.max(k, 6) : k} /></g>
      <svg x="20" y="315" width="90" height="125" viewBox="-30 -84 60 88" overflow="visible"><g className="cheer"><Hero a={s.avatar} /></g></svg>
      {!show?.draw && <><g transform="translate(404 420)"><path d="M-46 0V-128a16 16 0 0 1 16 -16H30a16 16 0 0 1 16 16V0H26V-52H-26V0Z" fill="#3b2a92" stroke="#1a1147" strokeWidth="4" /><rect x="-36" y="-132" width="72" height="70" rx="8" fill="#0b0722" />{vars.length ? vars.map(([a, b], j) => <text key={a} x="-30" y={-112 + j * 19} className="sc-var">{cut(`${a}=${b}`, 9)}</text>) : <text y="-88" textAnchor="middle" className="sc-code">{ph === 'run' ? '···' : good ? '✓' : bad ? '✗' : '</>'}</text>}<circle cy="-158" r="13" className={'lamp' + (good ? ' g' : bad ? ' r' : ph === 'run' ? ' y' : '')} /></g>
        <g className="cw" style={{ transform: `translate(${rx}px,420px)`, transitionDuration: `${.8 * fast}s` }}><Courier c={D.hue} down={bad} />{cr && ph !== 'idle' && !good && <g className="crate"><rect x="-37" y="-132" width="74" height="34" rx="7" fill="#f6b04a" stroke="#a85f00" strokeWidth="3" /><text y="-109" textAnchor="middle" className="sc-box">{cr.inp.length ? cut(cr.inp.join(', '), 9) : '▶'}</text></g>}</g>
        {said && <g className="sign" transform="translate(404 236)"><rect x={-Math.max(44, Math.min(130, cut(sign, 18).length * 7 + 18))} y="-24" width={2 * Math.max(44, Math.min(130, cut(sign, 18).length * 7 + 18))} height="42" rx="12" fill="#fff" stroke={bad ? '#e5484d' : '#0a9a66'} strokeWidth="5" /><text y="4" textAnchor="middle" className="sc-out">{cut(sign, 18)}</text></g>}</>}
    </svg>
    {show?.draw && <div className="board"><TurtleCanvas key={show.id} cmds={show.draw.filter(c => c[0] !== 'r')} /></div>}
    {!!goals.length && <ul className="tgoals" aria-label={tr('Мақсаттар', 'Цели', 'Goals')}><li className="t">{tr('Мақсаттар', 'Цели', 'Goals')}</li>{goals.map((x, j) => <li key={j} className={marks[j] ? 'ok' : marks[j] === false ? 'no' : ''}><i><Ic n={marks[j] === false ? 'x' : 'check'} /></i><span>{x}</span></li>)}</ul>}
    {talk && <p className={'talk' + (bad || show?.ok === false ? ' no' : '')} role="status">{talk}</p>}
  </div>;
}
