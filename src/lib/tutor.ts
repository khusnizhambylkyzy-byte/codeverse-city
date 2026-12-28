// CODEBOT knowledge: fixed rules only. No AI service, no network, no data leaves the device.
import { tr, L } from './i18n';
import type { PyErr } from './py';
import { LESSONS, type Lesson, type Mission } from '../content';
export function explainErr(e: PyErr): { t: string; d: string } {
  const m = e.msg, q = (/'([^']+)'/.exec(m) || [])[1] || '';
  const A: Record<string, [string, string]> = {
    TimeLimit: [tr('Бағдарлама тым ұзақ жұмыс істеді', 'Программа работала слишком долго', 'The program ran too long'), tr('Мүмкін, шексіз цикл бар. Цикл шартындағы айнымалы өзгере ме?', 'Возможно, цикл бесконечный. Меняется ли переменная из условия?', 'This may be an endless loop. Does the variable in the condition change?')],
    MemoryError: [tr('Жады шегі асып кетті', 'Превышен предел памяти', 'Memory limit reached'), tr('Тізім не жол шексіз өсіп жатқан болуы мүмкін.', 'Возможно, список или строка растёт без конца.', 'A list or string may be growing without end.')],
    OutputLimit: [tr('Шығару тым көп', 'Слишком много вывода', 'Too much output'), tr('Цикл ішінде print немесе сызу командасы тым көп рет орындалды.', 'print или рисование в цикле выполнились слишком много раз.', 'print or drawing ran too many times in a loop.')],
    ExtraInput: [tr('Артық input()', 'Лишний input()', 'Too many input() calls'), tr('Бағдарлама тестте берілгеннен көп дерек сұрады. input() санын тексер.', 'Программа просит больше данных, чем даёт тест. Проверь число input().', 'The program asks for more data than the test gives. Count your input() calls.')],
    IndentationError: [tr('Шегініс қатесі', 'Ошибка отступа', 'Indentation error'), tr(': белгісінен кейінгі жолдар 4 бос орынға шегінуі керек, бір блоктың жолдары бірдей тұруы керек.', 'После двоеточия строки сдвигаются на 4 пробела, строки одного блока стоят ровно.', 'Lines after a colon move in 4 spaces, and lines of one block line up.')],
    NameError: [tr(`Python «${q}» атын білмейді`, `Python не знает имя «${q}»`, `Python does not know the name “${q}”`), tr('Атын дұрыс жаздың ба? Мәтін болса — тырнақшаға ал. Айнымалы болса — алдымен мән бер.', 'Нет ли опечатки? Текст берут в кавычки. Переменной сначала дают значение.', 'Check the spelling. Text needs quotes. A variable needs a value first.')],
    TypeError: /positional argument|missing \d+ required/.test(m) ? [tr('Функцияға берілген мәндер саны сәйкес емес', 'Функция получила не то число значений', 'The function got the wrong number of values'), tr('Анықтамадағы параметрлерді сана: def жолындағы әр параметрге шақыру жақшасында бір мән керек.', 'Посчитай параметры в строке def: для каждого нужно одно значение в скобках при вызове.', 'Count the parameters in the def line: each one needs one value in the brackets when you call it.')] : [tr('Типтер сәйкес емес', 'Типы не подходят друг другу', 'The types do not fit together'), tr('Мысалы, мәтін мен санды қосуға болмайды: int(...) немесе str(...) қолдан. Функцияға берілген мәндер санын да тексер.', 'Например, нельзя сложить текст и число: используй int(...) или str(...). Проверь и число аргументов функции.', 'For example, text and a number cannot be added: use int(...) or str(...). Also check how many values the function gets.')],
    ValueError: [tr('Мән жарамсыз', 'Неподходящее значение', 'Unsuitable value'), tr('Мысалы, int("abc") санға айналмайды. Немесе split() күткеннен басқа сан берді.', 'Например, int("abc") не превратить в число. Или split() дал другое количество частей.', 'For example, int("abc") is not a number. Or split() gave a different number of parts.')],
    ZeroDivisionError: [tr('Нөлге бөлуге болмайды', 'На ноль делить нельзя', 'You cannot divide by zero'), tr('Бөлгіш қашан 0 болатынын тексеріп, шарт қос.', 'Проверь, когда делитель равен 0, и добавь условие.', 'Find out when the divisor is 0 and add a condition.')],
    IndexError: [tr('Мұндай индекс жоқ', 'Такого индекса нет', 'That index does not exist'), tr('Индекс 0-ден басталады, соңғысы — ұзындық минус 1.', 'Индексы начинаются с 0, последний — длина минус 1.', 'Indexes start at 0; the last one is length minus 1.')],
    KeyError: [tr('Мұндай кілт жоқ', 'Такого ключа нет', 'That key does not exist'), m],
    AttributeError: [tr('Мұндай әдіс жоқ', 'Такого метода нет', 'That method does not exist'), tr('Нүктеден кейінгі сөзді және мәннің типін тексер.', 'Проверь слово после точки и тип значения.', 'Check the word after the dot and the type of the value.')],
    FileNotFoundError: [tr('Файл табылмады', 'Файл не найден', 'File not found'), tr('Файл атын тексер. Оқымас бұрын файл болуы керек.', 'Проверь имя файла. Чтобы читать, файл должен существовать.', 'Check the file name. A file must exist before you read it.')],
    PermissionError: [tr('Бұл файлға рұқсат жоқ', 'К этому файлу нет доступа', 'You cannot open that file'), tr('Тек жобаңдағы файлдарды ашуға болады, жолсыз ат жаз: data.txt', 'Можно открывать только файлы своего проекта, пиши имя без пути: data.txt', 'Only files in your project can be opened; write a plain name: data.txt')],
    ImportError: [tr('Бұл кітапхана қолжетімсіз', 'Эта библиотека недоступна', 'This library is not available'), tr('Қауіпсіздік үшін желі мен жүйеге қатысты кітапханалар жабық.', 'Из соображений безопасности закрыты библиотеки для сети и системы.', 'Libraries for the network and the system are closed for safety.')],
    UnboundLocalError: [tr('Айнымалыға әлі мән берілмеген', 'Переменной ещё не дали значение', 'The variable has no value yet'), tr('Функция ішінде қолданбас бұрын мән бер.', 'Дай значение внутри функции до использования.', 'Give it a value inside the function before using it.')],
    RecursionError: [tr('Функция өзін шексіз шақырды', 'Функция бесконечно вызывает себя', 'The function calls itself forever'), ''],
    TurtleError: [tr('Тасбақа бұл мәнді түсінбеді', 'Черепашка не поняла значение', 'The turtle did not understand that value'), tr('Түс атын ағылшынша, тырнақшамен жаз: "red".', 'Название цвета пишут по-английски в кавычках: "red".', 'Write colour names in English, in quotes: "red".')],
    RobotError: [m.includes('wall') ? tr('Робот қабырғаға соғылды', 'Робот врезался в стену', 'The robot hit a wall') : tr('Бұл жерде алатын зат жоқ', 'Здесь нечего брать', 'There is nothing to pick here'), tr('Қадамдарды сана немесе path_clear(), on_item() қолдан.', 'Посчитай шаги или используй path_clear(), on_item().', 'Count the steps or use path_clear() and on_item().')],
  };
  if (e.type === 'SyntaxError') {
    const d = /never closed|EOF/.test(m) ? tr('Жақша ашылып, жабылмаған.', 'Скобка открыта, но не закрыта.', 'A bracket was opened but not closed.')
      : /unterminated string/.test(m) ? tr('Тырнақша жабылмаған немесе мәтін ішінде сондай тырнақша бар.', 'Кавычка не закрыта, или внутри текста стоит такая же.', 'A quote is not closed, or the same quote is used inside the text.')
      : /expected ':'/.test(m) ? tr('if, else, for, while, def жолының соңына : қой.', 'В конце строки if, else, for, while, def нужно двоеточие.', 'Put a colon at the end of if, else, for, while and def lines.')
      : /'='|==/.test(m) ? tr('Салыстыру үшін екі теңдік белгісі керек: ==', 'Для сравнения нужны два знака равно: ==', 'Comparison needs two equals signs: ==')
      : tr('Жақшаларды, тырнақшаларды, үтірлерді және қос нүктені тексер.', 'Проверь скобки, кавычки, запятые и двоеточие.', 'Check brackets, quotes, commas and the colon.');
    return { t: tr('Жазу ережесі бұзылған', 'Нарушены правила записи', 'The writing rules are broken'), d };
  }
  const r = A[e.type] ?? [e.type, m]; return { t: r[0], d: r[1] };
}
/** Explains one line of code from patterns. */
export function explainLine(s: string): string {
  const l = s.trim(); let m;
  if (!l) return ''; if (l[0] === '#') return tr('Комментарий: Python оны орындамайды.', 'Комментарий: Python его не выполняет.', 'A comment: Python skips it.');
  if (/^(from|import) /.test(l)) return tr('Кітапхананы қосады.', 'Подключает библиотеку.', 'Loads a library.');
  if ((m = /^def (\w+)\((.*)\)/.exec(l))) return tr(`«${m[1]}» функциясын құрады. Параметрлері: ${m[2] || 'жоқ'}.`, `Создаёт функцию «${m[1]}». Параметры: ${m[2] || 'нет'}.`, `Defines the function “${m[1]}”. Parameters: ${m[2] || 'none'}.`);
  if ((m = /^return (.*)/.exec(l))) return tr(`Функция ${m[1]} мәнін қайтарады.`, `Функция возвращает ${m[1]}.`, `The function gives back ${m[1]}.`);
  if ((m = /^if (.*):/.exec(l))) return tr(`Егер ${m[1]} ақиқат болса, ішіндегі жолдар орындалады.`, `Если ${m[1]} истинно, выполнятся строки внутри.`, `If ${m[1]} is true, the lines inside run.`);
  if ((m = /^elif (.*):/.exec(l))) return tr(`Алдыңғы шарт жалған болса, ${m[1]} тексеріледі.`, `Если прошлое условие ложно, проверяется ${m[1]}.`, `If the condition above was false, ${m[1]} is tested.`);
  if (/^else:/.test(l)) return tr('Қалған барлық жағдайда орындалады.', 'Выполняется во всех остальных случаях.', 'Runs in every other case.');
  if ((m = /^for (.+) in (.+):/.exec(l))) return tr(`${m[1]} айнымалысы ${m[2]} мәндерін кезекпен алады, әр мән үшін ішкі жолдар қайталанады.`, `Переменная ${m[1]} по очереди получает значения ${m[2]}, строки внутри повторяются.`, `${m[1]} takes each value of ${m[2]} in turn and the lines inside repeat.`);
  if ((m = /^while (.*):/.exec(l))) return tr(`${m[1]} ақиқат болып тұрғанша қайталанады.`, `Повторяется, пока ${m[1]} истинно.`, `Repeats while ${m[1]} is true.`);
  if (l === 'break') return tr('Циклді тоқтатады.', 'Останавливает цикл.', 'Stops the loop.'); if (l === 'continue') return tr('Келесі қайталауға өтеді.', 'Переходит к следующему повтору.', 'Goes to the next repeat.');
  if ((m = /^(\w+) = (int|float)\(input\(/.exec(l))) return tr(`Дерек енгізіп, санға айналдырады да, ${m[1]} айнымалысына сақтайды.`, `Вводит данные, превращает в число и сохраняет в ${m[1]}.`, `Reads input, turns it into a number and stores it in ${m[1]}.`);
  if ((m = /^(\w+) = input\(/.exec(l))) return tr(`Енгізілген мәтінді ${m[1]} айнымалысына сақтайды.`, `Сохраняет введённый текст в ${m[1]}.`, `Stores the typed text in ${m[1]}.`);
  if ((m = /^print\((.*)\)$/.exec(l))) return m[1] ? tr(`Экранға шығарады: ${m[1]}`, `Выводит на экран: ${m[1]}`, `Shows on the screen: ${m[1]}`) : tr('Жаңа жолға өтеді.', 'Переходит на новую строку.', 'Moves to a new line.');
  if ((m = /^(\w+) ([+\-*/]+)= (.*)/.exec(l))) return tr(`${m[1]} мәнін жаңартады: ${m[1]} ${m[2]} ${m[3]}.`, `Обновляет ${m[1]}: ${m[1]} ${m[2]} ${m[3]}.`, `Updates ${m[1]}: ${m[1]} ${m[2]} ${m[3]}.`);
  if ((m = /^([\w, ]+) = (.*)/.exec(l))) return tr(`${m[1]} айнымалысына ${m[2]} мәнін сақтайды.`, `Сохраняет ${m[2]} в ${m[1]}.`, `Stores ${m[2]} in ${m[1]}.`);
  if ((m = /^(\w+)\.(\w+)\((.*)\)/.exec(l))) return tr(`${m[1]} үшін ${m[2]}(${m[3]}) әдісін орындайды.`, `Выполняет метод ${m[2]}(${m[3]}) для ${m[1]}.`, `Runs the method ${m[2]}(${m[3]}) on ${m[1]}.`);
  const T: Record<string, string> = { forward: tr('алға жүреді', 'идёт вперёд', 'moves forward'), back: tr('артқа жүреді', 'идёт назад', 'moves back'), left: tr('солға бұрылады', 'поворачивает налево', 'turns left'), right: tr('оңға бұрылады', 'поворачивает направо', 'turns right'), goto: tr('нүктеге барады', 'идёт в точку', 'goes to a point'), penup: tr('қаламды көтереді', 'поднимает перо', 'lifts the pen'), pendown: tr('қаламды түсіреді', 'опускает перо', 'puts the pen down'), circle: tr('шеңбер сызады', 'рисует окружность', 'draws a circle'), dot: tr('нүкте қояды', 'ставит точку', 'draws a dot'), begin_fill: tr('бояуды бастайды', 'начинает заливку', 'starts a fill'), end_fill: tr('бояуды аяқтайды', 'завершает заливку', 'ends the fill'), pensize: tr('қалыңдықты өзгертеді', 'меняет толщину', 'changes the line width'), speed: tr('жылдамдықты өзгертеді', 'меняет скорость', 'changes the speed') };
  if ((m = /^(\w+)\((.*)\)/.exec(l))) return T[m[1]] ? tr(`Тасбақа ${T[m[1]]}${m[2] ? `: ${m[2]}` : ''}.`, `Черепашка ${T[m[1]]}${m[2] ? `: ${m[2]}` : ''}.`, `The turtle ${T[m[1]]}${m[2] ? `: ${m[2]}` : ''}.`) : tr(`${m[1]}() функциясын шақырады.`, `Вызывает функцию ${m[1]}().`, `Calls the function ${m[1]}().`);
  return tr('Өрнекті орындайды.', 'Выполняет выражение.', 'Runs this expression.');
}
export const reqText = (r: string): string => r.split('|').map(q => {
  const star = q.startsWith('op:*') ? -1 : q.lastIndexOf('*'), n = star > 0 && /^\d+$/.test(q.slice(star + 1)) ? q.slice(star + 1) : '', k = n ? q.slice(0, star) : q;
  const N: Record<string, string> = { fstr: tr('f-жол', 'f-строка', 'f-string'), nested: tr('кірістірілген цикл', 'вложенный цикл', 'nested loop'), loopelse: tr('циклдің else бөлігі', 'else у цикла', 'loop else'), slice: tr('қима [ : ]', 'срез [ : ]', 'slice [ : ]'), list: tr('тізім [ ]', 'список [ ]', 'list [ ]'), tuple: tr('кортеж ( , )', 'кортеж ( , )', 'tuple ( , )'), var: tr('айнымалы', 'переменная', 'variable'), compare: tr('салыстыру', 'сравнение', 'comparison') };
  const s = k.startsWith('call:') ? k.slice(5) + '()' : k.startsWith('op:') ? k.slice(3) : N[k] ?? k; return n ? `${s} × ${n}` : s;
}).join(tr(' немесе ', ' или ', ' or '));
/** Four hints, from idea to explained solution. */
export function hintFor(m: Mission, le: Lesson, n: number): { h: string; p?: string; code?: string; lines?: [string, string][] } {
  const lines = m.sol.split('\n');
  if (n === 1) {
    const words = new Set(m.sol.match(/[a-z_]+/g)); let best = le.cards[0], b = -1;
    for (const c of le.cards) { const k = (c.code?.match(/[a-z_]+/g) ?? []).filter(x => words.has(x)).length; if (k > b) { b = k; best = c; } }
    return { h: tr('1. Идея', '1. Идея', '1. The idea'), p: `${L(best.h)}. ${L(best.p)}`, code: best.code };
  }
  if (!m.sol) return m.steps ? { h: tr('Кеңес', 'Подсказка', 'Hint'), p: n === 2 ? tr('Қай қадамсыз басқалары мүмкін емес? Соны бірінші қой.', 'Без какого шага остальные невозможны? Поставь его первым.', 'Which step must happen before the others? Put it first.') : tr(`Алғашқы екі қадам: ${m.steps.slice(0, 2).map(L).join(' → ')}`, `Первые два шага: ${m.steps.slice(0, 2).map(L).join(' → ')}`, `The first two steps: ${m.steps.slice(0, 2).map(L).join(' → ')}`) }
    : { h: tr('Кеңес', 'Подсказка', 'Hint'), p: n === 2 ? tr('Әр сөйлемге сұрақ қой: нәтиже алдын ала жазылған ереже бойынша ма?', 'Задай вопрос к каждой карточке: подходит ли она к описанию группы?', 'Ask of each card: does it fit the description of the group?') : tr(`«${L(m.items![0][0])}» → ${L(m.bins![m.items![0][1]])}`, `«${L(m.items![0][0])}» → ${L(m.bins![m.items![0][1]])}`, `“${L(m.items![0][0])}” → ${L(m.bins![m.items![0][1]])}`) };
  if (n === 2) return { h: tr('2. Алгоритм', '2. Алгоритм', '2. The algorithm'), lines: lines.filter(l => l.trim() && !/^\s*#/.test(l)).map((l, i) => [`${i + 1}.${' '.repeat(l.length - l.trimStart().length)}`, explainKind(l)]) };
  if (n === 3) return { h: tr('3. Кодтың бір бөлігі', '3. Часть кода', '3. Part of the code'), code: lines.map((l, i) => (i % 2 && l.trim() && lines.length > 1 ? l.match(/^\s*/)![0] + '# …' : lines.length === 1 ? l.slice(0, Math.ceil(l.length / 2)) + ' …' : l)).join('\n') };
  return { h: tr('4. Толық түсіндірме', '4. Подробное объяснение', '4. Full explanation'), p: tr('Оқып шық, сосын өз сөзіңмен жазып көр.', 'Прочитай, а потом напиши сам(а).', 'Read it, then write it yourself.'), lines: lines.filter(l => l.trim()).map(l => [l, explainLine(l)]) };
}
function explainKind(l: string): string {
  const s = l.trim();
  if (/^if /.test(s)) return tr('шартты тексер', 'проверь условие', 'test a condition'); if (/^elif /.test(s)) return tr('келесі шартты тексер', 'проверь следующее условие', 'test the next condition'); if (/^else/.test(s)) return tr('қалған жағдай', 'остальные случаи', 'all other cases');
  if (/^for /.test(s)) return tr('әр элемент үшін қайтала', 'повтори для каждого элемента', 'repeat for each item'); if (/^while /.test(s)) return tr('шарт ақиқат болғанша қайтала', 'повторяй, пока условие верно', 'repeat while the condition is true');
  if (/^def /.test(s)) return tr('функция құр', 'создай функцию', 'define a function'); if (/^return/.test(s)) return tr('нәтижені қайтар', 'верни результат', 'return the result'); if (/input\(/.test(s)) return tr('деректі енгіз', 'введи данные', 'read the input'); if (/^print/.test(s)) return tr('нәтижені шығар', 'выведи результат', 'show the result');
  if (/open\(/.test(s)) return tr('файлды аш', 'открой файл', 'open the file'); if (/\.close\(/.test(s)) return tr('файлды жап', 'закрой файл', 'close the file'); if (/\.write\(/.test(s)) return tr('файлға жаз', 'запиши в файл', 'write to the file'); if (/^(from|import)/.test(s)) return tr('кітапхананы қос', 'подключи библиотеку', 'load the library'); if (/=/.test(s) && !/\(.*=.*\)$/.test(s)) return tr('мәнді есептеп, сақта', 'вычисли и сохрани значение', 'work out a value and store it');
  return explainLine(s);
}
/** Free-text questions: finds vocabulary entries and theory cards by shared words. */
export function search(q: string, grade: number) {
  const w = q.toLowerCase().match(/[\p{L}_]{2,}|[%*/]{1,2}/gu) ?? [], hit = (s: string) => w.reduce((n, x) => n + (s.toLowerCase().includes(x.length > 5 ? x.slice(0, x.length - 2) : x) ? x.length : 0), 0);
  const r: { s: number; grade: number; week: number; h: string; p: string; code?: string }[] = [];
  for (const g of [5, 6, 7, 8, 9]) LESSONS[g].forEach((l, i) => l.cards.forEach(c => { const s = hit(c.h.join(' ')) * 3 + hit(c.p.join(' ')) + hit(c.code ?? '') + (hit(l.voc.map(v => v[0] + ' ' + v[1].join(' ')).join(' ')) ? 1 : 0); if (s > 3) r.push({ s: s + (g === grade ? 4 : 0) - (g > grade ? 3 : 0), grade: g, week: i + 1, h: L(c.h), p: L(c.p), code: c.code }); }));
  return r.sort((a, b) => b.s - a.s).slice(0, 3);
}
