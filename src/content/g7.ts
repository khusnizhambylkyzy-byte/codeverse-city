import { t, o, g, c, d, x, s, p, m, type Lesson } from './dsl';
export const g7: Lesson[] = [
{ // 17 branching 1
  ask: t('Әкімдік есігі тек жұмыс уақытында ашылуы керек. Бағдарлама қалай шешім қабылдайды?', 'Дверь мэрии должна открываться только в рабочее время. Как программа принимает решение?', 'The City Hall door must open only during working hours. How does a program decide?'),
  cards: [
    { h: t('if және else', 'if и else', 'if and else'), p: t('Шарт ақиқат болса — if бөлігі, жалған болса — else бөлігі орындалады.', 'Если условие истинно — выполняется if, если ложно — else.', 'If the condition is true, the if part runs; otherwise the else part runs.'), code: 'hour = 10\nif hour >= 9:\n    print("open")\nelse:\n    print("closed")' },
    { h: t('Салыстыру', 'Сравнение', 'Comparison'), p: t('== тең, != тең емес, >= үлкен не тең, <= кіші не тең.', '== равно, != не равно, >= больше или равно, <= меньше или равно.', '== equal, != not equal, >= at least, <= at most.'), code: 'print(5 == 5, 5 != 5, 5 >= 6, 4 <= 4)' },
    { h: t('and: екеуі де', 'and: оба сразу', 'and: both'), p: t('and екі шарт та ақиқат болғанда ғана ақиқат.', 'and истинно, только если истинны оба условия.', 'and is true only when both conditions are true.'), code: 'hour = 20\nif hour >= 9 and hour < 18:\n    print("open")\nelse:\n    print("closed")' },
  ],
  voc: [['if / else', t('егер / әйтпесе', 'если / иначе', 'when true / otherwise')], ['and', t('және', 'и', 'both are true')], ['condition', t('шарт', 'условие', 'true or false check')]],
  algo: `in hour
if hour >= 9 and hour < 18
  out "open"
else
  out "closed"`,
  ex: 'hour = int(input())\nif hour >= 9 and hour < 18:\n    print("open")\nelse:\n    print("closed")\n', exo: { in: ['10', '18', '7'] },
  quiz: [
    p('a = 7\nif a > 7:\n    print("big")\nelse:\n    print("small")', 'small', 'big', 'big\nsmall', '7'),
    p('print(5 > 3 and 2 > 4)', 'False', 'True', '5', 'None'),
    m(t('«n 10-нан кем емес» қалай жазылады?', 'Как записать «n не меньше 10»?', 'How do you write “n is at least 10”?'), 'n >= 10', 'n > 10', 'n <= 10', 'n => 10'),
  ],
  ms: [
    o(t('Температураны оқы: 0-ден төмен болса ice, әйтпесе water.', 'Прочитай температуру: ниже 0 — ice, иначе water.', 'Read a temperature: below 0 print ice, otherwise water.'), 'temp = int(input())\nif temp < 0:\n    print("ice")\nelse:\n    print("water")', { in: ['-5', '0', '12'] }),
    g(t('Жасы 7-ден 17-ге дейін (қоса алғанда) болса student, әйтпесе visitor.', 'Если возраст от 7 до 17 включительно — student, иначе visitor.', 'If the age is 7 to 17 inclusive print student, otherwise visitor.'), 'age = int(input())\nif age ⟦>=⟧ 7 ⟦and⟧ age <= 17:\n    print("student")\n⟦else⟧:\n    print("visitor")', { in: ['7', '17', '18', '6'] }),
    c(t('Санды оқы. Жұп болса even, тақ болса odd шығар.', 'Прочитай число. Если чётное — even, иначе odd.', 'Read a number. Print even if it is even, otherwise odd.'), 'n = int(input())\nif n % 2 == 0:\n    print("even")\nelse:\n    print("odd")', { in: ['4', '7', '0'], req: ['if', 'else'] }),
    d(t('Лифт: салмақ 400-ден аспаса go, асса overload шығуы керек.', 'Лифт: если вес не больше 400 — go, иначе overload.', 'Lift: if the weight is at most 400 print go, otherwise overload.'), 'weight = int(input())\nif weight <= 400:\n    print("go")\nelse:\n    print("overload")', [['weight <= 400:', 'weight < 400'], ['int(input())', 'input()']], { in: ['400', '401', '80'] }),
    x(t('Мэрия күзетшісі: 2 енгізу, and бар шарт, if және else, түсінікті хабарламалар.', 'Охранник мэрии: 2 ввода, условие с and, if и else, понятные сообщения.', 'City Hall guard: 2 inputs, a condition with and, if and else, clear messages.'), 'hour = int(input("Hour: "))\nbadge = input("Badge: ")\nif hour >= 8 and badge == "yes":\n    print("Come in")\nelse:\n    print("Please wait")', ['call:input*2', 'and', 'if', 'else'], { in: ['9|yes', '7|no'] }),
  ],
},
{ // 18 elif
  ask: t('Жолдағы бағдаршамда үш түс бар. Екі тармақ жеткіліксіз болса, не істейміз?', 'У светофора три цвета. Что делать, если двух ветвей мало?', 'A traffic light has three colours. What if two branches are not enough?'),
  cards: [
    { h: t('elif', 'elif', 'elif'), p: t('elif келесі шартты тексереді. Алғашқы ақиқат тармақ орындалады, қалғандары өткізіледі.', 'elif проверяет следующее условие. Выполняется первая истинная ветвь, остальные пропускаются.', 'elif checks the next condition. The first true branch runs and the rest are skipped.'), code: 'light = "yellow"\nif light == "red":\n    print("stop")\nelif light == "yellow":\n    print("wait")\nelse:\n    print("go")' },
    { h: t('Реті маңызды', 'Порядок важен', 'Order matters'), p: t('Үлкен шектен бастап тексер, әйтпесе қате тармақ орындалады.', 'Начинай с большей границы, иначе сработает не та ветвь.', 'Start with the largest limit, or the wrong branch will run.'), code: 'speed = 95\nif speed > 90:\n    print("fine")\nelif speed > 60:\n    print("warning")\nelse:\n    print("ok")' },
    { h: t('or: кемінде біреуі', 'or: хотя бы одно', 'or: at least one'), p: t('or шарттардың бірі ақиқат болса, ақиқат.', 'or истинно, если истинно хотя бы одно условие.', 'or is true when at least one condition is true.'), code: 'car = "ambulance"\nif car == "police" or car == "ambulance":\n    print("give way")' },
  ],
  voc: [['elif', t('әйтпесе, егер', 'иначе если', 'otherwise, if')], ['or', t('немесе', 'или', 'at least one is true')], ['branch', t('тармақ', 'ветвь', 'one path')]],
  algo: `in light
if light == "red"
  out "stop"
else
  if light == "yellow"
    out "wait"
  else
    out "go"`,
  ex: 'light = input()\nif light == "red":\n    print("stop")\nelif light == "yellow":\n    print("wait")\nelse:\n    print("go")\n', exo: { in: ['red', 'yellow', 'green'] },
  quiz: [
    p('n = 50\nif n > 60:\n    print("A")\nelif n > 40:\n    print("B")\nelif n > 20:\n    print("C")', 'B', 'C', 'B\nC', 'A'),
    p('print(1 > 5 or 3 == 3)', 'True', 'False', '3', '1'),
    m(t('elif неше рет жазылуы мүмкін?', 'Сколько раз можно написать elif?', 'How many elif parts may you write?'), t('Қанша керек болса', 'Сколько нужно', 'As many as needed'), t('Тек бір рет', 'Только один', 'Only one'), t('Екі рет', 'Два', 'Exactly two')),
  ],
  ms: [
    o(t('Жылдамдық: 90-нан асса fine, 60-тан асса warning, әйтпесе ok.', 'Скорость: больше 90 — fine, больше 60 — warning, иначе ok.', 'Speed: over 90 print fine, over 60 warning, otherwise ok.'), 'speed = int(input())\nif speed > 90:\n    print("fine")\nelif speed > 60:\n    print("warning")\nelse:\n    print("ok")', { in: ['100', '70', '60'] }),
    g(t('Бос орын: 0 болса full, 5-тен аз болса few, әйтпесе free.', 'Свободные места: 0 — full, меньше 5 — few, иначе free.', 'Parking spaces: 0 is full, fewer than 5 is few, otherwise free.'), 'spaces = int(input())\nif spaces ⟦==⟧ 0:\n    print("full")\n⟦elif⟧ spaces < ⟦5⟧:\n    print("few")\n⟦else⟧:\n    print("free")', { in: ['0', '3', '5', '20'] }),
    c(t('Көлік түрін оқы: bus не tram — public, bike — green, басқасы — private.', 'Прочитай вид транспорта: bus или tram — public, bike — green, другое — private.', 'Read a vehicle: bus or tram is public, bike is green, anything else is private.'), 'v = input()\nif v == "bus" or v == "tram":\n    print("public")\nelif v == "bike":\n    print("green")\nelse:\n    print("private")', { in: ['bus', 'tram', 'bike', 'car'], req: ['elif', 'or'] }),
    d(t('Ұпай: 90 және одан жоғары — A, 70 және одан жоғары — B, әйтпесе C. Ретін түзет.', 'Баллы: от 90 — A, от 70 — B, иначе C. Исправь порядок и ошибку.', 'Points: 90 or more is A, 70 or more is B, otherwise C. Fix the order and the error.'), 'n = int(input())\nif n >= 90:\n    print("A")\nelif n >= 70:\n    print("B")\nelse:\n    print("C")', [['if n >= 90:\n    print("A")\nelif n >= 70:\n    print("B")', 'if n >= 70:\n    print("B")\nelse if n >= 90:\n    print("A")']], { in: ['95', '90', '75', '10'] }),
    x(t('Жол көмекшісі: кемінде 4 тармақ (if, 2 elif, else) және or қолдан.', 'Дорожный помощник: минимум 4 ветви (if, 2 elif, else) и or.', 'Road assistant: at least 4 branches (if, 2 elif, else) and or.'), 'w = input()\nif w == "ice" or w == "snow":\n    print("40 km/h")\nelif w == "rain":\n    print("60 km/h")\nelif w == "fog":\n    print("lights on")\nelse:\n    print("normal")', ['if', 'elif*2', 'else', 'or'], { in: ['snow', 'fog', 'sun'] }),
  ],
},
{ // 19 not + compound
  ask: t('Ақылды үйдің есігі бірнеше шартты қатар тексереді: кілт, уақыт, дабыл. Оларды қалай біріктіреміз?', 'Умная дверь проверяет сразу несколько условий: ключ, время, тревогу. Как их объединить?', 'A smart door checks several conditions at once: key, time, alarm. How do we combine them?'),
  cards: [
    { h: t('not: керісінше', 'not: наоборот', 'not: the opposite'), p: t('not True — False, not False — True.', 'not True — это False, not False — True.', 'not True is False, and not False is True.'), code: 'alarm = False\nif not alarm:\n    print("safe")' },
    { h: t('Амалдар реті', 'Порядок операций', 'Order of operators'), p: t('Алдымен not, содан соң and, соңында or. Күмәндансаң, жақша қой.', 'Сначала not, затем and, потом or. Сомневаешься — ставь скобки.', 'not first, then and, then or. If unsure, use brackets.'), code: 'print(True or False and False)\nprint((True or False) and False)' },
    { h: t('Кірістірілген if', 'Вложенный if', 'Nested if'), p: t('Бір if ішінде екінші if болуы мүмкін.', 'Внутри одного if может быть другой.', 'One if can contain another.'), code: 'key = True\nhour = 23\nif key:\n    if hour > 22:\n        print("quiet mode")\n    else:\n        print("welcome")' },
  ],
  voc: [['not', t('емес', 'не', 'the opposite')], ['compound condition', t('құрама шарт', 'составное условие', 'joined conditions')], ['nested', t('кірістірілген', 'вложенный', 'one inside another')]],
  algo: `in key
in alarm
if key == "yes" and not alarm == "on"
  out "open"
else
  out "locked"`,
  ex: 'key = input()\nalarm = input()\nif key == "yes" and not alarm == "on":\n    print("open")\nelse:\n    print("locked")\n', exo: { in: ['yes|off', 'yes|on', 'no|off'] },
  quiz: [
    p('print(not 3 > 5)', 'True', 'False', '3', 'not'),
    p('print(True or False and False)', 'True', 'False', 'None', 'True False'),
    p('a = 4\nif a > 2 and not a == 4:\n    print("yes")\nelse:\n    print("no")', 'no', 'yes', 'yes\nno', '4'),
  ],
  ms: [
    o(t('Жарық: motion yes және күндіз емес (day no) болса on, әйтпесе off.', 'Свет: если motion yes и не день (day no) — on, иначе off.', 'Light: if motion is yes and it is not day (day no) print on, otherwise off.'), 'motion = input()\nday = input()\nif motion == "yes" and not day == "yes":\n    print("on")\nelse:\n    print("off")', { in: ['yes|no', 'yes|yes', 'no|no'] }),
    g(t('Жылыту: температура 18-ден төмен және терезе ашық емес болса heat, әйтпесе stop.', 'Отопление: если температура ниже 18 и окно не открыто — heat, иначе stop.', 'Heating: if the temperature is below 18 and the window is not open print heat, otherwise stop.'), 'temp = int(input())\nwindow = input()\nif temp ⟦<⟧ 18 ⟦and⟧ ⟦not⟧ window == "open":\n    print("heat")\nelse:\n    print("stop")', { in: ['15|closed', '15|open', '20|closed'] }),
    c(t('Жас пен билетті оқы. Билет yes және (жас 7-ден кіші немесе 60-тан үлкен) — free; билет yes — pay; әйтпесе stop.', 'Прочитай возраст и билет. Если билет yes и (возраст меньше 7 или больше 60) — free; если билет yes — pay; иначе stop.', 'Read age and ticket. If ticket is yes and (age under 7 or over 60) print free; if ticket is yes print pay; otherwise stop.'), 'age = int(input())\nticket = input()\nif ticket == "yes" and (age < 7 or age > 60):\n    print("free")\nelif ticket == "yes":\n    print("pay")\nelse:\n    print("stop")', { in: ['5|yes', '65|yes', '30|yes', '5|no'], req: ['and', 'or'] }),
    d(t('Дабыл: (есік open немесе терезе open) және үйде ешкім жоқ (home no) болса alarm, әйтпесе calm.', 'Сигнализация: если (дверь open или окно open) и дома никого (home no) — alarm, иначе calm.', 'Alarm: if (door open or window open) and nobody is home (home no) print alarm, otherwise calm.'), 'door = input()\nwindow = input()\nhome = input()\nif (door == "open" or window == "open") and home == "no":\n    print("alarm")\nelse:\n    print("calm")', [['(door == "open" or window == "open") and', 'door == "open" or window == "open" and'], ['home == "no"', 'home = "no"']], { in: ['open|closed|yes', 'open|closed|no', 'closed|open|no', 'closed|closed|no'] }),
    x(t('Ақылды есік жүйесі: кемінде 3 енгізу; and, or, not операторларының үшеуін де қолдан.', 'Система умной двери: минимум 3 ввода; используй and, or и not.', 'Smart door system: at least 3 inputs; use and, or and not.'), 'who = input()\nhour = int(input())\nalarm = input()\nif (who == "owner" or who == "guest") and not alarm == "on":\n    if hour > 22:\n        print("open quietly")\n    else:\n        print("open")\nelse:\n    print("locked")', ['call:input*3', 'and', 'or', 'not', 'else'], { in: ['owner|23|off', 'robot|10|off'] }),
  ],
},
{ // 20 library functions len round
  ask: t('Бизнес орталығы бағаларды дөңгелектеп, атаулардың ұзындығын тексеруі керек. Дайын құрал бар ма?', 'Бизнес-центру нужно округлять цены и проверять длину названий. Есть ли готовый инструмент?', 'The Business Center must round prices and check name lengths. Is there a ready-made tool?'),
  cards: [
    { h: t('Функция шақыру', 'Вызов функции', 'Calling a function'), p: t('Функция — дайын бағдарлама бөлігі. Атын жазып, жақшаға мән береміз.', 'Функция — готовый кусочек программы. Пишем имя и передаём значение в скобках.', 'A function is a ready piece of code. Write its name and give a value in brackets.'), code: 'print(len("Aqtau"))' },
    { h: t('len()', 'len()', 'len()'), p: t('len() мәтіндегі таңбалар санын қайтарады, бос орын да саналады.', 'len() возвращает число символов в тексте, пробелы тоже считаются.', 'len() returns the number of characters, spaces included.'), code: 'print(len("City Hall"))' },
    { h: t('round()', 'round()', 'round()'), p: t('round(x) бүтінге, round(x, 2) екі ондық таңбаға дейін дөңгелектейді.', 'round(x) округляет до целого, round(x, 2) — до двух знаков.', 'round(x) rounds to a whole number, round(x, 2) to two decimals.'), code: 'print(round(3.7))\nprint(round(3.14159, 2))' },
  ],
  voc: [['function', t('функция', 'функция', 'ready piece of code')], ['argument', t('аргумент', 'аргумент', 'value passed in')], ['call', t('шақыру', 'вызов', 'use a function')]],
  algo: `in name
do n = len(name)
if n > 8
  out "too long"
else
  out "ok"`,
  ex: 'name = input()\nn = len(name)\nif n > 8:\n    print("too long")\nelse:\n    print("ok")\n', exo: { in: ['Sky', 'Technology'] },
  quiz: [
    p('print(len("Python"))', '6', '5', '7', 'Python'),
    p('print(round(7.268, 1))', '7.3', '7.2', '7', '7.27'),
    p('print(len("a b"))', '3', '2', '1', '4'),
  ],
  ms: [
    o(t('Құпиясөзді оқы: ұзындығы 8-ден аз болса weak, әйтпесе strong.', 'Прочитай пароль: короче 8 символов — weak, иначе strong.', 'Read a password: shorter than 8 characters is weak, otherwise strong.'), 'password = input()\nif len(password) < 8:\n    print("weak")\nelse:\n    print("strong")', { in: ['abc', 'citylight', '12345678'] }),
    g(t('Бағаны екі ондық таңбаға дейін дөңгелекте.', 'Округли цену до двух знаков.', 'Round the price to two decimals.'), 'price = float(input())\nprint(⟦round⟧(price, ⟦2⟧))', { in: ['12.3456', '5.119'] }),
    c(t('Екі сөз оқы. Ұзынырағының ұзындығын шығар; тең болса, same.', 'Прочитай два слова. Выведи длину более длинного; если равны — same.', 'Read two words. Print the length of the longer one; if equal, print same.'), 'a = input()\nb = input()\nif len(a) > len(b):\n    print(len(a))\nelif len(b) > len(a):\n    print(len(b))\nelse:\n    print("same")', { in: ['bus|metro', 'robot|car', 'city|park'], req: ['call:len*2'] }),
    d(t('Үш бағаның орташасын бір ондық таңбамен шығару керек.', 'Нужно вывести среднее трёх цен с одним знаком.', 'Print the mean of three prices with one decimal.'), 'a = float(input())\nb = float(input())\nc = float(input())\nprint(round((a + b + c) / 3, 1))', [['round((a + b + c) / 3, 1)', 'round(a + b + c / 3)'], ['c = float(input())', 'c = input()']], { in: ['10|11|13', '2.5|2.5|3'] }),
    x(t('Компания атауын тексеруші: len және round қолдан, кемінде 3 тармақ.', 'Проверка названия компании: используй len и round, минимум 3 ветви.', 'Company name checker: use len and round, with at least 3 branches.'), 'name = input()\nprice = float(input())\nn = len(name)\nif n < 3:\n    print("too short")\nelif n > 12:\n    print("too long")\nelse:\n    print("ok, cost", round(n * price, 2))', ['call:len', 'call:round', 'if', 'elif|else*2'], { in: ['Nova|2.345'] }),
  ],
},
{ // 21 max min
  ask: t('Энергия стансасы ең жоғары және ең төмен жүктемені білуі керек. Бір жолмен табуға бола ма?', 'Энергостанции нужно знать самую высокую и низкую нагрузку. Можно ли найти их одной строкой?', 'The power station needs the highest and lowest load. Can one line find them?'),
  cards: [
    { h: t('max() және min()', 'max() и min()', 'max() and min()'), p: t('max() ең үлкен, min() ең кіші мәнді қайтарады.', 'max() возвращает наибольшее, min() — наименьшее значение.', 'max() returns the largest value, min() the smallest.'), code: 'print(max(40, 75, 60))\nprint(min(40, 75, 60))' },
    { h: t('Нәтижені сақтау', 'Сохранить результат', 'Save the result'), p: t('Функция қайтарған мәнді айнымалыға салып, есептеуге болады.', 'Результат функции можно сохранить в переменную и использовать дальше.', 'You can store what a function returns and use it later.'), code: 'top = max(40, 75, 60)\nlow = min(40, 75, 60)\nprint(top - low)' },
    { h: t('Функция ішінде функция', 'Функция в функции', 'Function inside a function'), p: t('round(max(a, b)) — алдымен ішкісі есептеледі.', 'round(max(a, b)) — сначала вычисляется внутренняя.', 'round(max(a, b)): the inner one is worked out first.'), code: 'print(round(max(3.4, 8.7)))' },
  ],
  voc: [['max', t('ең үлкен', 'наибольшее', 'largest')], ['min', t('ең кіші', 'наименьшее', 'smallest')], ['return', t('қайтару', 'вернуть', 'give back a value')]],
  algo: `in a
in b
in c
do top = max(a, b, c)
if top > 80
  out "danger"
else
  out "normal"`,
  ex: 'a = int(input())\nb = int(input())\nc = int(input())\ntop = max(a, b, c)\nif top > 80:\n    print("danger")\nelse:\n    print("normal")\n', exo: { in: ['40|90|60', '10|20|30'] },
  quiz: [
    p('print(max(4, 9, 2))', '9', '4', '2', '15'),
    p('print(max(3, 8) - min(3, 8))', '5', '11', '8', '3'),
    p('print(round(min(4.6, 9.1)))', '5', '4', '4.6', '9'),
  ],
  ms: [
    o(t('Үш жүктемені оқып, ең үлкені мен ең кішісінің айырмасын шығар.', 'Прочитай три нагрузки и выведи разницу между наибольшей и наименьшей.', 'Read three loads and print the difference between the largest and smallest.'), 'a = int(input())\nb = int(input())\nc = int(input())\ntop = max(a, b, c)\nlow = min(a, b, c)\nprint(top - low)', { in: ['40|75|60', '5|5|5'] }),
    g(t('Ең арзан және ең қымбат тарифті жеке жолдарға шығар.', 'Выведи самый дешёвый и самый дорогой тариф на разных строках.', 'Print the cheapest and the most expensive tariff on separate lines.'), 'a = float(input())\nb = float(input())\nprint(⟦min⟧(a, b))\nprint(⟦max⟧(a, b))', { in: ['12.5|9.9', '3|8'] }),
    c(t('Үш ұпай оқы. Ең төменгісін алып тастап, қалған екеуінің қосындысын шығар.', 'Прочитай три оценки. Отбрось наименьшую и выведи сумму двух остальных.', 'Read three scores. Drop the lowest and print the sum of the other two.'), 'a = int(input())\nb = int(input())\nc = int(input())\nprint(a + b + c - min(a, b, c))', { in: ['7|9|4', '10|10|10', '1|5|8'], req: ['call:min'] }),
    d(t('Жүктеме 0 мен 100 аралығында қалуы керек: аз болса 0, көп болса 100 шығады.', 'Нагрузка должна оставаться от 0 до 100: меньше — 0, больше — 100.', 'The load must stay between 0 and 100: lower becomes 0, higher becomes 100.'), 'n = int(input())\nn = max(0, min(100, n))\nprint(n)', [['max(0, min(100, n))', 'min(0, max(100, n))'], ['int(input())', 'input()']], { in: ['-5', '50', '150'] }),
    x(t('Энергия есебі: кемінде 3 енгізу; max, min, round қолданып, қорытынды мен кеңес шығар.', 'Отчёт по энергии: минимум 3 ввода; max, min, round, вывод и совет.', 'Energy report: at least 3 inputs; use max, min and round, print a summary and advice.'), 'a = float(input())\nb = float(input())\nc = float(input())\ntop = max(a, b, c)\nprint("Peak:", top)\nprint("Lowest:", min(a, b, c))\nprint("Mean:", round((a + b + c) / 3, 1))\nif top > 80:\n    print("Save energy!")\nelse:\n    print("All good")', ['call:input*3', 'call:max', 'call:min', 'call:round', 'if'], { in: ['40|90|61'] }),
  ],
},
{ // 22 random
  ask: t('Саябақтағы ойын автоматы әр жолы әртүрлі сан шығаруы керек. Компьютер кездейсоқ санды қайдан алады?', 'Игровой автомат в парке должен каждый раз показывать новое число. Откуда компьютер берёт случайность?', 'A park game must show a different number each time. Where does a computer get random numbers?'),
  cards: [
    { h: t('random кітапханасы', 'Библиотека random', 'The random library'), p: t('import random жолынан кейін random.random() 0 мен 1 арасындағы бөлшек сан береді.', 'После import random функция random.random() даёт дробное число от 0 до 1.', 'After import random, random.random() gives a decimal from 0 up to 1.'), code: 'import random\nprint(random.random())' },
    { h: t('Бүтін кездейсоқ сан', 'Случайное целое', 'Random whole number'), p: t('random.randint(1, 6) 1-ден 6-ға дейінгі бүтін сан береді, екі шеті де кіреді.', 'random.randint(1, 6) даёт целое от 1 до 6, оба конца входят.', 'random.randint(1, 6) gives a whole number from 1 to 6, both ends included.'), code: 'import random\nprint(random.randint(1, 6))' },
    { h: t('Ықтималдық', 'Вероятность', 'Probability'), p: t('random.random() < 0.3 шарты шамамен 30% жағдайда ақиқат.', 'Условие random.random() < 0.3 истинно примерно в 30% случаев.', 'The condition random.random() < 0.3 is true about 30% of the time.'), code: 'import random\nif random.random() < 0.3:\n    print("rain")\nelse:\n    print("sun")' },
  ],
  voc: [['random', t('кездейсоқ', 'случайный', 'by chance')], ['library', t('кітапхана', 'библиотека', 'collection of functions')], ['randint', t('кездейсоқ бүтін сан', 'случайное целое', 'random whole number')]],
  algo: `do dice = random.randint(1, 6)
if dice == 6
  out "win"
else
  out "try again"`,
  ex: 'import random\ndice = random.randint(1, 6)\nif dice == 6:\n    print("win")\nelse:\n    print("try again")\n',
  quiz: [
    m(t('random.randint(1, 3) қандай мән бере алмайды?', 'Какое значение не может вернуть random.randint(1, 3)?', 'Which value can random.randint(1, 3) never return?'), '0', '1', '2', '3'),
    m(t('random.random() қандай сан қайтарады?', 'Какое число возвращает random.random()?', 'What does random.random() return?'), t('0-ден 1-ге дейінгі бөлшек', 'Дробное от 0 до 1', 'A decimal from 0 to 1'), t('1-ден 100-ге дейінгі бүтін', 'Целое от 1 до 100', 'A whole number 1–100'), t('Мәтін', 'Текст', 'Text')),
    p('import random\nn = random.randint(5, 5)\nprint(n)', '5', '0', '1', '10'),
  ],
  ms: [
    o(t('1-ден 10-ға дейін кездейсоқ билет нөмірін жасап, шығар.', 'Создай случайный номер билета от 1 до 10 и выведи его.', 'Make a random ticket number from 1 to 10 and print it.'), 'import random\nnumber = random.randint(1, 10)\nprint(number)'),
    g(t('Монета: random.random() 0.5-тен кіші болса heads, әйтпесе tails.', 'Монета: если random.random() меньше 0.5 — heads, иначе tails.', 'Coin: if random.random() is below 0.5 print heads, otherwise tails.'), '⟦import⟧ random\nif random.⟦random⟧() < ⟦0.5⟧:\n    print("heads")\nelse:\n    print("tails")'),
    c(t('Екі сүйек (randint 1–6): алдымен біріншісін, сосын екіншісін лақтыр. Қосындысын және үлкенін жеке жолдарға шығар.', 'Два кубика (randint 1–6): сначала первый, потом второй. Выведи сумму и большее на разных строках.', 'Two dice (randint 1–6): roll the first, then the second. Print the sum and the larger one on separate lines.'), 'import random\na = random.randint(1, 6)\nb = random.randint(1, 6)\nprint(a + b)\nprint(max(a, b))', { req: ['call:randint*2', 'call:max'] }),
    d(t('Ойын: 1–6 аралығында лақтыр; 4 және одан жоғары болса win, әйтпесе lose; алдымен санды шығар.', 'Игра: бросок 1–6; 4 и больше — win, иначе lose; сначала выведи число.', 'Game: roll 1–6; 4 or more is win, otherwise lose; print the number first.'), 'import random\nn = random.randint(1, 6)\nprint(n)\nif n >= 4:\n    print("win")\nelse:\n    print("lose")', [['import random\n', ''], ['if n >= 4:', 'if n => 4:']]),
    x(t('Саябақ ойыны: random, max немесе min, if/else қолданып, әділ ереже ойлап тап.', 'Игра для парка: придумай честное правило с random, max или min и if/else.', 'Park game: invent a fair rule with random, max or min, and if/else.'), 'import random\nyou = random.randint(1, 20)\nrobot = random.randint(1, 20)\nprint("You:", you, "Robot:", robot)\nif you == max(you, robot):\n    print("You win!")\nelse:\n    print("Robot wins!")', ['call:randint|call:random|call:choice', 'call:max|call:min', 'if', 'else']),
  ],
},
{ // 23 def
  ask: t('Робот зауыты бір есепті күніне жүз рет шығарады. Өз функциямызды жасай аламыз ба?', 'Завод роботов сто раз в день решает одну задачу. Можно ли сделать свою функцию?', 'The robot factory solves the same task 100 times a day. Can we make our own function?'),
  cards: [
    { h: t('Функция құру', 'Создание функции', 'Defining a function'), p: t('def сөзінен кейін функция аты мен параметрлері жазылады.', 'После def пишут имя функции и параметры.', 'After def write the function name and its parameters.'), code: 'def area(w, h):\n    return w * h\nprint(area(3, 4))' },
    { h: t('return', 'return', 'return'), p: t('return мәнді шақырған жерге қайтарады. print тек экранға шығарады.', 'return отдаёт значение туда, где функцию вызвали. print только показывает на экране.', 'return gives a value back to the caller. print only shows it on the screen.'), code: 'def double(n):\n    return n * 2\nx = double(5) + 1\nprint(x)' },
    { h: t('Алдымен құру, сосын шақыру', 'Сначала создать, потом вызвать', 'Define first, then call'), p: t('Функция шақырылмаса, ішіндегі код орындалмайды.', 'Пока функцию не вызвали, её код не выполняется.', 'The code inside does not run until the function is called.'), code: 'def hello():\n    return "Hi, robot"\nprint(hello())\nprint(hello())' },
  ],
  voc: [['def', t('функция анықтау', 'определить функцию', 'define a function')], ['return', t('мән қайтару', 'вернуть значение', 'give back a value')], ['parameter', t('параметр', 'параметр', 'name for an input value')]],
  algo: `in w
in h
do result = area(w, h)
out result`,
  ex: 'def area(w, h):\n    return w * h\n\nw = int(input())\nh = int(input())\nresult = area(w, h)\nprint(result)\n', exo: { in: ['3|4', '10|7'] },
  quiz: [
    p('def f(x):\n    return x + 3\nprint(f(4))', '7', '4', 'f(4)', '43'),
    p('def f(a):\n    return a * 2\nprint(f(3) + f(1))', '8', '6', '2', '62'),
    p('def f():\n    x = 5\nprint(f())', 'None', '5', '0', 'x'),
  ],
  ms: [
    o(t('double функциясын құрып, енгізілген санның екі еселенгенін шығар.', 'Создай функцию double и выведи удвоенное введённое число.', 'Define double and print twice the number entered.'), 'def double(n):\n    return n * 2\nnumber = int(input())\nprint(double(number))', { in: ['5', '12'] }),
    g(t('cost функциясы баға мен санның көбейтіндісін қайтарады.', 'Функция cost возвращает произведение цены и количества.', 'The function cost returns price times quantity.'), '⟦def⟧ cost(price, count):\n    ⟦return⟧ price * count\np = int(input())\nc = int(input())\nprint(⟦cost⟧(p, c))', { in: ['5|3', '8|10'] }),
    c(t('minutes(h, m) функциясы сағат пен минутты минутқа айналдырып қайтарсын. Екі сан оқып, нәтижесін шығар.', 'Функция minutes(h, m) переводит часы и минуты в минуты и возвращает результат. Прочитай два числа и выведи ответ.', 'minutes(h, m) returns the total number of minutes. Read two numbers and print the answer.'), 'def minutes(h, m):\n    return h * 60 + m\nh = int(input())\nm = int(input())\nprint(minutes(h, m))', { in: ['2|15', '0|40'], req: ['def', 'return'] }),
    d(t('to_f функциясы °C-ты °F-қа айналдырады: c * 9 / 5 + 32. Нәтиже шықпай тұр.', 'Функция to_f переводит °C в °F: c * 9 / 5 + 32. Результат неверный.', 'to_f converts °C to °F: c * 9 / 5 + 32. The result is wrong.'), 'def to_f(c):\n    return c * 9 / 5 + 32\nt = int(input())\nprint(to_f(t))', [['    return c', '    result = c'], ['print(to_f(t))', 'print(to_f())']], { in: ['0', '100', '25'] }),
    x(t('Робот зауыты: мән қайтаратын кемінде 2 функция құрып, екеуін де қолдан.', 'Завод роботов: создай минимум 2 функции, возвращающие значение, и используй обе.', 'Robot factory: define at least 2 functions that return values, and use both.'), 'def parts(robots):\n    return robots * 12\ndef boxes(p):\n    return p // 10 + 1\nn = int(input())\np = parts(n)\nprint("Parts:", p)\nprint("Boxes:", boxes(p))', ['def*2', 'return*2', 'call:print'], { in: ['5'] }),
  ],
},
{ // 24 def 2
  ask: t('Зерттеушілер функцияға шарт қосқысы келеді: ауа сапасын өзі бағаласын. Қалай?', 'Исследователи хотят добавить в функцию условие: пусть она сама оценивает воздух. Как?', 'Researchers want a function with a condition that rates air quality by itself. How?'),
  cards: [
    { h: t('Функция ішіндегі if', 'if внутри функции', 'if inside a function'), p: t('Әр тармақ өз return мәнін қайтара алады. return орындалған соң функция аяқталады.', 'Каждая ветвь может вернуть своё значение. После return функция завершается.', 'Each branch can return its own value. The function ends after return.'), code: 'def air(n):\n    if n > 100:\n        return "bad"\n    return "good"\nprint(air(130))\nprint(air(40))' },
    { h: t('True не False қайтару', 'Вернуть True или False', 'Return True or False'), p: t('Мұндай функцияны if ішінде бірден қолдануға болады.', 'Такую функцию можно сразу использовать в if.', 'You can use such a function directly in an if.'), code: 'def is_even(n):\n    return n % 2 == 0\nif is_even(10):\n    print("even")' },
    { h: t('Функциялар бірге', 'Функции вместе', 'Functions together'), p: t('Бір функция екіншісін шақыра алады. Үлкен есеп кішкене бөліктерге бөлінеді.', 'Одна функция может вызывать другую. Большая задача делится на маленькие.', 'One function can call another. A big task becomes small ones.'), code: 'def area(a):\n    return a * a\ndef price(a):\n    return area(a) * 3\nprint(price(4))' },
  ],
  voc: [['Boolean', t('логикалық мән', 'логическое значение', 'True or False')], ['reuse', t('қайта қолдану', 'повторное использование', 'use again')], ['result', t('нәтиже', 'результат', 'what comes back')]],
  algo: `in n
if n > 100
  do result = "bad"
else
  do result = "good"
out result`,
  ex: 'def air(n):\n    if n > 100:\n        return "bad"\n    else:\n        return "good"\n\nn = int(input())\nresult = air(n)\nprint(result)\n', exo: { in: ['130', '40', '100'] },
  quiz: [
    p('def f(n):\n    if n > 5:\n        return "A"\n    return "B"\nprint(f(5))', 'B', 'A', 'A\nB', 'None'),
    p('def big(n):\n    return n > 10\nprint(big(12))', 'True', 'False', '12', 'n > 10'),
    p('def f(a, b):\n    return max(a, b) - min(a, b)\nprint(f(3, 9))', '6', '-6', '12', '9'),
  ],
  ms: [
    o(t('is_hot функциясы 30-дан жоғары болса True қайтарады. Нәтижесін шығар.', 'Функция is_hot возвращает True, если больше 30. Выведи результат.', 'is_hot returns True above 30. Print the result.'), 'def is_hot(t):\n    return t > 30\ntemp = int(input())\nprint(is_hot(temp))', { in: ['35', '30'] }),
    g(t('level: 7-ден үлкен — high, 3-тен үлкен — medium, әйтпесе low.', 'level: больше 7 — high, больше 3 — medium, иначе low.', 'level: over 7 is high, over 3 is medium, otherwise low.'), 'def level(n):\n    if n > 7:\n        ⟦return⟧ "high"\n    ⟦elif⟧ n > 3:\n        return "medium"\n    return ⟦"low"⟧\nprint(level(int(input())))', { in: ['9', '5', '3'] }),
    c(t('discount(total) функциясы: 100-ден үлкен болса 10%, әйтпесе 0% жеңілдік жасап, төлемді қайтарсын. Соманы оқып, шығар.', 'Функция discount(total): если больше 100, скидка 10%, иначе без скидки; вернуть сумму к оплате. Прочитай сумму и выведи.', 'discount(total): over 100 take 10% off, otherwise nothing; return the amount to pay. Read a total and print it.'), 'def discount(total):\n    if total > 100:\n        return total * 0.9\n    return total\nprint(discount(float(input())))', { in: ['200', '100', '50'], req: ['def', 'return', 'if'] }),
    d(t('is_password_ok: ұзындығы кемінде 8 және "12345678" емес болса True. Қателерді тап.', 'is_password_ok: True, если длина не меньше 8 и пароль не "12345678". Найди ошибки.', 'is_password_ok is True if the length is at least 8 and it is not "12345678". Find the errors.'), 'def is_password_ok(p):\n    return len(p) >= 8 and p != "12345678"\nprint(is_password_ok(input()))', [['len(p) >= 8 and', 'len(p) > 8 or'], ['print(is_password_ok(input()))', 'print(is_password_ok)']], { in: ['12345678', 'abcdefgh', 'abc', 'longpassword'] }),
    x(t('Зертхана көмекшісі: ішінде if бар кемінде 2 функция, бірі екіншісінің нәтижесін қолдансын.', 'Помощник лаборатории: минимум 2 функции с if, одна использует результат другой.', 'Lab assistant: at least 2 functions with if, one using the result of the other.'), 'def quality(n):\n    if n > 100:\n        return "bad"\n    return "good"\ndef advice(n):\n    if quality(n) == "bad":\n        return "Stay inside"\n    return "Go for a walk"\nprint(advice(int(input())))', ['def*2', 'return*3', 'if*2'], { in: ['150', '20'] }),
  ],
},
{ // 25 decision-making systems + AI risks (SA)
  ask: t('Инновация мұнарасында кеңесші жүйе бар. Ол «білімді» қалай сақтайды?', 'В Башне инноваций работает система-советчик. Как она хранит «знания»?', 'Innovation Tower has an advice system. How does it store “knowledge”?'),
  cards: [
    { h: t('Білім — ережелер', 'Знания как правила', 'Knowledge as rules'), p: t('Сарапшы білімін «ЕГЕР ..., ОНДА ...» ережелері түрінде жазуға болады.', 'Знания эксперта можно записать правилами «ЕСЛИ ..., ТО ...».', 'Expert knowledge can be written as IF … THEN … rules.'), code: 'def advise(temp, rain):\n    if rain and temp < 10:\n        return "coat and umbrella"\n    if rain:\n        return "umbrella"\n    return "nothing special"\nprint(advise(5, True))' },
    { h: t('Білім — модель', 'Знания как модель', 'Knowledge as a model'), p: t('Модель деректерден шекті немесе заңдылықты өзі табады, мысалы, орташа мән.', 'Модель сама находит порог или закономерность в данных, например среднее.', 'A model finds a limit or pattern from data, for example a mean.'), code: 'past = [20, 24, 28]\nlimit = sum(past) / len(past)\nprint("limit from data:", limit)\nprint(27 > limit)' },
    { h: t('ЖИ жазған код', 'Код, написанный ИИ', 'AI-generated code'), p: t('Ол дұрыс көрінсе де, қатесі, қауіпті командасы немесе жоқ функциясы болуы мүмкін. Оқы, тексер, содан соң ғана қолдан.', 'Он может выглядеть верно, но содержать ошибку, опасную команду или несуществующую функцию. Прочитай, проверь и только потом используй.', 'It may look right but contain a mistake, a dangerous command or a function that does not exist. Read it, test it, then use it.') },
  ],
  voc: [['rule', t('ереже', 'правило', 'IF … THEN …')], ['model', t('модель', 'модель', 'pattern learned from data')], ['risk', t('қауіп', 'риск', 'something that may go wrong')]],
  algo: `in temp
in rain
if rain == "yes" and temp < 10
  out "coat and umbrella"
else
  if rain == "yes"
    out "umbrella"
  else
    out "nothing special"`,
  ex: 'temp = int(input())\nrain = input()\nif rain == "yes" and temp < 10:\n    print("coat and umbrella")\nelif rain == "yes":\n    print("umbrella")\nelse:\n    print("nothing special")\n', exo: { in: ['5|yes', '20|yes', '5|no'] },
  quiz: [
    m(t('ЖИ жазған кодты іске қоспас бұрын не істеу керек?', 'Что сделать перед запуском кода, написанного ИИ?', 'What should you do before running AI-generated code?'), t('Оқып, түсініп, тест мысалдарымен тексеру', 'Прочитать, понять и проверить на тестах', 'Read it, understand it and test it'), t('Бірден қолдану', 'Сразу использовать', 'Use it straight away'), t('Құпиясөзіңді қосу', 'Добавить в него свой пароль', 'Add your password to it')),
    m(t('«ЕГЕР ылғалдылық < 30, ОНДА суар» — бұл…', '«ЕСЛИ влажность < 30, ТО поливать» — это…', '“IF moisture < 30 THEN water the plants” is…'), t('ереже', 'правило', 'a rule'), t('деректер жиыны', 'набор данных', 'a data set'), t('қате', 'ошибка', 'an error')),
    p('past = [10, 20]\nlimit = sum(past) / len(past)\nprint(18 > limit)', 'True', 'False', '15.0', '18'),
  ],
  ms: [
    o(t('Суару жүйесі: ылғалдылық 30-дан төмен болса water, әйтпесе wait.', 'Система полива: влажность ниже 30 — water, иначе wait.', 'Watering system: moisture below 30 prints water, otherwise wait.'), 'moisture = int(input())\nif moisture < 30:\n    print("water")\nelse:\n    print("wait")', { in: ['20', '30', '70'] }),
    s(t('ЖИ жазған код туралы пікірлерді бөл: қауіпті ме, әлде қауіпсіз әрекет пе?', 'Раздели действия с кодом от ИИ: опасно или безопасно?', 'Sort these actions with AI-generated code: risky or safe?'), t('Қауіпті', 'Опасно', 'Risky'), t('Қауіпсіз', 'Безопасно', 'Safe'), [[t('Кодты оқымай, мектеп серверінде іске қосу', 'Запустить на школьном сервере, не читая', 'Run it on the school server without reading'), 0], [t('Белгілі жауабы бар мысалдармен тексеру', 'Проверить на примерах с известным ответом', 'Test it with examples you know the answer to'), 1], [t('Әр жолдың не істейтінін түсіндіру', 'Объяснить, что делает каждая строка', 'Explain what each line does'), 1], [t('Сұрауға сыныптастардың жеке деректерін жазу', 'Вписать в запрос личные данные одноклассников', 'Put classmates’ personal data in the request'), 0], [t('Белгісіз кітапхананы тексермей орнату', 'Установить неизвестную библиотеку без проверки', 'Install an unknown library without checking'), 0]]),
    c(t('Кеңесші: battery мен distance оқы. battery 20-дан аз — charge; әйтпесе distance > battery — charge first; әйтпесе drive.', 'Советчик: прочитай battery и distance. battery меньше 20 — charge; иначе если distance > battery — charge first; иначе drive.', 'Adviser: read battery and distance. battery under 20 prints charge; otherwise if distance > battery print charge first; otherwise drive.'), 'battery = int(input())\ndistance = int(input())\nif battery < 20:\n    print("charge")\nelif distance > battery:\n    print("charge first")\nelse:\n    print("drive")', { in: ['10|5', '50|80', '90|40', '20|20'] }),
    d(t('Бұл кодты ЖИ жазды: жасы 12-ден кіші немесе бойы 140-тан төмен болса no, әйтпесе yes болуы керек. Тексеріп, түзет.', 'Этот код написал ИИ: если возраст меньше 12 или рост ниже 140 — no, иначе yes. Проверь и исправь.', 'An AI wrote this code: under 12 years or below 140 cm must print no, otherwise yes. Check and fix it.'), 'age = int(input())\nheight = int(input())\nif age < 12 or height < 140:\n    print("no")\nelse:\n    print("yes")', [['age < 12 or height < 140', 'age < 12 and height < 140'], ['height = int(input())', 'height = age']], { in: ['10|150', '13|130', '12|140', '9|120'] }),
    x(t('Өз сарапшы жүйең: кемінде 2 енгізу, 3 ереже (if/elif) және функция. ЖИ кодының бір қаупін комментарийде жаз.', 'Своя экспертная система: минимум 2 ввода, 3 правила (if/elif) и функция. Опиши в комментарии один риск кода от ИИ.', 'Your own expert system: at least 2 inputs, 3 rules (if/elif) and a function. Describe one risk of AI code in a comment.'), '# Risk: AI code may ignore special cases\ndef advise(water, sun):\n    if water < 20 and sun > 5:\n        return "water now"\n    elif water < 20:\n        return "water in the evening"\n    elif sun < 2:\n        return "turn on the lamp"\n    else:\n        return "all good"\nw = int(input())\ns = int(input())\nprint(advise(w, s))', ['call:input*2', 'def', 'return*2', 'if', 'elif'], { in: ['10|6', '50|1'] }),
  ],
},
{ // 26
  ask: t('Болашақ қала шешімді адамдарға түсіндіре алуы керек. Жүйе жауабының себебін айта ала ма?', 'Город будущего должен объяснять свои решения. Может ли система назвать причину ответа?', 'The Future City must explain its decisions. Can a system tell you the reason for its answer?'),
  cards: [
    { h: t('Ұпай жинайтын жүйе', 'Система с баллами', 'A scoring system'), p: t('Әр белгіге ұпай беріп, қосындысы бойынша шешім шығаруға болады.', 'Каждому признаку можно дать баллы и решать по их сумме.', 'Give points for each feature and decide by the total.'), code: 'score = 0\nif True:\n    score = score + 2\nif 7 > 5:\n    score = score + 1\nprint(score)' },
    { h: t('Себебін көрсету', 'Показать причину', 'Show the reason'), p: t('Жақсы жүйе тек жауапты емес, себебін де шығарады.', 'Хорошая система выводит не только ответ, но и причину.', 'A good system prints the reason as well as the answer.'), code: 'speed = 70\nif speed > 60:\n    print("slow down: speed is over 60")' },
    { h: t('ЖИ кодын тексеру тізімі', 'Чек-лист для кода ИИ', 'AI code checklist'), p: t('1) Не істейтінін түсінемін бе? 2) Шектік мәндер дұрыс па? 3) Жеке дерек сұрамай ма? 4) Файл өшірмей ме?', '1) Понимаю ли я код? 2) Верны ли граничные значения? 3) Не просит ли личные данные? 4) Не удаляет ли файлы?', '1) Do I understand it? 2) Are edge values right? 3) Does it ask for personal data? 4) Does it delete files?') },
  ],
  voc: [['decision system', t('шешім қабылдау жүйесі', 'система принятия решений', 'program that chooses')], ['score', t('ұпай', 'баллы', 'points')], ['edge case', t('шектік жағдай', 'граничный случай', 'value at the limit')]],
  algo: `in cars
in bus
do score = 0
if cars > 10
  do score = score + 2
if bus == "yes"
  do score = score + 3
if score >= 3
  out "green"
else
  out "red"`,
  ex: 'cars = int(input())\nbus = input()\nscore = 0\nif cars > 10:\n    score = score + 2\nif bus == "yes":\n    score = score + 3\nif score >= 3:\n    print("green")\nelse:\n    print("red")\n', exo: { in: ['12|no', '12|yes', '3|yes', '3|no'] },
  quiz: [
    p('score = 0\nif 5 > 3:\n    score = score + 2\nif 2 > 4:\n    score = score + 5\nprint(score)', '2', '7', '0', '5'),
    m(t('ЖИ кодындағы ең қауіпті жол қайсы?', 'Какая строка в коде от ИИ самая опасная?', 'Which behaviour in AI code is the most dangerous?'), t('Барлық файлды өшіреді', 'Удаляет все файлы', 'It deletes all files'), t('Екі санды қосады', 'Складывает два числа', 'It adds two numbers'), t('Комментарий қосады', 'Добавляет комментарий', 'It adds a comment')),
    m(t('«18-ден үлкен» ережесін тексеруге ең пайдалы мәндер?', 'Какие значения лучше проверят правило «старше 18»?', 'Which values best test the rule “older than 18”?'), '17, 18, 19', '50, 60, 70', '18', '1, 2, 3'),
  ],
  ms: [
    o(t('Ұпай жүйесі: cars 10-нан көп болса 2 ұпай, rain yes болса 1 ұпай. Ұпайды шығар.', 'Система баллов: cars больше 10 — 2 балла, rain yes — 1 балл. Выведи сумму.', 'Scoring: cars over 10 gives 2 points, rain yes gives 1 point. Print the score.'), 'cars = int(input())\nrain = input()\nscore = 0\nif cars > 10:\n    score = score + 2\nif rain == "yes":\n    score = score + 1\nprint(score)', { in: ['12|yes', '12|no', '5|yes'] }),
    g(t('Себебі бар шешім: жылдамдық 60-тан асса slow down, себебімен: over 60. Әйтпесе ok.', 'Решение с причиной: скорость больше 60 — slow down: over 60, иначе ok.', 'A decision with a reason: speed over 60 prints slow down: over 60, otherwise ok.'), '⟦def⟧ decide(speed):\n    if speed ⟦>⟧ 60:\n        return "slow down: over 60"\n    ⟦return⟧ "ok"\nprint(decide(int(input())))', { in: ['61', '60', '100'] }),
    c(t('Кітапхана жүйесі: age мен late оқы. Ұпай: age < 12 — 1, late 0 — 2. Ұпай 3 болса gold, 2 болса silver, әйтпесе basic.', 'Система библиотеки: прочитай age и late. Баллы: age < 12 — 1, late равно 0 — 2. 3 балла — gold, 2 — silver, иначе basic.', 'Library system: read age and late. Points: age < 12 gives 1, late equal to 0 gives 2. 3 points is gold, 2 is silver, otherwise basic.'), 'age = int(input())\nlate = int(input())\nscore = 0\nif age < 12:\n    score = score + 1\nif late == 0:\n    score = score + 2\nif score == 3:\n    print("gold")\nelif score == 2:\n    print("silver")\nelse:\n    print("basic")', { in: ['10|0', '14|0', '10|3', '15|2'] }),
    d(t('ЖИ коды шектік мәндерде қателеседі: 0–49 low, 50–79 middle, 80 және жоғары high.', 'Код от ИИ ошибается на границах: 0–49 low, 50–79 middle, от 80 high.', 'The AI code fails at the edges: 0–49 low, 50–79 middle, 80 and over high.'), 'def grade(n):\n    if n >= 80:\n        return "high"\n    elif n >= 50:\n        return "middle"\n    return "low"\nprint(grade(int(input())))', [['n >= 80', 'n > 80'], ['n >= 50', 'n > 50']], { in: ['80', '50', '49', '79', '95'] }),
    x(t('«Ақылды шешім жүйесі» жобасы: кемінде 3 енгізу, 2 функция, құрама шарт және себебі бар жауап.', 'Проект «Система умных решений»: минимум 3 ввода, 2 функции, составное условие и ответ с причиной.', 'Smart Decision System project: at least 3 inputs, 2 functions, a compound condition and an answer with a reason.'), 'def score(cars, people, bus):\n    s = 0\n    if cars > 10 and people < 5:\n        s = s + 2\n    if bus == "yes" or cars > 20:\n        s = s + 3\n    return s\ndef decide(s):\n    if s >= 3:\n        return "green: heavy traffic or bus"\n    return "red: people can cross"\na = int(input())\nb = int(input())\nc = input()\nprint(decide(score(a, b, c)))', ['call:input*3', 'def*2', 'return*2', 'and|or', 'if*2'], { in: ['25|3|no', '4|10|no'] }),
  ],
}];
