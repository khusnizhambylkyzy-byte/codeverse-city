import { t, R, o, g, c, d, x, s, p, m, type Lesson } from './dsl';
export const g6: Lesson[] = [
{ // 17 Syntax
  ask: t('Мэрияның таблосы бос. Қала тұрғындарына алғашқы хабарламаны қалай шығарамыз?', 'Табло мэрии пустое. Как вывести первое сообщение для жителей?', 'The City Hall display is blank. How do we show the first message to citizens?'),
  cards: [
    { h: t('print() функциясы', 'Функция print()', 'The print() function'), p: t('print() экранға мәтін шығарады. Мәтін тырнақшаға алынады.', 'print() выводит текст на экран. Текст берут в кавычки.', 'print() shows text on the screen. Text goes inside quotes.'), code: 'print("Hello, city!")' },
    { h: t('Екі түрлі тырнақша', 'Два вида кавычек', 'Two kinds of quotes'), p: t("Мәтінде ' болса, сыртына \" қой, және керісінше.", "Если в тексте есть ', снаружи ставь \", и наоборот.", "If the text contains ', use \" outside, and the other way round."), code: R`print("It's open")
print('Shop "Aqtau"')` },
    { h: t('Синтаксис', 'Синтаксис', 'Syntax'), p: t('Синтаксис — тілдің жазу ережесі. Бас әріп пен кіші әріп әртүрлі: Print қате.', 'Синтаксис — правила записи языка. Регистр важен: Print — ошибка.', 'Syntax is the writing rules of a language. Case matters: Print is an error.'), code: 'print("open")\nprint("closed")' },
  ],
  voc: [['print', t('шығару', 'вывести', 'show on screen')], ['string', t('жол (мәтін)', 'строка (текст)', 'text in quotes')], ['syntax', t('синтаксис', 'синтаксис', 'writing rules')]],
  algo: `out "Welcome to the city"
out "It's open"`,
  ex: R`print("Welcome to the city")
print("It's open")
`,
  quiz: [
    p('print("City")\nprint("Hall")', 'City\nHall', 'City Hall', 'CityHall', '"City"\n"Hall"'),
    m(t('Қайсысы қатесіз?', 'Что записано без ошибок?', 'Which one has no error?'), R`print("It's late")`, R`print('It's late')`, 'Print("late")', 'print(late"'),
    p(`print('Shop "Sky"')`, 'Shop "Sky"', 'Shop Sky', `'Shop "Sky"'`, 'Shop'),
  ],
  ms: [
    o(t('Үш жолды ретімен шығар: Welcome, City Hall, Open.', 'Выведи три строки по порядку: Welcome, City Hall, Open.', 'Show three lines in order: Welcome, City Hall, Open.'), 'print("Welcome")\nprint("City Hall")\nprint("Open")'),
    g(t("Экранға It's open today деген жол шығар.", "Выведи строку It's open today.", "Show the line It's open today."), R`⟦print⟧(⟦"⟧It's open today⟦"⟧)`),
    c(t(`Екі жол шығар: 1) Mayor's office  2) Say "hello"`, `Выведи две строки: 1) Mayor's office  2) Say "hello"`, `Show two lines: 1) Mayor's office  2) Say "hello"`), R`print("Mayor's office")
print('Say "hello"')`),
    d(t(`Табло екі жол көрсетуі керек: Don't run және Room "A". Қателерді түзет.`, `Табло должно показать две строки: Don't run и Room "A". Исправь ошибки.`, `The display must show two lines: Don't run and Room "A". Fix the errors.`), R`print("Don't run")
print('Room "A"')`, [[R`print("Don't run")`, R`Print('Don't run')`], [`'Room "A"'`, `"Room "A""`]]),
    x(t('Қалаға кемінде 4 жолдық қош келдің хабарламасын жаса. Ішінде \' және " белгілері болсын.', 'Составь приветствие города минимум из 4 строк. Используй внутри текста \' и ".', 'Make a city welcome message of at least 4 lines. Include \' and " in the text.'), R`print("==========")
print("Welcome to Aqtau")
print("It's a sunny city")
print('Motto: "Build your future"')`, ['call:print*4']),
  ],
},
{ // 18 Escape
  ask: t('Дүкен чегі бір командамен бірнеше жолға шығуы керек. Жаңа жолды қалай бастаймыз?', 'Чек магазина должен выводиться в несколько строк одной командой. Как начать новую строку?', 'A shop receipt must print on several lines with one command. How do we start a new line?'),
  cards: [
    { h: t('\\n — жаңа жол', '\\n — новая строка', '\\n — new line'), p: t('\\n таңбасы экранда көрінбейді, ол курсорды жаңа жолға түсіреді.', 'Символ \\n не виден на экране, он переводит вывод на новую строку.', 'The \\n sequence is not shown; it moves the output to a new line.'), code: R`print("Milk\nBread\nTea")` },
    { h: t('Экрандау', 'Экранирование', 'Escaping'), p: t('Тырнақшаны мәтін ішінде көрсету үшін алдына \\ қой: \\" немесе \\\'.', 'Чтобы показать кавычку внутри текста, поставь перед ней \\: \\" или \\\'.', 'To show a quote inside text put \\ before it: \\" or \\\'.'), code: R`print("Shop \"Sky\"")
print('It\'s open')` },
    { h: t('\\ белгісінің өзі', 'Сам символ \\', 'The \\ character itself'), p: t('\\ белгісін шығару үшін оны екі рет жазамыз: \\\\.', 'Чтобы вывести \\, пишем его дважды: \\\\.', 'To print a \\, write it twice: \\\\.'), code: R`print("C:\\city\\map")` },
  ],
  voc: [['escape sequence', t('басқарушы тізбек', 'управляющая последовательность', 'special code after \\')], ['\\n', t('жаңа жол', 'новая строка', 'new line')], ['backslash', t('кері қиғаш сызық', 'обратная косая черта', 'the \\ character')]],
  algo: `out "Milk\\nBread"
out "Shop \\"Sky\\""`,
  ex: R`print("Milk\nBread")
print("Shop \"Sky\"")
`,
  quiz: [
    p(R`print("A\nB")`, 'A\nB', R`A\nB`, 'AB', 'A B'),
    p(R`print("C:\\new")`, R`C:\new`, R`C:\\new`, 'C:\new', 'C:new'),
    p(R`print("Say \"hi\"")`, 'Say "hi"', R`Say \"hi\"`, 'Say hi', 'Say'),
  ],
  ms: [
    o(t('Бір print арқылы Road, содан соң екінші print арқылы A және B жеке жолдарда.', 'Первый print выводит Road, второй — A и B на разных строках.', 'The first print shows Road, the second shows A and B on separate lines.'), R`print("Road")
print("A\nB")`),
    g(t('Бір print арқылы үш жол шығар: Bus, Tram, Taxi.', 'Одним print выведи три строки: Bus, Tram, Taxi.', 'With one print show three lines: Bus, Tram, Taxi.'), R`print("Bus⟦\n⟧Tram⟦\n⟧Taxi")`),
    c(t(R`Бір ғана print қолдан. Экранда екі жол: Path: C:\roads және Status: "ready"`, R`Используй только один print. На экране две строки: Path: C:\roads и Status: "ready"`, R`Use only one print. Two lines on screen: Path: C:\roads and Status: "ready"`), R`print("Path: C:\\roads\nStatus: \"ready\"")`),
    d(t(R`Экранда екі жол болуы керек: Road "A1" және Folder: \maps. Қателерді түзет.`, R`На экране должно быть: Road "A1" и Folder: \maps. Исправь ошибки.`, R`The screen must show: Road "A1" and Folder: \maps. Fix the errors.`), R`print("Road \"A1\"\nFolder: \\maps")`, [[R`\"A1\"`, `"A1"`], [R`\nFolder`, '/nFolder']]),
    x(t('Кемінде 5 жолдық жол белгісін немесе сурет-мәтін (ASCII) жаса. \\n және \\\\ қолдан.', 'Создай дорожный знак или рисунок из символов минимум из 5 строк. Используй \\n и \\\\.', 'Make a road sign or text picture (ASCII art) of at least 5 lines. Use \\n and \\\\.'), R`print("  /\\\n /  \\\n/____\\\n| [] |\n|____|")`, ['call:print']),
  ],
},
{ // 19 Data types
  ask: t('Тұрғын үйдің картасында атауы, қабат саны және ауданы бар. Компьютер оларды қалай ажыратады?', 'В карточке дома есть название, число этажей и площадь. Как компьютер их различает?', 'A house record has a name, a number of floors and an area. How does a computer tell them apart?'),
  cards: [
    { h: t('Айнымалы', 'Переменная', 'Variable'), p: t('Айнымалы — аты бар «қорап». = белгісі оған мән салады.', 'Переменная — «коробка» с именем. Знак = кладёт в неё значение.', 'A variable is a named box. The = sign puts a value in it.'), code: 'floors = 9\nprint(floors)\nfloors = 12\nprint(floors)' },
    { h: t('Төрт тип', 'Четыре типа', 'Four types'), p: t('str — мәтін, int — бүтін сан, float — ондық бөлшек, bool — True не False.', 'str — текст, int — целое число, float — дробное, bool — True или False.', 'str is text, int a whole number, float a decimal, bool True or False.'), code: 'name = "Sky"\nfloors = 9\narea = 54.5\nis_new = True\nprint(name, floors, area, is_new)' },
    { h: t('Типін білу', 'Узнать тип', 'Find the type'), p: t('type() мәннің типін көрсетеді.', 'type() показывает тип значения.', 'type() shows the type of a value.'), code: 'print(type(9))\nprint(type("9"))\nprint(type(9.0))' },
  ],
  voc: [['variable', t('айнымалы', 'переменная', 'named value')], ['int / float', t('бүтін / нақты сан', 'целое / дробное число', 'whole / decimal number')], ['bool', t('логикалық тип', 'логический тип', 'True or False')]],
  algo: `do name = "Sky"
do floors = 9
out name
out floors`,
  ex: 'name = "Sky"\nfloors = 9\nprint(name)\nprint(floors)\n',
  quiz: [
    p('x = 5\nx = 8\nprint(x)', '8', '5', '13', 'x'),
    p('print(type(3.5))', "<class 'float'>", "<class 'int'>", "<class 'str'>", '3.5'),
    m(t('"25" мәнінің типі қандай?', 'Какой тип у значения "25"?', 'What type is "25"?'), 'str', 'int', 'float', 'bool'),
  ],
  ms: [
    o(t('street айнымалысына "Abai" сал, house-қа 12 сал, екеуін бір жолға шығар.', 'Положи "Abai" в street, 12 в house и выведи их в одной строке.', 'Put "Abai" in street, 12 in house and print both on one line.'), 'street = "Abai"\nhouse = 12\nprint(street, house)'),
    g(t('Бүтін сан, ондық бөлшек және логикалық мән сақта да, шығар: 9, 54.5, True.', 'Сохрани целое, дробное и логическое значение и выведи: 9, 54.5, True.', 'Store a whole number, a decimal and a Boolean and print them: 9, 54.5, True.'), 'floors = ⟦9⟧\narea = ⟦54.5⟧\nis_new = ⟦True⟧\nprint(floors)\nprint(area)\nprint(is_new)'),
    c(t('name = "Nur", rooms = 3, price = 99.5 айнымалыларын жаса. Әрқайсысының типін type() арқылы жеке жолға шығар.', 'Создай переменные name = "Nur", rooms = 3, price = 99.5. Выведи тип каждой через type() на отдельной строке.', 'Create name = "Nur", rooms = 3, price = 99.5. Print the type() of each on its own line.'), 'name = "Nur"\nrooms = 3\nprice = 99.5\nprint(type(name))\nprint(type(rooms))\nprint(type(price))', { req: ['call:type*3'] }),
    d(t('Бағдарлама екі жол шығаруы керек: Tower 25 және False. Қателерді түзет.', 'Программа должна вывести две строки: Tower 25 и False. Исправь ошибки.', 'The program must print two lines: Tower 25 and False. Fix the errors.'), 'name = "Tower"\nfloors = 25\nopen_now = False\nprint(name, floors)\nprint(open_now)', [['"Tower"', 'Tower'], ['False', 'false'], ['print(name, floors)', 'print(name floors)']]),
    x(t('Өз үйіңнің картасын жаса: кемінде 4 айнымалы (str, int, float, bool), бәрін шығар.', 'Создай карточку своего дома: минимум 4 переменные (str, int, float, bool), выведи все.', 'Create a card for your house: at least 4 variables (str, int, float, bool) and print them all.'), 'name = "Dala"\nfloors = 2\narea = 120.5\ngarden = True\nprint("Name:", name)\nprint("Floors:", floors)\nprint("Area:", area)\nprint("Garden:", garden)', ['var*4', 'call:print*4']),
  ],
},
{ // 20 Conversion
  ask: t('Касса "3" және "4" мәндерін қосып, 34 шығарды! Неге 7 емес?', 'Касса сложила "3" и "4" и получила 34! Почему не 7?', 'The till added "3" and "4" and got 34! Why not 7?'),
  cards: [
    { h: t('Мәтін мен сан', 'Текст и число', 'Text and number'), p: t('"3" + "4" мәтіндерді жалғайды, 3 + 4 сандарды қосады.', '"3" + "4" склеивает тексты, 3 + 4 складывает числа.', '"3" + "4" joins texts, 3 + 4 adds numbers.'), code: 'print("3" + "4")\nprint(3 + 4)' },
    { h: t('Түрлендіру', 'Преобразование', 'Conversion'), p: t('int(), float(), str(), bool() мәнді басқа типке айналдырады.', 'int(), float(), str(), bool() превращают значение в другой тип.', 'int(), float(), str() and bool() change a value to another type.'), code: 'print(int("3") + int("4"))\nprint(float("2.5"))\nprint("Room " + str(12))' },
    { h: t('Абайла', 'Осторожно', 'Be careful'), p: t('int(7.9) бөлшек бөлігін алып тастайды: 7. int("abc") қате береді.', 'int(7.9) отбрасывает дробную часть: 7. int("abc") даёт ошибку.', 'int(7.9) drops the decimal part: 7. int("abc") causes an error.'), code: 'print(int(7.9))\nprint(bool(0))\nprint(bool(5))' },
  ],
  voc: [['convert', t('түрлендіру', 'преобразовать', 'change the type')], ['int()', t('бүтін санға', 'в целое число', 'to a whole number')], ['str()', t('мәтінге', 'в строку', 'to text')]],
  algo: `do a = "3"
do b = "4"
do total = int(a) + int(b)
out total`,
  ex: 'a = "3"\nb = "4"\ntotal = int(a) + int(b)\nprint(total)\n',
  quiz: [
    p('print("2" + "5")', '25', '7', '2 5', '"25"'),
    p('print(int(9.8))', '9', '10', '9.8', '98'),
    p('n = 7\nprint("Bus " + str(n))', 'Bus 7', 'Bus n', 'Bus + 7', 'Bus7'),
  ],
  ms: [
    o(t('"15" мәтінін санға айналдырып, 5 қос та, шығар.', 'Преврати текст "15" в число, прибавь 5 и выведи.', 'Turn the text "15" into a number, add 5 and print it.'), 'text = "15"\nnumber = int(text)\nnumber = number + 5\nprint(number)'),
    g(t('Нәтиже: Total: 12. Сандарды қос, содан соң мәтінге айналдыр.', 'Результат: Total: 12. Сложи числа, затем преврати в текст.', 'Result: Total: 12. Add the numbers, then turn the sum into text.'), 'a = "8"\nb = "4"\ntotal = ⟦int⟧(a) + ⟦int⟧(b)\nprint("Total: " + ⟦str⟧(total))'),
    c(t('price = "19.9" және count = "3" мәтіндері берілген. Көбейтіндісін санап, int-ке айналдырып шығар.', 'Даны тексты price = "19.9" и count = "3". Найди произведение, преврати в int и выведи.', 'Given the texts price = "19.9" and count = "3", multiply them, convert the result to int and print it.'), 'price = "19.9"\ncount = "3"\nprint(int(float(price) * int(count)))', { req: ['call:int*2', 'call:float'] }),
    d(t('Экранда Seats left: 38 шығуы керек (40 − 2). Қателерді түзет.', 'На экране должно быть Seats left: 38 (40 − 2). Исправь ошибки.', 'The screen must show Seats left: 38 (40 − 2). Fix the errors.'), 'seats = "40"\nleft = int(seats) - 2\nprint("Seats left: " + str(left))', [['int(seats) - 2', 'seats - 2'], ['str(left)', 'left']]),
    x(t('Касса жаса: кемінде 2 мәтіндік бағаны санға айналдырып, қосындысын хабарламамен шығар. int/float және str қолдан.', 'Сделай кассу: преврати минимум 2 текстовые цены в числа и выведи сумму с сообщением. Используй int/float и str.', 'Build a till: turn at least 2 text prices into numbers and print the total in a message. Use int/float and str.'), 'tea = "2.5"\nbun = "3"\ntotal = float(tea) + int(bun)\nprint("To pay: " + str(total) + " coins")', ['call:int|call:float*2', 'call:str', 'call:print']),
  ],
},
{ // 21 Arithmetic
  ask: t('Энергия стансасы қуатты қалай есептейді? Python калькулятор бола ала ма?', 'Как энергостанция считает мощность? Может ли Python быть калькулятором?', 'How does the power station calculate energy? Can Python be a calculator?'),
  cards: [
    { h: t('Негізгі амалдар', 'Основные операции', 'Basic operations'), p: t('+ қосу, - азайту, * көбейту, / бөлу. / әрқашан float береді.', '+ сложение, - вычитание, * умножение, / деление. / всегда даёт float.', '+ add, - subtract, * multiply, / divide. / always gives a float.'), code: 'print(7 + 2, 7 - 2, 7 * 2, 7 / 2)\nprint(8 / 2)' },
    { h: t('Дәреже', 'Степень', 'Power'), p: t('** дәрежеге шығарады: 2 ** 3 = 8.', '** возводит в степень: 2 ** 3 = 8.', '** raises to a power: 2 ** 3 = 8.'), code: 'print(2 ** 3)\nprint(5 ** 2)' },
    { h: t('Амалдар реті', 'Порядок действий', 'Order of operations'), p: t('Алдымен жақша, содан соң **, кейін * /, соңында + -.', 'Сначала скобки, затем **, потом * /, в конце + -.', 'Brackets first, then **, then * /, and last + -.'), code: 'print(2 + 3 * 4)\nprint((2 + 3) * 4)' },
  ],
  voc: [['operator', t('амал белгісі', 'оператор', 'sign like + or *')], ['**', t('дәреже', 'степень', 'power')], ['expression', t('өрнек', 'выражение', 'something to calculate')]],
  algo: `do panels = 6
do power = panels * 4 + 10
out power`,
  ex: 'panels = 6\npower = panels * 4 + 10\nprint(power)\n',
  quiz: [
    p('print(2 + 3 * 4)', '14', '20', '24', '9'),
    p('print(10 / 2)', '5.0', '5', '20', '2'),
    p('print(3 ** 2)', '9', '6', '32', '5'),
  ],
  ms: [
    o(t('Ені 8, ұзындығы 5 панельдің ауданын есептеп шығар.', 'Вычисли и выведи площадь панели шириной 8 и длиной 5.', 'Calculate and print the area of a panel 8 wide and 5 long.'), 'width = 8\nlength = 5\narea = width * length\nprint(area)'),
    g(t('Нәтижелер: 81, 3.5, 20.', 'Результаты: 81, 3.5, 20.', 'Results: 81, 3.5, 20.'), 'print(9 ⟦**⟧ 2)\nprint(7 ⟦/⟧ 2)\nprint(⟦(⟧2 + 3⟦)⟧ * 4)'),
    c(t('a = 12, b = 5. Қосындысын, айырмасын, көбейтіндісін, бөліндісін жеке жолдарға шығар.', 'a = 12, b = 5. Выведи сумму, разность, произведение и частное на отдельных строках.', 'a = 12, b = 5. Print the sum, difference, product and quotient on separate lines.'), 'a = 12\nb = 5\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)'),
    d(t('Үш санның (10, 20, 30) орташасы 20.0 болуы керек, содан соң 2-нің 10-дәрежесі 1024.', 'Среднее чисел 10, 20, 30 должно быть 20.0, затем 2 в степени 10 — 1024.', 'The mean of 10, 20, 30 must be 20.0, then 2 to the power 10 must be 1024.'), 'print((10 + 20 + 30) / 3)\nprint(2 ** 10)', [['(10 + 20 + 30) / 3', '10 + 20 + 30 / 3'], ['2 ** 10', '2 * 10']]),
    x(t('Энергия калькуляторы: кемінде 3 айнымалы, 3 түрлі амал (біреуі **) және түсіндірмесі бар нәтиже.', 'Калькулятор энергии: минимум 3 переменные, 3 разные операции (одна из них **) и результат с пояснением.', 'Energy calculator: at least 3 variables, 3 different operations (one is **) and a labelled result.'), 'side = 5\ncount = 12\nused = 40\narea = side ** 2\nenergy = area * count - used\nprint("Energy left:", energy)', ['var*3', 'op:**', 'op:*', 'op:+|op:-|op:/', 'call:print']),
  ],
},
{ // 22 // and %
  ask: t('Саябаққа 50 көшет келді, бір қатарға 8 көшет сияды. Неше толық қатар шығады және неше көшет қалады?', 'В парк привезли 50 саженцев, в ряд помещается 8. Сколько полных рядов выйдет и сколько останется?', 'The park got 50 saplings, 8 fit in a row. How many full rows, and how many are left over?'),
  cards: [
    { h: t('Бүтін бөлу', 'Целочисленное деление', 'Integer division'), p: t('// неше толық топ шығатынын көрсетеді.', '// показывает, сколько получится полных групп.', '// tells how many full groups you get.'), code: 'print(50 // 8)' },
    { h: t('Қалдық', 'Остаток', 'Remainder'), p: t('% бөлгеннен кейін қалғанын береді.', '% даёт то, что осталось после деления.', '% gives what is left after dividing.'), code: 'print(50 % 8)' },
    { h: t('Не үшін керек?', 'Зачем это нужно?', 'Why use it?'), p: t('Минутты сағатқа айналдыру, жұп санды тексеру, соңғы цифрды алу.', 'Перевести минуты в часы, проверить чётность, взять последнюю цифру.', 'Turn minutes into hours, test for even numbers, get the last digit.'), code: 'minutes = 135\nprint(minutes // 60, "h", minutes % 60, "min")\nprint(247 % 10)' },
  ],
  voc: [['//', t('бүтін бөлу', 'деление нацело', 'integer division')], ['%', t('қалдық', 'остаток', 'remainder')], ['even', t('жұп', 'чётный', 'divisible by 2')]],
  algo: `do trees = 50
do rows = trees // 8
do left = trees % 8
out rows, left`,
  ex: 'trees = 50\nrows = trees // 8\nleft = trees % 8\nprint(rows, left)\n',
  quiz: [
    p('print(17 // 5)', '3', '2', '3.4', '4'),
    p('print(17 % 5)', '2', '3', '3.4', '12'),
    p('print(100 % 10 + 9 // 2)', '4', '14', '4.5', '0'),
  ],
  ms: [
    o(t('135 минутты сағат пен минутқа бөліп, бір жолға шығар.', 'Раздели 135 минут на часы и минуты и выведи в одной строке.', 'Split 135 minutes into hours and minutes and print them on one line.'), 'total = 135\nhours = total // 60\nminutes = total % 60\nprint(hours, minutes)'),
    g(t('47 оқушы 5 орындық қайықтарға отырады. Толық қайықтар саны мен қалған оқушылар: 9 және 2.', '47 учеников садятся в лодки по 5 мест. Число полных лодок и оставшихся учеников: 9 и 2.', '47 students get into boats with 5 seats. Full boats and students left: 9 and 2.'), 'students = 47\nprint(students ⟦//⟧ 5)\nprint(students ⟦%⟧ 5)'),
    c(t('n = 583 санының жүздік, ондық, бірлік цифрларын жеке жолдарға шығар.', 'Выведи на отдельных строках сотни, десятки и единицы числа n = 583.', 'Print the hundreds, tens and units digits of n = 583 on separate lines.'), 'n = 583\nprint(n // 100)\nprint(n // 10 % 10)\nprint(n % 10)', { req: ['op://', 'op:%'] }),
    d(t('3725 секунд = 1 сағат 2 минут 5 секунд. Экранда 1 2 5 болуы керек.', '3725 секунд = 1 час 2 минуты 5 секунд. На экране должно быть 1 2 5.', '3725 seconds = 1 hour 2 minutes 5 seconds. The screen must show 1 2 5.'), 't = 3725\nh = t // 3600\nm = t % 3600 // 60\ns = t % 60\nprint(h, m, s)', [['t // 3600', 't / 3600'], ['t % 3600 // 60', 't // 60']]),
    x(t('Саябақ жоспары: // және % қолданып, өз есебіңді құрастыр да, жауабын түсіндірмемен шығар.', 'План парка: придумай свою задачу на // и % и выведи ответ с пояснением.', 'Park plan: invent your own problem that uses // and %, and print a labelled answer.'), 'benches = 29\npaths = 4\nprint("Per path:", benches // paths)\nprint("Left over:", benches % paths)', ['op://', 'op:%', 'call:print*2']),
  ],
},
{ // 23 input
  ask: t('Робот әр келушімен атымен амандасуы керек. Бағдарлама атты қайдан біледі?', 'Робот должен здороваться с каждым по имени. Откуда программа узнает имя?', 'A robot must greet each visitor by name. How does the program learn the name?'),
  cards: [
    { h: t('input()', 'input()', 'input()'), p: t('input() пайдаланушы жазғанды күтеді де, оны мәтін (str) ретінде қайтарады.', 'input() ждёт, что введёт пользователь, и возвращает это как текст (str).', 'input() waits for the user to type and returns it as text (str).'), code: 'name = input("Name: ")\nprint("Hello,", name)' },
    { h: t('Сан енгізу', 'Ввод числа', 'Entering a number'), p: t('Есептеу үшін int(input()) немесе float(input()) жаз.', 'Чтобы считать, пиши int(input()) или float(input()).', 'To calculate, write int(input()) or float(input()).'), code: 'age = int(input("Age: "))\nprint(age + 1)' },
    { h: t('f-жол', 'f-строка', 'f-string'), p: t('f"..." ішіндегі {айнымалы} орнына оның мәні қойылады.', 'В f"..." вместо {переменной} подставляется её значение.', 'In f"..." each {variable} is replaced by its value.'), code: 'city = "Aqtau"\nprint(f"Welcome to {city}!")' },
  ],
  voc: [['input', t('енгізу', 'ввод', 'data from the user')], ['output', t('шығару', 'вывод', 'data on the screen')], ['f-string', t('пішімделген жол', 'форматированная строка', 'text with {values}')]],
  algo: `in name
out f"Hello, {name}!"`,
  ex: 'name = input()\nprint(f"Hello, {name}!")\n', exo: { in: ['Aru', 'Timur'] },
  quiz: [
    p('n = 4\nprint(f"Bus {n}")', 'Bus 4', 'Bus {n}', 'Bus n', 'f"Bus 4"'),
    m(t('input() қандай тип қайтарады?', 'Какой тип возвращает input()?', 'What type does input() return?'), 'str', 'int', 'float', 'bool'),
    m(t('Бүтін сан енгізуге қайсысы дұрыс?', 'Как правильно ввести целое число?', 'How do you read a whole number?'), 'n = int(input())', 'n = input(int)', 'n = str(input())', 'input(n)'),
  ],
  ms: [
    o(t('Атын сұрап, Welcome, <аты>! деп шығар.', 'Спроси имя и выведи Welcome, <имя>!', 'Ask for a name and print Welcome, <name>!'), 'name = input()\nprint(f"Welcome, {name}!")', { in: ['Dana', 'Ali'] }),
    g(t('Жасын оқып, келесі жылғы жасын шығар: Next year: 12', 'Прочитай возраст и выведи возраст через год: Next year: 12', 'Read an age and print next year’s age: Next year: 12'), 'age = ⟦int⟧(⟦input⟧())\nprint(⟦f⟧"Next year: {age + 1}")', { in: ['11', '13'] }),
    c(t('Екі жол оқы: бөлшек атауы, саны. Шығар: Order: <саны> x <атауы>', 'Прочитай две строки: название детали и количество. Выведи: Order: <количество> x <название>', 'Read two lines: part name, quantity. Print: Order: <quantity> x <name>'), 'part = input()\ncount = int(input())\nprint(f"Order: {count} x {part}")', { in: ['wheel|4', 'motor|2'], req: ['fstr', 'call:input*2'] }),
    d(t('Екі сан оқып, қосындысын шығаруы керек: Sum: 7', 'Программа читает два числа и выводит сумму: Sum: 7', 'The program reads two numbers and prints: Sum: 7'), 'a = int(input())\nb = int(input())\nprint(f"Sum: {a + b}")', [['a = int(input())\nb = int(input())', 'a = input()\nb = input()'], ['f"Sum', '"Sum']], { in: ['3|4', '10|25'] }),
    x(t('Робот-сұхбаттасушы: кемінде 3 сұрақ қойып, жауаптарды f-жолдармен қолдан.', 'Робот-собеседник: задай минимум 3 вопроса и используй ответы в f-строках.', 'Chat robot: ask at least 3 questions and use the answers in f-strings.'), 'name = input("Name: ")\ncity = input("City: ")\nage = int(input("Age: "))\nprint(f"Hi {name} from {city}!")\nprint(f"In 10 years you will be {age + 10}.")', ['call:input*3', 'fstr*2'], { in: ['Aru|Aqtau|12'] }),
  ],
},
{ // 24
  ask: t('Зерттеу орталығының дүкенінде тапсырыс құнын есептейтін жүйе керек. Қандай деректер енгізіледі?', 'Магазину исследовательского центра нужен расчёт заказа. Какие данные вводить?', 'The Research Center shop needs an order calculator. What data should be entered?'),
  cards: [
    { h: t('Енгізу — өңдеу — шығару', 'Ввод — обработка — вывод', 'Input — process — output'), p: t('Көп бағдарлама үш бөліктен тұрады: деректі ал, есепте, нәтижені көрсет.', 'Многие программы состоят из трёх частей: получить данные, посчитать, показать.', 'Many programs have three parts: get data, calculate, show the result.'), code: 'price = 5\ncount = 3\ntotal = price * count\nprint(f"Total: {total}")' },
    { h: t('Дөңгелектеп көрсету', 'Вывод с округлением', 'Rounded output'), p: t('{x:.2f} санды екі ондық таңбамен көрсетеді.', '{x:.2f} показывает число с двумя знаками после точки.', '{x:.2f} shows a number with two decimal places.'), code: 'x = 10 / 3\nprint(f"{x:.2f}")' },
    { h: t('f-жолда есептеу', 'Вычисления в f-строке', 'Calculating in an f-string'), p: t('{} ішіне өрнек жазуға болады.', 'Внутри {} можно писать выражение.', 'You can put an expression inside {}.'), code: 'a = 6\nb = 7\nprint(f"{a} x {b} = {a * b}")' },
  ],
  voc: [['process', t('өңдеу', 'обработка', 'calculations')], ['total', t('жалпы сома', 'итог', 'whole amount')], [':.2f', t('екі ондық таңба', 'два знака после точки', 'two decimals')]],
  algo: `in price
in count
do total = price * count
out f"Total: {total}"`,
  ex: 'price = int(input())\ncount = int(input())\ntotal = price * count\nprint(f"Total: {total}")\n', exo: { in: ['5|3', '12|10'] },
  quiz: [
    p('a = 2\nb = 5\nprint(f"{a} + {b} = {a + b}")', '2 + 5 = 7', 'a + b = 7', '{a} + {b} = 7', '2 + 5 = a + b'),
    p('x = 2 / 3\nprint(f"{x:.2f}")', '0.67', '0.66', '0.6666666666666666', '0.7'),
    m(t('int(input()) — бағдарламаның қай бөлігі?', 'int(input()) — какая часть программы?', 'Which part of a program is int(input())?'), t('Енгізу', 'Ввод', 'Input'), t('Өңдеу', 'Обработка', 'Process'), t('Шығару', 'Вывод', 'Output')),
  ],
  ms: [
    o(t('Билет бағасы мен санын оқып, Pay: <сома> шығар.', 'Прочитай цену билета и количество, выведи Pay: <сумма>.', 'Read a ticket price and a quantity, print Pay: <amount>.'), 'price = int(input())\ntickets = int(input())\npay = price * tickets\nprint(f"Pay: {pay}")', { in: ['4|3', '7|5'] }),
    g(t('Соманы 3 адамға тең бөліп, екі ондық таңбамен шығар: Each: 3.33', 'Раздели сумму на троих и выведи с двумя знаками: Each: 3.33', 'Split the amount between 3 people with two decimals: Each: 3.33'), 'total = ⟦float⟧(input())\neach = total ⟦/⟧ 3\nprint(f"Each: {each:⟦.2f⟧}")', { in: ['10', '25.5'] }),
    c(t('Баға, саны және төленген ақшаны оқы. Екі жол шығар: Total: <сома> және Change: <қайтарым>', 'Прочитай цену, количество и внесённые деньги. Выведи две строки: Total: <сумма> и Change: <сдача>', 'Read price, quantity and money paid. Print two lines: Total: <total> and Change: <change>'), 'price = int(input())\ncount = int(input())\npaid = int(input())\ntotal = price * count\nprint(f"Total: {total}")\nprint(f"Change: {paid - total}")', { in: ['5|3|20', '12|2|50'] }),
    d(t('Екі температураның орташасын шығаруы керек: Average: 21.5', 'Программа выводит среднее двух температур: Average: 21.5', 'It must print the mean of two temperatures: Average: 21.5'), 'a = float(input())\nb = float(input())\nprint(f"Average: {(a + b) / 2:.1f}")', [['(a + b) / 2', 'a + b / 2'], ['b = float(input())', 'b = input()']], { in: ['20|23', '18.5|19.5'] }),
    x(t('Өз калькуляторың: кемінде 2 енгізу, 2 түрлі амал және .2f пішімі бар нәтиже.', 'Свой калькулятор: минимум 2 ввода, 2 разные операции и результат с .2f.', 'Your own calculator: at least 2 inputs, 2 different operations and a result with .2f.'), 'w = float(input("Weight: "))\nk = float(input("Distance: "))\ncost = w * 1.5 + k / 10\nprint(f"Delivery: {cost:.2f} coins")', ['call:input*2', 'op:*', 'op:+|op:-|op:/', 'fstr'], { in: ['4|120'] }),
  ],
},
{ // 25 SA
  ask: t('Инновация мұнарасында билет автоматы бар. Ол жеңілдікті қалай есептейді?', 'В Башне инноваций стоит автомат билетов. Как он считает скидку?', 'Innovation Tower has a ticket machine. How does it work out a discount?'),
  cards: [
    { h: t('Пайыз', 'Процент', 'Percent'), p: t('p пайыз: сома * p / 100. Жеңілдік бағадан алынады.', 'p процентов: сумма * p / 100. Скидка вычитается из цены.', 'p percent is amount * p / 100. A discount is subtracted from the price.'), code: 'price = 200\ndiscount = price * 15 / 100\nprint(price - discount)' },
    { h: t('Көп жолды чек', 'Чек в несколько строк', 'Multi-line receipt'), p: t('f-жол ішінде \\n қолдануға болады.', 'Внутри f-строки можно использовать \\n.', 'You can use \\n inside an f-string.'), code: R`name = "Tea"
cost = 3
print(f"Item: {name}\nCost: {cost}")` },
    { h: t('Өзіңді тексер', 'Проверь себя', 'Check yourself'), p: t('Санмен есептеу керек пе? Онда енгізуді int не float-қа айналдырдың ба?', 'Нужно считать? Значит, ввод превращён в int или float?', 'Do you need to calculate? Then did you convert the input to int or float?') },
  ],
  voc: [['discount', t('жеңілдік', 'скидка', 'lower price')], ['receipt', t('чек', 'чек', 'proof of payment')], ['percent', t('пайыз', 'процент', 'part of 100')]],
  algo: `in price
in percent
do pay = price - price * percent / 100
out f"Pay: {pay}"`,
  ex: 'price = int(input())\npercent = int(input())\npay = price - price * percent / 100\nprint(f"Pay: {pay}")\n', exo: { in: ['200|15', '80|50'] },
  quiz: [
    p('p = 50\nprint(p - p * 10 / 100)', '45.0', '45', '40.0', '5.0'),
    p(R`n = 2
print(f"A{n}\nB{n}")`, 'A2\nB2', 'A2B2', 'An\nBn', R`A2\nB2`),
    p('a = "5"\nprint(a * 3)', '555', '15', '5 5 5', '53'),
  ],
  ms: [
    o(t('Баға мен жеңілдік пайызын оқып, төлемді шығар: Pay: <сома>', 'Прочитай цену и процент скидки, выведи Pay: <сумма>', 'Read a price and a discount percent, print Pay: <amount>'), 'price = float(input())\npercent = float(input())\ndiscount = price * percent / 100\nprint(f"Pay: {price - discount}")', { in: ['100|20', '60|5'] }),
    g(t('Чек екі жолдан тұрады: Item: <атауы> және Cost: <баға * саны>', 'Чек из двух строк: Item: <название> и Cost: <цена * количество>', 'A two-line receipt: Item: <name> and Cost: <price * quantity>'), 'item = input()\nprice = int(⟦input()⟧)\ncount = ⟦int⟧(input())\nprint(f"Item: {⟦item⟧}⟦\\n⟧Cost: {price * count}")', { in: ['Pass|5|4', 'Map|2|3'] }),
    c(t('Минут санын оқып, сағат пен минутқа айналдыр: 2 h 15 min', 'Прочитай число минут и переведи в часы и минуты: 2 h 15 min', 'Read a number of minutes and convert it: 2 h 15 min'), 'm = int(input())\nprint(f"{m // 60} h {m % 60} min")', { in: ['135', '59', '240'] }),
    d(t('Пицца тілімдерін тең бөл: Each: 2, Left: 3 (бөлек жолдарда). Кіріс: тілім, адам саны.', 'Раздели куски пиццы поровну: Each: 2, Left: 3 (на разных строках). Ввод: куски, люди.', 'Share pizza slices equally: Each: 2, Left: 3 (separate lines). Input: slices, people.'), 'slices = int(input())\npeople = int(input())\nprint(f"Each: {slices // people}")\nprint(f"Left: {slices % people}")', [['slices // people', 'slices / people'], ['slices % people', 'people % slices']], { in: ['11|4', '16|5'] }),
    x(t('«Ақылды касса»: тауар, баға, сан, жеңілдік енгізіліп, кемінде 3 жолдық чек шығады.', '«Умная касса»: ввод товара, цены, количества и скидки; чек минимум из 3 строк.', 'Smart till: enter item, price, quantity and discount; print a receipt of at least 3 lines.'), 'item = input()\nprice = float(input())\ncount = int(input())\nsale = int(input())\ntotal = price * count\npay = total - total * sale / 100\nprint(f"{item} x {count}")\nprint(f"Total: {total:.2f}")\nprint(f"To pay: {pay:.2f}")', ['call:input*4', 'fstr*3', 'op:*', 'op:/'], { in: ['Tea|2.5|4|10'] }),
  ],
},
{ // 26
  ask: t('Болашақ қала дүкенінде сатушы жоқ. «Ақылды дүкен» бағдарламасына не керек?', 'В магазине города будущего нет продавца. Что нужно программе «Умный магазин»?', 'The Future City shop has no assistant. What does a Smart Shop program need?'),
  cards: [
    { h: t('Жоспар құру', 'Составь план', 'Make a plan'), p: t('Алдымен жаз: не енгізіледі, не есептеледі, не шығады.', 'Сначала запиши: что вводим, что считаем, что выводим.', 'First write down: what goes in, what is calculated, what comes out.') },
    { h: t('Анық сұрақтар', 'Понятные вопросы', 'Clear prompts'), p: t('input("Price: ") пайдаланушыға не жазу керегін айтады.', 'input("Price: ") подсказывает, что вводить.', 'input("Price: ") tells the user what to type.'), code: 'price = int(input("Price: "))\nprint(f"You typed {price}")' },
    { h: t('Тестілеу', 'Тестирование', 'Testing'), p: t('Бағдарламаны әртүрлі сандармен тексер, жауабын алдын ала қолмен есепте.', 'Проверь программу на разных числах, заранее посчитав ответ вручную.', 'Test with different numbers and work out the answer by hand first.') },
  ],
  voc: [['prompt', t('сұрау мәтіні', 'подсказка', 'message for the user')], ['test', t('тест', 'тест', 'check the program')], ['balance', t('қалдық ақша', 'остаток', 'money left')]],
  algo: `in money
in price
do count = money // price
do left = money % price
out f"{count} items, {left} left"`,
  ex: 'money = int(input())\nprice = int(input())\ncount = money // price\nleft = money % price\nprint(f"{count} items, {left} left")\n', exo: { in: ['50|8', '20|5'] },
  quiz: [
    p('m = 23\np = 5\nprint(f"{m // p} and {m % p}")', '4 and 3', '4.6 and 3', '3 and 4', '5 and 3'),
    p('x = float("3")\nprint(x)', '3.0', '3', '"3"', '3.00'),
    m(t('Бағдарламаны тексерудің ең жақсы жолы?', 'Как лучше всего проверить программу?', 'What is the best way to test a program?'), t('Жауабы белгілі бірнеше мысалмен іске қосу', 'Запустить на нескольких примерах с известным ответом', 'Run several examples with known answers'), t('Бір рет іске қосу', 'Запустить один раз', 'Run it once'), t('Кодты қысқарту', 'Сократить код', 'Make the code shorter')),
  ],
  ms: [
    o(t('Ақша мен баға оқылады. Неше тауар алуға болатынын шығар: Items: <саны>', 'Вводятся деньги и цена. Выведи, сколько товаров можно купить: Items: <число>', 'Read money and a price. Print how many items you can buy: Items: <number>'), 'money = int(input())\nprice = int(input())\nitems = money // price\nprint(f"Items: {items}")', { in: ['50|8', '30|10'] }),
    g(t('Екі тауардың бағасын қосып, қалған ақшаны шығар: Balance: <қалдық>', 'Сложи цены двух товаров и выведи остаток денег: Balance: <остаток>', 'Add two prices and print the money left: Balance: <amount>'), 'money = int(input())\na = int(input())\nb = int(input())\nbalance = money ⟦-⟧ ⟦(⟧a + b⟦)⟧\nprint(f"Balance: ⟦{balance}⟧")', { in: ['100|30|25', '40|10|10'] }),
    c(t('Аты, баға, сан оқы. Бір жол шығар: Aru pays 12.50 (екі ондық таңба).', 'Прочитай имя, цену, количество. Выведи строку: Aru pays 12.50 (два знака).', 'Read a name, price and quantity. Print one line: Aru pays 12.50 (two decimals).'), 'name = input()\nprice = float(input())\ncount = int(input())\nprint(f"{name} pays {price * count:.2f}")', { in: ['Aru|2.5|5', 'Ali|1.99|3'], req: ['fstr'] }),
    d(t('CodeCoin → билет: 1 билет 6 монета. Шығару: Tickets: 4, Coins left: 1 (бөлек жолдарда).', 'CodeCoin → билеты: 1 билет стоит 6 монет. Вывод: Tickets: 4, Coins left: 1 (разные строки).', 'CodeCoins to tickets: one ticket costs 6 coins. Output: Tickets: 4, Coins left: 1 (separate lines).'), 'coins = int(input())\ntickets = coins // 6\nleft = coins - tickets * 6\nprint(f"Tickets: {tickets}")\nprint(f"Coins left: {left}")', [['int(input())', 'input()'], ['coins - tickets * 6', '(coins - tickets) * 6']], { in: ['25', '60'] }),
    x(t('«Ақылды дүкен» жобасы: кемінде 4 енгізу, // немесе %, жеңілдік және ретті чек.', 'Проект «Умный магазин»: минимум 4 ввода, // или %, скидка и аккуратный чек.', 'Smart Shop project: at least 4 inputs, // or %, a discount and a neat receipt.'), 'name = input("Name: ")\nitem = input("Item: ")\nprice = int(input("Price: "))\nmoney = int(input("Money: "))\ncount = money // price\npay = price * count\nsale = pay * 10 / 100\nprint(f"Customer: {name}")\nprint(f"{item} x {count} = {pay}")\nprint(f"After sale: {pay - sale:.2f}")\nprint(f"Coins left: {money % price}")', ['call:input*4', 'op://|op:%', 'op:/', 'fstr*3'], { in: ['Aru|Tea|7|50'] }),
  ],
}];
