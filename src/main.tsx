import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { L, lang, tr } from './lib/i18n';
import { toast, type Klass, canSave, enterDemo, inDemo, isTeacher, leaveDemo, loginStudent, logout, me, setTeacher, useStore, useToasts } from './lib/store';
import { cloudOn, CloudWatch, flush, leave } from './lib/cloud';
import { startPwa } from './lib/pwa';
import { makeDemo } from './lib/demo';
import { BADGES, LEVELS, type Grade } from './content';
import { Coin, Ic, Logo, Xp } from './ui/kit';
import { AwardsPage, Certificate, DiagResult, Diagnostic, ExamPage, ExpoPage, Join, JournalPage, Langs, MistakesPage, PortfolioPage, ProfilePage, ProjectPage, SettingsPage, ShopPage, StudioPage, SyncChip, TasksPage, Welcome } from './ui/Student';
import { LessonPage } from './ui/Lesson';
import { GamePage, GamesPage } from './ui/Games';
import { CloudLogin, TeacherLogin, TeacherPage } from './ui/Teacher';
import { LabPage } from './ui/Lab';
import { Backdrop, Game, StatsPage } from './ui/World';

const useHash = () => { const g = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; } }, [h, set] = useState(g); useEffect(() => { const f = () => { set(g()); scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []); return h; };
const nav = (h: string) => { location.hash = h; };
function useTheme() {
  const t = useStore().settings, [sys, set] = useState(0);
  useEffect(() => { const m = matchMedia('(prefers-color-scheme:dark)'), f = () => set(x => x + 1), o = new MutationObserver(f); m.addEventListener('change', f); o.observe(document.documentElement, { attributeFilter: ['data-theme'] }); return () => { m.removeEventListener('change', f); o.disconnect(); }; }, []);
  const host = document.documentElement.dataset.theme, dark = t.theme === 'dark' || (t.theme === 'auto' && (host ? host === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches));
  document.documentElement.dataset.mode = dark ? 'dark' : 'light'; document.documentElement.toggleAttribute('data-still', !t.motion); void sys;
}
const Toasts = () => <div className="toasts" role="status">{useToasts().map(t => <div key={t.id} className="toast">{t.k === 'xp' ? <><span style={{ width: 24, display: 'grid' }}><Xp /></span>+{t.xp} XP <span style={{ width: 22, display: 'grid' }}><Coin /></span>+{t.coins}</> : t.k === 'badge' ? <><Ic n="cup" />{tr('Жаңа белгі', 'Новый значок', 'New badge')}: {L(BADGES.find(b => b.id === t.badge)!.name)}</> : t.k === 'level' ? <><Ic n="star" fill />{tr('Тапсырма деңгейі', 'Уровень заданий', 'Task level')}: {L(LEVELS[t.level! - 1])}</> : t.text}</div>)}</div>;
function App() {
  useTheme(); const r = useStore(), h = useHash(), [menu, setMenu] = useState(false), [gate, setGate] = useState(''), [klass, setK] = useState<Klass>(), [stay, setStay] = useState(false), s = me(), T = isTeacher();
  useEffect(() => { setMenu(false); document.title = 'CodeVerse City'; }, [h]);
  const demo = (as: 'student' | 'teacher') => { enterDemo(() => makeDemo(as)); if (as === 'teacher') { setTeacher(true); nav('t-overview'); } else { nav('city'); } setGate(''); };
  if (!s && !T) return <>{gate === 'lab' ? <Backdrop><div className="row" style={{ justifyContent: 'flex-end' }}><Langs /></div><LabPage back={() => setGate('')} /></Backdrop> : gate === 'join' ? <Backdrop><Join klass={klass} back={() => { setGate(''); setK(undefined); }} done={() => { setGate(''); setK(undefined); nav(me()!.diag ? 'city' : 'diagnostic'); }} /></Backdrop> : gate === 'teacher' ? (cloudOn() ? <CloudLogin back={() => setGate('')} done={() => { setGate(''); nav('t-classes'); }} /> : <TeacherLogin back={() => setGate('')} done={() => { setGate(''); nav('t-overview'); }} />) : <Welcome demo={demo} onClass={k => { setK(k); setGate('join'); }} go={p => { if (p === 'tin') { setGate(''); return nav('t-classes'); } if (p === 'in') return nav(me()?.diag ? 'city' : 'diagnostic'); if (p.startsWith('login:')) { loginStudent(p.slice(6)); flush(); nav('city'); } else setGate(p); }} />}<Toasts /></>;
  const out = async () => { if (inDemo()) { logout(); leaveDemo(); } else { if (!await leave(stay)) { setStay(true); toast({ k: 'info', text: tr('Соңғы жұмыс әлі жіберілмеді: интернет жоқ. Бәрібір шығу үшін қайта бас.', 'Последняя работа ещё не отправлена: нет интернета. Чтобы всё равно выйти, нажми ещё раз.', 'The latest work has not been sent: no internet. Press again to leave anyway.') }); return; } logout(); } setStay(false); nav(''); setGate(''); };
  const TN: [string, string, string][] = [['t-overview', 'chart', tr('Шолу', 'Обзор', 'Overview')], ['t-classes', 'user', tr('Сыныптар', 'Классы', 'Classes')], ['t-lessons', 'book', tr('Оқу жоспары', 'Учебный план', 'Curriculum')], ['t-tasks', 'task', tr('Тапсырмалар', 'Задания', 'Tasks')], ['t-review', 'pen', tr('Тексеру', 'Проверка', 'Review')], ['t-reports', 'print', tr('Есептер', 'Отчёты', 'Reports')], ['', '', ''], ['t-units', 'folder', tr('IB MYP жоспары', 'План IB MYP', 'IB MYP plan')], ['t-coverage', 'check', tr('Қамту', 'Покрытие', 'Coverage')], ['lab', 'flask', tr('Зертхана', 'Лаборатория', 'Lab')], ['expo', 'expo', tr('Көрме', 'Выставка', 'Exhibition')], ['options', 'gear', tr('Баптаулар', 'Настройки', 'Settings')]];
  const m = /^(lesson|exam|district|game)-([a-z\d]+)(?:-(\d+))?$/.exec(h), g = +(m?.[2] ?? 0), okG = g >= 5 && g <= 9, page = T ? (h === 'expo' ? <ExpoPage /> : h === 'lab' ? <LabPage /> : h === 'options' ? <SettingsPage /> : <TeacherPage tab={h.startsWith('t-') ? h.slice(2) : 'overview'} />)
    : m?.[1] === 'lesson' && okG && +m[3] >= 1 && +m[3] <= 10 ? <LessonPage key={h} g={g as Grade} w={+m[3]} /> : m?.[1] === 'exam' && okG ? <ExamPage g={g as Grade} /> : m?.[1] === 'game' ? <GamePage key={h} id={m[2]} />
    : h === 'diagnostic' ? <Diagnostic done={() => nav('city')} /> : h === 'result' && s!.diag ? <DiagResult done={() => nav('city')} /> : ({ studio: <StudioPage />, lab: <LabPage />, games: <GamesPage />, tasks: <TasksPage />, mistakes: <MistakesPage />, project: <ProjectPage />, expo: <ExpoPage />, shop: <ShopPage />, awards: <AwardsPage />, portfolio: <PortfolioPage />, journal: <JournalPage />, stats: <StatsPage />, profile: <ProfilePage />, options: <SettingsPage />, certificate: <Certificate /> } as Record<string, React.ReactNode>)[h] ?? null;
  if (!T) { const noSave = !canSave() && <p className="note warn">{tr('Бұл браузер деректерді сақтай алмайды. Шықпас бұрын прогресс файлын сақтаңыз.', 'Этот браузер не может сохранять данные. Перед выходом сохраните файл прогресса.', 'This browser cannot save data. Save the progress file before you leave.')}</p>;
    return <><Game h={page ? h : 'city'} g={m?.[1] === 'district' && okG ? g as Grade : m && page && okG ? g as Grade : undefined} lesson={m?.[1] === 'lesson' && g === s!.grade ? +m[3] : undefined} kind={!page ? 'city' : m || h === 'diagnostic' || h === 'result' ? 'focus' : 'win'} out={out} demo={() => demo('teacher')}>{noSave}{page}</Game><Toasts /></>; }
  const cur = h || 't-overview';
  return <div className="app"><a className="skip b" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus(); }}>{tr('Мазмұнға өту', 'К содержанию', 'Skip to content')}</a>
    <nav className={'nav' + (menu ? ' open' : '')} aria-label={tr('Негізгі мәзір', 'Главное меню', 'Main menu')}><div className="logo"><Logo />CodeVerse<br />City</div>{TN.map(([k, i, n], j) => (k ? <a key={k} href={'#' + k} className={cur === k ? 'on' : ''} aria-current={cur === k ? 'page' : undefined} onClick={() => setMenu(false)}><Ic n={i} />{n}</a> : <hr key={j} />))}<hr /><div className="navlang"><Langs /></div><button onClick={out}><Ic n="out" />{tr('Шығу', 'Выйти', 'Sign out')}</button></nav>
    {menu && <div style={{ position: 'fixed', inset: 0, background: '#0b072288', zIndex: 75 }} onClick={() => setMenu(false)} />}
    <main className="main" id="main" tabIndex={-1}><div className="top"><button className="b s menu" onClick={() => setMenu(true)} aria-label={tr('Мәзір', 'Меню', 'Menu')}><Ic n="menu" /></button><b>{r.teacher?.name ?? tr('Мұғалім', 'Учитель', 'Teacher')}</b><span className="grow" /><SyncChip /><Langs /></div>
      {inDemo() && <div className="note cy row noprint"><span className="grow">{tr('Демо режимі: оқушылар ойдан алынған, деректер бөлек сақталады.', 'Демо-режим: ученики вымышленные, данные хранятся отдельно.', 'Demo mode: the students are invented and the data are kept apart.')}</span><button className="b s" onClick={() => demo('student')}>{tr('Оқушы болып көру', 'Посмотреть как ученик', 'View as a student')}</button><button className="b s" onClick={out}>{tr('Демодан шығу', 'Выйти из демо', 'Leave the demo')}</button></div>}
      {!canSave() && <p className="note warn">{tr('Бұл браузер деректерді сақтай алмайды. Шықпас бұрын прогресс файлын сақтаңыз.', 'Этот браузер не может сохранять данные. Перед выходом сохраните файл прогресса.', 'This browser cannot save data. Save the progress file before you leave.')}</p>}
      {page}</main><Toasts /></div>;
}
function Root() { useStore(); return <><CloudWatch /><App key={lang()} /></>; }
startPwa();
createRoot(document.getElementById('root')!).render(<StrictMode><Root /></StrictMode>);
