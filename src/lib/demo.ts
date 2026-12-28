// Invented sample class for the demo mode. Kept in its own storage space, never mixed with real records.
import { checkBadges, newStudent, type Root, type Student, type LessonRec } from './store';
import { lang } from './i18n';
import { LESSONS, PROJECTS, type Grade } from '../content';
const D = 86400000;
function fill(s: Student, weeks: number, q: number, seed: number) {
  let x = seed; const r = () => (x = (x * 16807) % 2147483647) / 2147483647, k = (v: number) => Math.round(Math.min(1, Math.max(.35, v + (r() - .5) * .3)) * 100) / 100;
  for (let w = 1; w <= weeks; w++) {
    const at = Date.now() - (weeks - w + 1) * 3 * D, lvl = Math.max(1, Math.min(5, s.level + (r() > .7 ? 1 : 0))), hints = r() > q ? 2 : 0, last = w === weeks && q < .8;
    const L: LessonRec = { inquiry: '', theory: k(q), pseudo: k(q), flow: k(q), code: k(q), ex: LESSONS[s.grade][w - 1].ex, missions: { [lvl]: { ok: true, tries: 1 + Math.floor(r() * 3), hints, code: LESSONS[s.grade][w - 1].ms[lvl - 1].sol || '[]', at } } };
    if (!last) { const A = { kk: ['Тақырыпты түсіндім', 'Кішкентай қадамдарға бөлдім', 'Шартты жазу қиын болды', 'Тест арқылы қатені таптым', 'Дүкенде қолдануға болады'], ru: ['Я понял(а) тему', 'Делил(а) задачу на шаги', 'Трудно было записать условие', 'Нашёл(ла) ошибку с помощью теста', 'Можно применить в магазине'], en: ['I understood the topic', 'I split the task into steps', 'Writing the condition was hard', 'I found the bug with a test', 'It can be used in a shop'] }[lang()]; L.reflection = { a: A, at }; L.doneAt = at; }
    s.lessons[`${s.grade}-${w}`] = L; s.got[`${s.grade}-${w}:mission`] = 1; for (const z of ['theory', 'pseudo', 'flow', 'code', 'reflect']) s.got[`${s.grade}-${w}:${z}`] = 1; s.xp += 240; s.coins += 45;
  }
  s.diag = { score: Math.round(q * 28), max: 28, level: s.level, at: Date.now() - 40 * D, detail: [] };
}
export function makeDemo(as: 'student' | 'teacher', grade: Grade = 7): Root {
  const root: Root = { v: 1, students: {}, classes: [], access: {}, tasks: [], edits: {}, settings: { lang: lang(), theme: 'auto', sky: 'auto', motion: true, font: 15 }, demo: true };
  const G: Grade[] = [5, 6, 7, 8, 9]; G.forEach(g => root.classes.push({ id: `demo${g}`, name: `${g}A`, grade: g, code: `CITY${g}` }));
  const N: [string, Grade, number, number, number][] = [['Nova', 7, 3, 6, .82], ['Pixel', 7, 4, 9, .93], ['Byte', 7, 2, 4, .6], ['Orbit', 7, 1, 3, .5], ['Comet', 7, 5, 10, .98], ['Echo', 5, 2, 5, .75], ['Lumo', 5, 3, 7, .85], ['Zip', 6, 2, 4, .66], ['Astra', 6, 4, 8, .9], ['Vega', 8, 3, 6, .8], ['Flux', 8, 1, 2, .52], ['Quark', 9, 4, 8, .88], ['Iris', 9, 3, 5, .74]];
  N.forEach(([n, g, l, w, q], i) => { const s = newStudent(`CV-DEMO${i + 1}`, n, g, lang(), { skin: i % 5, hair: i % 6, tone: i % 4, suit: i % 6, face: i % 4, acc: ['', 'glasses', '', 'headset'][i % 4] }); s.demo = true; s.level = l; s.classId = `demo${g}`; fill(s, w, q, 11 + i * 97); if (s.avatar.acc) s.owned.push(s.avatar.acc);
    if (i === 0) s.owned.push('trees', 'lamps', 'fountain'); if (i % 3 === 0) s.mistakes.push({ key: `quiz:${g}-2-1`, kind: 'quiz', g, w: 2, n: 1, at: Date.now() });
    if (w >= 9) { s.project = { fields: Object.fromEntries(['problem', 'investigate', 'algorithm', 'pseudocode', 'test', 'improve', 'reflect'].map(k => [k, { kk: 'Демо мәтін: бұл жерде оқушының жазбасы тұрады.', ru: 'Демо-текст: здесь находится запись ученика.', en: 'Demo text: the student’s writing goes here.' }[lang()]])), code: PROJECTS[g].starter, codeOk: true, status: n === 'Comet' ? 'approved' : 'sent', at: Date.now() - D }; s.project.fields.present = { kk: 'Менің жүйем көлік пен ауа райына қарап, қалаға кеңес береді.', ru: 'Моя система смотрит на машины и погоду и даёт городу советы.', en: 'My system looks at traffic and weather and advises the city.' }[lang()]; s.sums[String(g)] = { score: n === 'Comet' ? 15 : 12, max: 15, at: Date.now() - 4 * D, detail: [], codes: [] }; }
    checkBadges(s, true); root.students[s.id] = s; });
  root.tasks.push({ id: 'demo-t1', classId: 'demo7', kind: 'code', title: { kk: 'Саябақ билеті', ru: 'Билет в парк', en: 'Park ticket' }[lang()], text: { kk: 'Жасты оқы. 12-ден кіші болса free, әйтпесе pay шығар.', ru: 'Прочитай возраст. Меньше 12 — free, иначе pay.', en: 'Read an age. Under 12 print free, otherwise pay.' }[lang()], sol: 'age = int(input())\nif age < 12:\n    print("free")\nelse:\n    print("pay")', tests: ['10', '12', '40'], at: Date.now() - 2 * D });
  if (as === 'student') root.current = 'CV-DEMO1'; void grade; return root;
}
