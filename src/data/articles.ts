import type { CategoryId } from './site'
import type { Lang } from '../lang'

export type Block =
  | { type: 'lead' | 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'quote'; text: string; author?: string }
  | { type: 'stat'; value: string; label: string }
  | { type: 'table'; head: string[]; rows: string[][] }

export type ArticleBody = {
  title: string
  excerpt: string
  tags: string[]
  blocks: Block[]
}

export type Article = {
  slug: string
  category: CategoryId
  date: string
  minutes: number
  featured?: boolean
} & Record<Lang, ArticleBody>

export const ARTICLES: Article[] = [
  {
    slug: 'alactic-power-500m',
    category: 'physio', date: '2026-11-28', minutes: 7, featured: true,
    ru: {
      title: 'Алактатная мощность: почему 500 м выигрываются за первые 15 секунд',
      excerpt: 'Исход спринтерского забега решается раньше финиша — в окне, где работает фосфагенная система. Разбираем, как тренировать взрыв, а не закисление.',
      tags: ['спринт', 'алактатная мощность', '500 м', 'энергетика'],
      blocks: [
        { type: 'lead', text: 'Финальный протокол 500 м выглядит как тридцать пять секунд чуда. На самом деле исход гонки решается раньше — в первые 12–15 секунд, пока работает фосфагенная система. Всё остальное — грамотное расходование созданного запаса скорости.' },
        { type: 'p', text: 'Спринтерский забег — это не «быстро бежать весь круг». Это управляемый взрыв: старт, разгон, выход на максимальную скорость и удержание остатка. Каждый из этих этапов использует свою энергетику, и тренировать их нужно раздельно.' },
        { type: 'h2', text: 'Топливо первых секунд' },
        { type: 'p', text: 'АТФ и креатинфосфат — валюта, которой хватает на 6–10 секунд максимальной работы. Пик мощности достигается на 2–4-й секунде. Именно эта система даёт те самые 1800–2000 Вт в стартовых тестах на велоэргометре и первый разгон на льду. Кислород в этом процессе не участвует, лактат не образуется — отсюда название «алактатная».' },
        { type: 'stat', value: '≈ 90 %', label: 'мощности первых десяти секунд даёт фосфагенная система — без кислорода и без лактата' },
        { type: 'h2', text: 'Почему «умирают» на финише' },
        { type: 'p', text: 'К 20-й секунде креатинфосфат истощается, и организм переключается на анаэробный гликолиз. Растёт лактат, падает pH мышцы, мощность снижается. Финиш 500 м — это не про «добавить», а про то, чтобы меньше потерять. Добавлять на закислении может только тот, кто неправильно распределил силы.' },
        { type: 'list', items: [
          'Скорость на последних 100 м падает у всех — вопрос лишь в том, на сколько процентов',
          'Побеждает тот, у кого выше пик скорости И ниже скорость её падения',
          'Алактатная ёмкость тренируется, но её потолок во многом задан мышечной композицией'
        ] },
        { type: 'h2', text: 'Как мы тренируем взрыв' },
        { type: 'p', text: 'В спринтерской группе я строю алактатную работу по трём железным правилам. Нарушите любое — и вместо тренировки мощности получите тренировку закисления.' },
        { type: 'list', ordered: true, items: [
          'Отрезки 6–10 секунд на максимуме: старты с колодки, разгоны 30–60 м, велоэргометр в режиме пиковой мощности',
          'Полное восстановление между повторами: 3–5 минут, до пульса ниже 110 ударов',
          'Мало повторов, высокое качество: 4–6 взрывов за сессию. Мощность упала на 10 % — сессия закончена'
        ] },
        { type: 'quote', text: 'Скорость нельзя «дотерпеть». Её можно только создать — и грамотно израсходовать.' },
        { type: 'h2', text: 'Что это значит для вашего плана' },
        { type: 'p', text: 'Если все отрезки в вашей программе «умеренно тяжёлые», вы тренируете середину — но не старт и не финиш. Разделите неделю: отдельно взрыв с полным отдыхом, отдельно лактатная ёмкость, отдельно аэробная база. Через шесть недель сравните время первых 100 м — оно скажет о форме больше, чем итоговый протокол.' }
      ]
    },
    en: {
      title: 'Alactic power: why 500 m is won in the first 15 seconds',
      excerpt: 'A sprint is decided long before the finish — in the window where the phosphagen system works. How to train the explosion, not the acid.',
      tags: ['sprint', 'alactic power', '500 m', 'energetics'],
      blocks: [
        { type: 'lead', text: 'The final 500 m protocol looks like thirty-five seconds of magic. In reality the race is decided earlier — in the first 12–15 seconds, while the phosphagen system is running. Everything after that is the careful spending of the speed you have already built.' },
        { type: 'p', text: 'A sprint is not "skating fast for a whole lap". It is a controlled explosion: the start, the acceleration, reaching top speed and holding what is left. Each phase uses its own energy system, and each must be trained separately.' },
        { type: 'h2', text: 'The fuel of the first seconds' },
        { type: 'p', text: 'ATP and creatine phosphate are the currency that lasts 6–10 seconds of maximal work. Peak power arrives on second 2–4. This system delivers those 1800–2000 W in the starting tests on the bike ergometer and the first acceleration on the ice. Oxygen plays no part and no lactate is produced — hence the name "alactic".' },
        { type: 'stat', value: '≈ 90 %', label: 'of the power in the first ten seconds comes from the phosphagen system — no oxygen, no lactate' },
        { type: 'h2', text: 'Why they "die" on the finish' },
        { type: 'p', text: 'By second 20 creatine phosphate is depleted and the body switches to anaerobic glycolysis. Lactate rises, muscle pH falls, power drops. The last 100 m is not about "adding" — it is about losing less. Only an athlete who distributed energy badly can add anything on acid.' },
        { type: 'list', items: [
          'Speed on the last 100 m falls for everyone — the question is by how many percent',
          'The winner has both a higher peak speed AND a slower rate of decline',
          'Alactic capacity is trainable, but its ceiling is largely set by muscle composition'
        ] },
        { type: 'h2', text: 'How we train the explosion' },
        { type: 'p', text: 'In the sprint group I build alactic work on three iron rules. Break any one of them and instead of a power session you get an acidity session.' },
        { type: 'list', ordered: true, items: [
          '6–10 second maximal efforts: block starts, 30–60 m accelerations, bike ergometer at peak power',
          'Full recovery between reps: 3–5 minutes, until the heart rate drops below 110',
          'Few reps, high quality: 4–6 explosions per session. Power drops 10 % — the session is over'
        ] },
        { type: 'quote', text: 'Speed cannot be "endured". It can only be created — and spent wisely.' },
        { type: 'h2', text: 'What this means for your plan' },
        { type: 'p', text: 'If every interval in your program is "moderately hard", you are training the middle — not the start and not the finish. Split the week: the explosion with full rest, lactate capacity, and the aerobic base separately. After six weeks compare your first 100 m split — it will say more about your form than the final protocol.' }
      ]
    }
  },
  {
    slug: 'push-angle-biomechanics',
    category: 'biomech', date: '2026-11-14', minutes: 6,
    ru: {
      title: 'Угол отталкивания: где спринтер теряет сотые доли',
      excerpt: 'Конькобежец отталкивается вбок, а не назад. Один лишний градус к льду — и сила уходит в проскальзывание. Что показывает видеоанализ 240 fps.',
      tags: ['техника', 'отталкивание', 'видеоанализ'],
      blocks: [
        { type: 'lead', text: 'На прямой и на вираже спринтер отталкивается вбок, а не назад. Понимание этого меняет всё — от глубины посадки до момента начала разгибания колена.' },
        { type: 'h2', text: 'Лёд не прощает вертикали' },
        { type: 'p', text: 'Конёк скользит вперёд, поэтому толчок назад невозможен физически: лезвие просто проскользнёт. Эффективная сила направлена перпендикулярно лезвию — вбок и немного вниз. Чем ниже угол этой силы к льду, тем большая её часть превращается в ускорение, а не в давление на опору.' },
        { type: 'stat', value: '≈ 42°', label: 'угол отталкивания к льду у элитных спринтеров на разгоне — против 55–60° у любителей' },
        { type: 'h2', text: 'Три утечки мощности' },
        { type: 'list', items: [
          'Раннее разгибание колена: толчок начинается до того, как конёк встал на нужный угол — сила уходит в проскальзывание',
          '«Проваленный» таз: центр масс позади точки опоры, часть усилия гасит собственное тело спортсмена',
          'Поздний возврат ноги: свободная нога возвращается по широкой дуге и ломает ритм следующего толчка'
        ] },
        { type: 'h2', text: 'Что показывает видеоанализ' },
        { type: 'p', text: 'Мы снимаем проезд на 240 кадров в секунду и измеряем угол в момент начала разгибания, траекторию таза и симметрию толчка левой и правой ноги. Асимметрия больше 3 % — это не только потерянные сотые, но и будущая травма перегруженной стороны.' },
        { type: 'table', head: ['Параметр', 'Любитель', 'Элита'], rows: [
          ['Угол отталкивания на разгоне', '55–60°', '40–44°'],
          ['Длина проката на круге', '1.9–2.2 м', '2.4–2.7 м'],
          ['Асимметрия толчка L/R', '6–10 %', '< 3 %'],
          ['Время контакта на прямой', '0.32–0.38 с', '0.24–0.28 с']
        ] },
        { type: 'quote', text: 'Один градус правильного угла — это сотая доля на круге. На 500 м таких сотых набирается полсекунды.' },
        { type: 'h2', text: 'С чего начать' },
        { type: 'p', text: 'Три упражнения, которые я даю каждому новичку в группе: посадка у борта с контролем таза, прокаты на одном коньке по прямой и боковая имитация с резиной. Десять минут в начале каждой ледовой сессии — и через месяц камера покажет другой угол.' }
      ]
    },
    en: {
      title: 'Push-off angle: where a sprinter loses hundredths',
      excerpt: 'A skater pushes sideways, not backwards. One extra degree to the ice and the force slides away. What 240 fps video analysis reveals.',
      tags: ['technique', 'push-off', 'video analysis'],
      blocks: [
        { type: 'lead', text: 'On the straight and in the corner a skater pushes sideways, not backwards. Understanding this changes everything — from sitting depth to the moment the knee begins to extend.' },
        { type: 'h2', text: 'The ice does not forgive the vertical' },
        { type: 'p', text: 'The blade slides forward, so pushing backwards is physically impossible: the blade simply slips. Effective force is directed perpendicular to the blade — sideways and slightly down. The lower its angle to the ice, the more of it becomes acceleration instead of pressure on the support.' },
        { type: 'stat', value: '≈ 42°', label: 'push-off angle to the ice in elite sprinters during acceleration — versus 55–60° in amateurs' },
        { type: 'h2', text: 'Three power leaks' },
        { type: 'list', items: [
          'Early knee extension: the push starts before the blade reaches the right angle — the force slips away',
          'A "collapsed" hip: the centre of mass sits behind the support point, and part of the effort is absorbed by the athlete\'s own body',
          'A late leg return: the free leg returns on a wide arc and breaks the rhythm of the next push'
        ] },
        { type: 'h2', text: 'What video analysis shows' },
        { type: 'p', text: 'We film at 240 frames per second and measure the angle at the moment extension begins, the hip path and the symmetry of the left and right legs. Asymmetry above 3 % is not only lost hundredths but a future injury on the overloaded side.' },
        { type: 'table', head: ['Parameter', 'Amateur', 'Elite'], rows: [
          ['Push-off angle on acceleration', '55–60°', '40–44°'],
          ['Glide length per lap', '1.9–2.2 m', '2.4–2.7 m'],
          ['Push symmetry L/R', '6–10 %', '< 3 %'],
          ['Contact time on the straight', '0.32–0.38 s', '0.24–0.28 s']
        ] },
        { type: 'quote', text: 'One degree of the right angle is a hundredth per lap. Over 500 m those hundredths add up to half a second.' },
        { type: 'h2', text: 'Where to start' },
        { type: 'p', text: 'Three drills I give every newcomer in the group: sitting at the boards with hip control, single-skate glides down the straight and lateral imitation with a band. Ten minutes at the start of every ice session — and in a month the camera will show a different angle.' }
      ]
    }
  },
  {
    slug: 'block-periodization-sprint',
    category: 'method', date: '2026-10-30', minutes: 8,
    ru: {
      title: 'Блоковая периодизация спринтера: от базы до пика за 20 недель',
      excerpt: 'Классическая «база всю осень» плохо работает для спринтера. Концентрированные блоки, остаточные эффекты и подводка — как выглядит сезон, который заканчивается рекордом.',
      tags: ['периодизация', 'план сезона', 'подводка'],
      blocks: [
        { type: 'lead', text: 'Спринтеру нельзя развивать всё сразу: аэробная работа гасит взрывную, максимальная сила конфликтует с объёмом. Блоковая модель решает это последовательностью концентрированных нагрузок — каждый блок опирается на остаточный эффект предыдущего.' },
        { type: 'h2', text: 'Логика блоков' },
        { type: 'p', text: 'Аэробная база держится около 30 дней после прекращения развивающей работы, максимальная сила — примерно столько же, алактатная мощность — всего 5–8 дней. Поэтому порядок блоков не случайный: сначала то, что живёт долго, в конце — то, что живёт мало и должно пикнуть к старту.' },
        { type: 'table', head: ['Блок', 'Недели', 'Фокус', 'Контроль'], rows: [
          ['Накопление', '1–6', 'Аэробная база, ОФП, техника', 'Лактатный тест, CMJ'],
          ['Сила', '7–11', 'Максимальная сила, присед, имитация', '1ПМ, спринт 30 м'],
          ['Мощность', '12–16', 'Алактатные взрывы, лёд-спринт', 'Пик Вт, 100 м с хода'],
          ['Реализация', '17–20', 'Подводка, старты, тонус', 'Контрольные 300 м']
        ] },
        { type: 'h2', text: 'Правило двух качеств' },
        { type: 'p', text: 'В каждом блоке развиваем максимум два качества. Остальные — на поддержке: одна короткая сессия в неделю, чтобы остаточный эффект не просел. Пытаться развивать пять качеств одновременно — значит не развить ни одного.' },
        { type: 'h2', text: 'Подводка: минус 40–60 %' },
        { type: 'p', text: 'За 7–10 дней до главного старта объём режется почти вдвое, но интенсивность сохраняется. Усталость уходит быстрее, чем форма, — в этом весь смысл. Спортсмен должен выходить на старт «голодным» до скорости, а не уставшим от подготовки.' },
        { type: 'list', items: [
          'Объём снижаем на 40–60 % за 7–10 дней до старта',
          'Интенсивность держим: 2–3 коротких взрыва в неделю',
          'Последняя тяжёлая силовая — за 5–6 дней до старта',
          'За 48 часов — только тонус, техника и сон'
        ] },
        { type: 'quote', text: 'Пик формы нельзя «набрать» — его можно только освободить, убрав усталость.' }
      ]
    },
    en: {
      title: 'Block periodisation for sprinters: from base to peak in 20 weeks',
      excerpt: 'The classic "base all autumn" approach works poorly for a sprinter. Concentrated blocks, residual effects and tapering — what a season ending in a record looks like.',
      tags: ['periodisation', 'season plan', 'tapering'],
      blocks: [
        { type: 'lead', text: 'A sprinter cannot develop everything at once: aerobic work blunts explosive work, maximal strength conflicts with volume. The block model solves this with a sequence of concentrated loads — each block rests on the residual effect of the previous one.' },
        { type: 'h2', text: 'The logic of blocks' },
        { type: 'p', text: 'The aerobic base lasts about 30 days after developmental work stops, maximal strength roughly the same, alactic power only 5–8 days. That is why the order is not random: first what lives long, last what lives briefly and must peak for the race.' },
        { type: 'table', head: ['Block', 'Weeks', 'Focus', 'Control'], rows: [
          ['Accumulation', '1–6', 'Aerobic base, conditioning, technique', 'Lactate test, CMJ'],
          ['Strength', '7–11', 'Maximal strength, squat, imitation', '1RM, 30 m sprint'],
          ['Power', '12–16', 'Alactic explosions, ice sprint', 'Peak W, flying 100 m'],
          ['Realisation', '17–20', 'Tapering, starts, tone', 'Control 300 m']
        ] },
        { type: 'h2', text: 'The rule of two qualities' },
        { type: 'p', text: 'In each block we develop at most two qualities. The rest are maintained: one short session a week so the residual effect does not fade. Trying to develop five qualities at once means developing none.' },
        { type: 'h2', text: 'Tapering: minus 40–60 %' },
        { type: 'p', text: 'Seven to ten days before the main race volume is cut almost in half while intensity is kept. Fatigue leaves faster than form — that is the whole point. The athlete should come to the start hungry for speed, not tired from preparation.' },
        { type: 'list', items: [
          'Cut volume by 40–60 % 7–10 days before the race',
          'Keep intensity: 2–3 short explosions a week',
          'The last heavy strength session 5–6 days before the race',
          '48 hours out — only tone, technique and sleep'
        ] },
        { type: 'quote', text: 'Peak form cannot be "gained" — it can only be freed by removing fatigue.' }
      ]
    }
  },
  {
    slug: 'hrv-recovery-sprinter',
    category: 'recovery', date: '2026-10-12', minutes: 6,
    ru: {
      title: 'HRV и сон: как я управляю восстановлением спортсменов',
      excerpt: 'Вариабельность сердечного ритма — не игрушка и не диагноз. Это утренний вопрос организму: «ты готов к работе?» Правила чтения, которые работают.',
      tags: ['HRV', 'сон', 'восстановление', 'мониторинг'],
      blocks: [
        { type: 'lead', text: 'Каждое утро мои спортсмены отвечают на один и тот же вопрос — не мне, а собственному организму. Две минуты измерения HRV лёжа, пульс, оценка сна и настроения. Из этих цифр складывается решение: сегодня взрыв или техника.' },
        { type: 'h2', text: 'Что мы измеряем' },
        { type: 'p', text: 'rMSSD — показатель парасимпатической активности, снятый сразу после пробуждения в одинаковых условиях. Плюс пульс покоя и субъективная анкета из четырёх пунктов по шкале 1–5. Всё занимает три минуты и не требует ничего, кроме нагрудного датчика или проверенного приложения.' },
        { type: 'h2', text: 'Правила чтения тренда' },
        { type: 'list', items: [
          'Один день не значит ничего — смотрим 7-дневное скользящее среднее',
          'Падение ниже базовой линии на 10 % и больше два дня подряд — снижаем взрывную нагрузку',
          'Растущий HRV плюс хороший сон — зелёный свет на максимальную работу',
          'Аномально высокий HRV при плохом самочувствии — парасимпатическое перенасыщение, тоже осторожно'
        ] },
        { type: 'stat', value: '8.5–9 ч', label: 'целевой сон спортсмена в тяжёлые недели: гормон роста и консолидация навыка происходят во сне' },
        { type: 'h2', text: 'Что делаем с «красным» утром' },
        { type: 'p', text: 'Взрывная сессия переносится на день-два, вместо неё — техника на низкой скорости, аэробная работа в первой зоне или полный отдых. Это не потеря тренировки: это сохранение той, которая должна была быть главной. Спортсмен, который «перетерпел» красное утро, платит за это неделей.' },
        { type: 'quote', text: 'Тренировка — это только стимул. Форма растёт между тренировками — если вы даёте ей вырасти.' }
      ]
    },
    en: {
      title: 'HRV and sleep: how I manage athlete recovery',
      excerpt: 'Heart-rate variability is not a toy and not a diagnosis. It is a morning question to the body: "are you ready to work?" The rules for reading it that work.',
      tags: ['HRV', 'sleep', 'recovery', 'monitoring'],
      blocks: [
        { type: 'lead', text: 'Every morning my athletes answer the same question — not to me, but to their own bodies. Two minutes of lying HRV measurement, heart rate, sleep and mood scores. From these numbers comes the decision: explosion or technique today.' },
        { type: 'h2', text: 'What we measure' },
        { type: 'p', text: 'rMSSD is a marker of parasympathetic activity, taken right after waking in identical conditions. Plus resting heart rate and a four-item subjective questionnaire on a 1–5 scale. It all takes three minutes and needs nothing but a chest strap or a trusted app.' },
        { type: 'h2', text: 'How to read the trend' },
        { type: 'list', items: [
          'One day means nothing — look at the 7-day rolling average',
          'A drop of 10 % or more below baseline for two days in a row — cut explosive load',
          'Rising HRV plus good sleep — a green light for maximal work',
          'Unusually high HRV with poor wellbeing — parasympathetic saturation, also be careful'
        ] },
        { type: 'stat', value: '8.5–9 h', label: 'target sleep in heavy weeks: growth hormone and skill consolidation happen in sleep' },
        { type: 'h2', text: 'What we do with a "red" morning' },
        { type: 'p', text: 'The explosive session moves a day or two; instead — low-speed technique, zone-one aerobic work or full rest. This is not losing a session: it is saving the one that was meant to be the main one. An athlete who "endured" a red morning pays for it with a week.' },
        { type: 'quote', text: 'Training is only the stimulus. Form grows between sessions — if you let it grow.' }
      ]
    }
  },
  {
    slug: 'strength-transfer-ice',
    category: 'method', date: '2026-09-26', minutes: 7,
    ru: {
      title: 'Присед 175 кг ≠ быстрый старт: перенос силы на лёд',
      excerpt: 'Один спринтер приседает 175 кг, другой — 130, а на льду быстрее второй. Почему максимальная сила не равна скорости и как строить мосты между залом и катком.',
      tags: ['силовая', 'RFD', 'прыжки', 'перенос'],
      blocks: [
        { type: 'lead', text: 'Один из моих спринтеров приседает 175 кг. Другой — 130. На льду быстрее второй. Это не парадокс и не исключение: максимальная сила и скорость её развития — разные качества, и лёд требует второго.' },
        { type: 'h2', text: 'Сила — это потенциал, а не скорость' },
        { type: 'p', text: 'Контакт конька со льдом на прямой длится около четверти секунды. За это окно нужно успеть развить усилие — и здесь решает не то, сколько вы поднимете за три секунды в зале, а скорость нарастания силы (RFD). Медленный атлет с большим приседом просто не успевает использовать свой потенциал на льду.' },
        { type: 'stat', value: '0.24–0.28 с', label: 'время контакта конька со льдом у спринтера — за это окно нужно успеть развить взрывное усилие' },
        { type: 'h2', text: 'Три моста между залом и льдом' },
        { type: 'list', ordered: true, items: [
          'Скоростно-силовая работа: присед 50–70 % с максимальной скоростью подъёма, паузные и контрастные серии',
          'Прыжковая мощность: CMJ, выпрыгивания, скачки на одной ноге — измеряем и высоту, и время контакта',
          'Имитация: боковые прыжки с резиной, конькобежная имитация в гору — вектор усилия как на льду'
        ] },
        { type: 'h2', text: 'Как проверить перенос' },
        { type: 'p', text: 'Раз в шесть недель — одна и та же батарея тестов. Если присед растёт, а спринт 30 м стоит на месте, переноса нет: меняем средства, а не добавляем вес. Таблица ниже — реальные ориентиры сезона для спринтера уровня КМС.' },
        { type: 'table', head: ['Тест', 'Что показывает', 'Цель за сезон'], rows: [
          ['Присед 1ПМ', 'Максимальная сила', '+10–15 %'],
          ['CMJ', 'Взрывная мощность', '+4–6 см'],
          ['Спринт 30 м с места', 'Перенос на старт', '−0.08–0.12 с'],
          ['Латеральный прыжок', 'Боковая мощность', '+8–10 %']
        ] },
        { type: 'quote', text: 'Штанга — это депозит. Спринт — это наличные. Курс обмена зависит от того, как вы тренируетесь.' }
      ]
    },
    en: {
      title: 'A 175 kg squat ≠ a fast start: transferring strength to the ice',
      excerpt: 'One sprinter squats 175 kg, another 130 — and the second is faster on the ice. Why maximal strength is not speed, and how to build bridges between the gym and the rink.',
      tags: ['strength', 'RFD', 'jumps', 'transfer'],
      blocks: [
        { type: 'lead', text: 'One of my sprinters squats 175 kg. Another 130. On the ice the second is faster. This is neither a paradox nor an exception: maximal strength and the rate at which you develop it are different qualities, and the ice demands the second.' },
        { type: 'h2', text: 'Strength is potential, not speed' },
        { type: 'p', text: 'Blade contact with the ice on the straight lasts about a quarter of a second. Within that window you must develop force — and what matters is not how much you lift in three seconds in the gym but the rate of force development (RFD). A slow athlete with a big squat simply never gets to use that potential on the ice.' },
        { type: 'stat', value: '0.24–0.28 s', label: 'blade contact time for a sprinter — the window in which explosive force must be developed' },
        { type: 'h2', text: 'Three bridges between the gym and the ice' },
        { type: 'list', ordered: true, items: [
          'Speed-strength work: squats at 50–70 % with maximal lifting speed, paused and contrast sets',
          'Jump power: CMJ, box jumps, single-leg hops — measure both height and contact time',
          'Imitation: lateral jumps with a band, uphill skating imitation — the force vector as on the ice'
        ] },
        { type: 'h2', text: 'How to check the transfer' },
        { type: 'p', text: 'Every six weeks — the same battery of tests. If the squat grows while the 30 m sprint stays flat, there is no transfer: change the means, do not add weight. The table below gives realistic season targets for a CMS-level sprinter.' },
        { type: 'table', head: ['Test', 'What it shows', 'Season target'], rows: [
          ['1RM squat', 'Maximal strength', '+10–15 %'],
          ['CMJ', 'Explosive power', '+4–6 cm'],
          ['30 m standing sprint', 'Transfer to the start', '−0.08–0.12 s'],
          ['Lateral jump', 'Lateral power', '+8–10 %']
        ] },
        { type: 'quote', text: 'The barbell is a deposit. The sprint is cash. The exchange rate depends on how you train.' }
      ]
    }
  },
  {
    slug: 'race-day-psychology',
    category: 'mind', date: '2026-09-05', minutes: 5,
    ru: {
      title: 'Психология старта: ритуалы, которые работают на 500 м и 3000 м',
      excerpt: 'На 500 м нет времени «войти в гонку», а на 3000 м легко сгореть в ожидании. Психика должна быть готова — протокол, который я даю каждому спортсмену.',
      tags: ['психология', 'старт', 'ритуалы', 'фокус'],
      blocks: [
        { type: 'lead', text: 'Спортсмену нужна высокая активация — но не паника. Между «вялый» и «перегорел» есть узкая зона, в которой рождаются лучшие забеги. В эту зону нельзя попасть случайно: в неё входят по ритуалу.' },
        { type: 'h2', text: 'Зона оптимального возбуждения' },
        { type: 'p', text: 'Закон Йеркса — Додсона в действии: результат растёт с возбуждением до определённой точки, потом падает. У спринтера эта точка выше, чем у стайера, — но она есть. Дрожь в ногах и суетливые движения на разминке — признак того, что точку уже проскочили.' },
        { type: 'h2', text: 'Ритуал за 40 минут до старта' },
        { type: 'list', ordered: true, items: [
          'T−40: разминка по одному и тому же сценарию — тело узнаёт знакомую последовательность и успокаивается',
          'T−20: дыхание 4–6 (вдох 4 секунды, выдох 6) — снижаем лишнюю тревогу, не гася тонус',
          'T−10: три ключевых слова — «низко», «темп», «терпение». Фокус на действии, а не на результате',
          'T−2: один образ идеального первого шага — визуализация короткая и предельно конкретная'
        ] },
        { type: 'quote', text: 'Думай о первом шаге, а не о финишном протоколе. Шаг ты контролируешь. Протокол — нет.' },
        { type: 'h2', text: 'После выстрела' },
        { type: 'p', text: 'Внимание на забег делится на три отрезка: старт, вираж, финишное удержание. На каждом — один технический фокус. Спортсмен, который думает обо всём сразу, не думает ни о чём: мозг не успевает переключаться на скорости шестидесяти километров в час.' },
        { type: 'stat', value: '3', label: 'технических фокуса на забег: старт, вираж, финиш. Больше — расфокус и потерянные сотые' }
      ]
    },
    en: {
      title: 'Race-day psychology: rituals that work over 500 m and 3000 m',
      excerpt: 'Over 500 m there is no time to "settle into the race", while over 3000 m it is easy to burn out in the wait. The mind must be ready — the protocol I give every athlete.',
      tags: ['psychology', 'race day', 'rituals', 'focus'],
      blocks: [
        { type: 'lead', text: 'An athlete needs high activation — but not panic. Between "flat" and "burnt out" is a narrow zone where the best races are born. You cannot reach it by accident: you enter it by ritual.' },
        { type: 'h2', text: 'The zone of optimal arousal' },
        { type: 'p', text: 'The Yerkes–Dodson law in action: performance rises with arousal up to a point, then falls. In a sprinter that point is higher than in a distance skater — but it exists. Shaky legs and fidgety movements in the warm-up are a sign the point has already been passed.' },
        { type: 'h2', text: 'The ritual 40 minutes before the start' },
        { type: 'list', ordered: true, items: [
          'T−40: the warm-up follows the same script — the body recognises a familiar sequence and calms',
          'T−20: 4–6 breathing (inhale 4 seconds, exhale 6) — lowering excess anxiety without killing tone',
          'T−10: three key words — "low", "pace", "patience". Focus on the action, not the result',
          'T−2: one image of a perfect first stride — short and utterly specific'
        ] },
        { type: 'quote', text: 'Think about the first stride, not the final protocol. You control the stride. Not the protocol.' },
        { type: 'h2', text: 'After the gun' },
        { type: 'p', text: 'Attention in a race splits into three segments: start, corner, finish hold. On each — one technical focus. An athlete thinking about everything at once thinks about nothing: the brain cannot switch fast enough at sixty kilometres per hour.' },
        { type: 'stat', value: '3', label: 'technical focuses per race: start, corner, finish. More means scattered focus and lost hundredths' }
      ]
    }
  },
  {
    slug: 'fueling-sprint-training',
    category: 'nutrition', date: '2026-08-18', minutes: 6,
    ru: {
      title: 'Питание конькобежца: что есть до, во время и после льда',
      excerpt: 'Спринтер не «загружается» как марафонец, а стайеру нужна своя стратегия. Но без углеводов вокруг ключевых сессий даже взрывная работа превращается в имитацию взрыва.',
      tags: ['питание', 'креатин', 'углеводы', 'восстановление'],
      blocks: [
        { type: 'lead', text: 'Миф «спринтеру питание не важно, он же не марафонец бежит» стоит спортсменам десятков качественных тренировок. Фосфагенная система восстанавливается между повторами именно за счёт аэробного обмена — а он требует топлива.' },
        { type: 'h2', text: 'До льда' },
        { type: 'p', text: 'За 2–3 часа — полноценный приём пищи: 1–2 г углеводов на килограмм веса плюс белок. Если лёд ранний и есть не хочется — за 30–40 минут банан или тост с мёдом. Взрывная сессия натощак — это сессия на 70 % от возможной мощности, проверено тестами.' },
        { type: 'h2', text: 'Во время' },
        { type: 'p', text: 'Сессия до 75 минут — только вода. Двойной лёд или длинная тренировка — 30–60 г углеводов в час, начиная с первого часа. На холоде жажда притупляется, поэтому пьём по графику, а не по ощущениям: 400–600 мл в час.' },
        { type: 'h2', text: 'После: окно качества' },
        { type: 'list', items: [
          '20–40 г белка в течение часа — ремонт мышц после работы',
          '1 г углеводов на кг веса, если впереди вторая сессия дня',
          'Креатин 3–5 г в день — одна из немногих добавок с доказанным эффектом на фосфагенную систему',
          'Железо и витамин D — строго по анализам, а не «на всякий случай»'
        ] },
        { type: 'stat', value: '3–5 г/день', label: 'рабочая дозировка креатина моногидрата: +5–15 % к повторяемой пиковой мощности' },
        { type: 'quote', text: 'Питание не сделает из вас чемпиона. Но его дефицит легко сделает из чемпиона уставшего спортсмена.' }
      ]
    },
    en: {
      title: 'Skater nutrition: what to eat before, during and after the ice',
      excerpt: 'A sprinter does not "carb-load" like a marathoner, and a distance skater needs a strategy of their own. But without carbs around key sessions even explosive work becomes an imitation of an explosion.',
      tags: ['nutrition', 'creatine', 'carbohydrates', 'recovery'],
      blocks: [
        { type: 'lead', text: 'The myth that "nutrition does not matter for a sprinter, they are not running a marathon" costs athletes dozens of quality sessions. The phosphagen system recovers between reps through aerobic metabolism — and that needs fuel.' },
        { type: 'h2', text: 'Before the ice' },
        { type: 'p', text: 'Two to three hours before — a full meal: 1–2 g of carbohydrate per kilogram of body weight plus protein. If the ice is early and you do not feel like eating — a banana or toast with honey 30–40 minutes out. An explosive session on an empty stomach runs at 70 % of possible power, as the tests show.' },
        { type: 'h2', text: 'During' },
        { type: 'p', text: 'A session under 75 minutes — water only. A double ice or a long session — 30–60 g of carbohydrate per hour starting in the first hour. In the cold thirst is blunted, so drink by schedule, not by feel: 400–600 ml per hour.' },
        { type: 'h2', text: 'After: the quality window' },
        { type: 'list', items: [
          '20–40 g of protein within an hour — muscle repair after the work',
          '1 g of carbohydrate per kg of body weight if a second session lies ahead',
          'Creatine 3–5 g per day — one of the few supplements with a proven effect on the phosphagen system',
          'Iron and vitamin D — strictly by blood tests, not "just in case"'
        ] },
        { type: 'stat', value: '3–5 g/day', label: 'working dose of creatine monohydrate: +5–15 % to repeatable peak power' },
        { type: 'quote', text: 'Nutrition will not make you a champion. But its absence will easily turn a champion into a tired athlete.' }
      ]
    }
  },
  {
    slug: 'corner-technique-centripetal',
    category: 'biomech', date: '2026-07-30', minutes: 6,
    ru: {
      title: 'Вираж: физика центростремительной силы на скорости 60 км/ч',
      excerpt: 'Дуга радиусом 25 метров, скорость выше 55 км/ч, наклон почти 45°. Почему вираж выигрывает гонки и какие три ошибки ломают дугу чаще всего.',
      tags: ['вираж', 'физика', 'техника', 'наклон'],
      blocks: [
        { type: 'lead', text: 'На вираже конькобежец движется по дуге радиусом 25 метров со скоростью выше 55 км/ч. Физика требует наклона почти в 45 градусов — и безупречной работы каждого конька. Здесь гонки выигрываются чаще, чем на прямой.' },
        { type: 'h2', text: 'Считаем силу' },
        { type: 'p', text: 'F = mv²/r. Для спортсмена 75 кг на скорости 15.5 м/с (55.8 км/ч) при радиусе 25 м получаем около 720 ньютонов — почти вес ещё одного человека, который «висит» на внешней стороне дуги. Требуемый наклон тела: atan(v²/(rg)) ≈ 44°. Чем выше скорость, тем глубже ложится корпус.' },
        { type: 'stat', value: '≈ 720 Н', label: 'центростремительная сила на вираже у 75-килограммового спортсмена на 56 км/ч' },
        { type: 'h2', text: 'Почему вираж выигрывает гонки' },
        { type: 'p', text: 'На прямой все едут примерно одинаково быстро. На дуге разница в технике умножается: неверный наклон заставляет спортсмена «выпадать» наружу, каждый шаг теряет сантиметры проката. За девять шагов виража набегает метр-полтора — это десятые доли секунды.' },
        { type: 'h2', text: 'Три ошибки на дуге' },
        { type: 'list', items: [
          'Наклон «из поясницы» вместо всего тела — таз выпадает наружу дуги и тянет за собой траекторию',
          'Постановка конька под себя, а не по касательной к дуге — проскальзывание и потеря проката',
          'Взгляд в лёд — вестибулярный аппарат ломает наклон; голова должна смотреть на выход из виража'
        ] },
        { type: 'quote', text: 'Прямая делает время. Вираж делает разницу.' },
        { type: 'h2', text: 'Упражнения' },
        { type: 'p', text: 'Круги малого радиуса с постепенным ускорением, восьмёрки с перекладкой, прокаты на дуге на одном коньке. Начинаем на 30 км/ч и добавляем скорость только когда наклон держится всем телом. Вираж — это доверие к физике, построенное повторами.' }
      ]
    },
    en: {
      title: 'The corner: the physics of centripetal force at 60 km/h',
      excerpt: 'A 25-metre arc, a speed above 55 km/h, a lean of almost 45°. Why the corner wins races and which three mistakes break the arc most often.',
      tags: ['corner', 'physics', 'technique', 'lean'],
      blocks: [
        { type: 'lead', text: 'In the corner a skater travels a 25-metre arc at more than 55 km/h. Physics demands a lean of almost 45 degrees — and flawless work from every blade. Races are won here more often than on the straight.' },
        { type: 'h2', text: 'Calculating the force' },
        { type: 'p', text: 'F = mv²/r. For a 75 kg athlete at 15.5 m/s (55.8 km/h) on a 25 m radius we get about 720 newtons — almost the weight of another person hanging on the outside of the arc. The required lean: atan(v²/(rg)) ≈ 44°. The faster you go, the deeper the body must lie.' },
        { type: 'stat', value: '≈ 720 N', label: 'centripetal force in the corner for a 75 kg skater at 56 km/h' },
        { type: 'h2', text: 'Why the corner wins races' },
        { type: 'p', text: 'On the straight everyone travels at roughly the same speed. In the arc the difference in technique multiplies: a wrong lean makes the skater "fall" outwards, and every stride loses centimetres of glide. Over nine corner strides that adds up to a metre and a half — tenths of a second.' },
        { type: 'h2', text: 'Three mistakes in the arc' },
        { type: 'list', items: [
          'Leaning "from the lower back" instead of the whole body — the hip drops outside the arc and drags the path with it',
          'Placing the blade under yourself rather than tangent to the arc — slipping and lost glide',
          'Looking at the ice — the vestibular system breaks the lean; the head should look towards the corner exit'
        ] },
        { type: 'quote', text: 'The straight makes the time. The corner makes the difference.' },
        { type: 'h2', text: 'Drills' },
        { type: 'p', text: 'Small-radius circles with gradual acceleration, figure-eights with crossovers, single-blade glides on the arc. We start at 30 km/h and add speed only when the lean is held by the whole body. The corner is trust in physics, built by repetition.' }
      ]
    }
  }
]

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find(a => a.slug === slug)
}

export const articleBody = (a: Article, lang: Lang): ArticleBody => a[lang]

export function formatDate(iso: string, lang: Lang): string {
  return new Date(iso + 'T12:00:00').toLocaleDateString(lang === 'en' ? 'en-GB' : 'ru-RU', {
    day: 'numeric', month: 'long', year: 'numeric'
  })
}
