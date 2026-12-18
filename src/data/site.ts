import type { Lang } from '../lang'

export type CategoryId = 'biomech' | 'physio' | 'recovery' | 'nutrition' | 'mind' | 'method'

export type CategoryCopy = { label: string; color: string; icon: string }

export const CATEGORIES: Record<Lang, Record<CategoryId, CategoryCopy>> = {
  ru: {
    biomech:   { label: 'Биомеханика',   color: '#35E0FF', icon: 'angle' },
    physio:    { label: 'Физиология',    color: '#FF3B5C', icon: 'heart' },
    recovery:  { label: 'Восстановление', color: '#9D6BFF', icon: 'moon' },
    nutrition: { label: 'Питание',       color: '#FFB020', icon: 'flask' },
    mind:      { label: 'Психология',    color: '#3DDC97', icon: 'brain' },
    method:    { label: 'Методика',      color: '#3E7BFF', icon: 'calendar' }
  },
  en: {
    biomech:   { label: 'Biomechanics', color: '#35E0FF', icon: 'angle' },
    physio:    { label: 'Physiology',   color: '#FF3B5C', icon: 'heart' },
    recovery:  { label: 'Recovery',     color: '#9D6BFF', icon: 'moon' },
    nutrition: { label: 'Nutrition',    color: '#FFB020', icon: 'flask' },
    mind:      { label: 'Psychology',   color: '#3DDC97', icon: 'brain' },
    method:    { label: 'Methodology',  color: '#3E7BFF', icon: 'calendar' }
  }
}

export const NAV_LINKS = [
  { id: 'about', ru: 'О тренере', en: 'About' },
  { id: 'achievements', ru: 'Достижения', en: 'Results' },
  { id: 'programs', ru: 'Программы', en: 'Programs' },
  { id: 'athletes', ru: 'Спортсмены', en: 'Athletes' },
  { id: 'contact', ru: 'Контакты', en: 'Contact' }
] as const

export type Program = {
  id: string
  title: string
  icon: string
  accent: string
  desc: string
  features: string[]
  format: string
  level: string
  featured?: boolean
}

export type Athlete = {
  name: string
  age?: number
  rank: string
  accent: string
  title: string
  titleIcon: string
  pb: { dist: string; time: string }[]
  note: string
  /** Дисциплина спортсмена — выводится под именем. */
  discipline: string
  featured?: boolean
}

export type Milestone = { year: string; title: string; text: string }

export type SiteCopy = {
  meta: { title: string; description: string; ogTitle: string; ogDescription: string; noscript: string }
  ui: Record<string, string>
  hero: { eyebrow: string; words1: string[]; words2: string[]; sub: string; ctaPrimary: string; ctaBlog: string; badges: { value: string; label: string; icon: string }[]; photo: { name: string; role: string; best: string; bestLabel: string; tag: string } }
  heroStats: { value: number; label: string }[]
  ticker: string[]
  about: {
    eyebrow: string; title: string; name: string; role: string; chips: string[]
    facts: { value: string; label: string }[]
    lead: string; paragraphs: string[]; quote: string; quoteCite: string
  }
  principles: { icon: string; title: string; text: string }[]
  achievements: {
    eyebrow: string; title: string; lead: string
    stats: { value: number; icon: string; label: string; sub: string }[]
    milestones: Milestone[]
  }
  programsSection: { eyebrow: string; title: string; lead: string; flag: string; cta: string; toast: (title: string) => string }
  programs: Program[]
  method: { eyebrow: string; title: string; lead: string; tabs: { id: string; icon: string; label: string; text: string; chips: string[] }[] }
  methodVisual: { diagnosis: string; period: string; tech: string; recovery: string; legend: string[] }
  athletesSection: { eyebrow: string; title: string; lead: string }
  athletes: Athlete[]
  spotlight: {
    eyebrow: string; name: string; discipline: string; quote: string
    badges: { label: string; value: string }[]
    facts: { label: string; value: string }[]
    story: string[]
    timeline: { year: string; text: string }[]
  }
  testimonialsSection: { eyebrow: string; title: string }
  testimonials: { text: string; author: string; role: string }[]
  blogSection: { eyebrow: string; title: string; lead: string; all: string }
  contact: {
    eyebrow: string; title: string; lead: string; note: string
    contacts: { icon: string; label: string; value: string; href: string; hint: string }[]
    form: {
      name: string; namePh: string; contact: string; contactPh: string
      level: string; program: string; programNone: string; message: string; messagePh: string
      date: string; datePh: string; submit: string; sending: string
      disclaimer: string; successTitle: string; successText: string; successAgain: string
    }
    errors: { name: string; contact: string }
    toast: string
    successProgram: (p: string) => string
  }
  levels: string[]
  footer: { about: string; sections: string; programs: string; science: string; allArticles: string; motto: string; rights: string }
  ui2: { toContent: string; backTop: string; prevTestimonial: string; nextTestimonial: string; testimonial: (n: number) => string; menuOpen: string; menuClose: string; mainNav: string; mobileNav: string; est: string }
  blog: {
    eyebrow: string; titleA: string; titleB: string; sub: string; updated: string
    search: string; searchPh: string; sort: string; sortNew: string; sortOld: string; sortShort: string
    all: string; countOne: string; countFew: string; countMany: string; forQuery: string
    emptyTitle: string; emptyText: string; reset: string; ctaTitle: string; ctaText: string; ctaBtn: string
    featured: string; read: string; min: string; categories: string; clearSearch: string
  }
  article: {
    back: string; minRead: string; authorRole: string; toc: string; tocInline: string
    aside: string; book: string; tags: string; share: string; copy: string; copied: string
    authorBio: string; aboutCoach: string; other: string; newer: string; older: string
    related: string; ctaTitle: string; ctaText: string; ctaBtn: string; notFound: string
  }
  notFound: { title: string; text: string; home: string; blog: string }
}

const ru: SiteCopy = {
  meta: {
    title: 'Kulikov Coach — тренер по конькобежному спорту',
    description: 'Кирилл Куликов — тренер по конькобежному спорту. 18 лет практики: призёры юниорских чемпионатов мира, чемпионы страны, рекордсмены России. Спринт и средние дистанции, блог Sport Science о науке скорости.',
    ogTitle: 'Kulikov Coach — скорость это наука',
    ogDescription: '18 лет готовлю конькобежцев к победам: спринт и дистанция 3000 м. Программы тренировок и блог Sport Science.',
    noscript: 'Для работы сайта Kulikov Coach нужен включённый JavaScript.'
  },
  ui: {
    book: 'Sport Science',
    write: 'Записаться',
    start: 'Начать тренировки',
    allArticles: 'Все статьи',
    chooseProgram: 'Выбрать программу',
    pickProgram: 'программа подставлена в заявку',
    selectProgram: 'Программа',
    sendRequest: 'Отправить заявку',
    toContent: 'К содержанию',
    scroll: 'SCROLL'
  },
  hero: {
    eyebrow: 'Набор сезона 2026/27 открыт',
    words1: ['СКОРОСТЬ', '—'],
    words2: ['ЭТО', 'НАУКА.'],
    sub: '18 лет готовлю конькобежцев к победам: спринтеры и стайеры, призёры юниорских чемпионатов мира, чемпионы страны, мастера спорта и рекордсмены России. Скорость строится по науке — и я знаю формулу.',
    ctaPrimary: 'Начать тренировки',
    ctaBlog: 'Sport Science',
    badges: [
      { value: '4:21.26', label: '3000 м · лучшее в России', icon: 'timer' },
      { value: '2×', label: 'победы на первенстве России', icon: 'trophy' },
      { value: '42°', label: 'угол толчка', icon: 'angle' }
    ],
    photo: {
      name: 'Анастасия Коркина',
      role: 'Спринт · 500 м',
      best: '39,00',
      bestLabel: '500 м · личный рекорд',
      tag: 'На льду · 2026'
    }
  },
  heroStats: [
    { value: 18, label: 'лет на льду' },
    { value: 4, label: 'призёра юниорских ЧМ' },
    { value: 6, label: 'рекордов России' }
  ],
  ticker: [
    '18 лет на льду',
    '4 призёра юниорских ЧМ',
    '11 чемпионов страны',
    '6 рекордов России',
    'спринт 500 · 1000 м',
    'дистанция 3000 м',
    'МС России · 3000 м — 4:21.26',
    'Sport Science — блог о науке скорости'
  ],
  about: {
    eyebrow: 'О тренере',
    title: 'Тренер, который считает {{сотые доли}}',
    name: 'Кирилл Куликов',
    role: 'Тренер по конькобежному спорту · спринт и средние дистанции',
    chips: ['Тренер высшей категории', 'Спринт 500–1000 м', 'Дистанция 3000 м', '18 лет практики'],
    facts: [
      { value: '14', label: 'спортсменов в очной группе' },
      { value: '6', label: 'регионов на онлайн-ведении' },
      { value: '240', label: 'fps — видеоанализ техники' },
      { value: '6', label: 'недель между тестами' }
    ],
    lead: 'Восемнадцать лет назад я вышел на лёд ДЮСШ с группой из двадцати четырёх детей. Сегодня мои воспитанники стоят на пьедесталах юниорских чемпионатов мира, выигрывают первенства и чемпионаты страны, выполняют нормативы мастеров спорта и держат рекорды России.',
    paragraphs: [
      'Я не верю в «талант вообще». Верю в угол отталкивания, скорость нарастания усилия, грамотно построенный сезон и сон по девять часов. Каждое решение в моей системе опирается на тесты и данные — поэтому спортсмены понимают, зачем делают каждую тренировку.',
      'Спринт и дистанция — две стороны одной науки. На 500 м решают взрыв и техника виража, на 3000 м — аэробная мощность, темп и умение терпеть. Я умею готовить и к тем, и к другим стартам: система одна, акценты разные.'
    ],
    quote: 'Рекорд — это не один великий день. Это тысяча обычных, сделанных правильно.',
    quoteCite: '— Кирилл Куликов'
  },
  principles: [
    { icon: 'flask', title: 'Наука вместо мифов', text: 'Каждое решение — из тестов и данных, а не из «так всегда делали».' },
    { icon: 'eye', title: 'Техника — фундамент', text: 'Сотые доли секунды живут в углах отталкивания и качестве проката. Мы охотимся за ними.' },
    { icon: 'target', title: 'Пик к главному старту', text: 'Форма строится так, чтобы лучший забег случился в нужный день.' },
    { icon: 'moon', title: 'Восстановление — часть плана', text: 'Тренировка — стимул. Форма растёт во сне, а не на льду.' }
  ],
  achievements: {
    eyebrow: 'Достижения',
    title: 'Пьедесталы, рекорды {{и годы работы}}',
    lead: 'За каждой цифрой — конкретные спортсмены, сезоны и старты. Вот как выглядит путь длиной в восемнадцать лет.',
    stats: [
      { value: 18, icon: 'clock', label: 'лет тренерской практики', sub: 'непрерывно с 2008 года' },
      { value: 4, icon: 'medal', label: 'призёра юниорских ЧМ', sub: 'медали мировых первенств' },
      { value: 11, icon: 'trophy', label: 'чемпионов страны', sub: 'золото первенств и чемпионатов России' },
      { value: 6, icon: 'flag', label: 'рекордов России', sub: 'юниорские и взрослые' }
    ],
    milestones: [
      { year: '2008', title: 'Первый лёд', text: 'Начал тренерскую работу в ДЮСШ: группа начальной подготовки, 24 ребёнка и одна дорожка на всех.' },
      { year: '2012', title: 'Всероссийский уровень', text: 'Первые воспитанники вошли в юниорскую сборную региона. Три победы на первенстве России за сезон.' },
      { year: '2015', title: 'Первый чемпион страны', text: 'Воспитанник выиграл чемпионат России на 500 м. Сформирована отдельная спринтерская группа.' },
      { year: '2018', title: 'Международный пьедестал', text: 'Двое спортсменов завоевали первые медали юниорского чемпионата мира. Система вышла на мировой уровень.' },
      { year: '2021', title: 'Рекорд России', text: 'Юниорский рекорд страны на 500 м — 35.10. Алактатная подготовка оформлена в отдельный тренировочный блок.' },
      { year: '2024', title: 'Система Куликова', text: 'Методика собрана в систему: диагностика мощности, видеоанализ 240 fps, индивидуальная периодизация и HRV-мониторинг.' },
      { year: '2025', title: 'Валерия Павлова', text: 'Воспитанница выиграла первенство России на 3000 м в сезоне 2025/26 — лучшее время страны в сезоне 4:21.26 и выполнение звания мастера спорта России.' },
      { year: '2026', title: 'Sport Science', text: 'Запуск блога о науке скорости и онлайн-сопровождения спортсменов по всей стране — от Калининграда до Новосибирска.' }
    ]
  },
  programsSection: {
    eyebrow: 'Программы',
    title: 'Выберите свой {{формат скорости}}',
    lead: 'От очной спринтерской группы до дистанционной подготовки на 3000 м и онлайн-ведения из любого региона. Все программы построены на одной системе — различается только формат.',
    flag: 'Флагман',
    cta: 'Выбрать программу',
    toast: (title) => `Программа «${title}» подставлена в заявку`
  },
  programs: [
    {
      id: 'sprint', title: 'Спринт 500–1000 м', icon: 'bolt', accent: '#35E0FF', featured: true,
      desc: 'Флагманская программа для спринтеров: стартовый разгон, алактатная мощность и безупречная техника виража. Сезон строится вокруг вашего главного старта.',
      features: ['Индивидуальный план на весь сезон', 'Видеоанализ старта и виража', 'Тесты мощности каждые 6 недель', 'Подводка к ключевым стартам'],
      format: 'Очно · Москва', level: 'КМС — МСМК'
    },
    {
      id: 'distance', title: 'Дистанция 3000 м', icon: 'timer', accent: '#9D6BFF',
      desc: 'Подготовка стайеров: аэробная мощность, порог, темповая выносливость и тактика на длинной дистанции. Программа, которая вывела Павлову Валерию к мастеру спорта.',
      features: ['Аэробная база и порог', 'Темп 3000 м и раскладка по кругам', 'Контроль лактата и HRV', 'Подводка к первенствам и чемпионатам'],
      format: 'Очно / онлайн', level: 'КМС — МС'
    },
    {
      id: 'technique', title: 'Техника скольжения', icon: 'angle', accent: '#3E7BFF',
      desc: 'Биомеханика отталкивания, посадка, работа таза и перенос веса — разбираем кадр за кадром и переносим на лёд.',
      features: ['Съёмка 240 fps и покадровый разбор', 'Углы отталкивания и траектория ОЦМ', 'Специальные упражнения на льду', 'Контроль асимметрии ног L/R'],
      format: 'Очно · блоки по 4 недели', level: 'Любой уровень'
    },
    {
      id: 'strength', title: 'Силовая и ОФП', icon: 'dumbbell', accent: '#FF3B5C',
      desc: 'Присед, прыжковая мощность, имитация. Сила, которая переносится на лёд, а не остаётся в зале.',
      features: ['2 силовые сессии в неделю', 'Прыжковая и имитационная работа', 'Тесты: присед, CMJ, спринт 30 м', 'Профилактика травм спины и колен'],
      format: 'Очно / онлайн', level: 'Все уровни'
    },
    {
      id: 'online', title: 'Онлайн-сопровождение', icon: 'laptop', accent: '#FFB020',
      desc: 'Планы, разбор видео и обратная связь каждую неделю — где бы вы ни тренировались.',
      features: ['План в TrainingPeaks или таблицей', 'Еженедельный разбор дневника', 'Видеоконсультации 2 раза в месяц', 'Корректировка по HRV и самочувствию'],
      format: 'Онлайн · вся Россия', level: 'КМС и выше'
    },
    {
      id: 'camp', title: 'Сборы и кэмпы', icon: 'mountain', accent: '#3DDC97',
      desc: 'Интенсивные сборы: лёд, зал, теория и восстановление в одной системе — для спринтеров и стайеров.',
      features: ['10–14 дней полного цикла', '2 льда в день + зал', 'Лекции Sport Science', 'Итоговое тестирование мощности'],
      format: 'Сезонные заезды', level: 'Группы 6–10 человек'
    }
  ],
  method: {
    eyebrow: 'Система Куликова',
    title: 'Четыре опоры {{моей методики}}',
    lead: 'Никакой магии — измеримые процессы. Переключайте вкладки, чтобы увидеть, как устроена система изнутри.',
    tabs: [
      { id: 'diagnose', icon: 'gauge', label: 'Диагностика',
        text: 'Сезон начинается с тестов: спринт 30 м с места, прыжок CMJ, присед 1ПМ, лактатный тест и видеоанализ на льду. Для стайеров добавляем ступенчатый тест на 3000 м и порог. Я вижу не «талант», а конкретные дефициты — и строю план вокруг них.',
        chips: ['Спринт 30 м с места', 'Прыжок CMJ', 'Присед 1ПМ', 'Лактатный тест', 'Ступенчатый тест 3000 м'] },
      { id: 'period', icon: 'calendar', label: 'Периодизация',
        text: 'Блоковая модель: база → сила → мощность → пик. Объём и интенсивность управляются так, чтобы лучшая форма пришла на главный старт, а не на контрольную тренировку в ноябре. Для дистанции база и порог занимают больше недель.',
        chips: ['4 блока · 20 недель', 'Пик к главному старту', 'Подводка −40–60 %', 'Аэробная база для 3000 м'] },
      { id: 'tech', icon: 'angle', label: 'Техника',
        text: 'Угол отталкивания, длина проката, работа таза, симметрия ног. Одна сотая на круге — это пятнадцать сотых на 500 м и почти секунда на 3000 м. Мы охотимся за сотыми с камерой и транспортиром.',
        chips: ['Угол толчка 40–44°', 'Симметрия L/R < 3 %', 'Прокат 2.4–2.7 м'] },
      { id: 'recovery', icon: 'pulse', label: 'Восстановление',
        text: 'Сон 8.5–9 часов, утренний HRV-мониторинг, питание вокруг ключевых сессий. Тренировка — это стимул. Форма растёт между тренировками — если дать ей вырасти.',
        chips: ['Сон 8.5–9 ч', 'HRV каждое утро', 'Питание вокруг сессий'] }
    ]
  },
  methodVisual: {
    diagnosis: 'Профиль спортсмена после диагностики', period: 'Нагрузка по неделям · 20-недельный цикл',
    tech: 'Вектор отталкивания на разгоне', recovery: 'HRV · 14 дней мониторинга',
    legend: ['База', 'Сила', 'Мощность', 'Пик']
  },
  athletesSection: {
    eyebrow: 'Воспитанники',
    title: 'Спортсмены, которые {{делают результат}}',
    lead: 'Истории из группы: мастер спорта и победительница первенства России на 3000 м, чемпионы страны, призёры юниорских ЧМ и рекордсмены. Цифры — их личные рекорды.'
  },
  athletes: [
    {
      name: 'Павлова Валерия', rank: 'МС', accent: '#9D6BFF', featured: true,
      discipline: 'Дистанция · 3000 м',
      title: 'Двукратная победительница первенства России · 3000 м', titleIcon: 'trophy',
      pb: [{ dist: 'Первенства России', time: '2×' }, { dist: '3000 м', time: '4:21.26' }, { dist: 'Сезон 2025/26', time: 'МС' }],
      note: 'Лучший результат сезона в России · звание МС России'
    },
    {
      name: 'Артём Северов', age: 24, rank: 'МСМК', accent: '#35E0FF', discipline: 'Спринт · 500–1000 м',
      title: 'Чемпион России · 500 м (2023)', titleIcon: 'trophy',
      pb: [{ dist: '100 м', time: '9.78' }, { dist: '500 м', time: '34.98' }, { dist: '1000 м', time: '1:09.42' }],
      note: '−1.82 с на 500 м за три сезона'
    },
    {
      name: 'Дарья Климова', age: 21, rank: 'МС', accent: '#FF3B5C', discipline: 'Спринт · 1000 м',
      title: 'Призёр юниорского ЧМ · 1000 м (2022)', titleIcon: 'medal',
      pb: [{ dist: '500 м', time: '38.42' }, { dist: '1000 м', time: '1:16.85' }, { dist: '1500 м', time: '2:02.40' }],
      note: 'Бронза ЮЧМ-2022 в первый сезон системы'
    },
    {
      name: 'Матвей Гордеев', age: 22, rank: 'МС', accent: '#FFB020', discipline: 'Спринт · 500 м',
      title: 'Рекордсмен России (юниоры) · 500 м', titleIcon: 'flag',
      pb: [{ dist: '100 м', time: '9.92' }, { dist: '500 м', time: '35.10' }, { dist: '1000 м', time: '1:10.95' }],
      note: 'Рекорд 35.10 держится с 2021 года'
    },
    {
      name: 'Алиса Ветрова', age: 17, rank: 'КМС', accent: '#3DDC97', discipline: 'Спринт · 500 м',
      title: 'Перспектива юниорской сборной', titleIcon: 'star',
      pb: [{ dist: '100 м', time: '10.85' }, { dist: '500 м', time: '39.80' }, { dist: '1000 м', time: '1:21.30' }],
      note: '−2.10 с на 500 м за один сезон'
    }
  ],
  spotlight: {
    eyebrow: 'Спортсменка сезона',
    name: 'Павлова Валерия',
    discipline: 'Стайер · 3000 метров',
    quote: 'Три тысячи метров не терпят суеты. Здесь побеждает тот, кто умеет держать темп и голову.',
    badges: [
      { label: 'Первенство России · 3000 м', value: '2× победительница' },
      { label: 'Лучшее время сезона в России', value: '4:21.26' },
      { label: 'Звание', value: 'Мастер спорта России' }
    ],
    facts: [
      { label: 'Сезон', value: '2025/26' },
      { label: 'Дистанция', value: '3000 м' },
      { label: 'Лучший результат', value: '4:21.26' },
      { label: 'Звание', value: 'МС России' }
    ],
    story: [
      'Валерия пришла в группу с хорошей аэробной базой, но без понимания, где именно она теряет секунды на дистанции. Мы начали с диагностики: ступенчатый тест на 3000 м, лактатный порог, видеоанализ проката на каждом круге.',
      'Сезон строился вокруг двух стартов первенства России. База и порог заняли больше половины цикла, мощность и подводка — финальные недели. Каждую неделю — контроль темпа по кругам и HRV-мониторинг восстановления.',
      'Результат — две победы на первенстве России подряд и лучший результат сезона в стране на 3000 м — 4:21.26, с выполнением звания мастера спорта России. Но главное: Валерия теперь точно знает, за счёт чего бежит быстро.'
    ],
    timeline: [
      { year: '2024', text: 'Пришла в группу. Диагностика, база, первый серьёзный объём.' },
      { year: '2025', text: 'Победительница первенства России · 3000 м, сезон 2024/25.' },
      { year: '2025/26', text: 'Победа подряд, 4:21.26 — лучшее время сезона в России, звание мастера спорта.' }
    ]
  },
  testimonialsSection: { eyebrow: 'Отзывы', title: 'Слова тех, кто {{уже на пьедестале}}' },
  testimonials: [
    {
      text: 'Кирилл видит то, что другие тренеры пропускают: сотые доли секунды в технике. За три года — минус две секунды на 500 м и золото чемпионата страны.',
      author: 'Артём Северов', role: 'МСМК, чемпион России'
    },
    {
      text: 'На 3000 м мне не хватало не сил, а плана. Кирилл разложил дистанцию по кругам, научил терпеть и держать темп. Две победы на первенстве России подряд и звание мастера спорта — это его система.',
      author: 'Валерия Павлова', role: 'МС России, победительница первенства России · 3000 м'
    },
    {
      text: 'Сын тренируется у Кирилла пять лет. Кроме рекорда и медалей я вижу главное: дисциплину, характер и понимание, зачем он выходит на лёд. Это тренер, который растит людей.',
      author: 'Елена Гордеева', role: 'мама рекордсмена России'
    },
    {
      text: 'Живу в Новосибирске, тренируюсь онлайн по системе Куликова. Впервые понял, ЗАЧЕМ делаю каждую тренировку. 500 м: 37.9 → 36.4 за сезон — и это не предел.',
      author: 'Дмитрий Соколов', role: 'КМС, онлайн-сопровождение'
    }
  ],
  blogSection: {
    eyebrow: 'Блог · Sport Science',
    title: 'Наука скорости — {{простыми словами}}',
    lead: 'Биомеханика, физиология, восстановление и методика спринта и дистанции. Всё, что я применяю в группе, — открыто и с цифрами.',
    all: 'Все статьи'
  },
  contact: {
    eyebrow: 'Контакты',
    title: 'Начнём строить {{вашу скорость}}',
    lead: 'Расскажите о себе и своей цели — я отвечу в течение суток и предложу формат, который подходит именно вам.',
    note: 'Первая консультация — бесплатно. Разберём ваш текущий уровень и наметим маршрут к цели.',
    contacts: [
      { icon: 'send', label: 'Telegram', value: '@kulikovcoach', href: 'https://t.me/kulikovcoach', hint: 'отвечаю быстрее всего' },
      { icon: 'mail', label: 'Почта', value: 'coach@kulikovcoach.ru', href: 'mailto:coach@kulikovcoach.ru', hint: 'для официальных запросов' },
      { icon: 'pin', label: 'База', value: 'Москва · каток «Крылатское»', href: '', hint: 'очно и онлайн по всей России' },
      { icon: 'clock', label: 'Часы', value: 'Пн–Сб · 9:00–20:00', href: '', hint: 'заявки принимаю круглосуточно' }
    ],
    form: {
      name: 'Имя *', namePh: 'Как вас зовут',
      contact: 'Связь *', contactPh: '@telegram, +7… или почта',
      level: 'Уровень', program: 'Программа', programNone: 'Пока не выбрал(а)',
      message: 'Цель / сообщение', messagePh: 'Например: хочу пробежать 3000 м из 4:30 к марту…',
      date: 'Желаемый старт', datePh: 'Например: март 2027',
      submit: 'Отправить заявку', sending: 'Отправляю…',
      disclaimer: 'Отправляя форму, вы соглашаетесь на обработку персональных данных.',
      successTitle: 'Заявка отправлена!', successText: 'Кирилл свяжется с вами в течение 24 часов', successAgain: 'Отправить ещё одну'
    },
    errors: { name: 'Как к вам обращаться?', contact: 'Укажите Telegram, телефон или почту' },
    toast: 'Заявка отправлена — отвечу в течение 24 часов',
    successProgram: (p) => ` и обсудит программу «${p}»`
  },
  levels: ['Начинающий / НН', 'Юношеские разряды', 'КМС', 'МС / МСМК', 'Тренер / консультация'],
  footer: {
    about: 'Готовлю конькобежцев к победам с 2008 года — от спринта до дистанции 3000 м. Наука, техника, характер — и сотые доли секунды, которые решают всё.',
    sections: 'Разделы', programs: 'Программы', science: 'Sport Science', allArticles: 'Все статьи',
    motto: 'СКОРОСТЬ — ЭТО НАУКА', rights: 'Конькобежный спорт · Москва'
  },
  ui2: {
    toContent: 'К содержанию', backTop: 'Наверх', prevTestimonial: 'Предыдущий отзыв', nextTestimonial: 'Следующий отзыв',
    testimonial: (n) => `Отзыв ${n}`, menuOpen: 'Открыть меню', menuClose: 'Закрыть меню',
    mainNav: 'Основная навигация', mobileNav: 'Мобильная навигация', est: 'EST. 2008 · MOSCOW'
  },
  blog: {
    eyebrow: 'Блог Кирилла Куликова', titleA: 'SPORT', titleB: 'SCIENCE',
    sub: 'Наука конькобежного спорта без воды: биомеханика, физиология, восстановление и методика спринта и дистанции. Всё проверено на спортсменах, которые стоят на пьедесталах.',
    updated: 'Последняя публикация — 28 ноября 2026 · новые материалы каждые две недели',
    search: 'Поиск', searchPh: 'Поиск: вираж, HRV, креатин…', sort: 'Сортировка',
    sortNew: 'Сначала новые', sortOld: 'Сначала старые', sortShort: 'Быстрые чтения',
    all: 'Все', countOne: 'материал', countFew: 'материала', countMany: 'материалов', forQuery: 'по запросу',
    emptyTitle: 'Ничего не нашлось', emptyText: 'Попробуйте другой запрос — или сбросьте фильтры, лёд снова станет чистым.',
    reset: 'Сбросить фильтры', ctaTitle: 'Хотите применить эту науку в своих тренировках?',
    ctaText: 'Разберём ваш уровень, найдём дефициты и построим план на сезон.', ctaBtn: 'Записаться к тренеру',
    featured: 'Главное', read: 'Читать', min: 'мин', categories: 'Категории', clearSearch: 'Очистить поиск'
  },
  article: {
    back: 'Все статьи', minRead: 'мин чтения', authorRole: 'Тренер по конькобежному спорту · 18 лет практики',
    toc: 'Содержание', tocInline: 'Содержание статьи', aside: 'Примените это на льду — с тренером, который считает сотые.',
    book: 'Записаться', tags: 'Теги', share: 'Поделиться:', copy: 'Скопировать ссылку', copied: 'Ссылка на статью скопирована',
    authorBio: '18 лет готовлю конькобежцев: призёры юниорских ЧМ, чемпионы страны, мастера спорта и рекордсмены России. Пишу о том, что применяю в группе каждый день.',
    aboutCoach: 'О тренере', other: 'Другие статьи', newer: 'Новее', older: 'Старее', related: 'Читайте также',
    ctaTitle: 'Теория работает, когда её ведёт тренер',
    ctaText: 'Первая консультация бесплатно — разберём ваш уровень и цель сезона.', ctaBtn: 'Начать тренировки',
    notFound: 'Статья не найдена — Kulikov Coach'
  },
  notFound: {
    title: 'Такой страницы нет',
    text: 'Но лёд всегда открыт. Вернитесь на главную или загляните в Sport Science.',
    home: 'На главную', blog: 'Sport Science'
  }
}

const en: SiteCopy = {
  meta: {
    title: 'Kulikov Coach — speed skating coach',
    description: 'Kirill Kulikov is a speed skating coach with 18 years of practice: world junior medallists, national champions, Russian record holders. Sprint and 3000 m distance, plus the Sport Science blog on the science of speed.',
    ogTitle: 'Kulikov Coach — speed is a science',
    ogDescription: '18 years coaching skaters to victory: sprint and the 3000 m. Training programs and the Sport Science blog.',
    noscript: 'The Kulikov Coach website requires JavaScript to be enabled.'
  },
  ui: {
    book: 'Sport Science',
    write: 'Book a call',
    start: 'Start training',
    allArticles: 'All articles',
    chooseProgram: 'Choose a program',
    pickProgram: 'has been added to your request',
    selectProgram: 'Program',
    sendRequest: 'Send request',
    toContent: 'Skip to content',
    scroll: 'SCROLL'
  },
  hero: {
    eyebrow: '2026/27 season intake is open',
    words1: ['SPEED', 'IS'],
    words2: ['SCIENCE.'],
    sub: 'For 18 years I have coached skaters to victory: sprinters and distance skaters, world junior medallists, national champions, masters of sport and Russian record holders. Speed is built on science — and I know the formula.',
    ctaPrimary: 'Start training',
    ctaBlog: 'Sport Science',
    badges: [
      { value: '4:21.26', label: '3000 m · best in Russia', icon: 'timer' },
      { value: '2×', label: 'national junior titles', icon: 'trophy' },
      { value: '42°', label: 'push-off angle', icon: 'angle' }
    ],
    photo: {
      name: 'Anastasia Korkina',
      role: 'Sprint · 500 m',
      best: '39.00',
      bestLabel: '500 m · personal best',
      tag: 'On the ice · 2026'
    }
  },
  heroStats: [
    { value: 18, label: 'years on the ice' },
    { value: 4, label: 'world junior medallists' },
    { value: 6, label: 'Russian records' }
  ],
  ticker: [
    '18 years on the ice',
    '4 world junior medallists',
    '11 national champions',
    '6 Russian records',
    'sprint 500 · 1000 m',
    '3000 m distance',
    'Master of Sport · 3000 m — 4:21.26',
    'Sport Science — the blog on the science of speed'
  ],
  about: {
    eyebrow: 'About the coach',
    title: 'The coach who counts {{hundredths of a second}}',
    name: 'Kirill Kulikov',
    role: 'Speed skating coach · sprint and middle distances',
    chips: ['Highest-category coach', 'Sprint 500–1000 m', '3000 m distance', '18 years of practice'],
    facts: [
      { value: '14', label: 'athletes in the on-site group' },
      { value: '6', label: 'regions coached online' },
      { value: '240', label: 'fps — technique video analysis' },
      { value: '6', label: 'weeks between tests' }
    ],
    lead: 'Eighteen years ago I stepped onto a youth-school rink with a group of twenty-four kids. Today my athletes stand on the podiums of world junior championships, win national junior and senior titles, earn Masters of Sport and hold Russian records.',
    paragraphs: [
      'I do not believe in "talent in general". I believe in the push-off angle, the rate of force development, a well-built season and nine hours of sleep. Every decision in my system rests on tests and data — so athletes understand why they do every session.',
      'Sprint and distance are two sides of the same science. Over 500 m it is the explosion and corner technique that decide, over 3000 m it is aerobic power, pace and the ability to endure. I can prepare athletes for both: one system, different accents.'
    ],
    quote: 'A record is not one great day. It is a thousand ordinary days done right.',
    quoteCite: '— Kirill Kulikov'
  },
  principles: [
    { icon: 'flask', title: 'Science, not myths', text: 'Every decision comes from tests and data, not from "that is how it has always been done".' },
    { icon: 'eye', title: 'Technique is the foundation', text: 'Hundredths of a second live in push-off angles and glide quality. We hunt for them.' },
    { icon: 'target', title: 'Peak for the main race', text: 'Form is built so that the best race happens on the day that matters.' },
    { icon: 'moon', title: 'Recovery is part of the plan', text: 'Training is the stimulus. Form grows in sleep, not on the ice.' }
  ],
  achievements: {
    eyebrow: 'Results',
    title: 'Podiums, records {{and years of work}}',
    lead: 'Behind every number are specific athletes, seasons and races. This is what an eighteen-year journey looks like.',
    stats: [
      { value: 18, icon: 'clock', label: 'years of coaching practice', sub: 'continuously since 2008' },
      { value: 4, icon: 'medal', label: 'world junior medallists', sub: 'medals at world championships' },
      { value: 11, icon: 'trophy', label: 'national champions', sub: 'gold at Russian junior and senior championships' },
      { value: 6, icon: 'flag', label: 'Russian records', sub: 'junior and senior' }
    ],
    milestones: [
      { year: '2008', title: 'First ice', text: 'Started coaching at a youth sports school: a beginner group, 24 children and one lane for everyone.' },
      { year: '2012', title: 'National level', text: 'First athletes joined the regional junior squad. Three wins at the Russian junior championships in one season.' },
      { year: '2015', title: 'First national champion', text: 'An athlete won the Russian championship over 500 m. A dedicated sprint group was formed.' },
      { year: '2018', title: 'International podium', text: 'Two athletes won their first world junior championship medals. The system reached world level.' },
      { year: '2021', title: 'Russian record', text: 'A national junior record over 500 m — 35.10. Alactic training was formalised into a separate block.' },
      { year: '2024', title: 'The Kulikov system', text: 'The method was assembled into a system: power diagnostics, 240 fps video analysis, individual periodisation and HRV monitoring.' },
      { year: '2025', title: 'Valeria Pavlova', text: 'An athlete won the Russian junior championship over 3000 m in the 2025/26 season — the country\'s best time of the season, 4:21.26, and the Master of Sport of Russia title.' },
      { year: '2026', title: 'Sport Science', text: 'Launch of the blog on the science of speed and online coaching for athletes across the country — from Kaliningrad to Novosibirsk.' }
    ]
  },
  programsSection: {
    eyebrow: 'Programs',
    title: 'Choose your {{format of speed}}',
    lead: 'From an on-site sprint group to 3000 m distance preparation and online coaching from any region. All programs rest on one system — only the format differs.',
    flag: 'Flagship',
    cta: 'Choose a program',
    toast: (title) => `The "${title}" program has been added to your request`
  },
  programs: [
    {
      id: 'sprint', title: 'Sprint 500–1000 m', icon: 'bolt', accent: '#35E0FF', featured: true,
      desc: 'The flagship program for sprinters: the start, alactic power and flawless corner technique. The season is built around your main race.',
      features: ['An individual plan for the whole season', 'Video analysis of the start and corner', 'Power tests every 6 weeks', 'Tapering for key races'],
      format: 'On-site · Moscow', level: 'CMS — MSMK'
    },
    {
      id: 'distance', title: 'Distance 3000 m', icon: 'timer', accent: '#9D6BFF',
      desc: 'Distance-skater preparation: aerobic power, threshold, tempo endurance and long-distance tactics. The program that took Valeria Pavlova to Master of Sport.',
      features: ['Aerobic base and threshold', '3000 m pace and lap splits', 'Lactate and HRV control', 'Tapering for national championships'],
      format: 'On-site / online', level: 'CMS — MS'
    },
    {
      id: 'technique', title: 'Glide technique', icon: 'angle', accent: '#3E7BFF',
      desc: 'The biomechanics of push-off, posture, hip work and weight transfer — frame by frame, then onto the ice.',
      features: ['240 fps filming and frame-by-frame review', 'Push-off angles and centre-of-mass path', 'Specific on-ice drills', 'Left/right asymmetry control'],
      format: 'On-site · 4-week blocks', level: 'Any level'
    },
    {
      id: 'strength', title: 'Strength & conditioning', icon: 'dumbbell', accent: '#FF3B5C',
      desc: 'Squats, jump power, imitation. Strength that transfers to the ice instead of staying in the gym.',
      features: ['2 strength sessions per week', 'Jump and imitation work', 'Tests: squat, CMJ, 30 m sprint', 'Back and knee injury prevention'],
      format: 'On-site / online', level: 'All levels'
    },
    {
      id: 'online', title: 'Online coaching', icon: 'laptop', accent: '#FFB020',
      desc: 'Plans, video review and weekly feedback — wherever you train.',
      features: ['A plan in TrainingPeaks or a spreadsheet', 'Weekly training-diary review', 'Video calls twice a month', 'Adjustments by HRV and how you feel'],
      format: 'Online · all of Russia', level: 'CMS and above'
    },
    {
      id: 'camp', title: 'Camps', icon: 'mountain', accent: '#3DDC97',
      desc: 'Intensive camps: ice, gym, theory and recovery in one system — for sprinters and distance skaters.',
      features: ['10–14 days, a full cycle', '2 ice sessions a day + gym', 'Sport Science lectures', 'Final power testing'],
      format: 'Seasonal stays', level: 'Groups of 6–10'
    }
  ],
  method: {
    eyebrow: 'The Kulikov system',
    title: 'The four pillars {{of my method}}',
    lead: 'No magic — measurable processes. Switch the tabs to see how the system works from the inside.',
    tabs: [
      { id: 'diagnose', icon: 'gauge', label: 'Diagnostics',
        text: 'The season starts with tests: a 30 m standing sprint, the CMJ jump, a 1RM squat, a lactate test and on-ice video analysis. For distance skaters we add a 3000 m step test and threshold. I do not see "talent" — I see specific deficits and build the plan around them.',
        chips: ['30 m standing sprint', 'CMJ jump', '1RM squat', 'Lactate test', '3000 m step test'] },
      { id: 'period', icon: 'calendar', label: 'Periodisation',
        text: 'A block model: base → strength → power → peak. Volume and intensity are managed so that the best form arrives for the main race, not for a control session in November. For distance, the base and threshold take more weeks.',
        chips: ['4 blocks · 20 weeks', 'Peak for the main race', 'Taper −40–60 %', 'Aerobic base for 3000 m'] },
      { id: 'tech', icon: 'angle', label: 'Technique',
        text: 'Push-off angle, glide length, hip work, leg symmetry. One hundredth per lap is fifteen hundredths over 500 m and almost a second over 3000 m. We chase them with a camera and a protractor.',
        chips: ['Push-off angle 40–44°', 'L/R symmetry < 3 %', 'Glide 2.4–2.7 m'] },
      { id: 'recovery', icon: 'pulse', label: 'Recovery',
        text: '8.5–9 hours of sleep, morning HRV monitoring, nutrition around key sessions. Training is the stimulus. Form grows between sessions — if you let it grow.',
        chips: ['Sleep 8.5–9 h', 'HRV every morning', 'Nutrition around sessions'] }
    ]
  },
  methodVisual: {
    diagnosis: 'Athlete profile after diagnostics', period: 'Weekly load · 20-week cycle',
    tech: 'Push-off vector on acceleration', recovery: 'HRV · 14 days of monitoring',
    legend: ['Base', 'Strength', 'Power', 'Peak']
  },
  athletesSection: {
    eyebrow: 'Athletes',
    title: 'The athletes who {{deliver results}}',
    lead: 'Stories from the group: a Master of Sport and two-time national 3000 m champion, national champions, world junior medallists and record holders. The numbers are their personal bests.'
  },
  athletes: [
    {
      name: 'Valeria Pavlova', rank: 'MS', accent: '#9D6BFF', featured: true,
      discipline: 'Distance · 3000 m',
      title: 'Two-time Russian junior champion · 3000 m', titleIcon: 'trophy',
      pb: [{ dist: 'National titles', time: '2×' }, { dist: '3000 m', time: '4:21.26' }, { dist: 'Season 2025/26', time: 'MS' }],
      note: 'Best time of the season in Russia · Master of Sport'
    },
    {
      name: 'Artyom Severov', age: 24, rank: 'MSMK', accent: '#35E0FF', discipline: 'Sprint · 500–1000 m',
      title: 'Russian champion · 500 m (2023)', titleIcon: 'trophy',
      pb: [{ dist: '100 m', time: '9.78' }, { dist: '500 m', time: '34.98' }, { dist: '1000 m', time: '1:09.42' }],
      note: '−1.82 s over 500 m in three seasons'
    },
    {
      name: 'Darya Klimova', age: 21, rank: 'MS', accent: '#FF3B5C', discipline: 'Sprint · 1000 m',
      title: 'World junior medallist · 1000 m (2022)', titleIcon: 'medal',
      pb: [{ dist: '500 m', time: '38.42' }, { dist: '1000 m', time: '1:16.85' }, { dist: '1500 m', time: '2:02.40' }],
      note: 'World junior bronze in her first season in the system'
    },
    {
      name: 'Matvey Gordeev', age: 22, rank: 'MS', accent: '#FFB020', discipline: 'Sprint · 500 m',
      title: 'Russian junior record holder · 500 m', titleIcon: 'flag',
      pb: [{ dist: '100 m', time: '9.92' }, { dist: '500 m', time: '35.10' }, { dist: '1000 m', time: '1:10.95' }],
      note: 'The 35.10 record has stood since 2021'
    },
    {
      name: 'Alisa Vetrova', age: 17, rank: 'CMS', accent: '#3DDC97', discipline: 'Sprint · 500 m',
      title: 'Prospect for the junior national team', titleIcon: 'star',
      pb: [{ dist: '100 m', time: '10.85' }, { dist: '500 m', time: '39.80' }, { dist: '1000 m', time: '1:21.30' }],
      note: '−2.10 s over 500 m in one season'
    }
  ],
  spotlight: {
    eyebrow: 'Athlete of the season',
    name: 'Valeria Pavlova',
    discipline: 'Distance skater · 3000 metres',
    quote: 'Three thousand metres do not tolerate haste. The winner is the one who can hold both the pace and the mind.',
    badges: [
      { label: 'Russian junior championship · 3000 m', value: '2× champion' },
      { label: 'Best time of the season in Russia', value: '4:21.26' },
      { label: 'Title', value: 'Master of Sport of Russia' }
    ],
    facts: [
      { label: 'Season', value: '2025/26' },
      { label: 'Distance', value: '3000 m' },
      { label: 'Best result', value: '4:21.26' },
      { label: 'Title', value: 'Master of Sport' }
    ],
    story: [
      'Valeria joined the group with a good aerobic base but without knowing exactly where she was losing seconds over the distance. We started with diagnostics: a 3000 m step test, lactate threshold and video analysis of her glide on every lap.',
      'The season was built around two national championship starts. Base and threshold took more than half of the cycle; power and tapering filled the final weeks. Every week brought pace control by lap and HRV monitoring of recovery.',
      'The result: two Russian junior championship wins in a row and the country\'s best time of the season over 3000 m — 4:21.26, with the Master of Sport of Russia title. But the main thing: Valeria now knows exactly what makes her fast.'
    ],
    timeline: [
      { year: '2024', text: 'Joined the group. Diagnostics, base, first serious volume.' },
      { year: '2025', text: 'Russian junior champion · 3000 m, 2024/25 season.' },
      { year: '2025/26', text: 'Second title in a row, 4:21.26 — the season\'s best time in Russia, Master of Sport title.' }
    ]
  },
  testimonialsSection: { eyebrow: 'Testimonials', title: 'Words from those {{already on the podium}}' },
  testimonials: [
    {
      text: 'Kirill sees what other coaches miss: hundredths of a second in technique. In three years — minus two seconds over 500 m and a national championship gold.',
      author: 'Artyom Severov', role: 'MSMK, Russian champion'
    },
    {
      text: 'Over 3000 m I lacked not strength but a plan. Kirill broke the distance into laps, taught me to endure and hold pace. Two national junior titles in a row and a Master of Sport title — that is his system.',
      author: 'Valeria Pavlova', role: 'Master of Sport, Russian junior champion · 3000 m'
    },
    {
      text: 'My son has trained with Kirill for five years. Besides the record and the medals I see the main thing: discipline, character and an understanding of why he steps on the ice. This is a coach who raises people.',
      author: 'Elena Gordeeva', role: 'mother of a Russian record holder'
    },
    {
      text: 'I live in Novosibirsk and train online with the Kulikov system. For the first time I understood WHY I do every session. 500 m: 37.9 → 36.4 in a season — and that is not the limit.',
      author: 'Dmitry Sokolov', role: 'CMS, online coaching'
    }
  ],
  blogSection: {
    eyebrow: 'Blog · Sport Science',
    title: 'The science of speed — {{in plain words}}',
    lead: 'Biomechanics, physiology, recovery and the methodology of sprint and distance. Everything I use in the group — openly and with numbers.',
    all: 'All articles'
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let\'s start building {{your speed}}',
    lead: 'Tell me about yourself and your goal — I will reply within a day and suggest the format that fits you.',
    note: 'The first consultation is free. We will assess your current level and map the route to your goal.',
    contacts: [
      { icon: 'send', label: 'Telegram', value: '@kulikovcoach', href: 'https://t.me/kulikovcoach', hint: 'the fastest way to reach me' },
      { icon: 'mail', label: 'Email', value: 'coach@kulikovcoach.ru', href: 'mailto:coach@kulikovcoach.ru', hint: 'for official enquiries' },
      { icon: 'pin', label: 'Base', value: 'Moscow · Krylatskoye rink', href: '', hint: 'on-site and online across Russia' },
      { icon: 'clock', label: 'Hours', value: 'Mon–Sat · 9:00–20:00', href: '', hint: 'I accept requests around the clock' }
    ],
    form: {
      name: 'Name *', namePh: 'Your name',
      contact: 'Contact *', contactPh: '@telegram, +7… or email',
      level: 'Level', program: 'Program', programNone: 'Not chosen yet',
      message: 'Goal / message', messagePh: 'For example: I want to break 4:30 over 3000 m by March…',
      date: 'Target race', datePh: 'For example: March 2027',
      submit: 'Send request', sending: 'Sending…',
      disclaimer: 'By submitting the form you consent to the processing of personal data.',
      successTitle: 'Request sent!', successText: 'Kirill will contact you within 24 hours', successAgain: 'Send another'
    },
    errors: { name: 'What should we call you?', contact: 'Provide Telegram, phone or email' },
    toast: 'Request sent — I will reply within 24 hours',
    successProgram: (p) => ` and will discuss the "${p}" program`
  },
  levels: ['Beginner / novice', 'Youth categories', 'CMS', 'MS / MSMK', 'Coach / consultation'],
  footer: {
    about: 'Coaching skaters to victory since 2008 — from sprint to the 3000 m distance. Science, technique, character — and the hundredths of a second that decide everything.',
    sections: 'Sections', programs: 'Programs', science: 'Sport Science', allArticles: 'All articles',
    motto: 'SPEED IS A SCIENCE', rights: 'Speed skating · Moscow'
  },
  ui2: {
    toContent: 'Skip to content', backTop: 'Back to top', prevTestimonial: 'Previous testimonial', nextTestimonial: 'Next testimonial',
    testimonial: (n) => `Testimonial ${n}`, menuOpen: 'Open menu', menuClose: 'Close menu',
    mainNav: 'Main navigation', mobileNav: 'Mobile navigation', est: 'EST. 2008 · MOSCOW'
  },
  blog: {
    eyebrow: 'Kirill Kulikov\'s blog', titleA: 'SPORT', titleB: 'SCIENCE',
    sub: 'The science of speed skating without fluff: biomechanics, physiology, recovery and the methodology of sprint and distance. All tested on athletes who stand on podiums.',
    updated: 'Latest publication — 28 November 2026 · new material every two weeks',
    search: 'Search', searchPh: 'Search: corner, HRV, creatine…', sort: 'Sort',
    sortNew: 'Newest first', sortOld: 'Oldest first', sortShort: 'Quick reads',
    all: 'All', countOne: 'article', countFew: 'articles', countMany: 'articles', forQuery: 'for the query',
    emptyTitle: 'Nothing found', emptyText: 'Try another query — or reset the filters, and the ice will be clean again.',
    reset: 'Reset filters', ctaTitle: 'Want to apply this science to your own training?',
    ctaText: 'We will assess your level, find the deficits and build a season plan.', ctaBtn: 'Book a coach',
    featured: 'Featured', read: 'Read', min: 'min', categories: 'Categories', clearSearch: 'Clear search'
  },
  article: {
    back: 'All articles', minRead: 'min read', authorRole: 'Speed skating coach · 18 years of practice',
    toc: 'Contents', tocInline: 'Article contents', aside: 'Apply this on the ice — with a coach who counts hundredths.',
    book: 'Book', tags: 'Tags', share: 'Share:', copy: 'Copy link', copied: 'Article link copied',
    authorBio: 'For 18 years I have coached skaters: world junior medallists, national champions, Masters of Sport and Russian record holders. I write about what I apply in the group every day.',
    aboutCoach: 'About the coach', other: 'Other articles', newer: 'Newer', older: 'Older', related: 'Read also',
    ctaTitle: 'Theory works when a coach leads it',
    ctaText: 'The first consultation is free — we will assess your level and season goal.', ctaBtn: 'Start training',
    notFound: 'Article not found — Kulikov Coach'
  },
  notFound: {
    title: 'This page does not exist',
    text: 'But the ice is always open. Head back home or take a look at Sport Science.',
    home: 'Go home', blog: 'Sport Science'
  }
}

export const SITE: Record<Lang, SiteCopy> = { ru, en }

/** Навигационные подписи с учётом языка. */
export const navLabel = (id: string, lang: Lang): string =>
  NAV_LINKS.find(l => l.id === id)?.[lang] ?? id
