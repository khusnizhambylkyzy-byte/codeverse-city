import { t, o, g, c, d, x, p, m, type Lesson } from './dsl';
export const g9: Lesson[] = [
{ // 17 find rfind count
  ask: t('Мэрияға күніне мыңдаған өтініш келеді. Ішінен «road» сөзі барларын қалай тез табамыз?', 'В мэрию приходят тысячи обращений. Как быстро найти те, где есть слово «road»?', 'City Hall receives thousands of messages. How do we quickly find those containing “road”?'),
  cards: [
    { h: t('.find()', '.find()', '.find()'), p: t('Ішкі жолдың алғашқы индексін береді, табылмаса -1. Индекс 0-ден басталады.', 'Возвращает индекс первого вхождения, если нет — -1. Индексы начинаются с 0.', 'Returns the index of the first match, or -1 if there is none. Indexes start at 0.'), code: 's = "road to the road"\nprint(s.find("road"))\nprint(s.find("bus"))' },
    { h: t('.rfind()', '.rfind()', '.rfind()'), p: t('Соңғы кездескен орнын береді (оң жақтан іздейді).', 'Возвращает индекс последнего вхождения (ищет справа).', 'Returns the index of the last match (searches from the right).'), code: 's = "road to the road"\nprint(s.rfind("road"))' },
    { h: t('.count()', '.count()', '.count()'), p: t('Ішкі жолдың неше рет кездесетінін санайды. Бас және кіші әріп ажыратылады.', 'Считает, сколько раз встречается подстрока. Регистр важен.', 'Counts how many times the substring appears. Case matters.'), code: 's = "Road to the road"\nprint(s.count("road"))\nprint(s.lower().count("road"))' },
  ],
  voc: [['substring', t('ішкі жол', 'подстрока', 'part of a string')], ['index', t('индекс', 'индекс', 'position, starting at 0')], ['method', t('әдіс', 'метод', 'function after a dot')]],
  algo: `in message
do place = message.find("road")
if place == -1
  out "other"
else
  out "road", place`,
  ex: 'message = input()\nplace = message.find("road")\nif place == -1:\n    print("other")\nelse:\n    print("road", place)\n', exo: { in: ['fix the road', 'no water'], req: ['call:find'] },
  quiz: [
    p('print("banana".find("na"))', '2', '3', '4', '-1'),
    p('print("banana".rfind("a"))', '5', '1', '6', '3'),
    p('print("City city".count("city"))', '1', '2', '0', '4'),
  ],
  ms: [
    o(t('Хабарламада water сөзі неше рет кездесетінін шығар.', 'Выведи, сколько раз в сообщении встречается water.', 'Print how many times water appears in a message.'), 'text = input()\ntext = text.lower()\nn = text.count("water")\nprint(n)', { in: ['Water and water', 'road'] }),
    g(t('Email ішіндегі @ белгісінің индексін және соңғы нүктенің индексін шығар.', 'Выведи индекс @ и индекс последней точки в адресе.', 'Print the index of @ and the index of the last dot in an address.'), 'mail = input()\nprint(mail.⟦find⟧("@"))\nprint(mail.⟦rfind⟧(⟦"."⟧))', { in: ['info@city.edu.kz', 'a.b@c.kz'] }),
    c(t('Мәтін мен сөз оқы. Сөз жоқ болса not found, бір рет болса once, көп болса many.', 'Прочитай текст и слово. Если слова нет — not found, если один раз — once, иначе many.', 'Read a text and a word. Print not found if it is missing, once for one match, otherwise many.'), 'text = input()\nword = input()\nn = text.count(word)\nif n == 0:\n    print("not found")\nelif n == 1:\n    print("once")\nelse:\n    print("many")', { in: ['road bus road|road', 'park|bus', 'park|park'], req: ['call:count|call:find'] }),
    d(t('Бірінші және соңғы road арасындағы қашықтықты шығару керек; сөз жоқ болса 0.', 'Нужно вывести расстояние между первым и последним road; если слова нет — 0.', 'Print the distance between the first and last road; if the word is missing, 0.'), 's = input()\nfirst = s.find("road")\nlast = s.rfind("road")\nif first == -1:\n    print(0)\nelse:\n    print(last - first)', [['s.rfind("road")', 's.find("road")'], ['first == -1', 'first == 0']], { in: ['road x road', 'bus', 'a road'] }),
    x(t('Өтініштерді сұрыптаушы: find, rfind және count қолданып, хабарламаға талдау жаса.', 'Анализатор обращений: используй find, rfind и count для разбора сообщения.', 'Message analyser: use find, rfind and count to examine a message.'), 's = input().lower()\nprint("Road mentioned:", s.count("road"))\nprint("First space:", s.find(" "))\nprint("Last space:", s.rfind(" "))\nif s.find("urgent") != -1:\n    print("Priority: high")', ['call:find', 'call:rfind', 'call:count', 'if'], { in: ['Urgent road repair on the road'] }),
  ],
},
{ // 18 slices
  ask: t('Көлік нөмірінен «123 ABC 12» облыс кодын қалай бөліп аламыз?', 'Как вырезать код региона из номера машины «123 ABC 12»?', 'How do we cut the region code out of the plate “123 ABC 12”?'),
  cards: [
    { h: t('Қима: s[бастау:соңы]', 'Срез: s[начало:конец]', 'Slice: s[start:end]'), p: t('Бастау индексі кіреді, соңғысы кірмейді.', 'Начальный индекс входит, конечный — нет.', 'The start index is included, the end is not.'), code: 's = "Python"\nprint(s[0:2])\nprint(s[2:])\nprint(s[:4])' },
    { h: t('Теріс индекс', 'Отрицательный индекс', 'Negative index'), p: t('-1 — соңғы таңба. s[-2:] — соңғы екеуі.', '-1 — последний символ. s[-2:] — последние два.', '-1 is the last character. s[-2:] is the last two.'), code: 's = "123ABC12"\nprint(s[-1])\nprint(s[-2:])' },
    { h: t('Қадам', 'Шаг', 'Step'), p: t('s[::2] — бір таңбадан кейін, s[::-1] — кері оқу.', 's[::2] — через один, s[::-1] — в обратном порядке.', 's[::2] takes every second character, s[::-1] reverses.'), code: 's = "metro"\nprint(s[::2])\nprint(s[::-1])' },
  ],
  voc: [['slice', t('қима', 'срез', 'part of a string or list')], ['step', t('қадам', 'шаг', 'how far to jump')], ['reverse', t('керісінше', 'перевернуть', 'back to front')]],
  algo: `in plate
do number = plate[:3]
do region = plate[-2:]
out number, region`,
  ex: 'plate = input()\nnumber = plate[:3]\nregion = plate[-2:]\nprint(number, region)\n', exo: { in: ['123ABC12', '777AAA02'], req: ['slice*2'] },
  quiz: [
    p('print("station"[1:4])', 'tat', 'sta', 'tati', 'stat'),
    p('print("bus"[::-1])', 'sub', 'bus', 's', 'us'),
    p('print("Aqtau"[-3:])', 'tau', 'Aqt', 'u', 'qta'),
  ],
  ms: [
    o(t('Күннен «2027-01-18» жыл мен күнді бөліп шығар.', 'Вырежи из даты «2027-01-18» год и день и выведи.', 'Cut the year and the day out of “2027-01-18” and print them.'), 'date = input()\nyear = date[:4]\nday = date[-2:]\nprint(day, year)', { in: ['2027-01-18', '2026-12-05'] }),
    g(t('Аялдама кодының алғашқы 3 әрпін, соңғы 2 цифрын және кері оқылуын шығар.', 'Выведи первые 3 буквы кода остановки, последние 2 цифры и код наоборот.', 'Print the first 3 letters of a stop code, the last 2 digits and the code reversed.'), 'code = input()\nprint(code[⟦:3⟧])\nprint(code[⟦-2:⟧])\nprint(code[⟦::-1⟧])', { in: ['BUS1407', 'TRM0099'] }),
    c(t('Сөз палиндром ба? Қимамен тексер: yes немесе no.', 'Является ли слово палиндромом? Проверь срезом: yes или no.', 'Is the word a palindrome? Check with a slice: yes or no.'), 'w = input()\nif w == w[::-1]:\n    print("yes")\nelse:\n    print("no")', { in: ['level', 'metro', 'noon'], req: ['slice'] }),
    d(t('Пайдаланушы аты мен доменді @ белгісі бойынша бөл: user, city.kz (бөлек жолдарда).', 'Раздели адрес по @: имя и домен на разных строках.', 'Split an address at @: user name and domain on separate lines.'), 'mail = input()\nplace = mail.find("@")\nprint(mail[:place])\nprint(mail[place + 1:])', [['mail[place + 1:]', 'mail[place:]'], ['mail[:place]', 'mail[place]']], { in: ['aru@city.kz', 'info@road.kz'] }),
    x(t('Жол нөмірлерін талдаушы: кемінде 3 түрлі қима (басы, соңы, қадамы бар) және шарт.', 'Анализатор номеров: минимум 3 разных среза (начало, конец, с шагом) и условие.', 'Plate analyser: at least 3 different slices (start, end, with a step) and a condition.'), 'plate = input()\nprint("Number:", plate[:3])\nprint("Letters:", plate[3:6])\nprint("Mirror:", plate[::-1])\nif plate[-2:] == "12":\n    print("Region: Mangystau")\nelse:\n    print("Other region")', ['slice*3', 'if', 'call:print*3'], { in: ['123ABC12'] }),
  ],
},
{ // 19 replace
  ask: t('Мекенжайлар әртүрлі жазылған: «st.», «ST», «street». Оларды бір үлгіге қалай келтіреміз?', 'Адреса записаны по-разному: «st.», «ST», «street». Как привести их к одному виду?', 'Addresses are written differently: “st.”, “ST”, “street”. How do we make them the same?'),
  cards: [
    { h: t('.replace()', '.replace()', '.replace()'), p: t('replace(ескі, жаңа) барлық сәйкестікті ауыстырып, жаңа жол қайтарады.', 'replace(старое, новое) меняет все совпадения и возвращает новую строку.', 'replace(old, new) changes every match and returns a new string.'), code: 's = "Abai st., 5"\nprint(s.replace("st.", "street"))' },
    { h: t('Жол өзгермейді', 'Строка не меняется', 'Strings do not change'), p: t('Нәтижені сақтау керек: s = s.replace(...).', 'Результат нужно сохранить: s = s.replace(...).', 'Save the result: s = s.replace(...).'), code: 's = "a-b"\ns.replace("-", "+")\nprint(s)\ns = s.replace("-", "+")\nprint(s)' },
    { h: t('Өшіру', 'Удаление', 'Deleting'), p: t('Бос жолға ауыстыру таңбаны өшіреді: replace(" ", "").', 'Замена на пустую строку удаляет символ: replace(" ", "").', 'Replacing with an empty string deletes it: replace(" ", "").'), code: 'print("12 345 678".replace(" ", ""))' },
  ],
  voc: [['replace', t('ауыстыру', 'заменить', 'change old to new')], ['immutable', t('өзгермейтін', 'неизменяемый', 'cannot be changed')], ['clean data', t('таза деректер', 'чистые данные', 'data in one format')]],
  algo: `in address
do address = address.replace("st.", "street")
do address = address.replace("  ", " ")
out address`,
  ex: 'address = input()\naddress = address.replace("st.", "street")\naddress = address.replace("  ", " ")\nprint(address)\n', exo: { in: ['Abai st.  5', 'Sky st. 7'], req: ['call:replace*2'] },
  quiz: [
    p('print("2027-01-18".replace("-", "."))', '2027.01.18', '2027.01-18', '20270118', '2027-01-18'),
    p('s = "bus"\ns.replace("b", "p")\nprint(s)', 'bus', 'pus', 'pbus', 'us'),
    p('print("a b c".replace(" ", ""))', 'abc', 'a b c', 'a', 'a_b_c'),
  ],
  ms: [
    o(t('Телефон нөміріндегі бос орын мен сызықшаларды өшір.', 'Удали из номера телефона пробелы и дефисы.', 'Delete the spaces and hyphens from a phone number.'), 'phone = input()\nphone = phone.replace(" ", "")\nphone = phone.replace("-", "")\nprint(phone)', { in: ['8 700 123-45-67', '12-3'] }),
    g(t('«Flat» сөзін «Apt» деп ауыстырып, неше рет кездескенін де шығар.', 'Замени «Flat» на «Apt» и выведи, сколько раз оно встречалось.', 'Change “Flat” to “Apt” and also print how many there were.'), 's = input()\nn = s.⟦count⟧("Flat")\ns = s.⟦replace⟧("Flat", ⟦"Apt"⟧)\nprint(s)\nprint(n)', { in: ['Flat 5, Flat 6', 'House 1'] }),
    c(t('Күнді 18/01/2027 түрінен 2027-01-18 түріне айналдыр (қима не replace).', 'Преобразуй дату 18/01/2027 в 2027-01-18 (срезы или replace).', 'Change a date from 18/01/2027 to 2027-01-18 (slices or replace).'), 's = input()\nprint(s[6:] + "-" + s[3:5] + "-" + s[:2])', { in: ['18/01/2027', '05/12/2026'] }),
    d(t('Құпия деректі жасыру: карта нөмірінің соңғы 4 цифрынан басқасы * болуы керек.', 'Скрой данные: все цифры, кроме последних 4, должны стать *.', 'Hide data: every digit except the last 4 must become *.'), 'card = input().replace(" ", "")\nhidden = "*" * (len(card) - 4) + card[-4:]\nprint(hidden)', [['len(card) - 4', 'len(card)'], ['card[-4:]', 'card[4:]']], { in: ['1234 5678 9012', '99998888'] }),
    x(t('Мекенжай тазалағыш: кемінде 3 replace, қима және есеп (неше түзету жасалды).', 'Очистка адресов: минимум 3 replace, срез и отчёт о числе исправлений.', 'Address cleaner: at least 3 replace calls, a slice and a report on how many fixes were made.'), 's = input()\nn = s.count("st.") + s.count("  ") + s.count("#")\ns = s.replace("st.", "street")\ns = s.replace("  ", " ")\ns = s.replace("#", "No ")\nprint(s)\nprint("City code:", s[:3])\nprint("Fixes:", n)', ['call:replace*3', 'slice', 'call:count|call:len', 'call:print*2'], { in: ['Aqtau  Abai st. #5'] }),
  ],
},
{ // 20 lists declare
  ask: t('Бизнес орталығында 50 дүкен бар. 50 айнымалы жасау керек пе?', 'В бизнес-центре 50 магазинов. Неужели нужно 50 переменных?', 'The Business Center has 50 shops. Do we really need 50 variables?'),
  cards: [
    { h: t('Тізім', 'Список', 'List'), p: t('Тізім бірнеше мәнді бір атпен сақтайды: [ ] жақшасы, арасында үтір.', 'Список хранит много значений под одним именем: скобки [ ], между элементами запятые.', 'A list keeps many values under one name: square brackets with commas between items.'), code: 'shops = ["Tea", "Books", "Toys"]\nprint(shops)\nprint(len(shops))' },
    { h: t('Элементке қол жеткізу', 'Доступ к элементу', 'Getting an item'), p: t('shops[0] — бірінші, shops[-1] — соңғы. Элементті өзгертуге болады.', 'shops[0] — первый, shops[-1] — последний. Элемент можно изменить.', 'shops[0] is the first, shops[-1] the last. Items can be changed.'), code: 'shops = ["Tea", "Books", "Toys"]\nprint(shops[0], shops[-1])\nshops[1] = "Maps"\nprint(shops)' },
    { h: t('Қосу және өшіру', 'Добавить и удалить', 'Adding and removing'), p: t('append() соңына қосады, remove() мәнді өшіреді.', 'append() добавляет в конец, remove() удаляет значение.', 'append() adds to the end, remove() deletes a value.'), code: 'a = []\na.append(5)\na.append(8)\na.remove(5)\nprint(a)' },
  ],
  voc: [['list', t('тізім', 'список', 'ordered collection')], ['append', t('соңына қосу', 'добавить в конец', 'add to the end')], ['element', t('элемент', 'элемент', 'one item')]],
  algo: `do shops = []
in n
loop i in range(n)
  in name
  do shops.append(name)
out len(shops), shops[0]`,
  ex: 'shops = []\nn = int(input())\nfor i in range(n):\n    name = input()\n    shops.append(name)\nprint(len(shops), shops[0])\n', exo: { in: ['2|Tea|Books', '3|A|B|C'], req: ['call:append'] },
  quiz: [
    p('a = [4, 7, 9]\nprint(a[1])', '7', '4', '9', '[7]'),
    p('a = [1, 2]\na.append(5)\nprint(a)', '[1, 2, 5]', '[5, 1, 2]', '[1, 2, [5]]', '[1, 2]'),
    p('a = [3, 6, 9]\na[0] = 1\nprint(a[0] + a[-1])', '10', '12', '4', '7'),
  ],
  ms: [
    o(t('Үш дүкені бар тізім жаса, біреуін қос, санын шығар.', 'Создай список из трёх магазинов, добавь ещё один и выведи количество.', 'Make a list of three shops, add one more and print how many there are.'), 'shops = ["Tea", "Books", "Toys"]\nshops.append("Maps")\ncount = len(shops)\nprint(count)'),
    g(t('Бір жолдан сандар тізімін оқып, бірінші мен соңғысының қосындысын шығар.', 'Прочитай список чисел из строки и выведи сумму первого и последнего.', 'Read a list of numbers from a line and print the first plus the last.'), 'a = ⟦list⟧(map(int, input().split()))\nprint(a[⟦0⟧] + a[⟦-1⟧])', { in: ['3 8 5', '10 1'] }),
    c(t('Сатылымдар тізімін оқып, 100-ден үлкендерін жаңа тізімге жинап, шығар.', 'Прочитай список продаж, собери в новый список те, что больше 100, и выведи его.', 'Read a list of sales, collect those over 100 in a new list and print it.'), 'sales = list(map(int, input().split()))\nbig = []\nfor s in sales:\n    if s > 100:\n        big.append(s)\nprint(big)', { in: ['50 120 300', '10 20'], req: ['list|call:list|call:append'] }),
    d(t('Жабылған дүкенді тізімнен өшіріп, соңына New қосып, тізімді шығар.', 'Удали закрытый магазин из списка, добавь в конец New и выведи список.', 'Remove the closed shop from the list, add New at the end and print the list.'), 'shops = ["Tea", "Books", "Toys"]\nclosed = input()\nshops.remove(closed)\nshops.append("New")\nprint(shops)', [['shops.remove(closed)', 'shops.remove("closed")'], ['shops.append("New")', 'shops = shops.append("New")']], { in: ['Books', 'Tea'] }),
    x(t('Дүкендер тізілімі: тізім жаса, циклмен толықтыр, біреуін өзгерт, өшір және есеп шығар.', 'Реестр магазинов: создай список, дополни в цикле, измени, удали элемент и выведи отчёт.', 'Shop register: create a list, extend it in a loop, change one item, remove one and print a report.'), 'shops = ["Tea", "Books"]\nfor i in range(3):\n    shops.append("Shop " + str(i + 1))\nshops[0] = "Coffee"\nshops.remove("Books")\nprint("Total:", len(shops))\nfor s in shops:\n    print("-", s)', ['list', 'call:append', 'for', 'call:remove|call:pop', 'call:len']),
  ],
},
{ // 21 sort
  ask: t('Энергия стансасы ең көп қуат тұтынатын 3 үйді білгісі келеді. Тізімді қалай реттейміз?', 'Энергостанция хочет знать 3 самых энергоёмких дома. Как упорядочить список?', 'The power station wants the 3 houses that use most energy. How do we put a list in order?'),
  cards: [
    { h: t('sorted()', 'sorted()', 'sorted()'), p: t('Жаңа реттелген тізім қайтарады, бастапқысы өзгермейді.', 'Возвращает новый отсортированный список, исходный не меняется.', 'Returns a new sorted list; the original stays the same.'), code: 'a = [30, 10, 20]\nprint(sorted(a))\nprint(a)' },
    { h: t('.sort()', '.sort()', '.sort()'), p: t('Тізімнің өзін реттейді және None қайтарады. a = a.sort() деп жазба!', 'Сортирует сам список и возвращает None. Не пиши a = a.sort()!', 'Sorts the list itself and returns None. Do not write a = a.sort()!'), code: 'a = [30, 10, 20]\na.sort()\nprint(a)' },
    { h: t('Кему реті', 'По убыванию', 'Largest first'), p: t('reverse=True үлкеннен кішіге қарай реттейді.', 'reverse=True сортирует от большего к меньшему.', 'reverse=True sorts from largest to smallest.'), code: 'print(sorted([30, 10, 20], reverse=True))' },
  ],
  voc: [['sort', t('сұрыптау', 'сортировать', 'put in order')], ['ascending', t('өсу реті', 'по возрастанию', 'small to large')], ['descending', t('кему реті', 'по убыванию', 'large to small')]],
  algo: `in data
do data = sorted(data)
out data[0]
out data[-1]`,
  ex: 'data = list(map(int, input().split()))\ndata = sorted(data)\nprint(data[0])\nprint(data[-1])\n', exo: { in: ['30 10 20', '5 5'], req: ['call:sorted|call:sort'] },
  quiz: [
    p('a = [3, 1, 2]\nb = sorted(a)\nprint(a)', '[3, 1, 2]', '[1, 2, 3]', 'None', '[3, 2, 1]'),
    p('a = [3, 1, 2]\nprint(a.sort())', 'None', '[1, 2, 3]', '[3, 1, 2]', '1'),
    p('print(sorted(["bus", "Ant", "cat"])[0])', 'Ant', 'bus', 'cat', 'b'),
  ],
  ms: [
    o(t('Сандар тізімін кему ретімен шығар.', 'Выведи список чисел по убыванию.', 'Print a list of numbers from largest to smallest.'), 'data = list(map(int, input().split()))\ndata.sort(reverse=True)\nprint(data)', { in: ['3 9 5', '1 2'] }),
    g(t('Бастапқы тізімді өзгертпей, реттелген көшірмесін және бастапқысын шығар.', 'Выведи отсортированную копию и исходный список без изменений.', 'Print a sorted copy and then the unchanged original.'), 'a = list(map(int, input().split()))\nb = ⟦sorted⟧(a)\nprint(⟦b⟧)\nprint(⟦a⟧)', { in: ['3 9 5', '4 1'] }),
    c(t('Ең көп қуат тұтынатын 3 мәнді бір жолға, үлкеннен кішіге қарай шығар.', 'Выведи 3 наибольших значения в одну строку от большего к меньшему.', 'Print the 3 largest values on one line, largest first.'), 'a = sorted(map(int, input().split()), reverse=True)\nprint(a[0], a[1], a[2])', { in: ['10 50 30 40', '7 7 1 9 3'], req: ['call:sorted|call:sort'] }),
    d(t('Медиана: реттелген тақ ұзындықты тізімнің ортаңғы мәні керек.', 'Медиана: нужно среднее по положению значение отсортированного списка нечётной длины.', 'Median: print the middle value of a sorted list with an odd length.'), 'a = list(map(int, input().split()))\na.sort()\nmiddle = len(a) // 2\nprint(a[middle])', [['a.sort()', 'a = a.sort()'], ['len(a) // 2', 'len(a) / 2']], { in: ['9 1 5', '3 8 2 7 4'] }),
    x(t('Энергия рейтингі: sorted пен .sort() екеуін де қолдан, ең жоғары және ең төмен көрсеткіштерді түсіндірмемен шығар.', 'Рейтинг энергии: используй и sorted, и .sort(), выведи с пояснением наибольшие и наименьшие показатели.', 'Energy ranking: use both sorted and .sort(), and print labelled highest and lowest values.'), 'use = [320, 150, 410, 275]\ntop = sorted(use, reverse=True)\nprint("Highest:", top[0], top[1])\nuse.sort()\nprint("Lowest:", use[0])\nprint("In order:", use)', ['call:sorted', 'call:sort', 'list', 'call:print*3']),
  ],
},
{ // 22 list slices
  ask: t('Саябақ датчиктері жылдың 12 айының деректерін берді. Тек жаз айларын қалай аламыз?', 'Датчики парка дали данные за 12 месяцев. Как взять только лето?', 'Park sensors gave data for 12 months. How do we take only the summer?'),
  cards: [
    { h: t('Тізім қимасы', 'Срез списка', 'List slice'), p: t('Жолдағыдай: a[бастау:соңы]. Нәтиже — жаңа тізім.', 'Как у строки: a[начало:конец]. Результат — новый список.', 'Same as for strings: a[start:end]. The result is a new list.'), code: 'a = [10, 20, 30, 40, 50]\nprint(a[1:3])\nprint(a[-2:])' },
    { h: t('Қимамен есептеу', 'Вычисления со срезом', 'Calculating with slices'), p: t('sum(), max(), len() қимаға да жұмыс істейді.', 'sum(), max(), len() работают и со срезом.', 'sum(), max() and len() work on a slice too.'), code: 'a = [10, 20, 30, 40, 50]\nprint(sum(a[:3]))' },
    { h: t('Қимаға мән беру', 'Замена среза', 'Changing a slice'), p: t('a[1:3] = [0, 0] бірден бірнеше элементті ауыстырады.', 'a[1:3] = [0, 0] заменяет сразу несколько элементов.', 'a[1:3] = [0, 0] replaces several items at once.'), code: 'a = [10, 20, 30, 40]\na[1:3] = [0, 0]\nprint(a)' },
  ],
  voc: [['list slice', t('тізім қимасы', 'срез списка', 'part of a list')], ['range of items', t('элементтер ауқымы', 'диапазон элементов', 'from … to …')], ['sum', t('қосынды', 'сумма', 'total')]],
  algo: `in temps
do summer = temps[5:8]
do average = sum(summer) / 3
out average`,
  ex: 'temps = list(map(int, input().split()))\nsummer = temps[5:8]\naverage = sum(summer) / 3\nprint(average)\n', exo: { in: ['-5 -3 4 12 18 24 27 27 20 11 3 -2', '1 2 3 4 5 6 7 8 9 10 11 12'], req: ['slice'] },
  quiz: [
    p('a = [1, 2, 3, 4, 5]\nprint(a[1:4])', '[2, 3, 4]', '[1, 2, 3, 4]', '[2, 3, 4, 5]', '[1, 2, 3]'),
    p('a = [5, 6, 7]\nprint(a[::-1])', '[7, 6, 5]', '[5, 6, 7]', '7', '[7]'),
    p('a = [1, 2, 3, 4]\nprint(sum(a[2:]))', '7', '10', '3', '9'),
  ],
  ms: [
    o(t('Соңғы үш күннің ағаш санын шығар.', 'Выведи число деревьев за последние три дня.', 'Print the tree counts for the last three days.'), 'trees = list(map(int, input().split()))\nlast = trees[-3:]\nprint(last)', { in: ['5 8 2 9', '1 2 3'] }),
    g(t('Тізімді екі тең бөлікке бөліп, екеуін де шығар.', 'Раздели список на две равные части и выведи обе.', 'Split the list into two equal parts and print both.'), 'a = input().split()\nh = len(a) ⟦//⟧ 2\nprint(a[⟦:h⟧])\nprint(a[⟦h:⟧])', { in: ['a b c d', '1 2 3 4 5 6'] }),
    c(t('Бірінші және екінші жартының қосындысын салыстыр: first, second немесе equal.', 'Сравни суммы первой и второй половины: first, second или equal.', 'Compare the sums of the first and second halves: first, second or equal.'), 'a = list(map(int, input().split()))\nh = len(a) // 2\nx = sum(a[:h])\ny = sum(a[h:])\nif x > y:\n    print("first")\nelif y > x:\n    print("second")\nelse:\n    print("equal")', { in: ['5 5 1 1', '1 2 3 4', '2 3 3 2'], req: ['slice'] }),
    d(t('Ең жоғары және ең төмен мәнді алып тастап, қалғандарының орташасын шығар.', 'Отбрось наибольшее и наименьшее и выведи среднее остальных.', 'Drop the highest and lowest and print the mean of the rest.'), 'a = sorted(map(int, input().split()))\nmain = a[1:-1]\nprint(sum(main) / len(main))', [['a[1:-1]', 'a[1:]'], ['sum(main) / len(main)', 'sum(main) / len(a)']], { in: ['1 5 6 7 90', '10 20 30'] }),
    x(t('Саябақ есебі: 12 айлық тізімнен кемінде 3 қима алып, мезгілдерді салыстыр.', 'Отчёт парка: возьми минимум 3 среза из списка за 12 месяцев и сравни сезоны.', 'Park report: take at least 3 slices from a 12-month list and compare seasons.'), 'v = [20, 25, 60, 120, 210, 380, 450, 430, 200, 90, 40, 30]\nspring = sum(v[2:5])\nsummer = sum(v[5:8])\nautumn = sum(v[8:11])\nprint("Spring:", spring)\nprint("Summer:", summer)\nprint("Autumn:", autumn)\nif summer == max(spring, summer, autumn):\n    print("Summer is the busiest")', ['slice*3', 'call:sum*2', 'list', 'if']),
  ],
},
{ // 23 lists: applied
  ask: t('Робот қоймасында сандар көп. Жұптарын ғана алып, реттеп, алғашқы үшеуін қалай жібереміз?', 'На складе роботов много номеров. Как взять только чётные, упорядочить и отправить первые три?', 'A robot store has many numbers. How do we take the even ones, sort them and send the first three?'),
  cards: [
    { h: t('Сүзу', 'Фильтрация', 'Filtering'), p: t('Бос тізім + цикл + шарт + append.', 'Пустой список + цикл + условие + append.', 'Empty list + loop + condition + append.'), code: 'even = []\nfor n in [7, 4, 9, 2]:\n    if n % 2 == 0:\n        even.append(n)\nprint(even)' },
    { h: t('Тізбекті өңдеу', 'Цепочка обработки', 'Processing chain'), p: t('Сүз → сұрыпта → қима ал. Ретін ойла.', 'Отфильтруй → отсортируй → возьми срез. Думай о порядке.', 'Filter → sort → slice. Think about the order.'), code: 'a = [8, 2, 6, 4]\na.sort()\nprint(a[:3])' },
    { h: t('in операторы', 'Оператор in', 'The in operator'), p: t('x in a элементтің тізімде бар-жоғын тексереді.', 'x in a проверяет, есть ли элемент в списке.', 'x in a checks whether an item is in the list.'), code: 'parts = ["wheel", "motor"]\nprint("motor" in parts)\nprint("lamp" in parts)' },
  ],
  voc: [['filter', t('сүзу', 'фильтровать', 'keep only some items')], ['in', t('ішінде бар', 'содержится в', 'is inside')], ['chain', t('тізбек', 'цепочка', 'steps one after another')]],
  algo: `do even = []
loop n in numbers
  if n % 2 == 0
    do even.append(n)
do even.sort()
out even[:3]`,
  ex: 'numbers = list(map(int, input().split()))\neven = []\nfor n in numbers:\n    if n % 2 == 0:\n        even.append(n)\neven.sort()\nprint(even[:3])\n', exo: { in: ['7 4 9 2 8 6', '1 3', '10 2'], req: ['call:append', 'slice'] },
  quiz: [
    p('a = [4, 1, 3]\na.sort()\na.append(0)\nprint(a)', '[1, 3, 4, 0]', '[0, 1, 3, 4]', '[4, 1, 3, 0]', '[4, 3, 1, 0]'),
    p('print(3 in [1, 2, 3])', 'True', 'False', '2', '3'),
    p('b = []\nfor x in [1, 2, 3]:\n    b.append(x * x)\nprint(b)', '[1, 4, 9]', '[1, 2, 3]', '14', '[2, 4, 6]'),
  ],
  ms: [
    o(t('Әр санды екі еселеп, жаңа тізімге жина.', 'Удвой каждое число и собери в новый список.', 'Double each number and collect the results in a new list.'), 'numbers = list(map(int, input().split()))\nresult = []\nfor n in numbers:\n    result.append(n * 2)\nprint(result)', { in: ['1 2 3', '10'] }),
    g(t('Қайталанбайтын бөлшектер тізімін жаса.', 'Создай список деталей без повторов.', 'Make a list of parts with no repeats.'), 'parts = input().split()\nunique = ⟦[]⟧\nfor p in parts:\n    if p ⟦not in⟧ unique:\n        unique.⟦append⟧(p)\nprint(unique)', { in: ['a b a c b', 'x x'] }),
    c(t('Екі тізімді оқы (екі жол). Екеуінде де бар сандарды өсу ретімен тізім түрінде шығар.', 'Прочитай два списка (две строки). Выведи числа, которые есть в обоих, списком по возрастанию.', 'Read two lists (two lines). Print the numbers found in both as a sorted list.'), 'a = list(map(int, input().split()))\nb = list(map(int, input().split()))\nboth = []\nfor n in a:\n    if n in b:\n        both.append(n)\nboth.sort()\nprint(both)', { in: ['5 1 3|3 5 9', '1 2|3 4'], req: ['call:append|call:sorted|call:sort'] }),
    d(t('Екінші ең үлкен санды табу керек (бірдей ең үлкендер бір рет саналады).', 'Нужно второе по величине число (одинаковые максимумы считаются один раз).', 'Find the second largest number (equal largest values count once).'), 'a = list(map(int, input().split()))\nunique = []\nfor n in a:\n    if n not in unique:\n        unique.append(n)\nunique.sort()\nprint(unique[-2])', [['if n not in unique', 'if n in a'], ['unique[-2]', 'unique[2]']], { in: ['9 9 5 7', '1 2 3 4'] }),
    x(t('Робот қоймасы: тізімді сүз, сұрыпта, қима ал және in операторымен тексер.', 'Склад роботов: отфильтруй список, отсортируй, возьми срез и сделай проверку через in.', 'Robot store: filter a list, sort it, slice it and check something with in.'), 'codes = [104, 87, 230, 156, 42, 91]\nready = []\nfor c in codes:\n    if c > 90:\n        ready.append(c)\nready.sort()\nprint("Send first:", ready[:3])\nif 42 in ready:\n    print("42 is ready")\nelse:\n    print("42 must wait")', ['for', 'call:append', 'call:sort|call:sorted', 'slice', 'op:in']),
  ],
},
{ // 24 tuples
  ask: t('Зертхананың координатасы ешқашан өзгермеуі керек. Оны кездейсоқ өзгерістен қалай қорғаймыз?', 'Координаты лаборатории не должны меняться. Как защитить их от случайного изменения?', 'The lab’s coordinates must never change. How do we protect them from accidental changes?'),
  cards: [
    { h: t('Кортеж', 'Кортеж', 'Tuple'), p: t('Кортеж тізімге ұқсайды, бірақ өзгертілмейді. Жай жақша қолданылады: (x, y).', 'Кортеж похож на список, но не изменяется. Пишется в круглых скобках: (x, y).', 'A tuple is like a list but cannot be changed. It uses round brackets: (x, y).'), code: 'place = (43, 51)\nprint(place)\nprint(place[0])' },
    { h: t('Өзгертуге болмайды', 'Изменить нельзя', 'It cannot be changed'), p: t('place[0] = 5 қате (TypeError) береді. Бұл деректі қорғайды.', 'place[0] = 5 даст ошибку TypeError. Это защищает данные.', 'place[0] = 5 gives a TypeError. That protects the data.') },
    { h: t('Айнымалыларға бөлу', 'Распаковка', 'Unpacking'), p: t('x, y = place кортежді айнымалыларға бөледі.', 'x, y = place раскладывает кортеж по переменным.', 'x, y = place puts the parts into variables.'), code: 'place = (43, 51)\nx, y = place\nprint(x + y)' },
  ],
  voc: [['tuple', t('кортеж', 'кортеж', 'fixed collection')], ['unpack', t('бөліп алу', 'распаковать', 'put into variables')], ['fixed', t('тұрақты', 'постоянный', 'does not change')]],
  algo: `do lab = (43, 51)
in x
in y
if (x, y) == lab
  out "you are at the lab"
else
  out "keep going"`,
  ex: 'lab = (43, 51)\nx = int(input())\ny = int(input())\nif (x, y) == lab:\n    print("you are at the lab")\nelse:\n    print("keep going")\n', exo: { in: ['43|51', '1|2'], req: ['tuple'] },
  quiz: [
    p('t = (5, 8, 2)\nprint(t[1])', '8', '5', '2', '(8)'),
    m(t('Кортеж пен тізімнің басты айырмасы?', 'Главное отличие кортежа от списка?', 'What is the main difference between a tuple and a list?'), t('Кортежді өзгертуге болмайды', 'Кортеж нельзя изменить', 'A tuple cannot be changed'), t('Кортежде тек сандар болады', 'В кортеже только числа', 'A tuple holds only numbers'), t('Кортежде индекс жоқ', 'У кортежа нет индексов', 'A tuple has no indexes')),
    p('a, b = (3, 9)\nprint(b - a)', '6', '-6', '12', '(6)'),
  ],
  ms: [
    o(t('Кортеж жасап, x пен y-ке бөліп, y мен x ретімен шығар.', 'Создай кортеж, распакуй в x и y и выведи y, затем x.', 'Create a tuple, unpack it into x and y, then print y and x.'), 'place = (43, 51)\nx, y = place\nprint(y, x)'),
    g(t('Датчик деректері: атауы, температурасы, ылғалдылығы. Кортежге сал, бөліп шығар.', 'Данные датчика: имя, температура, влажность. Сохрани в кортеж и выведи по частям.', 'Sensor data: name, temperature, humidity. Store it as a tuple and print the parts.'), 'sensor = ⟦(⟧"S1", 21, 40⟦)⟧\nname, temp, hum = ⟦sensor⟧\nprint(name)\nprint(temp + hum)\nprint(⟦len⟧(sensor))'),
    c(t('min_max(a) функциясы тізімнің ең кіші және ең үлкен мәнін кортеж ретінде қайтарсын. Сандар жолын оқып, кортежді шығар.', 'Функция min_max(a) возвращает кортеж из наименьшего и наибольшего значений списка. Прочитай строку чисел и выведи кортеж.', 'min_max(a) returns a tuple with the smallest and largest value of a list. Read a line of numbers and print the tuple.'), 'def min_max(a):\n    return (min(a), max(a))\nprint(min_max(list(map(int, input().split()))))', { in: ['3 9 5', '4'], req: ['def', 'tuple'] }),
    d(t('Кортежді өзгертуге болмайды! Екінші мәні 60 болатын жаңа кортеж жасап, шығар: (43, 60).', 'Кортеж нельзя изменить! Создай новый кортеж со вторым значением 60 и выведи (43, 60).', 'A tuple cannot be changed! Make a new tuple whose second value is 60 and print (43, 60).'), 'place = (43, 51)\nplace = (place[0], 60)\nprint(place)', [['place = (place[0], 60)', 'place[1] = 60'], ['(43, 51)', '[43, 51]']], { req: ['tuple'] }),
    x(t('Зерттеу картасы: кемінде 3 нысанның координатасын кортежбен сақта, бөліп ал және есепте.', 'Карта исследований: сохрани координаты минимум 3 объектов в кортежах, распакуй и посчитай.', 'Research map: store the coordinates of at least 3 places as tuples, unpack them and calculate.'), 'lab = (3, 4)\npark = (6, 8)\nhall = (0, 5)\nx, y = lab\nprint("Lab distance:", (x ** 2 + y ** 2) ** 0.5)\nfor place in (lab, park, hall):\n    print(place, sum(place))', ['tuple*3', 'call:print*2']),
  ],
},
{ // 25 tuple slices (SA)
  ask: t('Инновация мұнарасының апталық көрсеткіштері кортежде сақталған. Керекті күндерді қалай аламыз?', 'Недельные показатели Башни инноваций хранятся в кортеже. Как взять нужные дни?', 'Innovation Tower’s weekly figures are stored in a tuple. How do we take the days we need?'),
  cards: [
    { h: t('Кортеж қимасы', 'Срез кортежа', 'Tuple slice'), p: t('Қима кортежге де жұмыс істейді, нәтижесі — кортеж.', 'Срез работает и с кортежем, результат — кортеж.', 'Slicing works on tuples too and gives a tuple.'), code: 'week = (5, 8, 6, 9, 12, 20, 18)\nprint(week[:5])\nprint(week[-2:])' },
    { h: t('Түрлендіру', 'Преобразование', 'Converting'), p: t('list(t) — тізімге, tuple(a) — кортежге. sorted(t) әрқашан тізім қайтарады.', 'list(t) — в список, tuple(a) — в кортеж. sorted(t) всегда возвращает список.', 'list(t) gives a list, tuple(a) gives a tuple. sorted(t) always returns a list.'), code: 't = (3, 1, 2)\nprint(sorted(t))\nprint(tuple(sorted(t)))' },
    { h: t('Қайсысын таңдау керек?', 'Что выбрать?', 'Which one to choose?'), p: t('Дерек өзгереді — тізім. Өзгермейді — кортеж. Мәтін — жол.', 'Данные меняются — список. Не меняются — кортеж. Текст — строка.', 'Data change: list. Data stay fixed: tuple. Text: string.') },
  ],
  voc: [['tuple()', t('кортежге айналдыру', 'превратить в кортеж', 'make a tuple')], ['weekday', t('жұмыс күні', 'будний день', 'Monday to Friday')], ['weekend', t('демалыс күндері', 'выходные', 'Saturday and Sunday')]],
  algo: `do week = (5, 8, 6, 9, 12, 20, 18)
do work = sum(week[:5])
do rest = sum(week[5:])
if rest > work
  out "weekend"
else
  out "weekdays"`,
  ex: 'week = (5, 8, 6, 9, 12, 20, 18)\nwork = sum(week[:5])\nrest = sum(week[5:])\nif rest > work:\n    print("weekend")\nelse:\n    print("weekdays")\n', exo: { req: ['slice*2', 'tuple'] },
  quiz: [
    p('t = (1, 2, 3, 4)\nprint(t[1:3])', '(2, 3)', '[2, 3]', '(1, 2, 3)', '(2, 3, 4)'),
    p('print(sorted((3, 1, 2)))', '[1, 2, 3]', '(1, 2, 3)', '(3, 1, 2)', 'None'),
    p('s = "tower"\nprint(s[0] + s[-1])', 'tr', 'to', 'er', 'rt'),
  ],
  ms: [
    o(t('Кортеждің алғашқы үш мәнін және олардың қосындысын шығар.', 'Выведи первые три значения кортежа и их сумму.', 'Print the first three values of a tuple and their sum.'), 'week = (5, 8, 6, 9, 12)\npart = week[:3]\nprint(part)\nprint(sum(part))'),
    g(t('Кортежді реттеп, қайтадан кортежге айналдыр.', 'Отсортируй кортеж и снова преврати в кортеж.', 'Sort a tuple and turn it back into a tuple.'), 'data = ⟦tuple⟧(map(int, input().split()))\nresult = ⟦tuple⟧(⟦sorted⟧(data))\nprint(result)', { in: ['3 1 2', '9 8'] }),
    c(t('Сандар жолын кортежге оқы. Ең үлкені мен ең кішісін алып тастап, қалғанын реттелген кортеж түрінде шығар.', 'Прочитай строку чисел в кортеж. Отбрось наибольшее и наименьшее, остальное выведи отсортированным кортежем.', 'Read a line of numbers into a tuple. Drop the largest and smallest and print the rest as a sorted tuple.'), 'a = tuple(map(int, input().split()))\nprint(tuple(sorted(a)[1:-1]))', { in: ['5 1 9 3', '2 8 4'], req: ['call:tuple', 'slice'] }),
    d(t('Әр деректі сөзбен және санмен жұптап, ең үлкен көрсеткіштің күнін шығар.', 'Найди день с наибольшим показателем.', 'Print the day with the highest value.'), 'days = ("Mon", "Tue", "Wed", "Thu", "Fri")\ndata = tuple(map(int, input().split()))\nbest = data.index(max(data))\nprint(days[best])', [['max(data)', 'min(data)'], ['days[best]', 'days(best)']], { in: ['5 8 6 9 2', '9 1 1 1 1'] }),
    x(t('Апталық талдау: кортеж, кемінде 2 қима, sorted және қорытынды.', 'Недельный анализ: кортеж, минимум 2 среза, sorted и вывод.', 'Weekly analysis: a tuple, at least 2 slices, sorted and a conclusion.'), 'week = (120, 135, 128, 140, 160, 230, 210)\nprint("Weekdays:", week[:5])\nprint("Weekend:", week[5:])\ntop = sorted(week, reverse=True)\nprint("Best three:", top[:3])\nif sum(week[5:]) / 2 > sum(week[:5]) / 5:\n    print("Weekend is busier")', ['tuple', 'slice*2', 'call:sorted', 'if', 'call:print*3']),
  ],
},
{ // 26 records
  ask: t('Болашақ қаланың дерекқоры қандай болуы керек? Әр тұрғын бірнеше мәннен тұрса ше?', 'Какой должна быть база данных города будущего, если каждая запись состоит из нескольких значений?', 'What should a Future City database look like if each record has several values?'),
  cards: [
    { h: t('Кортеждер тізімі', 'Список кортежей', 'List of tuples'), p: t('Әр жазба — кортеж, бүкіл база — тізім.', 'Каждая запись — кортеж, вся база — список.', 'Each record is a tuple; the whole database is a list.'), code: 'base = [("Park", 120), ("Lab", 45)]\nfor name, visitors in base:\n    print(name, visitors)' },
    { h: t('Жазба қосу және іздеу', 'Добавление и поиск', 'Adding and searching'), p: t('append((атауы, мәні)) — қос жақша керек.', 'append((имя, значение)) — нужны двойные скобки.', 'append((name, value)) needs double brackets.'), code: 'base = []\nbase.append(("Hall", 80))\nprint(base[0][0])' },
    { h: t('Мәтіннен жазбаға', 'Из текста в запись', 'From text to a record'), p: t('split арқылы мәтінді бөліп, кортеж жасаймыз.', 'Разделяем текст через split и создаём кортеж.', 'Split the text and build a tuple.'), code: 'line = "Park;120"\nname, n = line.split(";")\nprint((name, int(n)))' },
  ],
  voc: [['record', t('жазба', 'запись', 'data about one thing')], ['database', t('дерекқор', 'база данных', 'organised records')], ['search', t('іздеу', 'поиск', 'find data')]],
  algo: `do base = [("Park", 120), ("Lab", 45), ("Hall", 80)]
in word
do found = "no data"
loop name, n in base
  if name == word
    do found = n
out found`,
  ex: 'base = [("Park", 120), ("Lab", 45), ("Hall", 80)]\nword = input()\nfound = "no data"\nfor name, n in base:\n    if name == word:\n        found = n\nprint(found)\n', exo: { in: ['Lab', 'Bus', 'Park'], req: ['for'] },
  quiz: [
    p('b = [("A", 5), ("B", 9)]\nprint(b[1][0])', 'B', '9', 'A', "('B', 9)"),
    p('s = 0\nfor n, k in [("a", 2), ("b", 3)]:\n    s += k\nprint(s)', '5', 'ab', '2', '6'),
    p('name, n = "Lab;45".split(";")\nprint(n)', '45', 'Lab', 'Lab;45', '4'),
  ],
  ms: [
    o(t('Базаға жазба қосып, барлық келушілер қосындысын шығар.', 'Добавь запись в базу и выведи сумму посетителей.', 'Add a record to the database and print the total number of visitors.'), 'base = [("Park", 120), ("Lab", 45)]\nbase.append(("Hall", 80))\ntotal = 0\nfor name, n in base:\n    total += n\nprint(total)'),
    g(t('Енгізілген жазбаны (Атауы;сан) кортежге айналдырып, базаға қос.', 'Преврати введённую запись (Название;число) в кортеж и добавь в базу.', 'Turn an entered record (Name;number) into a tuple and add it to the database.'), 'base = []\nfor i in range(2):\n    name, n = input().split(⟦";"⟧)\n    base.⟦append⟧((name, ⟦int⟧(n)))\nprint(base)', { in: ['Park;120|Lab;45', 'A;1|B;2'] }),
    c(t('Базадан ең көп келуші бар нысанның атауын шығар. Кіріс: бір жолда Park:120 Lab:45 Hall:80 түрінде.', 'Выведи название объекта с наибольшим числом посетителей. Ввод одной строкой: Park:120 Lab:45 Hall:80.', 'Print the name of the place with most visitors. Input on one line: Park:120 Lab:45 Hall:80.'), 'best = ("", -1)\nfor item in input().split():\n    name, n = item.split(":")\n    if int(n) > best[1]:\n        best = (name, int(n))\nprint(best[0])', { in: ['Park:120 Lab:45 Hall:80', 'A:1 B:9'], req: ['for', 'call:split*2'] }),
    d(t('Іздеу: енгізілген әріппен басталатын нысандарды алфавит ретімен тізім түрінде шығар.', 'Поиск: выведи списком по алфавиту объекты, которые начинаются с введённой буквы.', 'Search: print a sorted list of places that start with the letter entered.'), 'names = ["Park", "Plaza", "Lab", "Port", "Library"]\nletter = input()\nfound = []\nfor n in names:\n    if n[:1] == letter:\n        found.append(n)\nfound.sort()\nprint(found)', [['n[:1] == letter', 'n[1] == letter'], ['found.sort()', 'found = found.sort()']], { in: ['P', 'L', 'X'] }),
    x(t('«Цифрлық қала» жобасы: кортеждер тізімі, жазба қосу, іздеу, сұрыптау және есеп.', 'Проект «Цифровой город»: список кортежей, добавление, поиск, сортировка и отчёт.', 'Digital City project: a list of tuples with adding, searching, sorting and a report.'), 'base = [("Park", 120), ("Lab", 45), ("Hall", 80)]\nbase.append(("Port", 200))\nword = input("Find: ")\nfor name, n in base:\n    if name.find(word) != -1:\n        print("Found:", name, n)\nnumbers = []\nfor name, n in base:\n    numbers.append(n)\nnumbers.sort(reverse=True)\nprint("Top:", numbers[:2])\nprint("Places:", len(base))', ['list', 'tuple*3', 'call:append', 'for', 'call:sort|call:sorted', 'slice', 'call:input'], { in: ['a'] }),
  ],
}];
