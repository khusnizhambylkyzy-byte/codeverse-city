import { t, R, o, g, c, d, x, s, p, m, steps, type Lesson } from './dsl';
const I = 'from turtle import *\n';
export const g5: Lesson[] = [
{ // 17 Algorithms and Intelligent Systems
  ask: t('Қала мэриясында екі көмекші бар: біреуі бағдаршамды ережемен қосады, екіншісі ауа райын деректерге қарап болжайды. Олардың айырмашылығы неде?', 'В мэрии два помощника: один включает светофор по правилу, другой предсказывает погоду по данным. В чём разница?', 'City Hall has two helpers: one switches traffic lights by a rule, the other predicts weather from data. How are they different?'),
  cards: [
    { h: t('Алгоритм', 'Алгоритм', 'Algorithm'), p: t('Алгоритм — алдын ала жазылған қадамдар тізбегі. Кіріс бірдей болса, нәтиже де әрқашан бірдей.', 'Алгоритм — заранее записанная последовательность шагов. При одинаковых входных данных результат всегда одинаков.', 'An algorithm is a set of steps written in advance. The same input always gives the same result.') },
    { h: t('Деректерді талдайтын жүйе', 'Система, анализирующая данные', 'A system that analyses data'), p: t('Мұндай жүйе көп мысалды қарап, заңдылық табады да, жауапты болжайды. Деректер өзгерсе, жауап та өзгеруі мүмкін.', 'Такая система изучает много примеров, находит закономерность и предполагает ответ. Изменятся данные — может измениться и ответ.', 'It studies many examples, finds a pattern and suggests an answer. If the data change, the answer may change too.') },
    { h: t('Қателесуі мүмкін бе?', 'Может ли ошибаться?', 'Can it be wrong?'), p: t('Алгоритм ереже қате жазылса ғана қателеседі. Деректерге сүйенген жүйе мысалдар аз немесе қате болса қателеседі, сондықтан жауабын тексереміз.', 'Алгоритм ошибается, только если неверно записано правило. Система на данных ошибается, если примеров мало или они неверны, поэтому ответ проверяем.', 'An algorithm is wrong only if its rule is wrong. A data system is wrong when examples are few or incorrect, so we check its answers.') },
  ],
  voc: [['algorithm', t('алгоритм', 'алгоритм', 'step-by-step instructions')], ['data', t('деректер', 'данные', 'facts a system uses')], ['prediction', t('болжам', 'предсказание', 'an answer guessed from data')]],
  algo: `in button
if button == "pressed"
  out "green"
else
  out "red"`,
  ex: `# RULE: the answer never changes for the same input
button = "pressed"
if button == "pressed":
    print("Rule says: green")
else:
    print("Rule says: red")

# DATA: the answer depends on the examples
days = ["sun", "sun", "rain", "sun"]
print("Data suggests:", max(days, key=days.count))
days = ["rain", "sun", "rain", "rain"]
print("New data suggests:", max(days, key=days.count))
`, runOnly: true,
  quiz: [
    m(t('Қайсысы — алдын ала берілген ережемен жұмыс істейтін алгоритм?', 'Что из этого — алгоритм с заранее заданным правилом?', 'Which one follows a predefined rule?'), t('Түймені басса, есік ашылады', 'Нажали кнопку — дверь открылась', 'Press the button and the door opens'), t('Қолданба ұнаған әндерге қарап ән ұсынады', 'Приложение советует песни по твоим любимым', 'An app suggests songs from your favourites'), t('Телефон бетті фотолардан таниды', 'Телефон узнаёт лицо по фотографиям', 'A phone recognises a face from photos')),
    m(t('Ауа райын болжайтын жүйеге жаңа деректер берілді. Не болуы мүмкін?', 'Система прогноза погоды получила новые данные. Что может произойти?', 'A weather system receives new data. What may happen?'), t('Болжам өзгереді', 'Прогноз изменится', 'The prediction changes'), t('Ештеңе өзгермейді', 'Ничего не изменится', 'Nothing can change'), t('Компьютер өшеді', 'Компьютер выключится', 'The computer turns off')),
    m(t('Алгоритмге бірдей кіріс екі рет берілді. Нәтиже қандай?', 'Алгоритму дважды дали одинаковые данные. Каким будет результат?', 'An algorithm gets the same input twice. The results are…'), t('Бірдей', 'Одинаковым', 'the same'), t('Әртүрлі', 'Разным', 'different'), t('Кездейсоқ', 'Случайным', 'random')),
  ],
  ms: [
    steps(t('Шамдарды қосатын роботтың қадамдарын ретімен қой.', 'Расставь по порядку шаги робота, который включает фонари.', 'Put the steps of the lamp robot in order.'), [t('Бастау', 'Начало', 'Start'), t('Жарық деңгейін өлшеу', 'Измерить освещённость', 'Measure the light level'), t('Қараңғы екенін тексеру', 'Проверить, темно ли', 'Check whether it is dark'), t('Қараңғы болса, шамды қосу', 'Если темно, включить фонарь', 'If it is dark, turn the lamp on'), t('Соңы', 'Конец', 'End')]),
    s(t('Қала жүйелерін екі топқа бөл.', 'Раздели системы города на две группы.', 'Sort the city systems into two groups.'), t('Ережемен жұмыс істейді', 'Работает по правилу', 'Follows a rule'), t('Деректерді талдайды', 'Анализирует данные', 'Analyses data'), [[t('Бағдаршам әр 30 секунд сайын ауысады', 'Светофор меняется каждые 30 секунд', 'A traffic light changes every 30 seconds'), 0], [t('Карта кептелісті болжайды', 'Карта предсказывает пробки', 'A map predicts traffic jams'), 1], [t('Калькулятор екі санды қосады', 'Калькулятор складывает два числа', 'A calculator adds two numbers'), 0], [t('Камера ит пен мысықты ажыратады', 'Камера отличает собаку от кошки', 'A camera tells a dog from a cat'), 1]]),
    s(t('Әр сөйлем кім туралы: алгоритм бе, әлде деректерге сүйенген жүйе ме?', 'О ком каждое утверждение: об алгоритме или о системе на данных?', 'Which one does each statement describe?'), t('Алгоритм', 'Алгоритм', 'Algorithm'), t('Деректерге сүйенген жүйе', 'Система на данных', 'Data-driven system'), [[t('Бірдей кіріс — әрқашан бірдей нәтиже', 'Одинаковый вход — всегда одинаковый результат', 'Same input, always the same result'), 0], [t('Мысалдар көбейсе, дәлірек болуы мүмкін', 'Чем больше примеров, тем точнее может быть', 'May get more accurate with more examples'), 1], [t('Жауабы — болжам', 'Её ответ — предположение', 'Its answer is a prediction'), 1], [t('Барлық қадамды адам алдын ала жазады', 'Все шаги заранее записал человек', 'A person wrote every step in advance'), 0], [t('Қате мысалдардан қате үйренеді', 'На неверных примерах учится ошибаться', 'Learns mistakes from wrong examples'), 1]]),
    s(t('Қала жүйелері қателесті. Себебін тап.', 'Системы города ошиблись. Найди причину.', 'City systems made mistakes. Find the cause.'), t('Ереже қате жазылған', 'Неверно записано правило', 'The rule is wrong'), t('Деректер нашар', 'Плохие данные', 'The data are poor'), [[t('Есік жабық кезде де «ашық» деп жазады', 'Табло пишет «открыто», когда закрыто', 'The sign says “open” when closed'), 0], [t('Жүйе тек жазғы суреттерді көрген, қысты танымайды', 'Система видела только летние фото и не узнаёт зиму', 'It saw only summer photos and cannot recognise winter'), 1], [t('Билет бағасы екі есе есептеледі', 'Цена билета считается дважды', 'The ticket price is counted twice'), 0], [t('Болжам үшін бір-ақ күннің дерегі алынған', 'Для прогноза взяли данные одного дня', 'The forecast used data from one day only'), 1]]),
    s(t('Қалаға кеңес бер: қай міндетке ереже жеткілікті, қайсысына деректер керек?', 'Дай совет городу: где хватит правила, а где нужны данные?', 'Advise the city: where is a rule enough and where are data needed?'), t('Ереже жеткілікті', 'Хватит правила', 'A rule is enough'), t('Деректер керек', 'Нужны данные', 'Data are needed'), [[t('Кітапхана сағат 18:00-де жабылады', 'Библиотека закрывается в 18:00', 'The library closes at 18:00'), 0], [t('Ертең саябаққа қанша адам келетінін бағалау', 'Оценить, сколько людей завтра придёт в парк', 'Estimate how many people visit the park tomorrow'), 1], [t('Оқушыға ұнайтын кітап ұсыну', 'Посоветовать ученику книгу по вкусу', 'Suggest a book a student will like'), 1], [t('Лифт 6 адамнан артық тасымайды', 'Лифт везёт не больше 6 человек', 'A lift carries at most 6 people'), 0], [t('Қолжазбаны тану', 'Распознать рукописный текст', 'Recognise handwriting'), 1]]),
  ],
},
{ // 18 Intro to turtle
  ask: t('Қалада жол жоқ. Тасбақа-робот сенің нұсқауыңмен алғашқы жолды сыза ала ма?', 'В городе нет дорог. Сможет ли робот-черепашка проложить первую по твоим командам?', 'The city has no roads. Can a turtle robot draw the first one from your commands?'),
  cards: [
    { h: t('Кітапхананы қосу', 'Подключаем библиотеку', 'Load the library'), p: t('Бірінші жол turtle командаларын қосады. Онсыз Python тасбақаны білмейді.', 'Первая строка подключает команды turtle. Без неё Python не знает черепашку.', 'The first line loads the turtle commands. Without it Python does not know the turtle.'), code: I + 'forward(100)' },
    { h: t('Сызықтық алгоритм', 'Линейный алгоритм', 'Linear algorithm'), p: t('Командалар жоғарыдан төменге қарай бірінен соң бірі орындалады.', 'Команды выполняются сверху вниз, одна за другой.', 'Commands run from top to bottom, one after another.'), code: I + 'forward(100)\nleft(90)\nforward(50)' },
    { h: t('Бағыт', 'Направление', 'Direction'), p: t('Тасбақа басында оңға қарап тұрады. left(90) солға, right(90) оңға бұрады.', 'Сначала черепашка смотрит вправо. left(90) поворачивает налево, right(90) — направо.', 'The turtle first faces right. left(90) turns it left, right(90) turns it right.'), code: I + 'right(90)\nforward(80)' },
  ],
  voc: [['import', t('қосу, импорттау', 'подключить', 'load a library')], ['forward', t('алға', 'вперёд', 'move ahead')], ['linear algorithm', t('сызықтық алгоритм', 'линейный алгоритм', 'steps in a row')]],
  algo: `do forward(100)
do left(90)
do forward(60)`,
  ex: I + 'forward(100)\nleft(90)\nforward(60)\n',
  quiz: [
    m(t('Тасбақаны 80 қадам алға жылжытатын команда қайсы?', 'Какая команда ведёт черепашку на 80 шагов вперёд?', 'Which command moves the turtle 80 steps ahead?'), 'forward(80)', 'left(80)', 'go 80', 'print(80)'),
    m(t('Командалар қандай ретпен орындалады?', 'В каком порядке выполняются команды?', 'In what order do the commands run?'), t('Жоғарыдан төменге', 'Сверху вниз', 'Top to bottom'), t('Төменнен жоғарыға', 'Снизу вверх', 'Bottom to top'), t('Кездейсоқ', 'Случайно', 'At random')),
    m(t('Басында тасбақа қайда қарап тұрады?', 'Куда черепашка смотрит в начале?', 'Which way does the turtle face at the start?'), t('Оңға', 'Вправо', 'Right'), t('Солға', 'Влево', 'Left'), t('Жоғары', 'Вверх', 'Up')),
  ],
  ms: [
    o(t('Жол сыз: 100 алға, солға 90° бұрыл, тағы 100 алға.', 'Нарисуй дорогу: 100 вперёд, поворот налево на 90°, ещё 100 вперёд.', 'Draw a road: 100 ahead, turn left 90°, 100 ahead again.'), I + 'forward(100)\nleft(90)\nforward(100)'),
    g(t('Бос орындарды толтыр: 120 қадам жол, оңға 90° бұрылыс, 60 қадам жол.', 'Заполни пропуски: дорога 120 шагов, поворот направо на 90°, дорога 60 шагов.', 'Fill the gaps: a road of 120 steps, a right turn of 90°, a road of 60 steps.'), 'from ⟦turtle⟧ import *\nforward(⟦120⟧)\n⟦right⟧(90)\nforward(60)'),
    c(t('Баспалдақ сыз: 40 алға, солға 90°, 40 алға, оңға 90°, 40 алға.', 'Нарисуй ступеньку: 40 вперёд, налево 90°, 40 вперёд, направо 90°, 40 вперёд.', 'Draw a step: 40 ahead, left 90°, 40 ahead, right 90°, 40 ahead.'), I + 'forward(40)\nleft(90)\nforward(40)\nright(90)\nforward(40)'),
    d(t('Робот 100×50 бұрышты жол сызуы керек еді: 100 алға, солға 90°, 50 алға. Екі қатені түзет.', 'Робот должен был начертить дорогу: 100 вперёд, налево 90°, 50 вперёд. Исправь две ошибки.', 'The robot should draw: 100 ahead, left 90°, 50 ahead. Fix two errors.'), I + 'forward(100)\nleft(90)\nforward(50)', [['forward(100)', 'foward(100)'], ['left(90)', 'left(45)']]),
    x(t('Өз аудандық жолыңды ойлап тап: кемінде 5 forward және 4 бұрылыс қолдан.', 'Придумай дорогу своего района: минимум 5 команд forward и 4 поворота.', 'Design a road for your district: at least 5 forward commands and 4 turns.'), I + 'forward(60)\nleft(90)\nforward(40)\nright(90)\nforward(60)\nleft(90)\nforward(40)\nleft(90)\nforward(120)', ['call:forward|call:fd*5', 'call:left|call:right*4']),
  ],
},
{ // 19 Movement
  ask: t('Үйдің қабырғаларын тік, бұрыштарын тең етіп салу үшін қандай командалар керек?', 'Какие команды нужны, чтобы стены дома были ровными, а углы прямыми?', 'Which commands make house walls straight and corners square?'),
  cards: [
    { h: t('Алға және артқа', 'Вперёд и назад', 'Forward and back'), p: t('forward(n) алға, back(n) артқа жүргізеді. Артқа жүргенде тасбақа бұрылмайды.', 'forward(n) ведёт вперёд, back(n) — назад. При движении назад черепашка не разворачивается.', 'forward(n) goes ahead, back(n) goes backwards without turning round.'), code: I + 'forward(100)\nback(150)' },
    { h: t('Бұрылу бұрышы', 'Угол поворота', 'Turning angle'), p: t('Толық айналым — 360°. Тең қабырғалы фигурада бұрылу бұрышы 360 : қабырға саны.', 'Полный оборот — 360°. В правильной фигуре угол поворота равен 360 : число сторон.', 'A full turn is 360°. For a regular shape, turn 360 ÷ number of sides.'), code: I + 'forward(100)\nleft(120)\nforward(100)\nleft(120)\nforward(100)' },
    { h: t('Жылдамдық', 'Скорость', 'Speed'), p: t('speed(1) — баяу, speed(10) — жылдам, speed(0) — анимациясыз.', 'speed(1) — медленно, speed(10) — быстро, speed(0) — без анимации.', 'speed(1) is slow, speed(10) is fast, speed(0) skips the animation.'), code: I + 'speed(1)\nforward(80)\nspeed(10)\nback(160)' },
  ],
  voc: [['angle', t('бұрыш', 'угол', 'how far to turn')], ['back', t('артқа', 'назад', 'move backwards')], ['speed', t('жылдамдық', 'скорость', 'how fast it moves')]],
  algo: `do speed(5)
do forward(80)
do left(120)
do forward(80)
do left(120)
do forward(80)`,
  ex: I + 'speed(5)\nforward(80)\nleft(120)\nforward(80)\nleft(120)\nforward(80)\n',
  quiz: [
    m(t('Шаршы сызғанда әр бұрышта неше градусқа бұрылады?', 'На сколько градусов поворачивать в углах квадрата?', 'How many degrees do you turn at each corner of a square?'), '90', '45', '120', '360'),
    m(t('forward(100), back(30) орындалды. Тасбақа бастапқы нүктеден қанша қашықта?', 'Выполнены forward(100), back(30). На каком расстоянии от начала черепашка?', 'After forward(100), back(30), how far is the turtle from the start?'), '70', '130', '30', '100'),
    m(t('Ең баяу қозғалыс қайсы?', 'Где движение самое медленное?', 'Which is the slowest?'), 'speed(1)', 'speed(10)', 'speed(0)', 'speed(6)'),
  ],
  ms: [
    o(t('Қабырғасы 80 болатын шаршы үй сыз.', 'Нарисуй квадратный дом со стороной 80.', 'Draw a square house with side 80.'), I + 'forward(80)\nleft(90)\nforward(80)\nleft(90)\nforward(80)\nleft(90)\nforward(80)'),
    g(t('Тіктөртбұрыш үй: ені 120, биіктігі 60.', 'Прямоугольный дом: ширина 120, высота 60.', 'A rectangular house: 120 wide, 60 high.'), I + 'forward(120)\nleft(90)\nforward(⟦60⟧)\nleft(⟦90⟧)\nforward(⟦120⟧)\nleft(90)\nforward(60)'),
    c(t('Қабырғасы 100 болатын тең қабырғалы үшбұрыш шатыр сыз. Жылдамдықты 8 қыл.', 'Нарисуй крышу — равносторонний треугольник со стороной 100. Поставь скорость 8.', 'Draw a roof: an equilateral triangle with side 100. Set speed to 8.'), I + 'speed(8)\nforward(100)\nleft(120)\nforward(100)\nleft(120)\nforward(100)', { req: ['call:speed'] }),
    d(t('Шаршы (қабырғасы 100) жабылмай қалды. Қателерді тап.', 'Квадрат со стороной 100 не замыкается. Найди ошибки.', 'The square with side 100 does not close. Find the errors.'), I + 'forward(100)\nleft(90)\nforward(100)\nleft(90)\nforward(100)\nleft(90)\nforward(100)', [['forward(100)\nleft(90)\nforward(100)\nleft(90)', 'forward(100)\nleft(90)\nforward(10)\nleft(80)']]),
    x(t('Шатыры бар үй сыз: шаршы мен үшбұрышты біріктір. Кемінде 6 forward және speed қолдан.', 'Нарисуй дом с крышей: соедини квадрат и треугольник. Минимум 6 forward и speed.', 'Draw a house with a roof: join a square and a triangle. Use at least 6 forward and speed.'), I + 'speed(6)\nforward(80)\nleft(90)\nforward(80)\nleft(90)\nforward(80)\nleft(90)\nforward(80)\nback(80)\nright(150)\nforward(80)\nright(120)\nforward(80)', ['call:forward|call:fd*6', 'call:speed', 'call:left|call:right*4']),
  ],
},
{ // 20 Position
  ask: t('Екі үйдің арасында жол сызылмауы керек. Тасбақа із қалдырмай қалай көшеді?', 'Между двумя домами не должно быть линии. Как черепашке перейти, не оставив следа?', 'There must be no line between two houses. How can the turtle move without a trace?'),
  cards: [
    { h: t('Қаламды көтеру', 'Поднять перо', 'Lift the pen'), p: t('penup() — із қалмайды, pendown() — қайтадан сызады.', 'penup() — след не остаётся, pendown() — снова рисуем.', 'penup() leaves no trace, pendown() draws again.'), code: I + 'forward(50)\npenup()\nforward(40)\npendown()\nforward(50)' },
    { h: t('Координаталар', 'Координаты', 'Coordinates'), p: t('goto(x, y) нүктеге апарады. Ортасы (0, 0); x оңға, y жоғары өседі.', 'goto(x, y) ведёт в точку. Центр (0, 0); x растёт вправо, y — вверх.', 'goto(x, y) goes to a point. The centre is (0, 0); x grows right, y grows up.'), code: I + 'goto(100, 0)\ngoto(100, 80)\ngoto(0, 0)' },
    { h: t('Үйге қайту', 'Домой', 'Go home'), p: t('home() тасбақаны (0, 0) нүктесіне қайтарып, оңға қаратады.', 'home() возвращает черепашку в (0, 0) и поворачивает вправо.', 'home() returns the turtle to (0, 0), facing right.'), code: I + 'goto(-80, 60)\nhome()' },
  ],
  voc: [['penup', t('қаламды көтеру', 'поднять перо', 'stop drawing')], ['goto', t('нүктеге өту', 'перейти в точку', 'go to coordinates')], ['position', t('орны', 'позиция', 'where the turtle is')]],
  algo: `do penup()
do goto(-100, 0)
do pendown()
do goto(100, 0)`,
  ex: I + 'penup()\ngoto(-100, 0)\npendown()\ngoto(100, 0)\n',
  quiz: [
    m(t('goto(50, 100) тасбақаны қайда апарады?', 'Куда приведёт goto(50, 100)?', 'Where does goto(50, 100) take the turtle?'), t('Ортадан 50 оңға, 100 жоғары', 'На 50 вправо и 100 вверх от центра', '50 right and 100 up from the centre'), t('Ортадан 100 оңға, 50 жоғары', 'На 100 вправо и 50 вверх от центра', '100 right and 50 up from the centre'), t('50 рет алға', '50 раз вперёд', '50 times ahead')),
    m(t('Қай командадан кейін сызық сызылмайды?', 'После какой команды линия не рисуется?', 'After which command is no line drawn?'), 'penup()', 'pendown()', 'home()', 'speed(0)'),
    m(t('(0, 0) нүктесіне қайтаратын команда?', 'Какая команда возвращает в (0, 0)?', 'Which command returns to (0, 0)?'), 'home()', 'back()', 'penup()', 'left(0)'),
  ],
  ms: [
    o(t('Екі параллель жол сыз: біріншісі (0,0)-ден 100, екіншісі (0,50)-ден 100.', 'Нарисуй две параллельные дороги по 100: от (0,0) и от (0,50).', 'Draw two parallel roads of 100: from (0,0) and from (0,50).'), I + 'forward(100)\npenup()\ngoto(0, 50)\npendown()\nforward(100)'),
    g(t('Үзік жол белгісі: 40 сызық, 30 бос орын, 40 сызық.', 'Пунктир: линия 40, пропуск 30, линия 40.', 'A dashed line: 40 drawn, 30 empty, 40 drawn.'), I + 'forward(40)\n⟦penup⟧()\nforward(30)\n⟦pendown⟧()\nforward(⟦40⟧)'),
    c(t('goto арқылы (0,0), (120,0), (120,60), (0,60) төбелері бар үйді сыз да, басына қайт.', 'С помощью goto нарисуй дом с вершинами (0,0), (120,0), (120,60), (0,60) и вернись в начало.', 'Use goto to draw a house with corners (0,0), (120,0), (120,60), (0,60) and return to the start.'), I + 'goto(120, 0)\ngoto(120, 60)\ngoto(0, 60)\ngoto(0, 0)', { req: ['call:goto|call:home*4'] }),
    d(t('Екі үй бөлек тұруы керек: 50-ден сызық, 60 бос орын, 50 сызық. Артық із қалмасын.', 'Два участка должны быть отдельно: линия 50, пропуск 60, линия 50. Убери лишний след.', 'Two plots must be separate: line 50, gap 60, line 50. Remove the extra trace.'), I + 'forward(50)\npenup()\nforward(60)\npendown()\nforward(50)', [['penup()\nforward(60)\npendown()', 'pendown()\nforward(60)\npenup()']]),
    x(t('Әр жерде орналасқан кемінде 3 бөлек нысан сыз. penup, pendown және goto қолдан.', 'Нарисуй минимум 3 отдельных объекта в разных местах. Используй penup, pendown и goto.', 'Draw at least 3 separate objects in different places. Use penup, pendown and goto.'), I + 'goto(40, 0)\npenup()\ngoto(-60, 50)\npendown()\nforward(40)\npenup()\ngoto(60, -50)\npendown()\ncircle(20)', ['call:penup|call:up|call:pu*2', 'call:pendown|call:down|call:pd*2', 'call:goto*2']),
  ],
},
{ // 21 Colour, thickness
  ask: t('Электр желілерін ажырату керек: қызыл — қуатты, көк — қарапайым. Сызықты қалай безендіреміз?', 'Нужно различать линии электросети: красная — мощная, синяя — обычная. Как оформить линии?', 'Power lines must look different: red is high power, blue is normal. How do we style lines?'),
  cards: [
    { h: t('Қалам түсі', 'Цвет пера', 'Pen colour'), p: t('pencolor("red") сызық түсін өзгертеді. Түс атауы тырнақшада жазылады.', 'pencolor("red") меняет цвет линии. Название цвета пишется в кавычках.', 'pencolor("red") changes the line colour. The colour name goes in quotes.'), code: I + 'pencolor("red")\nforward(100)\npencolor("blue")\nleft(90)\nforward(100)' },
    { h: t('Қалыңдық', 'Толщина', 'Thickness'), p: t('pensize(5) сызықты 5 нүкте қалың етеді.', 'pensize(5) делает линию толщиной 5 точек.', 'pensize(5) makes the line 5 points thick.'), code: I + 'pensize(1)\nforward(60)\npensize(10)\nforward(60)' },
    { h: t('Тасбақа пішіні', 'Форма черепашки', 'Turtle shape'), p: t('shape("turtle") курсор пішінін өзгертеді: "circle", "square", "triangle", "arrow".', 'shape("turtle") меняет вид курсора: "circle", "square", "triangle", "arrow".', 'shape("turtle") changes the cursor: "circle", "square", "triangle", "arrow".'), code: I + 'shape("turtle")\nforward(60)' },
  ],
  voc: [['parameter', t('параметр', 'параметр', 'a value in brackets')], ['pencolor', t('қалам түсі', 'цвет пера', 'line colour')], ['pensize', t('қалам қалыңдығы', 'толщина пера', 'line thickness')]],
  algo: `do pensize(6)
do pencolor("red")
do forward(100)
do pencolor("blue")
do forward(100)`,
  ex: I + 'pensize(6)\npencolor("red")\nforward(100)\npencolor("blue")\nforward(100)\n',
  quiz: [
    m(t('Қайсысы дұрыс жазылған?', 'Что записано правильно?', 'Which is written correctly?'), 'pencolor("green")', 'pencolor(green)', 'pencolor "green"', 'color green'),
    m(t('pensize(8) нені өзгертеді?', 'Что меняет pensize(8)?', 'What does pensize(8) change?'), t('Сызық қалыңдығын', 'Толщину линии', 'Line thickness'), t('Сызық ұзындығын', 'Длину линии', 'Line length'), t('Жылдамдықты', 'Скорость', 'Speed')),
    m(t('Параметр дегеніміз не?', 'Что такое параметр?', 'What is a parameter?'), t('Команданың жақшасындағы мән', 'Значение в скобках команды', 'A value in the brackets of a command'), t('Бағдарлама атауы', 'Название программы', 'The name of the program'), t('Қате түрі', 'Вид ошибки', 'A kind of error')),
  ],
  ms: [
    o(t('Қалыңдығы 5, жасыл түсті, ұзындығы 100 желі сыз.', 'Нарисуй зелёную линию толщиной 5 и длиной 100.', 'Draw a green line, thickness 5, length 100.'), I + 'pensize(5)\npencolor("green")\nforward(100)'),
    g(t('Алдымен қызыл 60, содан соң көк 60 желі сыз. Қалыңдығы 4.', 'Сначала красная линия 60, затем синяя 60. Толщина 4.', 'First a red line of 60, then a blue line of 60. Thickness 4.'), I + '⟦pensize⟧(4)\npencolor("⟦red⟧")\nforward(60)\n⟦pencolor⟧("blue")\nforward(60)'),
    c(t('Қабырғасы 80 шаршы сыз: тік қабырғалары қызыл, көлденеңі көк, қалыңдығы 5.', 'Нарисуй квадрат со стороной 80: горизонтальные стороны синие, вертикальные красные, толщина 5.', 'Draw a square with side 80: horizontal sides blue, vertical sides red, thickness 5.'), I + 'pensize(5)\npencolor("blue")\nforward(80)\nleft(90)\npencolor("red")\nforward(80)\nleft(90)\npencolor("blue")\nforward(80)\nleft(90)\npencolor("red")\nforward(80)'),
    d(t('Алтын түсті (gold), қалыңдығы 8, ұзындығы 120 желі шығуы керек. Қателерді түзет.', 'Должна получиться линия цвета gold, толщина 8, длина 120. Исправь ошибки.', 'It should be a gold line, thickness 8, length 120. Fix the errors.'), I + 'pensize(8)\npencolor("gold")\nforward(120)', [['pensize(8)\npencolor("gold")\nforward(120)', 'pencolor(gold)\nforward(120)\npensize(8)']]),
    x(t('Кемінде 3 түрлі түс пен 2 түрлі қалыңдық қолданып, энергия стансасының эмблемасын сыз.', 'Нарисуй эмблему энергостанции: минимум 3 цвета и 2 разные толщины.', 'Draw a power-station emblem with at least 3 colours and 2 thicknesses.'), I + 'pensize(3)\npencolor("red")\nforward(60)\nleft(120)\npensize(8)\npencolor("orange")\nforward(60)\nleft(120)\npencolor("gold")\nforward(60)', ['call:pencolor|call:color*3', 'call:pensize|call:width*2']),
  ],
},
{ // 22 Fill
  ask: t('Саябақ әлі бос: гүлдер мен тоған керек. Фигураның ішін қалай бояймыз?', 'Парк пока пуст: нужны цветы и пруд. Как закрасить фигуру внутри?', 'The park is empty: it needs flowers and a pond. How do we fill a shape with colour?'),
  cards: [
    { h: t('Бояу', 'Заливка', 'Fill'), p: t('begin_fill() мен end_fill() арасында сызылған фигура боялады.', 'Фигура, нарисованная между begin_fill() и end_fill(), закрашивается.', 'The shape drawn between begin_fill() and end_fill() is filled.'), code: I + 'fillcolor("skyblue")\nbegin_fill()\ncircle(50)\nend_fill()' },
    { h: t('Шеңбер мен нүкте', 'Круг и точка', 'Circle and dot'), p: t('circle(50) радиусы 50 шеңбер сызады. dot(20, "red") диаметрі 20 қызыл нүкте қояды.', 'circle(50) рисует окружность радиусом 50. dot(20, "red") ставит красную точку диаметром 20.', 'circle(50) draws a circle of radius 50. dot(20, "red") puts a red dot of diameter 20.'), code: I + 'circle(50)\ndot(20, "red")' },
    { h: t('Екі түс бірден', 'Два цвета сразу', 'Two colours at once'), p: t('color("green", "yellow") — сызық жасыл, ішкі түс сары.', 'color("green", "yellow") — линия зелёная, заливка жёлтая.', 'color("green", "yellow") sets a green line and a yellow fill.'), code: I + 'color("green", "yellow")\nbegin_fill()\ncircle(40)\nend_fill()' },
  ],
  voc: [['fill', t('бояу', 'заливка', 'colour inside')], ['circle', t('шеңбер', 'окружность', 'round shape')], ['radius', t('радиус', 'радиус', 'centre to edge')]],
  algo: `do color("green", "yellow")
do begin_fill()
do circle(40)
do end_fill()`,
  ex: I + 'color("green", "yellow")\nbegin_fill()\ncircle(40)\nend_fill()\n',
  quiz: [
    m(t('Бояуды бастайтын команда?', 'Какая команда начинает заливку?', 'Which command starts filling?'), 'begin_fill()', 'end_fill()', 'fillcolor("red")', 'pendown()'),
    m(t('color("black", "pink") нені білдіреді?', 'Что означает color("black", "pink")?', 'What does color("black", "pink") mean?'), t('Қара сызық, қызғылт бояу', 'Чёрная линия, розовая заливка', 'Black line, pink fill'), t('Қызғылт сызық, қара бояу', 'Розовая линия, чёрная заливка', 'Pink line, black fill'), t('Екі тасбақа', 'Две черепашки', 'Two turtles')),
    m(t('circle(30) шеңберінің диаметрі қандай?', 'Каков диаметр окружности circle(30)?', 'What is the diameter of circle(30)?'), '60', '30', '15', '90'),
  ],
  ms: [
    o(t('Радиусы 50, көк түске боялған тоған сыз.', 'Нарисуй пруд радиусом 50, закрашенный цветом blue.', 'Draw a pond of radius 50 filled with blue.'), I + 'fillcolor("blue")\nbegin_fill()\ncircle(50)\nend_fill()'),
    g(t('Жасылға (green) боялған 80×80 шаршы алаң сыз.', 'Нарисуй квадратную площадку 80×80 с заливкой green.', 'Draw an 80×80 square lawn filled with green.'), I + 'fillcolor("⟦green⟧")\n⟦begin_fill⟧()\nforward(80)\nleft(90)\nforward(80)\nleft(90)\nforward(80)\nleft(90)\nforward(80)\n⟦end_fill⟧()'),
    c(t('Күн сыз: радиусы 40 шеңбер, сызығы orange, бояуы yellow, қалыңдығы 4.', 'Нарисуй солнце: окружность радиусом 40, линия orange, заливка yellow, толщина 4.', 'Draw a sun: circle of radius 40, orange line, yellow fill, thickness 4.'), I + 'pensize(4)\ncolor("orange", "yellow")\nbegin_fill()\ncircle(40)\nend_fill()'),
    d(t('Қабырғасы 90 үшбұрыш шырша green түске толық боялуы керек, бірақ боялмай тұр.', 'Ёлка-треугольник со стороной 90 должна залиться цветом green, но не заливается.', 'The triangle tree with side 90 should be filled green, but it is not.'), I + 'fillcolor("green")\nbegin_fill()\nforward(90)\nleft(120)\nforward(90)\nleft(120)\nforward(90)\nend_fill()', [['begin_fill()\n', ''], ['forward(90)\nend_fill()', 'forward(90)\nbegin_fill()\nend_fill()'], ['"green"', '"red"']]),
    x(t('Саябақ сыз: кемінде 3 боялған фигура және 2 нүкте (dot). penup қолдан.', 'Нарисуй парк: минимум 3 закрашенные фигуры и 2 точки (dot). Используй penup.', 'Draw a park: at least 3 filled shapes and 2 dots. Use penup.'), I + 'color("green")\nbegin_fill()\ncircle(30)\nend_fill()\npenup()\ngoto(80, 0)\npendown()\nbegin_fill()\ncircle(20)\nend_fill()\npenup()\ngoto(-80, 0)\npendown()\nbegin_fill()\ncircle(25)\nend_fill()\ndot(10, "red")\npenup()\ngoto(0, -40)\ndot(14, "gold")', ['call:begin_fill*3', 'call:end_fill*3', 'call:dot*2', 'call:penup|call:up']),
  ],
},
{ // 23 for loop
  ask: t('Робот бір бөлшекті 4 рет бірдей сызады. Команданы 4 рет жазбауға бола ма?', 'Робот чертит одну и ту же деталь 4 раза. Можно ли не писать команды четыре раза?', 'A robot draws the same part 4 times. Can we avoid writing the commands four times?'),
  cards: [
    { h: t('for циклі', 'Цикл for', 'The for loop'), p: t('for i in range(4): төмендегі шегінген жолдарды 4 рет қайталайды.', 'for i in range(4): повторяет строки с отступом 4 раза.', 'for i in range(4): repeats the indented lines 4 times.'), code: I + 'for i in range(4):\n    forward(80)\n    left(90)' },
    { h: t('Шегініс маңызды', 'Отступ важен', 'Indentation matters'), p: t('Шегінген жолдар ғана қайталанады. Шегініссіз жол циклден кейін бір рет орындалады.', 'Повторяются только строки с отступом. Строка без отступа выполнится один раз после цикла.', 'Only indented lines repeat. A line without indentation runs once after the loop.'), code: I + 'for i in range(3):\n    forward(60)\n    left(120)\ndot(20, "red")' },
    { h: t('Бұрыш формуласы', 'Формула угла', 'Angle formula'), p: t('n бұрышты дұрыс фигура үшін n рет қайтала да, 360 / n градусқа бұрыл.', 'Для правильного n-угольника повтори n раз с поворотом 360 / n.', 'For a regular n-sided shape repeat n times and turn 360 / n.'), code: I + 'for i in range(6):\n    forward(50)\n    left(360 / 6)' },
  ],
  voc: [['loop', t('цикл', 'цикл', 'repeated steps')], ['range(4)', t('4 рет қайталау', 'повторить 4 раза', 'repeat 4 times')], ['indent', t('шегініс', 'отступ', 'spaces before a line')]],
  algo: `loop i in range(4)
  do forward(80)
  do left(90)`,
  ex: I + 'for i in range(4):\n    forward(80)\n    left(90)\n',
  quiz: [
    m(t('for i in range(5): цикл денесі неше рет орындалады?', 'Сколько раз выполнится тело цикла for i in range(5):?', 'How many times does the body of for i in range(5): run?'), '5', '4', '6', '1'),
    m(t('Бесбұрыш үшін бұрылу бұрышы?', 'Угол поворота для пятиугольника?', 'What is the turning angle for a pentagon?'), '72', '60', '90', '108'),
    p('for i in range(3):\n    print("go")\nprint("stop")', 'go\ngo\ngo\nstop', 'go\nstop\ngo\nstop\ngo\nstop', 'go\nstop', 'go\ngo\nstop'),
  ],
  ms: [
    o(t('Үлгі бойынша: цикл арқылы қабырғасы 100 шаршы сыз.', 'По образцу: нарисуй циклом квадрат со стороной 100.', 'Following the example: draw a square with side 100 using a loop.'), I + 'for i in range(4):\n    forward(100)\n    left(90)'),
    g(t('Үлгіні өзгерт: қабырғасы 90 үшбұрыш бөлшек сыз.', 'Измени образец: нарисуй деталь-треугольник со стороной 90.', 'Change the example: draw a triangular part with side 90.'), I + 'for i in range(⟦3⟧):\n    forward(⟦90⟧)\n    left(⟦120⟧)'),
    c(t('Үлгідегідей for қолданып, қабырғасы 60 алтыбұрыш гайка сыз.', 'По образцу с for нарисуй гайку — шестиугольник со стороной 60.', 'Using for as in the example, draw a nut: a hexagon with side 60.'), I + 'for i in range(6):\n    forward(60)\n    left(60)', { req: ['for'] }),
    d(t('Қабырғасы 70 сегізбұрыш шығуы керек. Цикл мен бұрышты түзет.', 'Должен получиться восьмиугольник со стороной 70. Исправь цикл и угол.', 'It should be an octagon with side 70. Fix the loop and the angle.'), I + 'for i in range(8):\n    forward(70)\n    left(45)', [['range(8):', 'range(6)'], ['    left(45)', '    left(80)']]),
    x(t('Кемінде 2 for циклін қолданып, өз тісті дөңгелегіңді немесе бөлшегіңді сыз.', 'Используя минимум 2 цикла for, нарисуй свою шестерёнку или деталь.', 'Use at least 2 for loops to draw your own gear or machine part.'), I + 'for i in range(12):\n    forward(30)\n    left(30)\npencolor("red")\nfor i in range(4):\n    forward(40)\n    left(90)', ['for*2', 'call:forward|call:fd|call:circle|call:dot*2']),
  ],
},
{ // 24 for patterns
  ask: t('Зерттеу орталығының қабырғасына өрнек керек. Бір фигурадан қалай өрнек шығады?', 'Стене исследовательского центра нужен узор. Как из одной фигуры получить узор?', 'The Research Center wall needs a pattern. How does one shape become a pattern?'),
  cards: [
    { h: t('Қайталанатын мотив', 'Повторяющийся мотив', 'Repeating motif'), p: t('Фигура сызып, аздап бұрылып, тағы қайталасақ — гүл шығады.', 'Рисуем фигуру, немного поворачиваемся и повторяем — получается цветок.', 'Draw a shape, turn a little and repeat: you get a flower.'), code: I + 'for i in range(6):\n    circle(40)\n    left(60)' },
    { h: t('Сызықты өрнек', 'Узор в ряд', 'Pattern in a row'), p: t('Әр қадамда фигура салып, жылжысақ — қатар шығады.', 'На каждом шаге рисуем фигуру и сдвигаемся — получается ряд.', 'Draw a shape and shift at each step: you get a row.'), code: I + 'penup()\nfor i in range(5):\n    dot(20, "purple")\n    forward(40)' },
    { h: t('i айнымалысы', 'Переменная i', 'The variable i'), p: t('i 0, 1, 2… мәндерін қабылдайды. Оны ұзындықта қолдансақ, фигура өседі.', 'i принимает значения 0, 1, 2… Если использовать его в длине, фигура растёт.', 'i takes the values 0, 1, 2… Use it in a length and the shape grows.'), code: I + 'for i in range(20):\n    forward(i * 5)\n    left(90)' },
  ],
  voc: [['pattern', t('өрнек', 'узор', 'repeated design')], ['motif', t('мотив', 'мотив', 'one repeated part')], ['i', t('цикл айнымалысы', 'переменная цикла', 'loop counter')]],
  algo: `do penup()
loop i in range(5)
  do dot(20, "purple")
  do forward(40)`,
  ex: I + 'penup()\nfor i in range(5):\n    dot(20, "purple")\n    forward(40)\n',
  quiz: [
    p('for i in range(3):\n    print(i)', '0\n1\n2', '1\n2\n3', '0\n1\n2\n3', '3\n3\n3'),
    m(t('Гүлде 8 шеңбер болса, әр жолы неше градусқа бұрыламыз?', 'В цветке 8 кругов. На сколько градусов поворачиваться каждый раз?', 'A flower has 8 circles. How many degrees do we turn each time?'), '45', '60', '80', '8'),
    p('for i in range(4):\n    print(i * 10)', '0\n10\n20\n30', '10\n20\n30\n40', '0\n10\n20\n30\n40', '10\n10\n10\n10'),
  ],
  ms: [
    o(t('Үлгі бойынша 6 жапырақты гүл сыз (радиусы 40).', 'По образцу нарисуй цветок из 6 лепестков (радиус 40).', 'Following the example, draw a 6-petal flower (radius 40).'), I + 'for i in range(6):\n    circle(40)\n    left(60)'),
    g(t('5 көк (blue) шам қатары: диаметрі 16, арасы 50.', 'Ряд из 5 фонарей blue: диаметр 16, шаг 50.', 'A row of 5 blue lamps: diameter 16, spacing 50.'), I + 'penup()\nfor i in range(⟦5⟧):\n    dot(16, "blue")\n    ⟦forward⟧(⟦50⟧)'),
    c(t('Үлгіні өзгертіп, 10 шеңберден (радиусы 30) өрнек сыз. Бұрышты өзің есепте.', 'Измени образец: узор из 10 окружностей радиусом 30. Угол посчитай сам.', 'Change the example: a pattern of 10 circles of radius 30. Work out the angle.'), I + 'for i in range(10):\n    circle(30)\n    left(36)', { req: ['for'] }),
    d(t('8 шаршыдан (қабырғасы 50) дөңгелек өрнек шығуы керек, әр шаршыдан кейін 45° бұрылу.', 'Нужен узор из 8 квадратов со стороной 50 с поворотом 45° после каждого.', 'The pattern needs 8 squares of side 50 with a 45° turn after each.'), I + 'for i in range(8):\n    for k in range(4):\n        forward(50)\n        left(90)\n    left(45)', [['range(4)', 'range(3)'], ['    left(45)', '    left(30)']]),
    x(t('Өз өрнегіңді жаса: кемінде бір for циклі, 2 түс және бояу немесе нүктелер.', 'Создай свой узор: минимум один цикл for, 2 цвета и заливка или точки.', 'Create your own pattern: at least one for loop, 2 colours, and fills or dots.'), I + 'pencolor("purple")\nfor i in range(12):\n    circle(40)\n    left(30)\npencolor("teal")\nfor i in range(8):\n    dot(8)\n    left(45)', ['for', 'call:pencolor|call:color|call:fillcolor*2', 'call:dot|call:begin_fill']),
  ],
},
{ // 25 if (SA)
  ask: t('Инновация мұнарасының терезелері кезектесіп жануы керек. Бағдарлама түсті қалай таңдайды?', 'Окна Башни инноваций должны гореть через одно. Как программа выберет цвет?', 'Innovation Tower windows must alternate colours. How does a program choose?'),
  cards: [
    { h: t('if шарты', 'Условие if', 'The if condition'), p: t('Шарт ақиқат болса ғана шегінген жолдар орындалады.', 'Строки с отступом выполняются, только если условие истинно.', 'The indented lines run only if the condition is true.'), code: I + 'size = 100\nif size > 50:\n    pencolor("red")\nforward(size)' },
    { h: t('Салыстыру белгілері', 'Знаки сравнения', 'Comparison signs'), p: t('> үлкен, < кіші, == тең. Тексеру үшін екі тең белгісі жазылады.', '> больше, < меньше, == равно. Для проверки пишем два знака равно.', '> greater, < less, == equal. Use two equals signs to compare.'), code: 'n = 5\nif n == 5:\n    print("five")' },
    { h: t('Цикл ішіндегі if', 'if внутри цикла', 'if inside a loop'), p: t('Әр қайталауда шарт қайта тексеріледі.', 'На каждом повторе условие проверяется заново.', 'The condition is checked again on every repeat.'), code: I + 'penup()\nfor i in range(6):\n    pencolor("gold")\n    if i > 2:\n        pencolor("navy")\n    dot(24)\n    forward(40)' },
  ],
  voc: [['if', t('егер', 'если', 'only when true')], ['condition', t('шарт', 'условие', 'true or false check')], ['==', t('тең бе?', 'равно?', 'is it equal?')]],
  algo: `do size = 100
if size > 50
  do pencolor("red")
do forward(size)`,
  ex: I + 'size = 100\nif size > 50:\n    pencolor("red")\nforward(size)\n',
  quiz: [
    p('n = 7\nif n > 10:\n    print("big")\nprint("end")', 'end', 'big\nend', 'big', '7'),
    m(t('Теңдікті тексеретін белгі қайсы?', 'Какой знак проверяет равенство?', 'Which sign checks equality?'), '==', '=', '>', '!'),
    p('n = 3\nif n < 5:\n    print("small")\nprint("end")', 'small\nend', 'end', 'small', 'end\nsmall'),
  ],
  ms: [
    o(t('Үлгі бойынша: size 80, 50-ден үлкен болса қалам green. Содан соң size қадам жүр.', 'По образцу: size равен 80; если он больше 50, перо green. Затем пройди size шагов.', 'Following the example: size is 80; if it is over 50, the pen is green. Then go size steps.'), I + 'size = 80\nif size > 50:\n    pencolor("green")\nforward(size)'),
    g(t('floors 9-ға тең. floors 5-тен үлкен болса, қалыңдық 10 болсын. Содан соң 100 сыз.', 'floors равно 9. Если floors больше 5, толщина 10. Затем линия 100.', 'floors is 9. If floors is over 5, thickness is 10. Then draw 100.'), I + 'floors = 9\n⟦if⟧ floors ⟦>⟧ 5⟦:⟧\n    pensize(10)\nforward(100)'),
    c(t('Үлгідегідей: 6 терезе (dot 20, арасы 30, penup). Басында түс gold, i 2-ден үлкен болса navy.', 'По образцу: 6 окон (dot 20, шаг 30, penup). Цвет gold, а если i больше 2 — navy.', 'As in the example: 6 windows (dot 20, spacing 30, penup). Colour gold, but navy if i is over 2.'), I + 'penup()\nfor i in range(6):\n    pencolor("gold")\n    if i > 2:\n        pencolor("navy")\n    dot(20)\n    forward(30)', { req: ['if', 'for'] }),
    d(t('count 5-ке тең болғанда, қызыл (red) түспен 60 сызу керек. Екі қатені түзет.', 'Если count равно 5, линия 60 должна быть red. Исправь две ошибки.', 'When count equals 5, the line of 60 must be red. Fix two errors.'), I + 'count = 5\nif count == 5:\n    pencolor("red")\nforward(60)', [['if count == 5:', 'if count = 5:'], ['    pencolor("red")', 'pencolor("red")']]),
    x(t('Цикл мен if қолданып, терезелері екі түсті мұнара сыз. Кемінде 6 терезе.', 'С циклом и if нарисуй башню с окнами двух цветов. Минимум 6 окон.', 'Use a loop and if to draw a tower with windows in two colours. At least 6 windows.'), I + 'penup()\nsetheading(90)\nfor i in range(8):\n    pencolor("gold")\n    if i % 2 == 0:\n        pencolor("skyblue")\n    dot(22)\n    forward(28)', ['for', 'if', 'call:pencolor|call:color|call:fillcolor*2', 'call:dot|call:begin_fill|call:stamp']),
  ],
},
{ // 26 if
  ask: t('Болашақ қала өзі шешім қабылдайды: күндіз күн, түнде ай шығады. Бұны қалай жазамыз?', 'Город будущего решает сам: днём солнце, ночью луна. Как это записать?', 'The Future City decides for itself: sun by day, moon by night. How do we write it?'),
  cards: [
    { h: t('Шарт нәтижені өзгертеді', 'Условие меняет результат', 'A condition changes the result'), p: t('hour мәнін өзгертсең, сурет те өзгереді.', 'Измени значение hour — изменится и рисунок.', 'Change the value of hour and the picture changes too.'), code: I + 'hour = 22\nbgcolor("skyblue")\nif hour > 20:\n    bgcolor("navy")\ndot(60, "gold")' },
    { h: t('Бірнеше if', 'Несколько if', 'Several ifs'), p: t('Әр if бөлек тексеріледі: олардың бірнешеуі де орындалуы мүмкін.', 'Каждый if проверяется отдельно: могут выполниться и несколько.', 'Each if is checked separately, so more than one may run.'), code: 'n = 12\nif n > 5:\n    print("more than 5")\nif n > 10:\n    print("more than 10")' },
    { h: t('Жоба жинау', 'Собираем проект', 'Build the project'), p: t('Фон, жол, үйлер, өрнек, шарт — осының бәрі сенің «Шығармашыл қалаңа» кіреді.', 'Фон, дороги, дома, узоры и условие — всё это войдёт в твой «Креативный город».', 'Background, roads, houses, patterns and a condition all go into your Creative City.') },
  ],
  voc: [['decision', t('шешім', 'решение', 'choosing what to do')], ['bgcolor', t('фон түсі', 'цвет фона', 'background colour')], ['true / false', t('ақиқат / жалған', 'истина / ложь', 'yes / no result')]],
  algo: `do hour = 22
do bgcolor("skyblue")
if hour > 20
  do bgcolor("navy")
do dot(60, "gold")`,
  ex: I + 'hour = 22\nbgcolor("skyblue")\nif hour > 20:\n    bgcolor("navy")\ndot(60, "gold")\n',
  quiz: [
    p('n = 12\nif n > 5:\n    print("A")\nif n > 10:\n    print("B")', 'A\nB', 'A', 'B', 'B\nA'),
    p('hour = 9\nif hour > 20:\n    print("night")\nif hour < 20:\n    print("day")', 'day', 'night', 'night\nday', '9'),
    m(t('Шарт жалған болса, if ішіндегі жолдар…', 'Если условие ложно, строки внутри if…', 'If the condition is false, the lines inside if…'), t('орындалмайды', 'не выполняются', 'do not run'), t('екі рет орындалады', 'выполняются дважды', 'run twice'), t('қате береді', 'вызывают ошибку', 'cause an error')),
  ],
  ms: [
    o(t('hour 21-ге тең. 20-дан үлкен болса, ай: dot(50, "silver").', 'hour равно 21. Если больше 20 — луна: dot(50, "silver").', 'hour is 21. If it is over 20, draw a moon: dot(50, "silver").'), I + 'hour = 21\nif hour > 20:\n    dot(50, "silver")'),
    g(t('temp 30. 25-тен үлкен болса, "orange" күн, әйтпесе ештеңе. Содан соң 80 жол сыз.', 'temp равно 30. Если больше 25 — солнце "orange". Затем дорога 80.', 'temp is 30. If it is over 25, draw an "orange" sun. Then a road of 80.'), I + 'temp = 30\nif ⟦temp⟧ > 25:\n    dot(60, "⟦orange⟧")\n⟦forward⟧(80)'),
    c(t('people 120-ға тең. 100-ден үлкен болса, қалам red, қалыңдығы 8. Содан соң цикл арқылы қабырғасы 70 шаршы сыз.', 'people равно 120. Если больше 100 — перо red, толщина 8. Затем циклом нарисуй квадрат со стороной 70.', 'people is 120. If over 100, the pen is red with thickness 8. Then draw a square of side 70 with a loop.'), I + 'people = 120\nif people > 100:\n    pencolor("red")\n    pensize(8)\nfor i in range(4):\n    forward(70)\n    left(90)', { req: ['if', 'for'] }),
    d(t('5 шам қатары (dot 20, арасы 40): i 3-ке тең шам ғана red, қалғаны gold. Қателерді түзет.', 'Ряд из 5 ламп (dot 20, шаг 40): лампа с i равно 3 — red, остальные gold. Исправь ошибки.', 'A row of 5 lamps (dot 20, spacing 40): only the lamp with i equal to 3 is red, the others gold. Fix the errors.'), I + 'penup()\nfor i in range(5):\n    pencolor("gold")\n    if i == 3:\n        pencolor("red")\n    dot(20)\n    forward(40)', [['i == 3', 'i > 3'], ['    pencolor("gold")\n', ''], ['penup()\n', 'penup()\npencolor("gold")\n']]),
    x(t('«Шығармашыл қала»: цикл, шарт, бояу және penup қолданып, өз қалаңды сыз.', '«Креативный город»: нарисуй свой город с циклом, условием, заливкой и penup.', 'Creative City: draw your own city with a loop, a condition, a fill and penup.'), I + 'hour = 21\nif hour > 20:\n    bgcolor("navy")\npenup()\nfor i in range(4):\n    goto(i * 60 - 120, 0)\n    color("teal")\n    begin_fill()\n    for k in range(4):\n        forward(40)\n        left(90)\n    end_fill()\ndot(20, "gold")', ['for', 'if', 'call:begin_fill', 'call:penup|call:up']),
  ],
}];
