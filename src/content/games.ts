import { t, type T } from './dsl';
export const GAMES: { id: string; name: T; about: T }[] = [
  { id: 'maze', name: t('Алгоритм лабиринті', 'Лабиринт алгоритмов', 'Algorithm Maze'), about: t('Аз команда мен қайталау арқылы роботты шығуға жеткіз.', 'Доведи робота до выхода с помощью команд и повторения.', 'Guide the robot to the exit with few commands and a repeat.') },
  { id: 'pseudo', name: t('Псевдокод жұмбағы', 'Головоломка псевдокода', 'Pseudocode Puzzle'), about: t('Шашылған жолдардан алгоритм құрастыр.', 'Собери алгоритм из перемешанных строк.', 'Rebuild an algorithm from mixed-up lines.') },
  { id: 'flow', name: t('Блок-схема құрастырушы', 'Конструктор блок-схем', 'Flowchart Builder'), about: t('Блоктарды жалға немесе өз схемаңды сал.', 'Соединяй блоки или строй свою схему.', 'Connect blocks or build your own chart.') },
  { id: 'debug', name: t('Қате түзету зертханасы', 'Лаборатория отладки', 'Debugging Lab'), about: t('Бүлінген бағдарламаларды жөнде.', 'Чини сломанные программы.', 'Repair broken programs.') },
  { id: 'predict', name: t('Нәтижені болжа', 'Предскажи вывод', 'Predict the Output'), about: t('Кодты оқып, экранға не шығатынын айт.', 'Прочитай код и скажи, что появится на экране.', 'Read the code and say what it prints.') },
  { id: 'robot', name: t('Робот зауыты', 'Завод роботов', 'Robot Factory'), about: t('Python кодымен қойма роботын басқар.', 'Управляй складским роботом с помощью Python.', 'Drive a warehouse robot with Python code.') },
  { id: 'escape', name: t('Код бөлмесінен қашу', 'Побег из комнаты кода', 'Code Escape Room'), about: t('Төрт құлыптың кодын бағдарламалардан тап.', 'Найди коды четырёх замков в программах.', 'Find four lock codes hidden in programs.') },
  { id: 'traffic', name: t('Ақылды бағдаршам', 'Умный светофор', 'Smart Traffic Control'), about: t('Ереже құрып, қиылысты кептелістен құтқар.', 'Составь правила и спаси перекрёсток от пробки.', 'Set rules that keep a junction moving.') },
  { id: 'data', name: t('Деректер орталығы', 'Центр данных', 'Data Center'), about: t('Қате жазбаларды тауып, есеп пен болжам жаса.', 'Найди ошибочные записи, посчитай и сделай прогноз.', 'Find bad records, calculate and forecast.') },
];
// S start (robot faces right), G goal, # wall. sol = shortest intended program, rep = number of repeats.
export const MAZES: { map: string[]; max: number; rep: boolean; sol: [string, number] }[] = [
  { map: ['S..G'], max: 3, rep: false, sol: ['FFF', 1] },
  { map: ['S.#..', '#.#..', '#...G'], max: 8, rep: false, sol: ['FRFFLFFF', 1] },
  { map: ['S......G'], max: 2, rep: true, sol: ['F', 7] },
  { map: ['S.###', '#..##', '##..#', '###.G'], max: 4, rep: true, sol: ['FRFL', 4] },
  { map: ['S..####', '##.####', '##...##', '####.##', '####...', '######.', '######G'], max: 6, rep: true, sol: ['FFRFFL', 3] },
  { map: ['S..', '##.', '...', '.##', '...', '##.', '...', '.##', 'G##'], max: 12, rep: true, sol: ['FFRFFRFFLFFL', 2] },
];
export function walkMaze(map: string[], prog: string, rep: number) {
  let x = 0, y = 0, d = 0; const path = [{ x, y, d, i: -1 }], D = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  for (let r = 0; r < rep; r++) for (let i = 0; i < prog.length; i++) {
    if (prog[i] === 'L') d = (d + 3) % 4; else if (prog[i] === 'R') d = (d + 1) % 4;
    else { const a = x + D[d][0], b = y + D[d][1], c = map[b]?.[a]; if (!c || c === '#') { path.push({ x, y, d, i }); return { path, ok: false, crash: true }; } x = a; y = b; }
    path.push({ x, y, d, i }); if (map[y][x] === 'G') return { path, ok: true, crash: false };
  }
  return { path, ok: false, crash: false };
}
export interface World { w: number; h: number; x: number; y: number; d: number; walls: [number, number][]; items: [number, number][] }
const W = (w: number, h: number, x: number, y: number, items: [number, number][], walls: [number, number][] = []): World => ({ w, h, x, y, d: 0, items, walls });
export const ROBOT: { goal: T; tip: T; worlds: World[]; start: string; sol: string }[] = [
  { goal: t('Роботты бөлшекке жеткізіп, оны ал.', 'Доведи робота до детали и возьми её.', 'Drive to the part and pick it up.'), tip: t('move(3) үш қадам жүреді, pick() затты алады.', 'move(3) делает три шага, pick() берёт предмет.', 'move(3) goes three steps, pick() takes an item.'), worlds: [W(6, 3, 0, 1, [[3, 1]])], start: 'from robot import *\n\nmove(1)\n', sol: 'from robot import *\nmove(3)\npick()' },
  { goal: t('Екі бөлшекті жина. Бұрылу керек болады.', 'Собери две детали. Понадобится поворот.', 'Collect two parts. You need to turn.'), tip: t('left() солға, right() оңға бұрады.', 'left() поворачивает налево, right() — направо.', 'left() and right() turn the robot.'), worlds: [W(6, 5, 0, 1, [[3, 1], [3, 3]])], start: 'from robot import *\n\n', sol: 'from robot import *\nmove(3)\npick()\nright()\nmove(2)\npick()' },
  { goal: t('Алты бөлшектің бәрін циклмен жина.', 'Собери все шесть деталей циклом.', 'Collect all six parts with a loop.'), tip: t('for i in range(6): ішіне move() мен pick() жаз.', 'Внутри for i in range(6): напиши move() и pick().', 'Put move() and pick() inside for i in range(6):'), worlds: [W(8, 3, 0, 1, [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1]])], start: 'from robot import *\n\nfor i in range(6):\n    \n', sol: 'from robot import *\nfor i in range(6):\n    move()\n    pick()' },
  { goal: t('Бөлшектердің орны әр қоймада басқа. on_item() арқылы тексер.', 'Детали в каждом складе лежат по-разному. Проверяй on_item().', 'Parts lie in different places in each store. Test with on_item().'), tip: t('Код екі қоймада тексеріледі.', 'Код проверяется на двух складах.', 'Your code is tested in two stores.'), worlds: [W(9, 3, 0, 1, [[2, 1], [3, 1], [5, 1], [8, 1]]), W(9, 3, 0, 1, [[1, 1], [6, 1], [7, 1]])], start: 'from robot import *\n\nfor i in range(8):\n    move()\n', sol: 'from robot import *\nfor i in range(8):\n    move()\n    if on_item():\n        pick()' },
  { goal: t('Қабырғаға дейін жүр, оңға бұрыл, тағы да жүр. Ұзындығы белгісіз.', 'Иди до стены, поверни направо и иди снова. Длина неизвестна.', 'Go to the wall, turn right and go on. The length is unknown.'), tip: t('while path_clear(): жол бос болғанша қайталайды.', 'while path_clear(): повторяет, пока путь свободен.', 'while path_clear(): repeats while the way is free.'), worlds: [W(7, 5, 0, 0, [[4, 0], [6, 2], [6, 4]]), W(9, 6, 0, 0, [[2, 0], [5, 0], [5, 5]], [[6, 0]])], start: 'from robot import *\n\nwhile path_clear():\n    move()\n', sol: 'from robot import *\nfor side in range(2):\n    while path_clear():\n        move()\n        if on_item():\n            pick()\n    right()' },
  { goal: t('Бүкіл қойманы қатар-қатар аралап, барлығын жина.', 'Обойди весь склад ряд за рядом и собери всё.', 'Sweep the whole store row by row and collect everything.'), tip: t('Бір қатарды өтетін функция құр. Жұп және тақ қатарда бұрылыс әртүрлі.', 'Создай функцию для одного ряда. В чётных и нечётных рядах повороты разные.', 'Write a function for one row. Odd and even rows turn differently.'), worlds: [W(6, 4, 0, 0, [[3, 0], [5, 1], [0, 2], [4, 2], [2, 3]]), W(6, 4, 0, 0, [[1, 0], [0, 1], [5, 3], [3, 2]])], start: 'from robot import *\n\ndef row():\n    while path_clear():\n        move()\n        if on_item():\n            pick()\n\nrow()\n', sol: 'from robot import *\ndef take():\n    if on_item():\n        pick()\ndef row():\n    while path_clear():\n        move()\n        take()\nrow()\nfor r in range(3):\n    if r % 2 == 0:\n        right()\n        move()\n        take()\n        right()\n    else:\n        left()\n        move()\n        take()\n        left()\n    row()' },
];
// ---- traffic simulation ----
export type TV = 'ns' | 'ew' | 'nsAmb' | 'ewAmb' | 'time' | '0' | '1' | '3' | '5' | '8';
export interface Rule { a: TV; op: '>' | '<' | '=='; b: TV; go: 'NS' | 'EW' | 'swap' | 'keep' }
export interface Tick { ns: number; ew: number; nsA: number; ewA: number; g: 'NS' | 'EW' | ''; rule: number }
export const TRAFFIC: { goal: T; rate: (k: number) => [number, number]; amb: boolean; maxQ: number; sol: { r: Rule[]; other: Rule['go'] } }[] = [
  { goal: t('Солтүстік–оңтүстік жолында көлік көп. Орташа кезек 4-тен аспасын.', 'На дороге север–юг машин больше. Средняя очередь не больше 4.', 'The north–south road is busier. Keep the average queue at 4 or less.'), rate: () => [1.100, .4], amb: false, maxQ: 4, sol: { r: [{ a: 'ew', op: '>', b: '5', go: 'EW' }, { a: 'ew', op: '==', b: '0', go: 'NS' }, { a: 'ns', op: '>', b: '5', go: 'NS' }], other: 'keep' } },
  { goal: t('Күн ортасында ағын ауысады. Ереже екі жағдайға да сай болсын (кезек ≤ 4).', 'В середине дня поток меняется. Правила должны подойти обоим случаям (очередь ≤ 4).', 'Traffic changes direction at midday. Your rules must suit both cases (queue 4 or less).'), rate: k => (k < 40 ? [1.200, .3] : [.3, 1.200]), amb: false, maxQ: 4, sol: { r: [{ a: 'ew', op: '==', b: '0', go: 'NS' }, { a: 'ns', op: '==', b: '0', go: 'EW' }, { a: 'time', op: '>', b: '8', go: 'swap' }], other: 'keep' } },
  { goal: t('Жедел жәрдем 3 қадамнан артық күтпесін, кезек ≤ 5.', 'Скорая ждёт не больше 3 шагов, очередь ≤ 5.', 'Ambulances wait at most 3 steps; queue 5 or less.'), rate: () => [.7, .7], amb: true, maxQ: 5, sol: { r: [{ a: 'nsAmb', op: '>', b: '0', go: 'NS' }, { a: 'ewAmb', op: '>', b: '0', go: 'EW' }, { a: 'time', op: '>', b: '5', go: 'swap' }], other: 'keep' } },
];
export function simulate(lv: number, rules: Rule[], other: Rule['go'], seed = 5) {
  const L = TRAFFIC[lv]; let s = seed, ns = 0, ew = 0, nsA = 0, ewA = 0, g: 'NS' | 'EW' = 'NS', time = 0, sum = 0, worst = 0, red = 0; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, log: Tick[] = [];
  for (let k = 0; k < 80; k++) {
    const [p, q] = L.rate(k), a = Math.floor(p) + +(rnd() < p % 1), b = Math.floor(q) + +(rnd() < q % 1); ns += a; ew += b;
    if (L.amb && k % 16 === 9) { if ((k / 16 | 0) % 2) { if (!nsA) nsA = 1; } else if (!ewA) ewA = 1; }
    const V: Record<string, number> = { ns, ew, nsAmb: +!!nsA, ewAmb: +!!ewA, time }, val = (x: TV) => V[x] ?? +x;
    const i = rules.findIndex(r => (r.op === '>' ? val(r.a) > val(r.b) : r.op === '<' ? val(r.a) < val(r.b) : val(r.a) === val(r.b))), go: Rule['go'] = i < 0 ? other : rules[i].go;
    const want: 'NS' | 'EW' = go === 'keep' ? g : go === 'swap' ? (g === 'NS' ? 'EW' : 'NS') : go;
    if (want !== g) { g = want; time = 0; red = 1; } else time++;
    if (red) { red = 0; log.push({ ns, ew, nsA, ewA, g: '', rule: i }); } else { if (g === 'NS') { ns = Math.max(0, ns - 3); nsA = 0; } else { ew = Math.max(0, ew - 3); ewA = 0; } log.push({ ns, ew, nsA, ewA, g, rule: i }); }
    if (nsA) nsA++; if (ewA) ewA++; worst = Math.max(worst, nsA - 1, ewA - 1); sum += ns + ew;
  }
  const avg = sum / 80; return { log, avg, worst, ok: avg <= L.maxQ && (!L.amb || worst <= 3) };
}
// ---- escape room: programs with numeric answers, grade by grade ----
export function lockCode(grade: number, n: number, r: (a: number, b: number) => number): string {
  const a = r(2, 6), b = r(3, 9), c = r(2, 5);
  const P: Record<number, string[]> = {
    5: [`steps = 0\nfor i in range(${b}):\n    steps = steps + ${a}\nprint(steps)`, `n = ${b * 3}\nif n > 15:\n    n = n - ${c}\nprint(n)`, `print(360 // ${[3, 4, 5, 6, 8][a - 2]})`, `n = ${a}\nfor i in range(${c}):\n    n = n + 10\nprint(n)`],
    6: [`print(${b * 7} // ${a} + ${b * 7} % ${a})`, `x = "${a}${b}"\nprint(int(x) + ${c})`, `print(${a} ** ${c} - ${b})`, `price = ${b}\ncount = ${a}\nprint(f"{price * count}{count}")`],
    7: [`def f(x):\n    return x * ${a} + ${c}\nprint(f(${b}))`, `n = ${b}\nif n > 6 or n == 3:\n    print(n * 11)\nelse:\n    print(n + 40)`, `print(max(${a * 7}, ${b * 5}, ${c * 9}) - len("robot"))`, `a = ${b > 5 ? 'True' : 'False'}\nif not a:\n    print(${a}${c})\nelse:\n    print(${c}${b})`],
    8: [`s = 0\nfor i in range(1, ${b + 1}):\n    if i % 2 == 0:\n        continue\n    s += i\nprint(s)`, `n = ${a * 10}\nk = 0\nwhile n > 0:\n    n -= ${b}\n    k += 1\nprint(k)`, `k = 0\nfor a in range(${a}):\n    for b in range(${b}):\n        k += 1\nprint(k)`, `print(sum(map(int, "${a} ${b} ${c} 10".split())))`],
    9: [`s = "data city data"\nprint(s.rfind("data") * ${a} + s.count("a"))`, `a = [${b}, ${a}, ${c + 9}, 1]\na.sort()\nprint(a[-1] * 10 + a[0])`, `t = (${a}, ${b}, ${c}, 7, 8)\nprint(sum(t[1:4]))`, `s = "${a}${b}${c}"\nprint(s[::-1])`],
  };
  return P[grade][n % 4];
}
