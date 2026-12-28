import { t, R, o, g, c, d, x, p, m, type Lesson } from './dsl';
const F = { 'data.txt': '4 8 15\n16 23 42\n' };
export const g8: Lesson[] = [
{ // 17 files
  ask: t('Зауыт компьютері өшсе, бүкіл дерек жоғалады. Бағдарлама нәтижені қайда сақтай алады?', 'Если компьютер завода выключится, все данные пропадут. Где программа может их сохранить?', 'If the factory computer switches off, all data are lost. Where can a program keep them?'),
  cards: [
    { h: t('Файлды ашу және жабу', 'Открыть и закрыть файл', 'Open and close a file'), p: t('open(аты, режимі) файлды ашады: "r" — оқу, "w" — жазу, "a" — соңына қосу. Соңында close() керек.', 'open(имя, режим) открывает файл: "r" — чтение, "w" — запись, "a" — дозапись. В конце нужен close().', 'open(name, mode) opens a file: "r" read, "w" write, "a" append. Finish with close().'), code: 'f = open("log.txt", "w")\nf.write("Robot 1 ready")\nf.close()' },
    { h: t('Оқу', 'Чтение', 'Reading'), p: t('read() бүкіл мәтінді, readline() бір жолды оқиды.', 'read() читает весь текст, readline() — одну строку.', 'read() gets all the text, readline() gets one line.'), code: 'f = open("data.txt", "r")\nprint(f.readline())\nf.close()' },
    { h: t('Абайла: "w"', 'Осторожно: "w"', 'Careful with "w"'), p: t('"w" режимі файлдың ескі мазмұнын өшіреді. Сақтап қалу үшін "a" қолдан.', 'Режим "w" стирает старое содержимое. Чтобы сохранить его, используй "a".', 'Mode "w" erases the old content. Use "a" to keep it.'), code: R`f = open("log.txt", "a")
f.write("new line\n")
f.close()` },
  ],
  voc: [['open / close', t('ашу / жабу', 'открыть / закрыть', 'start / finish using a file')], ['read / write', t('оқу / жазу', 'читать / писать', 'get / save data')], ['mode', t('режим', 'режим', 'how the file is used')]],
  algo: `do f = open("log.txt", "w")
do f.write("Robot ready")
do f.close()
out "saved"`,
  ex: 'f = open("log.txt", "w")\nf.write("Robot ready")\nf.close()\nprint("saved")\n',
  quiz: [
    m(t('Файл соңына жаңа жол қосатын режим?', 'Какой режим добавляет данные в конец файла?', 'Which mode adds to the end of a file?'), '"a"', '"w"', '"r"', '"x"'),
    p('f = open("a.txt", "w")\nf.write("12")\nf.write("34")\nf.close()\nprint(open("a.txt").read())', '1234', '12\n34', '34', '12 34'),
    m(t('close() не үшін керек?', 'Зачем нужен close()?', 'Why do we call close()?'), t('Деректер толық сақталып, файл босайды', 'Данные полностью сохранятся, файл освободится', 'The data are fully saved and the file is released'), t('Файл өшіріледі', 'Файл удалится', 'The file is deleted'), t('Бағдарлама тоқтайды', 'Программа остановится', 'The program stops')),
  ],
  ms: [
    o(t('robots.txt файлына R2 деп жазып, жап.', 'Запиши R2 в файл robots.txt и закрой его.', 'Write R2 to robots.txt and close it.'), 'f = open("robots.txt", "w")\nf.write("R2")\nf.close()'),
    g(t('data.txt файлын оқып, мазмұнын экранға шығар.', 'Прочитай файл data.txt и выведи содержимое.', 'Read data.txt and print its content.'), 'f = ⟦open⟧("data.txt", ⟦"r"⟧)\ntext = f.⟦read⟧()\nf.⟦close⟧()\nprint(text)', { files: F }),
    c(t('Екі атау оқып, team.txt файлына жеке жолдарға жаз.', 'Прочитай два имени и запиши их в team.txt на отдельных строках.', 'Read two names and write them to team.txt on separate lines.'), R`a = input()
b = input()
f = open("team.txt", "w")
f.write(a + "\n")
f.write(b + "\n")
f.close()`, { in: ['Aru|Ali', 'R1|R2'], req: ['call:open', 'call:write', 'call:close|with'] }),
    d(t('log.txt файлының ескі жазбасы сақталып, соңына stop жолы қосылуы керек.', 'Старая запись в log.txt должна остаться, а в конец добавиться строка stop.', 'Keep the old text in log.txt and add a line stop at the end.'), R`f = open("log.txt", "a")
f.write("stop\n")
f.close()
print("done")`, [['"a"', '"w"'], ['f.write("stop', 'write("stop']], { files: { 'log.txt': 'start\n' } }),
    x(t('Зауыт журналы: файл құрып, кемінде 3 жол жаз, сосын оқып, экранға шығар.', 'Журнал завода: создай файл, запиши минимум 3 строки, затем прочитай и выведи.', 'Factory log: create a file, write at least 3 lines, then read and print it.'), R`f = open("log.txt", "w")
f.write("Shift 1\n")
f.write("Robots: 12\n")
f.write("Status: ok\n")
f.close()
f = open("log.txt", "r")
print(f.read())
f.close()`, ['call:open*2', 'call:write', 'call:read|call:readlines|call:readline', 'call:close|with*2']),
  ],
},
{ // 18 split join map
  ask: t('Файлда сандар бір жолда тұр: «4 8 15». Оларды қосу үшін қалай бөлеміз?', 'В файле числа записаны одной строкой: «4 8 15». Как разделить их, чтобы сложить?', 'A file holds numbers on one line: “4 8 15”. How do we split them to add them up?'),
  cards: [
    { h: t('split()', 'split()', 'split()'), p: t('split() жолды бос орын бойынша бөліп, тізім береді. split(",") үтір бойынша бөледі.', 'split() делит строку по пробелам и даёт список. split(",") делит по запятой.', 'split() cuts a string at spaces and gives a list. split(",") cuts at commas.'), code: 'print("4 8 15".split())\nprint("a,b,c".split(","))' },
    { h: t('map()', 'map()', 'map()'), p: t('map(int, ...) әр элементке int қолданады. Нәтижені айнымалыларға бірден бөлуге болады.', 'map(int, ...) применяет int к каждому элементу. Результат можно сразу разложить по переменным.', 'map(int, …) applies int to every item. You can unpack the result into variables.'), code: 'a, b, c = map(int, "4 8 15".split())\nprint(a + b + c)' },
    { h: t('join()', 'join()', 'join()'), p: t('"-".join(тізім) мәтіндерді белгімен біріктіреді.', '"-".join(список) соединяет строки через знак.', '"-".join(list) joins strings with a sign between them.'), code: 'print("-".join(["2027", "01", "18"]))' },
  ],
  voc: [['split', t('бөлу', 'разделить', 'cut into parts')], ['join', t('біріктіру', 'соединить', 'put together')], ['map', t('әрқайсысына қолдану', 'применить к каждому', 'apply to each item')]],
  algo: `do f = open("data.txt", "r")
do line = f.readline()
do f.close()
do a, b, c = map(int, line.split())
out a + b + c`,
  ex: 'f = open("data.txt", "r")\nline = f.readline()\nf.close()\na, b, c = map(int, line.split())\nprint(a + b + c)\n', exo: { files: F },
  quiz: [
    p('print("a b c".split())', "['a', 'b', 'c']", 'a b c', "['a b c']", 'abc'),
    p('print("/".join(["12", "05"]))', '12/05', "['12/05']", '12 05', '/1205'),
    p('a, b = map(int, "3 4".split())\nprint(a * b)', '12', '34', '7', '3 4'),
  ],
  ms: [
    o(t('Бір жолдан екі сан оқып, көбейтіндісін шығар.', 'Прочитай два числа из одной строки и выведи произведение.', 'Read two numbers from one line and print their product.'), 'line = input()\na, b = map(int, line.split())\nprint(a * b)', { in: ['3 4', '10 7'] }),
    g(t('Күнді 2027-01-18 түрінен 18.01.2027 түріне айналдыр.', 'Преобразуй дату из 2027-01-18 в 18.01.2027.', 'Change a date from 2027-01-18 to 18.01.2027.'), 'y, m, d = input().⟦split⟧(⟦"-"⟧)\nprint("⟦.⟧".⟦join⟧([d, m, y]))', { in: ['2027-01-18', '2026-12-05'] }),
    c(t('data.txt бірінші жолындағы үш санның ең үлкенін result.txt файлына жаз.', 'Запиши в result.txt наибольшее из трёх чисел первой строки data.txt.', 'Write the largest of the three numbers in the first line of data.txt to result.txt.'), 'f = open("data.txt")\nline = f.readline()\nf.close()\nn = max(map(int, line.split()))\nf = open("result.txt", "w")\nf.write(str(n))\nf.close()', { files: F, req: ['call:open*2', 'call:split', 'call:map'] }),
    d(t('Үтірмен бөлінген екі ондық бөлшектің қосындысы керек.', 'Нужна сумма двух дробных чисел, записанных через запятую.', 'Print the sum of two decimals separated by a comma.'), 'a, b = map(float, input().split(","))\nprint(a + b)', [['split(",")', 'split()'], ['map(float,', 'map(int,']], { in: ['1.5,2.5', '10.25,3'] }),
    x(t('Дерек өңдеуші: файл жаз, оны оқы, split және map арқылы есепте, join арқылы есеп шығар.', 'Обработчик данных: запиши файл, прочитай его, посчитай через split и map, выведи отчёт через join.', 'Data processor: write a file, read it, calculate with split and map, and report with join.'), 'f = open("load.txt", "w")\nf.write("12 40 33")\nf.close()\nf = open("load.txt")\nparts = f.read().split()\nf.close()\nprint("Sum:", sum(map(int, parts)))\nprint("Data:", " | ".join(parts))', ['call:open*2', 'call:split', 'call:map', 'call:join', 'call:write']),
  ],
},
{ // 19 for in range
  ask: t('Тұрғын ауданда 20 үйге нөмір қою керек. Бұны үш жол кодпен істеуге бола ма?', 'В районе нужно пронумеровать 20 домов. Можно ли сделать это тремя строками?', 'A district needs numbers on 20 houses. Can three lines of code do it?'),
  cards: [
    { h: t('range() нұсқалары', 'Варианты range()', 'Forms of range()'), p: t('range(5): 0–4. range(2, 6): 2–5. range(0, 10, 2): қадамы 2. Соңғы сан кірмейді.', 'range(5): 0–4. range(2, 6): 2–5. range(0, 10, 2): шаг 2. Последнее число не входит.', 'range(5): 0–4. range(2, 6): 2–5. range(0, 10, 2): step 2. The last number is not included.'), code: 'for i in range(2, 6):\n    print(i)' },
    { h: t('Қосынды жинау', 'Накопление суммы', 'Adding up'), p: t('Циклден бұрын total = 0, цикл ішінде total += i.', 'До цикла total = 0, внутри цикла total += i.', 'Before the loop total = 0, inside it total += i.'), code: 'total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)' },
    { h: t('Кері санау', 'Обратный отсчёт', 'Counting down'), p: t('Қадам теріс болуы мүмкін: range(5, 0, -1).', 'Шаг может быть отрицательным: range(5, 0, -1).', 'The step can be negative: range(5, 0, -1).'), code: 'for i in range(3, 0, -1):\n    print(i)\nprint("go")' },
  ],
  voc: [['range', t('ауқым', 'диапазон', 'row of numbers')], ['step', t('қадам', 'шаг', 'difference between numbers')], ['+=', t('қосып сақтау', 'прибавить и сохранить', 'add and store')]],
  algo: `in n
do total = 0
loop i in range(1, n + 1)
  do total = total + i
out total`,
  ex: 'n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total = total + i\nprint(total)\n', exo: { in: ['4', '10', '1'] },
  quiz: [
    p('for i in range(1, 4):\n    print(i, end=" ")', '1 2 3', '1 2 3 4', '0 1 2 3', '1 4'),
    p('print(list(range(0, 10, 3)))', '[0, 3, 6, 9]', '[0, 3, 6]', '[3, 6, 9]', '[0, 3, 6, 9, 12]'),
    p('s = 0\nfor i in range(3):\n    s += i\nprint(s)', '3', '6', '2', '0'),
  ],
  ms: [
    o(t('1-ден n-ге дейінгі үй нөмірлерін шығар: House 1, House 2, ...', 'Выведи номера домов от 1 до n: House 1, House 2, ...', 'Print house numbers from 1 to n: House 1, House 2, …'), 'n = int(input())\nfor i in range(1, n + 1):\n    print("House", i)', { in: ['3', '5'] }),
    g(t('2-ден 20-ға дейінгі (қоса) жұп сандарды бір жолдан шығар.', 'Выведи чётные числа от 2 до 20 включительно, каждое на своей строке.', 'Print the even numbers from 2 to 20 inclusive, one per line.'), 'for i ⟦in⟧ range(2, ⟦21⟧, ⟦2⟧):\n    print(i)'),
    c(t('n оқы. n-нің көбейту кестесін 1-ден 10-ға дейін шығар: 7 x 1 = 7', 'Прочитай n. Выведи таблицу умножения от 1 до 10: 7 x 1 = 7', 'Read n. Print its times table from 1 to 10: 7 x 1 = 7'), 'n = int(input())\nfor i in range(1, 11):\n    print(f"{n} x {i} = {n * i}")', { in: ['7', '12'], req: ['for'] }),
    d(t('1-ден n-ге дейінгі сандардың көбейтіндісі (факториал) керек: 5 → 120.', 'Нужно произведение чисел от 1 до n (факториал): 5 → 120.', 'Print the product of 1 to n (factorial): 5 → 120.'), 'n = int(input())\nresult = 1\nfor i in range(1, n + 1):\n    result *= i\nprint(result)', [['result = 1', 'result = 0'], ['range(1, n + 1)', 'range(1, n)']], { in: ['5', '1', '7'] }),
    x(t('Аудан жоспары: қадамы бар range және қосынды қолданып, кемінде 2 цикл жаз.', 'План района: минимум 2 цикла, range с шагом и накопление суммы.', 'District plan: at least 2 loops, a range with a step, and a running total.'), 'total = 0\nfor i in range(10, 0, -2):\n    print("Lamp", i)\nfor i in range(1, 6):\n    total += i * 4\nprint("Flats:", total)', ['for*2', 'call:range*2', 'call:print']),
  ],
},
{ // 20 for in string/list
  ask: t('Дүкен тізіміндегі әр тауарды тексеру керек. Цикл тек санмен жұмыс істей ме?', 'Нужно проверить каждый товар из списка. Работает ли цикл только с числами?', 'We must check every item on a shop list. Do loops only work with numbers?'),
  cards: [
    { h: t('Жол бойынша цикл', 'Цикл по строке', 'Loop over a string'), p: t('for ch in word: әр таңбаны кезекпен алады.', 'for ch in word: берёт символы по одному.', 'for ch in word: takes the characters one by one.'), code: 'for ch in "bus":\n    print(ch)' },
    { h: t('Тізім бойынша цикл', 'Цикл по списку', 'Loop over a list'), p: t('for item in items: әр элементті кезекпен алады.', 'for item in items: берёт элементы по одному.', 'for item in items: takes the items one by one.'), code: 'for item in ["tea", "milk"]:\n    print("Buy", item)' },
    { h: t('Санау', 'Подсчёт', 'Counting'), p: t('Цикл ішінде шартты тексеріп, санауышты арттырамыз.', 'Внутри цикла проверяем условие и увеличиваем счётчик.', 'Check a condition inside the loop and increase a counter.'), code: 'count = 0\nfor ch in "banana":\n    if ch == "a":\n        count += 1\nprint(count)' },
  ],
  voc: [['iterate', t('аралап шығу', 'перебирать', 'go through items')], ['counter', t('санауыш', 'счётчик', 'variable that counts')], ['item', t('элемент', 'элемент', 'one thing in a list')]],
  algo: `do count = 0
loop n in prices
  if n > 50
    do count = count + 1
out count`,
  ex: 'prices = list(map(int, input().split()))\ncount = 0\nfor n in prices:\n    if n > 50:\n        count = count + 1\nprint(count)\n', exo: { in: ['20 60 90', '50 51', '1 2 3'] },
  quiz: [
    p('for c in "go":\n    print(c)', 'g\no', 'go', 'g o', 'c\nc'),
    p('s = 0\nfor n in [5, 10, 20]:\n    s += n\nprint(s)', '35', '20', '3', '5\n15\n35'),
    p('k = 0\nfor c in "robot":\n    if c == "o":\n        k += 1\nprint(k)', '2', '1', '5', 'oo'),
  ],
  ms: [
    o(t('Бір жолдағы сандардың қосындысын цикл арқылы тап.', 'Найди сумму чисел в строке с помощью цикла.', 'Find the sum of the numbers on one line with a loop.'), 'numbers = map(int, input().split())\ntotal = 0\nfor n in numbers:\n    total += n\nprint(total)', { in: ['5 10 20', '1 1 1 1'] }),
    g(t('Тауарларды нөмірлеп шығар: 1. tea, 2. milk ...', 'Выведи товары с номерами: 1. tea, 2. milk ...', 'Print numbered items: 1. tea, 2. milk …'), 'items = input().⟦split⟧()\nnumber = ⟦1⟧\nfor item ⟦in⟧ items:\n    print(f"{number}. {item}")\n    number ⟦+=⟧ 1', { in: ['tea milk', 'bus tram taxi'] }),
    c(t('Сөзді оқып, ішіндегі цифрлар санын шығар (ch.isdigit() көмектеседі).', 'Прочитай слово и выведи, сколько в нём цифр (поможет ch.isdigit()).', 'Read a word and print how many digits it has (ch.isdigit() helps).'), 'word = input()\ncount = 0\nfor ch in word:\n    if ch.isdigit():\n        count += 1\nprint(count)', { in: ['a1b22', 'city', '2027'], req: ['for'] }),
    d(t('Ең үлкен сатылымды max() қолданбай табу керек.', 'Нужно найти наибольшую продажу без max().', 'Find the largest sale without max().'), 'sales = list(map(int, input().split()))\nbest = sales[0]\nfor n in sales:\n    if n > best:\n        best = n\nprint(best)', [['if n > best', 'if n < best'], ['        best = n', '        n = best']], { in: ['5 80 33', '9 3', '-5 -2 -9'] }),
    x(t('Бизнес есебі: тізім бойынша цикл, шарт, санауыш және қосынды. Нәтижені түсіндірмемен шығар.', 'Бизнес-отчёт: цикл по списку, условие, счётчик и сумма. Выведи результат с пояснением.', 'Business report: loop over a list with a condition, a counter and a sum. Label the results.'), 'sales = [120, 45, 300, 80]\ngood = 0\ntotal = 0\nfor s in sales:\n    total += s\n    if s > 100:\n        good += 1\nprint("Total:", total)\nprint("Good days:", good)', ['for', 'if', 'call:print*2', 'var*3']),
  ],
},
{ // 21 while
  ask: t('Батарея 100%-ға жеткенше зарядталады, бірақ неше сағат керегі белгісіз. Қандай цикл керек?', 'Батарея заряжается до 100%, но число часов неизвестно. Какой цикл нужен?', 'A battery charges until 100%, but we do not know how many hours. Which loop do we need?'),
  cards: [
    { h: t('while циклі', 'Цикл while', 'The while loop'), p: t('Шарт ақиқат болып тұрғанша қайталайды.', 'Повторяет, пока условие истинно.', 'Repeats while the condition is true.'), code: 'charge = 40\nwhile charge < 100:\n    charge += 25\n    print(charge)' },
    { h: t('Шексіз цикл', 'Бесконечный цикл', 'Endless loop'), p: t('Цикл ішінде шарттағы айнымалы өзгермесе, цикл тоқтамайды. Мұнда «Тоқтату» батырмасы көмектеседі.', 'Если переменная из условия не меняется внутри цикла, он не остановится. Поможет кнопка «Стоп».', 'If the variable in the condition never changes, the loop never ends. The Stop button helps.'), code: 'n = 3\nwhile n > 0:\n    print(n)\n    n -= 1' },
    { h: t('for ме, while ма?', 'for или while?', 'for or while?'), p: t('Қайталау саны белгілі — for. Шартқа байланысты — while.', 'Число повторов известно — for. Зависит от условия — while.', 'Known number of repeats: for. Depends on a condition: while.') },
  ],
  voc: [['while', t('әзірше', 'пока', 'as long as')], ['endless loop', t('шексіз цикл', 'бесконечный цикл', 'loop that never stops')], ['update', t('жаңарту', 'обновить', 'change a variable')]],
  algo: `in charge
do hours = 0
while charge < 100
  do charge = charge + 15
  do hours = hours + 1
out hours`,
  ex: 'charge = int(input())\nhours = 0\nwhile charge < 100:\n    charge = charge + 15\n    hours = hours + 1\nprint(hours)\n', exo: { in: ['40', '100', '0'] },
  quiz: [
    p('n = 1\nwhile n < 10:\n    n *= 2\nprint(n)', '16', '8', '10', '9'),
    p('n = 5\nwhile n > 2:\n    n -= 1\nprint(n)', '2', '1', '3', '5'),
    m(t('Қашан while қолданған дұрыс?', 'Когда лучше использовать while?', 'When is while the better choice?'), t('Қайталау саны алдын ала белгісіз болса', 'Когда число повторов заранее неизвестно', 'When the number of repeats is not known'), t('Дәл 10 рет қайталау керек болса', 'Когда нужно ровно 10 повторов', 'When you need exactly 10 repeats'), t('Ешқашан', 'Никогда', 'Never')),
  ],
  ms: [
    o(t('Кері санау: n-нен 1-ге дейін, соңында Start.', 'Обратный отсчёт от n до 1, в конце Start.', 'Count down from n to 1, then print Start.'), 'n = int(input())\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("Start")', { in: ['3', '5'] }),
    g(t('Қуат 50-ден асқанша екі еселенеді. Соңғы мәнін шығар.', 'Мощность удваивается, пока не превысит 50. Выведи итог.', 'Power doubles until it is over 50. Print the final value.'), 'power = int(input())\n⟦while⟧ power ⟦<=⟧ 50:\n    power ⟦*=⟧ 2\nprint(power)', { in: ['3', '50', '25'] }),
    c(t('Күн сайын 12 бірлік отын жұмсалады. fuel оқып, отын неше толық күнге жететінін while арқылы сана.', 'Каждый день тратится 12 единиц топлива. Прочитай fuel и посчитай через while, на сколько полных дней хватит.', 'Each day uses 12 units of fuel. Read fuel and count with while how many full days it lasts.'), 'fuel = int(input())\ndays = 0\nwhile fuel >= 12:\n    fuel -= 12\n    days += 1\nprint(days)', { in: ['50', '12', '5'], req: ['while'] }),
    d(t('Цикл тоқтамайды! Санның цифрлар қосындысы керек: 583 → 16.', 'Цикл не останавливается! Нужна сумма цифр числа: 583 → 16.', 'The loop never stops! Print the sum of the digits: 583 → 16.'), 'n = int(input())\ntotal = 0\nwhile n > 0:\n    total += n % 10\n    n = n // 10\nprint(total)', [['    n = n // 10\nprint(total)', 'n = n // 10\nprint(total)'], ['n % 10', 'n // 10']], { in: ['583', '7', '1000'] }),
    x(t('Энергия симуляторы: while арқылы күндер бойынша өзгерісті көрсет, соңында қорытынды шығар.', 'Симулятор энергии: покажи изменения по дням через while и выведи итог.', 'Energy simulator: show changes day by day with while and print a summary.'), 'energy = 100\nday = 0\nwhile energy > 20:\n    day += 1\n    energy -= 17\n    print(f"Day {day}: {energy}")\nprint("Recharge on day", day)', ['while', 'call:print*2', 'compare']),
  ],
},
{ // 22 while input
  ask: t('Саябақ қақпасы дұрыс код енгізілгенше сұрай беруі керек. Қалай?', 'Ворота парка должны спрашивать код, пока он не станет верным. Как?', 'The park gate must keep asking until the code is right. How?'),
  cards: [
    { h: t('Дұрыс енгізгенше сұрау', 'Спрашивать до верного ответа', 'Ask until correct'), p: t('Шарт: енгізілген код дұрыс емес болса, қайта сұра.', 'Условие: пока код неверный, спрашиваем снова.', 'Condition: while the code is wrong, ask again.'), code: 'code = "5"\ntries = 0\nwhile code != "5":\n    code = input()\n    tries += 1\nprint("open", tries)' },
    { h: t('Белгі мәні', 'Стоп-значение', 'Stop value'), p: t('Мысалы, 0 енгізілгенше сандарды қосамыз.', 'Например, складываем числа, пока не введут 0.', 'For example, add numbers until 0 is entered.'), code: 'total = 0\nn = 4\nwhile n != 0:\n    total += n\n    n -= 1\nprint(total)' },
    { h: t('Екі шарт', 'Два условия', 'Two conditions'), p: t('while шартында and қолдануға болады: код қате және әрекет қалды.', 'В условии while можно использовать and: код неверный и попытки остались.', 'You can use and in a while condition: wrong code and tries left.'), code: 'tries = 3\nlight = "red"\nwhile light == "red" and tries > 0:\n    tries -= 1\nprint(tries)' },
  ],
  voc: [['attempt', t('әрекет', 'попытка', 'one try')], ['stop value', t('тоқтату мәні', 'стоп-значение', 'value that ends input')], ['!=', t('тең емес', 'не равно', 'not equal')]],
  algo: `do total = 0
in n
while n != 0
  do total = total + n
  in n
out total`,
  ex: 'total = 0\nn = int(input())\nwhile n != 0:\n    total = total + n\n    n = int(input())\nprint(total)\n', exo: { in: ['5|3|0', '0', '10|10|10|0'] },
  quiz: [
    p('t = 0\nn = 3\nwhile n != 0:\n    t += n\n    n -= 1\nprint(t)', '6', '3', '0', '5'),
    p('a = 10\nk = 0\nwhile a > 0 and k < 2:\n    a -= 3\n    k += 1\nprint(a, k)', '4 2', '1 3', '10 0', '7 1'),
    m(t('while code != "7": циклі қашан тоқтайды?', 'Когда остановится while code != "7":?', 'When does while code != "7": stop?'), t('code "7" болғанда', 'Когда code станет "7"', 'When code becomes "7"'), t('7 рет қайталаған соң', 'После 7 повторов', 'After 7 repeats'), t('code "7" болмағанда', 'Когда code не "7"', 'When code is not "7"')),
  ],
  ms: [
    o(t('Код 2050 болғанша сұра, сосын Gate open шығар.', 'Спрашивай код, пока не введут 2050, затем выведи Gate open.', 'Ask for a code until it is 2050, then print Gate open.'), 'code = input()\nwhile code != "2050":\n    code = input()\nprint("Gate open")', { in: ['1|2|2050', '2050'] }),
    g(t('0 енгізілгенше келушілерді сана, санын шығар.', 'Считай посетителей, пока не введут 0, и выведи количество.', 'Count visitors until 0 is entered and print how many.'), 'count = 0\nage = int(input())\nwhile age ⟦!=⟧ 0:\n    count ⟦+=⟧ 1\n    age = ⟦int(input())⟧\nprint(count)', { in: ['12|15|40|0', '0'] }),
    c(t('stop сөзіне дейін сөздер оқылады. Ең ұзын сөздің ұзындығын шығар (stop есептелмейді).', 'Вводятся слова до stop. Выведи длину самого длинного (stop не считается).', 'Words are read until stop. Print the length of the longest one (stop does not count).'), 'best = 0\nword = input()\nwhile word != "stop":\n    if len(word) > best:\n        best = len(word)\n    word = input()\nprint(best)', { in: ['tree|bench|fountain|stop', 'a|stop'], req: ['while'] }),
    d(t('3 әрекет: пароль city болса welcome, 3 рет қате болса blocked.', '3 попытки: если пароль city — welcome, после трёх ошибок — blocked.', '3 tries: if the password is city print welcome, after 3 mistakes print blocked.'), 'tries = 3\nword = input()\nwhile word != "city" and tries > 1:\n    tries -= 1\n    word = input()\nif word == "city":\n    print("welcome")\nelse:\n    print("blocked")', [['and tries > 1', 'or tries > 1'], ['    tries -= 1\n', '    tries += 1\n']], { in: ['a|b|city', 'city', 'a|b|c'] }),
    x(t('Саябақ терминалы: тоқтату мәні бар while, кемінде 2 енгізу және статистика.', 'Терминал парка: while со стоп-значением, минимум 2 ввода и статистика.', 'Park terminal: a while loop with a stop value, at least 2 inputs and statistics.'), 'visitors = 0\nmoney = 0\nage = int(input())\nwhile age != 0:\n    visitors += 1\n    if age > 6:\n        money += 5\n    age = int(input())\nprint("Visitors:", visitors)\nprint("Income:", money)', ['while', 'call:input*2', 'call:print*2'], { in: ['5|12|40|0'] }),
  ],
},
{ // 23 loop control + trace
  ask: t('Робот ақаулы бөлшекті өткізіп жіберуі, ал апат болса, бірден тоқтауы керек. Циклді ортасынан қалай басқарамыз?', 'Робот должен пропускать бракованные детали, а при аварии сразу остановиться. Как управлять циклом изнутри?', 'A robot must skip faulty parts and stop at once in an emergency. How do we control a loop from inside?'),
  cards: [
    { h: t('continue және break', 'continue и break', 'continue and break'), p: t('continue келесі қайталауға өтеді, break циклді мүлде тоқтатады.', 'continue переходит к следующему повтору, break полностью останавливает цикл.', 'continue jumps to the next repeat, break stops the loop completely.'), code: 'for n in [5, -1, 7, 0, 9]:\n    if n < 0:\n        continue\n    if n == 0:\n        break\n    print(n)' },
    { h: t('Циклдегі else', 'else у цикла', 'else on a loop'), p: t('Циклдің else бөлігі break болмағанда ғана орындалады.', 'Часть else у цикла выполняется, только если не было break.', 'The else part of a loop runs only if there was no break.'), code: 'for n in [2, 4, 6]:\n    if n == 5:\n        print("found")\n        break\nelse:\n    print("not found")' },
    { h: t('Трассалау', 'Трассировка', 'Tracing'), p: t('Әр қадамда айнымалылардың мәнін кестеге жаз. Редактордағы «Қадамдап» режимі осыны көрсетеді.', 'На каждом шаге записывай значения переменных в таблицу. Это показывает режим «По шагам» в редакторе.', 'Write the variable values in a table at every step. The editor’s Step mode shows this.'), code: 's = 0\nfor i in range(1, 4):\n    s += i * i\nprint(s)' },
  ],
  voc: [['break', t('циклді тоқтату', 'прервать цикл', 'leave the loop')], ['continue', t('келесіге өту', 'перейти к следующему', 'skip to the next')], ['trace', t('трассалау', 'трассировка', 'follow step by step')]],
  algo: `do total = 0
loop n in parts
  if n > 0
    do total = total + n
out total`,
  ex: 'parts = list(map(int, input().split()))\ntotal = 0\nfor n in parts:\n    if n <= 0:\n        continue\n    total = total + n\nprint(total)\n', exo: { in: ['5 -1 7', '-3 -2', '1 2 3'], req: ['continue'] },
  quiz: [
    p('for i in range(5):\n    if i == 2:\n        continue\n    print(i, end="")', '0134', '01', '01234', '2'),
    p('for i in range(5):\n    if i == 3:\n        break\n    print(i, end="")', '012', '0123', '0124', '3'),
    p('a = 1\nb = 1\nfor i in range(4):\n    a, b = b, a + b\nprint(a)', '5', '3', '8', '4'),
  ],
  ms: [
    o(t('Сандар тізімінде 0 кездескенше бөлшектерді шығар (0 болса тоқта).', 'Выводи детали из списка, пока не встретится 0 (тогда остановись).', 'Print parts from the list until 0 appears (then stop).'), 'for n in map(int, input().split()):\n    if n == 0:\n        break\n    print(n)', { in: ['5 8 0 9', '1 2'] }),
    g(t('Теріс сандарды өткізіп, қалғанын шығар; соңында (break болмаса) done.', 'Пропусти отрицательные, остальные выведи; в конце (если не было break) — done.', 'Skip negatives and print the rest; at the end (no break) print done.'), 'for n in map(int, input().split()):\n    if n < 0:\n        ⟦continue⟧\n    if n == 99:\n        ⟦break⟧\n    print(n)\n⟦else⟧:\n    print("done")', { in: ['5 -2 7', '3 99 4'] }),
    c(t('n санының жай сан екенін тексер: бөлгіш табылса not prime, әйтпесе prime. break және циклдің else бөлігін қолдан.', 'Проверь, простое ли n: если найден делитель — not prime, иначе prime. Используй break и else у цикла.', 'Test whether n is prime: if a divisor is found print not prime, otherwise prime. Use break and a loop else.'), 'n = int(input())\nfor i in range(2, n):\n    if n % i == 0:\n        print("not prime")\n        break\nelse:\n    print("prime")', { in: ['7', '9', '2', '100'], req: ['break', 'loopelse'] }),
    d(t('Трассалап, қатені тап: 3-ке бөлінбейтін сандардың қосындысы керек, 1-ден 10-ға дейін (37).', 'Протрассируй и найди ошибку: нужна сумма чисел от 1 до 10, которые не делятся на 3 (37).', 'Trace the code and find the errors: sum the numbers from 1 to 10 that are not divisible by 3 (37).'), 'total = 0\nfor i in range(1, 11):\n    if i % 3 == 0:\n        continue\n    total += i\nprint(total)', [['continue', 'break'], ['range(1, 11)', 'range(1, 10)']]),
    x(t('Робот конвейері: бір циклде continue, break және циклдің else бөлігін қолдан.', 'Конвейер роботов: используй в одном цикле continue, break и else.', 'Robot conveyor: use continue, break and a loop else in one loop.'), 'good = 0\nfor part in [7, -1, 8, 6, 9]:\n    if part < 0:\n        print("skip")\n        continue\n    if part == 0:\n        print("emergency stop")\n        break\n    good += 1\nelse:\n    print("all parts checked")\nprint("Good:", good)', ['continue', 'break', 'loopelse', 'call:print*3']),
  ],
},
{ // 24 nested
  ask: t('Зерттеу орталығының залында 4 қатар, әр қатарда 6 орын бар. Барлық орынды қалай нөмірлейміз?', 'В зале исследовательского центра 4 ряда по 6 мест. Как пронумеровать все места?', 'The Research Center hall has 4 rows of 6 seats. How do we number them all?'),
  cards: [
    { h: t('Кірістірілген цикл', 'Вложенный цикл', 'Nested loop'), p: t('Сыртқы цикл бір қадам жасағанда, ішкі цикл толық орындалады.', 'На каждый шаг внешнего цикла внутренний выполняется полностью.', 'For each step of the outer loop the inner loop runs completely.'), code: 'for row in range(1, 3):\n    for seat in range(1, 4):\n        print(row, seat)' },
    { h: t('Бір жолға шығару', 'Вывод в одну строку', 'Printing on one line'), p: t('print(x, end=" ") жаңа жолға өтпейді. Бос print() жолды аяқтайды.', 'print(x, end=" ") не переходит на новую строку. Пустой print() завершает строку.', 'print(x, end=" ") stays on the line. An empty print() ends the line.'), code: 'for row in range(3):\n    for col in range(5):\n        print("*", end="")\n    print()' },
    { h: t('Неше рет?', 'Сколько раз?', 'How many times?'), p: t('Сыртқы 3 рет, ішкі 5 рет болса, денесі 3 × 5 = 15 рет орындалады.', 'Внешний 3 раза, внутренний 5 — тело выполнится 3 × 5 = 15 раз.', 'Outer 3 times, inner 5 times: the body runs 3 × 5 = 15 times.') },
  ],
  voc: [['nested loop', t('кірістірілген цикл', 'вложенный цикл', 'loop inside a loop')], ['row / column', t('қатар / баған', 'строка / столбец', 'across / down')], ['end=""', t('жолды жалғастыру', 'не переносить строку', 'stay on the same line')]],
  algo: `in rows
in cols
loop r in range(rows)
  loop c in range(cols)
    out "*"
  out new line`,
  ex: 'rows = int(input())\ncols = int(input())\nfor r in range(rows):\n    for c in range(cols):\n        print("*", end="")\n    print()\n', exo: { in: ['3|5', '1|4'], req: ['nested'] },
  quiz: [
    p('k = 0\nfor a in range(3):\n    for b in range(4):\n        k += 1\nprint(k)', '12', '7', '4', '3'),
    p('for a in range(1, 3):\n    for b in range(2):\n        print(a, end="")', '1122', '1212', '12', '0011'),
    p('for r in range(1, 4):\n    print("#" * r)', '#\n##\n###', '###\n###\n###', '###', '#\n#\n#'),
  ],
  ms: [
    o(t('n қатар, әр қатарда 1-ден 5-ке дейінгі сандар бір жолда.', 'n рядов, в каждом числа от 1 до 5 в одну строку.', 'n rows, each with the numbers 1 to 5 on one line.'), 'n = int(input())\nfor row in range(n):\n    for seat in range(1, 6):\n        print(seat, end=" ")\n    print()', { in: ['2', '3'] }),
    g(t('Баспалдақ: 1-қатарда бір #, 2-қатарда екі # ... n-ге дейін.', 'Лесенка: в 1-м ряду один #, во 2-м два # ... до n.', 'Stairs: one # in row 1, two in row 2 … up to n.'), 'n = int(input())\nfor r in range(1, ⟦n + 1⟧):\n    for c in range(⟦r⟧):\n        print("#", ⟦end⟧="")\n    ⟦print()⟧', { in: ['3', '5'] }),
    c(t('n × n көбейту кестесін шығар: әр қатарда сандар бос орынмен бөлінген.', 'Выведи таблицу умножения n × n: числа в ряду через пробел.', 'Print an n × n times table: numbers in a row separated by spaces.'), 'n = int(input())\nfor a in range(1, n + 1):\n    for b in range(1, n + 1):\n        print(a * b, end=" ")\n    print()', { in: ['3', '5'], req: ['nested'] }),
    d(t('Зал: A1 A2 A3, келесі жолда B1 B2 B3. Орындар ретін түзет.', 'Зал: A1 A2 A3, на следующей строке B1 B2 B3. Исправь вывод.', 'Hall: A1 A2 A3, then B1 B2 B3 on the next line. Fix the output.'), 'for row in "AB":\n    for seat in range(1, 4):\n        print(f"{row}{seat}", end=" ")\n    print()', [['    print()', 'print()'], ['range(1, 4)', 'range(3)']]),
    x(t('Кірістірілген циклмен шахмат тақтасын, залды немесе өз өрнегіңді шығар.', 'Выведи вложенным циклом шахматную доску, зал или свой узор.', 'Print a chessboard, a hall or your own pattern with nested loops.'), 'for r in range(6):\n    for c in range(8):\n        if (r + c) % 2 == 0:\n            print("#", end=" ")\n        else:\n            print(".", end=" ")\n    print()', ['nested', 'call:print*2']),
  ],
},
{ // 25 nested (SA)
  ask: t('Инновация мұнарасының датчиктері кесте түрінде дерек береді. Әр қатардың қорытындысын қалай шығарамыз?', 'Датчики Башни инноваций дают таблицу данных. Как посчитать итог каждой строки?', 'Innovation Tower sensors give a table of data. How do we total each row?'),
  cards: [
    { h: t('Қатар қорытындысы', 'Итог по строке', 'Row total'), p: t('Қосындыны сыртқы цикл ішінде, ішкі цикл алдында нөлдейміз.', 'Сумму обнуляем внутри внешнего цикла, перед внутренним.', 'Reset the sum inside the outer loop, before the inner one.'), code: 'for line in ["1 2 3", "4 5 6"]:\n    s = 0\n    for n in line.split():\n        s += int(n)\n    print(s)' },
    { h: t('for ішіндегі while', 'while внутри for', 'while inside for'), p: t('Циклдердің түрін араластыруға болады.', 'Типы циклов можно смешивать.', 'You can mix loop types.'), code: 'for start in [10, 7]:\n    n = start\n    while n > 0:\n        n -= 5\n    print(start, n)' },
    { h: t('Файл жолдары', 'Строки файла', 'Lines of a file'), p: t('for line in f: файлды жолдап оқиды.', 'for line in f: читает файл построчно.', 'for line in f: reads a file line by line.'), code: 'f = open("data.txt")\nfor line in f:\n    print(sum(map(int, line.split())))\nf.close()' },
  ],
  voc: [['table', t('кесте', 'таблица', 'rows and columns')], ['outer / inner', t('сыртқы / ішкі', 'внешний / внутренний', 'outside / inside')], ['reset', t('нөлдеу', 'обнулить', 'set back to 0')]],
  algo: `do f = open("data.txt")
loop line in f
  do s = 0
  loop n in line.split()
    do s = s + int(n)
  out s
do f.close()`,
  ex: 'f = open("data.txt")\nfor line in f:\n    s = 0\n    for n in line.split():\n        s = s + int(n)\n    print(s)\nf.close()\n', exo: { files: F, req: ['nested'] },
  quiz: [
    p('for a in [1, 2]:\n    s = 0\n    for b in [10, 20]:\n        s += a * b\n    print(s)', '30\n60', '30\n90', '90', '10\n20\n20\n40'),
    p('k = 0\nfor a in range(4):\n    for b in range(a):\n        k += 1\nprint(k)', '6', '16', '10', '4'),
    p('n = 2\nwhile n > 0:\n    for i in range(n):\n        print(n, end="")\n    n -= 1', '221', '21', '2211', '2121'),
  ],
  ms: [
    o(t('n қатар оқылады, әр қатардың қосындысын шығар.', 'Вводится n строк, выведи сумму каждой.', 'Read n rows and print the sum of each.'), 'n = int(input())\nfor r in range(n):\n    s = 0\n    for x in input().split():\n        s += int(x)\n    print(s)', { in: ['2|1 2 3|4 5 6', '1|10 20'] }),
    g(t('data.txt файлындағы барлық 10-нан үлкен сандарды сана.', 'Посчитай все числа больше 10 в файле data.txt.', 'Count all numbers over 10 in data.txt.'), 'count = 0\nf = open("data.txt")\nfor line ⟦in⟧ f:\n    for n in line.⟦split⟧():\n        if ⟦int⟧(n) > 10:\n            count += 1\nf.close()\nprint(count)', { files: F }),
    c(t('data.txt әр жолының ең үлкен санын max.txt файлына жеке жолдарға жаз.', 'Запиши в max.txt наибольшее число каждой строки data.txt (на отдельных строках).', 'Write the largest number of each line of data.txt to max.txt, one per line.'), R`f = open("data.txt")
out = open("max.txt", "w")
for line in f:
    best = 0
    for n in line.split():
        if int(n) > best:
            best = int(n)
    out.write(str(best) + "\n")
f.close()
out.close()`, { files: F, req: ['for', 'call:open*2'] }),
    d(t('Әр робот n-нен 0-ге дейін санайды: 3 → 3 2 1, келесі жол 2 → 2 1.', 'Каждый робот считает до 1: 3 → 3 2 1, следующая строка 2 → 2 1.', 'Each robot counts down to 1: 3 → 3 2 1, next line 2 → 2 1.'), 'for start in map(int, input().split()):\n    n = start\n    while n > 0:\n        print(n, end=" ")\n        n -= 1\n    print()', [['        n -= 1', '    n -= 1'], ['    print()', '        print()']], { in: ['3 2', '4 1'] }),
    x(t('Датчик есебі: файлдан кесте оқып, кірістірілген циклмен қатар қорытындысын және жалпы максимумды шығар.', 'Отчёт датчиков: прочитай таблицу из файла, вложенным циклом выведи итоги строк и общий максимум.', 'Sensor report: read a table from a file and use nested loops for row totals and the overall maximum.'), 'best = 0\nday = 1\nf = open("data.txt")\nfor line in f:\n    s = 0\n    for n in line.split():\n        s += int(n)\n        if int(n) > best:\n            best = int(n)\n    print("Day", day, "total", s)\n    day += 1\nf.close()\nprint("Max:", best)', ['nested', 'call:open', 'call:split', 'call:print*2'], { files: F }),
  ],
},
{ // 26 prediction
  ask: t('Эко-зауыт ертең қанша энергия керегін алдын ала білгісі келеді. Өткен күндердің деректері көмектесе ме?', 'Эко-завод хочет заранее знать, сколько энергии понадобится завтра. Помогут ли данные прошлых дней?', 'The eco factory wants to know tomorrow’s energy need. Can data from past days help?'),
  cards: [
    { h: t('Деректер жиыны', 'Набор данных', 'Data set'), p: t('Жақсы жиында қатарлар бірдей құрылымды, бос немесе қате мән жоқ.', 'В хорошем наборе строки одинаковы по структуре, нет пустых и ошибочных значений.', 'In a good data set every row has the same structure and no empty or wrong values.'), code: 'days = [1, 2, 3, 4]\nenergy = [100, 110, 120, 130]\nprint(len(days) == len(energy))' },
    { h: t('Орташамен болжау', 'Прогноз по среднему', 'Predict with the mean'), p: t('Ең қарапайым болжам — өткен мәндердің орташасы.', 'Самый простой прогноз — среднее прошлых значений.', 'The simplest prediction is the mean of past values.'), code: 'energy = [100, 110, 120, 130]\nprint(sum(energy) / len(energy))' },
    { h: t('Өсім бойынша болжау', 'Прогноз по росту', 'Predict from the trend'), p: t('Орташа өзгерісті тауып, соңғы мәнге қосамыз. Болжам — нақты факт емес, қателік болуы мүмкін.', 'Находим средний прирост и прибавляем к последнему значению. Прогноз — не факт, возможна погрешность.', 'Find the average change and add it to the last value. A prediction is not a fact and can be off.'), code: 'e = [100, 110, 120, 130]\nstep = (e[-1] - e[0]) / (len(e) - 1)\nprint(e[-1] + step)' },
  ],
  voc: [['data set', t('деректер жиыны', 'набор данных', 'collected data')], ['prediction', t('болжам', 'прогноз', 'estimate of the future')], ['trend', t('үрдіс', 'тенденция', 'direction of change')]],
  algo: `in data
do step = (last - first) / (count - 1)
do forecast = last + step
out forecast`,
  ex: 'data = list(map(int, input().split()))\nstep = (data[-1] - data[0]) / (len(data) - 1)\nforecast = data[-1] + step\nprint(forecast)\n', exo: { in: ['100 110 120 130', '50 40 30'] },
  quiz: [
    p('d = [10, 20, 30]\nprint(sum(d) / len(d))', '20.0', '60', '30', '20'),
    m(t('Қай жиын болжамға жарамдырақ?', 'Какой набор лучше подходит для прогноза?', 'Which data set is better for prediction?'), t('30 күннің толық өлшемдері', 'Полные измерения за 30 дней', 'Complete measurements for 30 days'), t('Бір күннің өлшемі', 'Измерение за один день', 'One day only'), t('Жартысы бос 30 қатар', '30 строк, половина пустые', '30 rows, half of them empty')),
    m(t('Болжам 140, нақты мән 133. Қателік қандай?', 'Прогноз 140, реальное значение 133. Какова ошибка?', 'The prediction is 140, the real value is 133. What is the error?'), '7', '140', '273', '0'),
  ],
  ms: [
    o(t('Сандар жолын оқып, орташасын болжам ретінде шығар.', 'Прочитай строку чисел и выведи среднее как прогноз.', 'Read a line of numbers and print the mean as the prediction.'), 'data = list(map(int, input().split()))\ntotal = sum(data)\nforecast = total / len(data)\nprint(forecast)', { in: ['10 20 30', '5 6'] }),
    g(t('Жиынды тазала: 0-ден кіші (қате) мәндерді алып тастап, орташасын шығар.', 'Очисти набор: убери ошибочные значения меньше 0 и выведи среднее.', 'Clean the data: drop wrong values below 0 and print the mean.'), 'total = 0\ncount = 0\nfor n in map(int, input().split()):\n    if n < 0:\n        ⟦continue⟧\n    total ⟦+=⟧ n\n    count += ⟦1⟧\nprint(total ⟦/⟧ count)', { in: ['10 -1 20', '4 4 -5 7'] }),
    c(t('Соңғы 3 күннің орташасымен болжам жаса: сандар жолын оқып, соңғы үшеуінің орташасын 1 ондық таңбамен шығар.', 'Прогноз по последним 3 дням: прочитай строку чисел и выведи среднее последних трёх, округлив до 1 знака.', 'Predict from the last 3 days: read a line of numbers and print the mean of the last three, rounded to 1 decimal.'), 'data = list(map(int, input().split()))\nprint(round((data[-1] + data[-2] + data[-3]) / 3, 1))', { in: ['10 20 30 40', '7 8 8', '100 1 2 4'] }),
    d(t('Болжам қателігін табу керек: болжам мен нақты мәннің айырмасы әрқашан оң сан (abs).', 'Нужно найти ошибку прогноза: разница прогноза и факта всегда положительна (abs).', 'Find the prediction error: the difference between prediction and fact, always positive (abs).'), 'forecast, real = map(int, input().split())\nerror = abs(forecast - real)\nprint("Error:", error)', [['abs(forecast - real)', 'forecast - real'], ['map(int, input().split())', 'input().split()']], { in: ['140 133', '100 120'] }),
    x(t('«Автоматты эко-зауыт»: файлға деректер жаз, оқы, циклмен өңде, болжам шығар және деректер болжамға қалай әсер ететінін комментарийде түсіндір.', '«Автоматический эко-завод»: запиши данные в файл, прочитай, обработай циклом, выведи прогноз и объясни в комментарии, как данные влияют на него.', 'Automated Eco Factory: write data to a file, read it, process it with a loop, print a prediction and explain in a comment how the data affect it.'), R`# More growth in the data gives a higher forecast
f = open("energy.txt", "w")
f.write("100\n108\n121\n130\n")
f.close()
data = []
f = open("energy.txt")
for line in f:
    data.append(int(line))
f.close()
step = (data[-1] - data[0]) / (len(data) - 1)
print("Days:", len(data))
print("Forecast:", data[-1] + step)`, ['call:open*2', 'call:write', 'for|while', 'call:print', 'op:/|call:sum']),
  ],
}];
