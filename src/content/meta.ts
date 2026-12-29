// Curriculum metadata around the KTP. Lesson titles, codes and English objective texts come verbatim from ktp.json;
// kk/ru wording here is our own translation for the interface and is labelled as such in the app.
import ktp from './ktp.json';
import { t, type T } from './dsl';
export type Grade = 5 | 6 | 7 | 8 | 9;
export const GRADES: Grade[] = [5, 6, 7, 8, 9];
export interface KtpLesson { grade: number; term: number; week: number; lesson: number; section: string; title: string; objectives: { code: string; text: string }[]; hours: number; dates: string; note: string }
export const KTP = ktp as KtpLesson[];
export const ktpOf = (g: number, w: number) => KTP.find(l => l.grade === g && l.week === w)!;

export const DISTRICT: Record<Grade, { name: T; theme: T; hue: string; hue2: string; blurb: T }> = {
  5: { name: t('Шығармашылық аудан', 'Творческий район', 'Creative District'), theme: t('Шығармашыл қала', 'Творческий город', 'Creative City'), hue: '#8b5cf6', hue2: '#f472b6', blurb: t('Тасбақа-роботпен жолдар мен өрнектер салып, ауданды әрлейсің.', 'С роботом-черепашкой ты рисуешь дороги и узоры и украшаешь район.', 'With a turtle robot you draw roads and patterns and decorate the district.') },
  6: { name: t('Бизнес аудан', 'Деловой район', 'Business District'), theme: t('Ақылды дүкен', 'Умный магазин', 'Smart Shop'), hue: '#0ea5e9', hue2: '#fbbf24', blurb: t('Чек, касса, жеңілдік: қала дүкендеріне арналған бағдарламалар жазасың.', 'Чеки, кассы, скидки: ты пишешь программы для магазинов города.', 'Receipts, tills and discounts: you write programs for the city shops.') },
  7: { name: t('Ақылды аудан', 'Умный район', 'Smart District'), theme: t('Ақылды шешім жүйесі', 'Система умных решений', 'Smart Decision System'), hue: '#14b8a6', hue2: '#a3e635', blurb: t('Есіктер, бағдаршамдар мен кеңесшілер сенің ережелеріңмен шешім қабылдайды.', 'Двери, светофоры и советчики принимают решения по твоим правилам.', 'Doors, traffic lights and advisers make decisions by your rules.') },
  8: { name: t('Робототехника ауданы', 'Район робототехники', 'Robotics District'), theme: t('Автоматты эко-зауыт', 'Автоматический эко-завод', 'Automated Eco Factory'), hue: '#10b981', hue2: '#38bdf8', blurb: t('Файлдар мен циклдер зауытты басқарады, ал деректер болашақты болжайды.', 'Файлы и циклы управляют заводом, а данные помогают прогнозировать.', 'Files and loops run the factory, and data help to predict the future.') },
  9: { name: t('Цифрлық аудан', 'Цифровой район', 'Digital District'), theme: t('Цифрлық қаланы басқару жүйесі', 'Система управления цифровым городом', 'Digital City Management System'), hue: '#3b82f6', hue2: '#c084fc', blurb: t('Жолдар, тізімдер және кортеждер — қала дерекқорының негізі.', 'Строки, списки и кортежи — основа базы данных города.', 'Strings, lists and tuples are the base of the city database.') },
};
export const BUILDINGS: T[] = [
  t('Қала әкімдігі', 'Мэрия', 'City Hall'), t('Жол желісі', 'Сеть дорог', 'Road Network'), t('Тұрғын аудан', 'Жилой квартал', 'Residential Area'),
  t('Бизнес орталығы', 'Бизнес-центр', 'Business Center'), t('Энергия стансасы', 'Энергостанция', 'Energy Station'), t('Орталық саябақ', 'Центральный парк', 'Central Park'),
  t('Робот зауыты', 'Завод роботов', 'Robotics Factory'), t('Зерттеу орталығы', 'Исследовательский центр', 'Research Center'), t('Инновация мұнарасы', 'Башня инноваций', 'Innovation Tower'), t('Болашақ қала', 'Город будущего', 'Future City'),
];
const TT: Record<string, [string, string]> = {
  'Algorithms and Intelligent Systems': ['Алгоритмдер және интеллектуалды жүйелер', 'Алгоритмы и интеллектуальные системы'],
  'Introduction to the Programming Environment and the turtle Library': ['Бағдарламалау ортасымен және turtle кітапханасымен танысу', 'Знакомство со средой программирования и библиотекой turtle'],
  'Controlling Movement and Speed': ['Қозғалыс пен жылдамдықты басқару', 'Управление движением и скоростью'],
  'Colour, Thickness and Shape': ['Түс, қалыңдық және пішін', 'Цвет, толщина и форма'],
  'Repetition (for Loop)': ['Қайталау (for циклі)', 'Повторение (цикл for)'],
  'Branching (if)': ['Тармақталу (if)', 'Ветвление (if)'],
  'Language Alphabet. Syntax': ['Тіл алфавиті. Синтаксис', 'Алфавит языка. Синтаксис'],
  'Data Types': ['Деректер типтері', 'Типы данных'],
  'Rules for Writing Arithmetic Expressions': ['Арифметикалық өрнектерді жазу ережесі', 'Правила записи арифметических выражений'],
  'Data Input and Output': ['Деректерді енгізу және шығару', 'Ввод и вывод данных'],
  'Programming Branching Algorithms': ['Тармақталған алгоритмдерді бағдарламалау', 'Программирование алгоритмов ветвления'],
  'Function Libraries': ['Функциялар кітапханасы', 'Библиотеки функций'],
  'Defining Functions': ['Функцияларды анықтау', 'Создание функций'],
  'Decision-Making Systems': ['Шешім қабылдау жүйелері', 'Системы принятия решений'],
  'Working with Files': ['Файлдармен жұмыс', 'Работа с файлами'],
  'For Loop': ['For циклі', 'Цикл for'], 'While Loop': ['While циклі', 'Цикл while'], 'Loop Control': ['Циклді басқару', 'Управление циклом'], 'Nested Loops': ['Кірістірілген циклдер', 'Вложенные циклы'],
  'Data-Driven Modelling of Predictive Problems': ['Болжам есептерін деректер негізінде модельдеу', 'Моделирование задач прогнозирования на основе данных'],
  'String Processing': ['Жолдарды өңдеу', 'Обработка строк'], 'Lists': ['Тізімдер', 'Списки'], 'Tuples': ['Кортеждер', 'Кортежи'],
};
export const titleOf = (l: KtpLesson): T => [TT[l.title][0], TT[l.title][1], l.title];
const OT: Record<string, [string, string]> = {
  '5.3.3.3': ['алдын ала берілген ережемен жұмыс істейтін алгоритм мен деректерді талдап жауап беретін жүйенің айырмашылығын түсіндіру', 'объяснять разницу между алгоритмом с заранее заданными правилами и системой, которая анализирует данные и даёт ответ'],
  '5.3.1.1': ['turtle кітапханасы арқылы Python тілінде сызықтық алгоритмдерді жүзеге асыру', 'реализовывать линейные алгоритмы на Python с помощью библиотеки turtle'],
  '5.3.1.2': ['графикалық кескін жасау үшін қозғалыс, бұрылу, жылдамдық және орын командаларын қолдану', 'использовать команды движения, поворота, скорости и положения для создания изображений'],
  '5.3.1.3': ['нысандарды безендіру және өз суретін салу үшін команда параметрлерін (түс, сызық қалыңдығы, бояу, пішін) қолдану', 'использовать параметры команд (цвет, толщина линии, заливка, форма) для оформления объектов и создания своих рисунков'],
  '5.3.1.4': ['дайын үлгі бойынша қарапайым пішіндер мен өрнектер салуда қайталанатын әрекеттер үшін for циклін қолдану', 'использовать цикл for по готовому образцу для повторяющихся действий при построении простых фигур и узоров'],
  '5.3.1.5': ['дайын үлгі бойынша бағдарламада қарапайым if шартын қолдану', 'использовать простое условие if в программе по готовому образцу'],
  '6.3.1.1': ['құрамында \', ", \\ белгілері бар мәтінді басқарушы тізбектер (\\n) арқылы шығару', 'выводить текстовые сообщения с символами \', " и \\, используя управляющие последовательности (\\n)'],
  '6.2.1.1': ['әртүрлі типтегі (str, int, float, bool) мәндерді меншіктеп және түрлендіріп, айнымалыларды қолдану', 'использовать переменные, присваивая и преобразуя значения разных типов (str, int, float, bool)'],
  '6.3.1.2': ['бағдарлама кодында қосу, азайту, көбейту, бөлу, дәрежелеу, бүтін бөлу және қалдық амалдарын қолдану', 'использовать в коде сложение, вычитание, умножение, деление, возведение в степень, целочисленное деление и остаток'],
  '6.3.1.3': ['пернетақтадан дерек енгізу командасын қолдану', 'использовать команду ввода данных с клавиатуры'],
  '6.3.1.4': ['мәтін мен айнымалыны біріктіретін хабарламаларды f-жолдар арқылы шығару', 'использовать форматирование строк (f-строки) для вывода сообщений с текстом и переменными'],
  '7.3.1.1': ['берілген есепке сәйкес if, if + else және if + elif + else шартты құрылымдарын қолдану', 'использовать условные конструкции if, if + else и if + elif + else в соответствии с задачей'],
  '7.3.1.2': ['логикалық операторлары (and, or, not) бар құрама шарттарды қолдану', 'использовать составные условия с логическими операторами (and, or, not)'],
  '7.3.1.3': ['бағдарлама кодында len(), round(), max(), min(), random() функцияларын шақыру', 'вызывать функции (len(), round(), max(), min(), random()) в коде программы'],
  '7.3.1.4': ['бағдарлама орындалғанда мән қайтаратын функция құру', 'создавать функцию, которая возвращает значение при выполнении программы'],
  '7.3.3.1': ['білімнің ережелер немесе модельдер түрінде берілетінін түсіндіру, шарттар мен деректерге негізделген қарапайым шешім қабылдау жүйесін модельдеу', 'объяснять, что знания представляются правилами или моделями, и моделировать простую систему принятия решений на основе условий и данных'],
  '7.4.2.1': ['жасанды интеллект жазған кодты қолданбас бұрын оның қауіптерін анықтау және бағалау', 'определять и оценивать риски кода, созданного ИИ, до его использования'],
  '8.3.1.1': ['Python тілінде файлдармен жұмыс істеу (ашу және жабу, оқу және жазу, join() және split() әдістері, map() функциясы)', 'работать с файлами в Python (открытие и закрытие, чтение и запись, методы join() и split(), функция map())'],
  '8.3.1.2': ['есеп шығаруда for циклін in кілт сөзімен және range() функциясымен қолдану', 'использовать цикл for с ключевым словом in и функцией range() при решении задач'],
  '8.3.1.3': ['есеп шығаруда while циклін қолдану', 'использовать цикл while при решении задач'],
  '8.3.1.4': ['есеп шығаруда циклді басқару операторларын (continue, break, else) қолдану', 'использовать операторы управления циклом (continue, break, else) при решении задач'],
  '8.3.1.5': ['алгоритмді трассалау', 'выполнять трассировку алгоритма'],
  '8.3.3.2': ['шағын деректер жиынын дайындау және деректердің болжам жасауға қалай қолданылатынын мысалмен түсіндіру', 'подготовить небольшой набор данных и объяснить на примере, как данные используются для прогнозов'],
  '9.3.1.1': ['жолдық деректермен жұмыс әдістерін (.find(), .rfind(), .count(), .replace()) қолдану', 'использовать методы работы со строками (.find(), .rfind(), .count(), .replace())'],
  '9.3.1.2': ['берілген шарттар мен параметрлер бойынша деректер қимасын алу', 'получать срезы данных по заданным условиям и параметрам'],
  '9.3.1.3': ['бағдарлама кодында тізім жариялау', 'объявлять список в коде программы'],
  '9.3.1.4': ['тізімді сұрыптау үшін sorted() функциясы мен .sort() әдісін қолдану', 'использовать функцию sorted() и метод .sort() для сортировки списка'],
  '9.3.1.5': ['бағдарлама кодында кортеж құру', 'создавать кортежи в коде программы'],
};
export const objText = (code: string): T => { const en = KTP.flatMap(l => l.objectives).find(o => o.code === code)!.text; return [OT[code][0], OT[code][1], en]; };
export const objectivesOf = (g: number) => [...new Set(KTP.filter(l => l.grade === g).flatMap(l => l.objectives.map(o => o.code)))];
export const PREREQ: Record<Grade, T> = {
  5: t('Компьютермен жұмыс, қадамдар ретін түсіну, бұрышты градуспен өлшеу', 'Работа с компьютером, понимание порядка шагов, измерение углов в градусах', 'Basic computer use, following steps in order, measuring angles in degrees'),
  6: t('Сызықтық алгоритм, командаларды жазу тәртібі (5-сынып)', 'Линейный алгоритм, правила записи команд (5 класс)', 'Linear algorithms and how to write commands (Grade 5)'),
  7: t('Айнымалы, деректер типтері, енгізу және шығару (6-сынып)', 'Переменные, типы данных, ввод и вывод (6 класс)', 'Variables, data types, input and output (Grade 6)'),
  8: t('Тармақталу, функциялар, құрама шарттар (7-сынып)', 'Ветвление, функции, составные условия (7 класс)', 'Branching, functions, compound conditions (Grade 7)'),
  9: t('for және while циклдері, файлдар, split/join (8-сынып)', 'Циклы for и while, файлы, split/join (8 класс)', 'for and while loops, files, split/join (Grade 8)'),
};

export const LEVELS: T[] = [t('Бастаушы', 'Новичок', 'Beginner'), t('Зерттеуші', 'Исследователь', 'Explorer'), t('Әзірлеуші', 'Разработчик', 'Developer'), t('Инженер', 'Инженер', 'Engineer'), t('Шебер', 'Мастер', 'Master')];

// ---- IB MYP Design planning data (written by the platform authors, not official IB material) ----
export interface Unit { title: T; key: T; related: T; factual: T; conceptual: T; debatable: T; atl: T; profile: T; subjects: T }
export const SOI = t('Логикалық жүйелер мен инновациялық алгоритмдер нақты өмірдегі міндеттерге шығармашыл шешім жасауға мүмкіндік береді.', 'Логические системы и инновационные алгоритмы позволяют нам создавать творческие решения реальных проблем.', 'Logical systems and innovative algorithms enable us to develop creative solutions to real-world challenges.');
export const GCONTEXT = t('Ғылыми және техникалық инновация', 'Научно-технические инновации', 'Scientific and Technical Innovation');
export const UNITS: Record<Grade, Unit> = {
  5: { title: t('Шығармашыл әлемді кодтау', 'Программируем творческий мир', 'Coding a Creative World'), key: t('Шығармашылық', 'Творчество', 'Creativity'), related: t('Пішін, функция', 'Форма, функция', 'Form, Function'),
    factual: t('turtle қандай командаларды түсінеді?', 'Какие команды понимает turtle?', 'Which commands does turtle understand?'), conceptual: t('Қадамдар реті нәтижеге қалай әсер етеді?', 'Как порядок шагов влияет на результат?', 'How does the order of steps change the result?'), debatable: t('Бағдарлама салған сурет өнер бола ала ма?', 'Может ли рисунок, созданный программой, быть искусством?', 'Can a picture made by a program be art?'),
    atl: t('Ойлау: үлгіні табу; өзін басқару: жұмысты бөлу', 'Мышление: поиск закономерностей; самоорганизация: деление работы', 'Thinking: finding patterns; self-management: splitting work'), profile: t('Ойшыл, батыл', 'Думающие, готовые к риску', 'Thinkers, Risk-takers'), subjects: t('Математика (бұрыш, симметрия), көркем еңбек', 'Математика (углы, симметрия), искусство', 'Mathematics (angles, symmetry), Visual Arts') },
  6: { title: t('Күнделікті шешімдерді бағдарламалау', 'Программируем повседневные решения', 'Programming Everyday Solutions'), key: t('Коммуникация', 'Коммуникация', 'Communication'), related: t('Функция, эргономика', 'Функция, эргономика', 'Function, Ergonomics'),
    factual: t('Python-да қандай деректер типтері бар?', 'Какие типы данных есть в Python?', 'Which data types does Python have?'), conceptual: t('Неліктен деректің типі маңызды?', 'Почему важен тип данных?', 'Why does the type of data matter?'), debatable: t('Касса роботтары сатушыларды алмастыруы керек пе?', 'Должны ли кассы-роботы заменить продавцов?', 'Should self-service tills replace shop assistants?'),
    atl: t('Коммуникация: түсінікті хабарлама жазу', 'Коммуникация: писать понятные сообщения', 'Communication: writing clear messages'), profile: t('Қарым-қатынасқа бейім, білімді', 'Коммуникативные, знающие', 'Communicators, Knowledgeable'), subjects: t('Математика (пайыз), экономика', 'Математика (проценты), экономика', 'Mathematics (percentages), Economics') },
  7: { title: t('Ақылды шешімдер, ақылды қала', 'Умные решения, умный город', 'Smart Decisions, Smart City'), key: t('Жүйелер', 'Системы', 'Systems'), related: t('Функция, бағалау', 'Функция, оценка', 'Function, Evaluation'),
    factual: t('and, or, not қалай жұмыс істейді?', 'Как работают and, or, not?', 'How do and, or and not work?'), conceptual: t('Ережелер білімді қалай сақтайды?', 'Как правила хранят знания?', 'How can rules store knowledge?'), debatable: t('Маңызды шешімді машинаға сенуге бола ма?', 'Можно ли доверить машине важное решение?', 'Should we trust a machine with an important decision?'),
    atl: t('Ойлау: сыни бағалау; зерттеу: ақпаратты тексеру', 'Мышление: критическая оценка; исследование: проверка информации', 'Thinking: critical evaluation; research: checking information'), profile: t('Принципшіл, ойшыл', 'Принципиальные, думающие', 'Principled, Thinkers'), subjects: t('Жаһандық құзыреттер, құқық, география', 'Глобальные компетенции, право, география', 'Global Competences, Law, Geography') },
  8: { title: t('Болашағымызды автоматтандыру', 'Автоматизируем наше будущее', 'Automating Our Future'), key: t('Жүйелер', 'Системы', 'Systems'), related: t('Тұрақтылық, инновация', 'Устойчивость, инновации', 'Sustainability, Innovation'),
    factual: t('for мен while циклінің айырмашылығы неде?', 'Чем отличаются циклы for и while?', 'How do for and while loops differ?'), conceptual: t('Қайталау еңбекті қалай тиімді етеді?', 'Как повторение делает работу эффективной?', 'How does repetition make work efficient?'), debatable: t('Автоматтандыру адамдарға жұмыс қоса ма, әлде азайта ма?', 'Автоматизация создаёт рабочие места или отнимает?', 'Does automation create jobs or take them away?'),
    atl: t('Өзін басқару: жоспарлау; ойлау: трассалау', 'Самоорганизация: планирование; мышление: трассировка', 'Self-management: planning; thinking: tracing'), profile: t('Зерттеуші, қамқор', 'Исследователи, заботливые', 'Inquirers, Caring'), subjects: t('Физика (энергия), биология (экология)', 'Физика (энергия), биология (экология)', 'Physics (energy), Biology (ecology)') },
  9: { title: t('Жақсы әлем үшін деректер', 'Данные для лучшего мира', 'Data for a Better World'), key: t('Даму', 'Развитие', 'Development'), related: t('Ресурстар, бейімделу', 'Ресурсы, адаптация', 'Resources, Adaptation'),
    factual: t('Тізім мен кортеждің айырмашылығы неде?', 'Чем список отличается от кортежа?', 'How do a list and a tuple differ?'), conceptual: t('Деректерді реттеу шешімге қалай көмектеседі?', 'Как упорядоченные данные помогают решать?', 'How does organising data support decisions?'), debatable: t('Қала тұрғындар туралы қанша дерек жинай алады?', 'Сколько данных о жителях может собирать город?', 'How much data about people should a city collect?'),
    atl: t('Зерттеу: ақпараттық сауаттылық; коммуникация: есеп беру', 'Исследование: информационная грамотность; коммуникация: отчёт', 'Research: information literacy; communication: reporting'), profile: t('Білімді, ойлы (рефлексияшыл)', 'Знающие, рефлексирующие', 'Knowledgeable, Reflective'), subjects: t('География, статистика, жаһандық құзыреттер', 'География, статистика, глобальные компетенции', 'Geography, Statistics, Global Competences') },
};
export const CRITERIA: { id: 'A' | 'B' | 'C' | 'D'; name: T; bands: T[] }[] = [
  { id: 'A', name: t('Зерттеу және талдау', 'Исследование и анализ', 'Inquiring and analysing'), bands: [
    t('Мәселені атайды', 'Называет проблему', 'Names the problem'), t('Мәселені және кімге керегін сипаттайды', 'Описывает проблему и для кого она важна', 'Describes the problem and who it affects'), t('Мәселені түсіндіріп, ұқсас шешімді талдайды', 'Объясняет проблему и разбирает похожее решение', 'Explains the problem and examines a similar solution'), t('Қажеттілікті дәлелдеп, талаптарды нақты жазады', 'Обосновывает необходимость и чётко формулирует требования', 'Justifies the need and writes precise requirements')] },
  { id: 'B', name: t('Идеяларды дамыту', 'Разработка идей', 'Developing ideas'), bands: [
    t('Бір идея ұсынады', 'Предлагает одну идею', 'Offers one idea'), t('Идеяны псевдокод немесе схемамен көрсетеді', 'Показывает идею псевдокодом или схемой', 'Shows the idea as pseudocode or a flowchart'), t('Бірнеше идеяны салыстырып, біреуін таңдайды', 'Сравнивает идеи и выбирает одну', 'Compares ideas and selects one'), t('Таңдауын талаптарға сүйеніп дәлелдейді, жоспары толық', 'Обосновывает выбор требованиями, план полный', 'Justifies the choice against requirements with a full plan')] },
  { id: 'C', name: t('Шешімді жасау', 'Создание решения', 'Creating the solution'), bands: [
    t('Код бөлшектері бар', 'Есть фрагменты кода', 'Has fragments of code'), t('Бағдарлама жартылай жұмыс істейді', 'Программа работает частично', 'The program partly works'), t('Бағдарлама жоспарға сай жұмыс істейді', 'Программа работает по плану', 'The program works as planned'), t('Жұмыс істейді, түсінікті жазылған, өзгерістер түсіндірілген', 'Работает, понятно написана, изменения объяснены', 'Works, is clearly written, and changes are explained')] },
  { id: 'D', name: t('Бағалау', 'Оценивание', 'Evaluating'), bands: [
    t('Нәтиже туралы пікір айтады', 'Высказывает мнение о результате', 'Gives an opinion of the result'), t('Бір тест жүргізіп, нәтижесін жазады', 'Проводит тест и записывает результат', 'Runs a test and records the result'), t('Бірнеше тест жүргізіп, жақсартуды сипаттайды', 'Проводит несколько тестов и описывает улучшения', 'Runs several tests and describes improvements'), t('Шешімді талаптармен салыстырып, қала тұрғындарына әсерін бағалайды', 'Сравнивает решение с требованиями и оценивает влияние на жителей', 'Judges the solution against requirements and its impact on citizens')] },
];
export const REFLECT: T[] = [
  t('Бүгін не үйрендің?', 'Чему ты сегодня научился(лась)?', 'What did you learn today?'),
  t('Қандай стратегия көмектесті?', 'Какая стратегия тебе помогла?', 'Which strategy helped you?'),
  t('Не қиын болды?', 'Что было трудно?', 'What was difficult?'),
  t('Шешіміңді қалай жақсарттың?', 'Как ты улучшил(а) своё решение?', 'How did you improve your solution?'),
  t('Мұны өмірде қайда қолдануға болады?', 'Где это можно применить в жизни?', 'Where can this be used in real life?'),
];
export const QUESTION_WORD = 0;

// ---- Final projects: Smart City 2050 ----
export interface Project { title: T; brief: T; must: T[]; starter: string; req: string[]; demoIn: string }
export const PROJECTS: Record<Grade, Project> = {
  5: { title: t('Шығармашыл қала 2050', 'Творческий город 2050', 'Creative City 2050'), brief: t('2050 жылғы қала көрінісін turtle арқылы сал.', 'Нарисуй с помощью turtle вид города 2050 года.', 'Draw the city of 2050 with turtle.'),
    must: [t('for циклімен қайталанатын өрнек', 'узор, повторяющийся в цикле for', 'a pattern repeated with a for loop'), t('кемінде 2 түс және бояу', 'минимум 2 цвета и заливка', 'at least 2 colours and a fill'), t('бір қарапайым if шарты', 'одно простое условие if', 'one simple if condition')],
    starter: 'from turtle import *\n\nspeed(8)\nnight = "yes"\nif night == "yes":\n    bgcolor("navy")\n\npenup()\ngoto(-150, -80)\npendown()\nfor i in range(3):\n    color("cyan", "purple")\n    begin_fill()\n    for side in range(4):\n        forward(60)\n        left(90)\n    end_fill()\n    penup()\n    forward(90)\n    pendown()\n', req: ['for', 'if', 'call:begin_fill', 'call:color|call:pencolor|call:fillcolor'], demoIn: '' },
  6: { title: t('Ақылды дүкен 2050', 'Умный магазин 2050', 'Smart Shop 2050'), brief: t('Сатушысыз дүкенге тапсырыс пен чек бағдарламасын жаса.', 'Создай программу заказа и чека для магазина без продавца.', 'Make an order and receipt program for a shop with no assistant.'),
    must: [t('кемінде 3 input()', 'минимум 3 input()', 'at least 3 input() calls'), t('тип түрлендіру және арифметика', 'преобразование типов и арифметика', 'type conversion and arithmetic'), t('f-жолмен жазылған чек', 'чек с f-строками', 'a receipt with f-strings')],
    starter: 'name = input("Name: ")\nprice = int(input("Price: "))\ncount = int(input("Count: "))\ntotal = price * count\nprint(f"Customer: {name}")\nprint(f"Total: {total}")\n', req: ['call:input*3', 'call:int|call:float', 'fstr*2', 'op:*|op:+|op:-'], demoIn: 'Aru|12|3' },
  7: { title: t('Ақылды шешім жүйесі 2050', 'Система умных решений 2050', 'Smart Decision System 2050'), brief: t('Қалаға шарттар мен деректерге сүйеніп кеңес беретін жүйе жаса.', 'Создай систему, которая даёт городу советы на основе условий и данных.', 'Build a system that advises the city using conditions and data.'),
    must: [t('мән қайтаратын функция', 'функция, возвращающая значение', 'a function that returns a value'), t('elif және құрама шарт', 'elif и составное условие', 'elif and a compound condition'), t('ЖИ кодының бір қаупін бағалау', 'оценка одного риска кода от ИИ', 'an assessment of one risk of AI code')],
    starter: 'def advise(cars, rain):\n    if cars > 50 and rain == "yes":\n        return "Add buses: wet and busy"\n    elif cars > 50:\n        return "Longer green light"\n    else:\n        return "Normal mode"\n\ncars = int(input("Cars: "))\nrain = input("Rain: ")\nprint(advise(cars, rain))\n', req: ['def', 'return*2', 'if', 'elif', 'and|or|not'], demoIn: '70|yes' },
  8: { title: t('Автоматты эко-зауыт 2050', 'Автоматический эко-завод 2050', 'Automated Eco Factory 2050'), brief: t('Деректерді файлдан оқып өңдейтін және болжам жасайтын зауыт жүйесін жаса.', 'Создай систему завода, которая читает данные из файла, обрабатывает их и делает прогноз.', 'Build a factory system that reads data from a file, processes them and predicts.'),
    must: [t('файлға жазу және оқу', 'запись в файл и чтение', 'writing and reading a file'), t('цикл және циклді басқару', 'цикл и управление циклом', 'a loop and loop control'), t('шағын деректер бойынша болжам', 'прогноз по небольшому набору данных', 'a prediction from a small data set')],
    starter: 'f = open("energy.txt", "w")\nf.write("100\\n108\\n-1\\n121\\n")\nf.close()\n\ndata = []\nf = open("energy.txt")\nfor line in f:\n    n = int(line)\n    if n < 0:\n        continue\n    data.append(n)\nf.close()\nprint("Mean:", sum(data) / len(data))\nstep = (data[-1] - data[0]) / (len(data) - 1)\nprint("Forecast:", data[-1] + step)\n', req: ['call:open*2', 'call:write', 'for|while', 'continue|break|loopelse'], demoIn: '' },
  9: { title: t('Цифрлық қаланы басқару жүйесі 2050', 'Система управления цифровым городом 2050', 'Digital City Management System 2050'), brief: t('Қала деректерін сақтап, іздеп, сұрыптайтын жүйе жаса.', 'Создай систему, которая хранит, ищет и сортирует данные города.', 'Build a system that stores, searches and sorts city data.'),
    must: [t('тізім және кортеждер', 'список и кортежи', 'a list and tuples'), t('жол әдісі және қима', 'метод строки и срез', 'a string method and a slice'), t('сұрыптау және есеп', 'сортировка и отчёт', 'sorting and a report')],
    starter: 'city = [("Central Park", 120), ("Research Lab", 45), ("City Hall", 80)]\nword = input("Find: ")\nfor name, visitors in city:\n    if name.find(word) != -1:\n        print("Found:", name, visitors)\n\nnumbers = []\nfor name, visitors in city:\n    numbers.append(visitors)\nnumbers.sort(reverse=True)\nprint("Top two:", numbers[:2])\n', req: ['list', 'tuple*2', 'slice', 'call:sort|call:sorted', 'call:find|call:rfind|call:count|call:replace'], demoIn: 'Park' },
};
export const PROJECT_STEPS: { id: string; name: T; ask: T; crit: string }[] = [
  { id: 'problem', crit: 'A', name: t('Мәселе', 'Проблема', 'Problem'), ask: t('Қаланың қандай мәселесін шешесің? Ол кімге маңызды?', 'Какую проблему города ты решаешь? Кому это важно?', 'Which city problem do you solve? Who cares about it?') },
  { id: 'investigate', crit: 'A', name: t('Зерттеу', 'Исследование', 'Investigate'), ask: t('Ұқсас шешімдерді тап. Нені үйрендің? Қай пәндермен байланысты?', 'Найди похожие решения. Что ты узнал(а)? С какими предметами это связано?', 'Look at similar solutions. What did you learn? Which subjects connect?') },
  { id: 'algorithm', crit: 'B', name: t('Алгоритм', 'Алгоритм', 'Algorithm'), ask: t('Қадамдарды сөзбен ретімен жаз.', 'Опиши шаги словами по порядку.', 'Write the steps in words, in order.') },
  { id: 'pseudocode', crit: 'B', name: t('Псевдокод', 'Псевдокод', 'Pseudocode'), ask: t('Алгоритмді псевдокодпен жаз.', 'Запиши алгоритм псевдокодом.', 'Write the algorithm as pseudocode.') },
  { id: 'flow', crit: 'B', name: t('Блок-схема', 'Блок-схема', 'Flowchart'), ask: t('Блок-схеманы құрастыр және тексер.', 'Построй блок-схему и проверь её.', 'Build your flowchart and check it.') },
  { id: 'code', crit: 'C', name: t('Код', 'Код', 'Code'), ask: t('Бағдарламаны жаз және іске қос.', 'Напиши программу и запусти её.', 'Write the program and run it.') },
  { id: 'test', crit: 'D', name: t('Тестілеу', 'Тестирование', 'Test'), ask: t('Кемінде 3 тест: не енгіздің, не күттің, не шықты?', 'Минимум 3 теста: что ввёл(а), чего ожидал(а), что получилось?', 'At least 3 tests: input, expected result, actual result.') },
  { id: 'improve', crit: 'D', name: t('Жақсарту', 'Улучшение', 'Improve'), ask: t('Не өзгерттің және неге?', 'Что ты изменил(а) и почему?', 'What did you change and why?') },
  { id: 'present', crit: 'C', name: t('Таныстыру', 'Презентация', 'Present'), ask: t('Жобаңды 3–4 сөйлеммен таныстыр. Бұл мәтін көрмеде шығады.', 'Представь проект в 3–4 предложениях. Этот текст увидят на выставке.', 'Introduce your project in 3–4 sentences. This text appears in the exhibition.') },
  { id: 'reflect', crit: 'D', name: t('Рефлексия', 'Рефлексия', 'Reflect'), ask: t('Немен мақтанасың? Келесі жолы не істер едің?', 'Чем ты гордишься? Что сделаешь в следующий раз?', 'What are you proud of? What would you do next time?') },
];

// ---- Shop & badges ----
export interface Item { id: string; kind: 'city' | 'avatar'; cost: number; name: T }
export const SHOP: Item[] = [
  { id: 'trees', kind: 'city', cost: 40, name: t('Ағаштар аллеясы', 'Аллея деревьев', 'Tree avenue') }, { id: 'lamps', kind: 'city', cost: 50, name: t('Неон шамдар', 'Неоновые фонари', 'Neon lamps') },
  { id: 'park', kind: 'city', cost: 70, name: t('Шағын саябақ', 'Маленький парк', 'Pocket park') }, { id: 'fountain', kind: 'city', cost: 90, name: t('Субұрқақ', 'Фонтан', 'Fountain') },
  { id: 'kiosk', kind: 'city', cost: 60, name: t('Кофе дүңгіршегі', 'Кофейный киоск', 'Coffee kiosk') }, { id: 'tram', kind: 'city', cost: 120, name: t('Трамвай', 'Трамвай', 'Tram') },
  { id: 'drone', kind: 'city', cost: 110, name: t('Жеткізу дроны', 'Дрон-доставщик', 'Delivery drone') }, { id: 'balloon', kind: 'city', cost: 130, name: t('Әуе шары', 'Воздушный шар', 'Hot-air balloon') },
  { id: 'arcade', kind: 'city', cost: 150, name: t('Ойын үйі', 'Игровой павильон', 'Arcade hall') }, { id: 'observatory', kind: 'city', cost: 200, name: t('Обсерватория', 'Обсерватория', 'Observatory') },
  { id: 'glasses', kind: 'avatar', cost: 30, name: t('Көзілдірік', 'Очки', 'Glasses') }, { id: 'headset', kind: 'avatar', cost: 50, name: t('Гарнитура', 'Гарнитура', 'Headset') },
  { id: 'cap', kind: 'avatar', cost: 40, name: t('Кепка', 'Кепка', 'Cap') }, { id: 'helmet', kind: 'avatar', cost: 80, name: t('Инженер каскасы', 'Каска инженера', 'Engineer helmet') },
  { id: 'takiya', kind: 'avatar', cost: 60, name: t('Тақия', 'Тюбетейка', 'Takiya') }, { id: 'visor', kind: 'avatar', cost: 90, name: t('Болашақ визоры', 'Визор будущего', 'Future visor') },
];
export const BADGES: { id: string; name: T; how: T }[] = [
  { id: 'first', name: t('Алғашқы іргетас', 'Первый фундамент', 'First foundation'), how: t('Бірінші қала миссиясын аяқта', 'Заверши первую городскую миссию', 'Finish your first city mission') },
  { id: 'half', name: t('Жарты қала', 'Полгорода', 'Half a city'), how: t('5 ғимарат сал', 'Построй 5 зданий', 'Complete 5 buildings') },
  { id: 'mayor', name: t('Болашақ әкімі', 'Мэр будущего', 'Mayor of the future'), how: t('Барлық 10 ғимаратты сал', 'Построй все 10 зданий', 'Complete all 10 buildings') },
  { id: 'debug', name: t('Қате аулаушы', 'Охотник за ошибками', 'Bug hunter'), how: t('5 код қатесін түзет', 'Исправь 5 программ', 'Fix 5 programs') },
  { id: 'solo', name: t('Өз күшіммен', 'Своими силами', 'On my own'), how: t('5 миссияны кеңессіз орында', 'Выполни 5 миссий без подсказок', 'Finish 5 missions with no hints') },
  { id: 'retry', name: t('Қайсар', 'Упорство', 'Persistence'), how: t('3 немесе одан көп әрекеттен кейін миссияны орында', 'Выполни миссию после 3 и более попыток', 'Finish a mission after 3 or more tries') },
  { id: 'gamer', name: t('Алаң шебері', 'Мастер стройки', 'Site master'), how: t('9 ойынның бәрінен өт', 'Выиграй все 9 игр на стройках', 'Win all 9 site games') },
  { id: 'writer', name: t('Ойлы инженер', 'Вдумчивый инженер', 'Thoughtful engineer'), how: t('5 рефлексия жаз', 'Напиши 5 рефлексий', 'Write 5 reflections') },
  { id: 'master', name: t('Шебер деңгейі', 'Уровень «Мастер»', 'Master level'), how: t('5-деңгейдегі миссияны орында', 'Выполни миссию 5 уровня', 'Finish a level 5 mission') },
  { id: 'expo', name: t('Көрме қатысушысы', 'Участник выставки', 'Exhibitor'), how: t('Қорытынды жобаны көрмеге жібер', 'Отправь итоговый проект на выставку', 'Send your final project to the exhibition') },
];
