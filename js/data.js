const PICKER_GROUPS = ['Все', 'Грудь', 'Спина', 'Ноги', 'Плечи', 'Руки', 'Пресс'];

const QUOTES = [
  { text: 'Дисциплина сильнее настроения: тренировка делается не тогда, когда хочется, а когда нужно.', author: 'Фокус на результат' },
  { text: 'Малый шаг каждый день создаёт форму, которую невозможно купить за один месяц.', author: 'Накопительный эффект' },
  { text: 'Качество повторений всегда важнее цифр на грифе. Контролируй каждое движение.', author: 'Техника и безопасность' },
  { text: 'Разминка готовит тело к нагрузке, заминка — возвращает его в баланс. Не пропускай ни то ни другое.', author: 'Умный подход' },
  { text: 'Сегодня ты соревнуешься только со вчерашним собой.', author: 'Личный прогресс' },
  { text: 'Тяжёлые дни в зале — это репетиция спокойствия и выносливости за его пределами.', author: 'Характер' }
];

const LIBRARY = [
  {
    name: 'Жим штанги лёжа',
    group: 'Грудь',
    machineSetup: 'Горизонтальная скамья, гриф строго над глазами в исходном положении, хват чуть шире плеч.',
    technique: 'Лопатки сведены и прижаты к скамье, стопы в полу. Плавно опустите гриф к низу груди (локти ~45–60°), затем выжмите вверх.',
    tips: ['Не отрывайте таз и не отбивайте гриф от груди', 'На выдохе выжимайте вверх без удара в локтях']
  },
  {
    name: 'Жим гантелей лёжа',
    group: 'Грудь',
    machineSetup: 'Горизонтальная скамья, гантели на уровне груди, ладони направлены вперёд или чуть внутрь.',
    technique: 'Опускайте гантели по дуге вниз до мягкого растяжения грудных мышц и выжимайте вверх, сводя траекторию.',
    tips: ['Не проваливайте плечо слишком глубоко при дискомфорте', 'Держите предплечья вертикально']
  },
  {
    name: 'Жим в тренажёре (Хаммер)',
    group: 'Грудь',
    machineSetup: 'Высота сиденья: рукояти на уровне середины груди. Спина и затылок плотно прижаты к спинке.',
    technique: 'Выжимайте рукояти вперёд за счёт грудных мышц, плавно возвращая в исходную точку с сохранением натяжения.',
    tips: ['Не выкручивайте кисти и не отрывайте плечи от спинки', 'Не бросайте вес в нижней точке']
  },
  {
    name: 'Сведение рук в Пек-Дек',
    group: 'Грудь',
    machineSetup: 'Высота сиденья: локти/предплечья на валиках строго на уровне груди. Валики выставлены так, чтобы грудь была растянута без боли в плече.',
    technique: 'Сводите рычаги перед грудью за счёт сокращения грудных мышц, удерживая паузу 1 секунду в пике.',
    tips: ['Работайте грудью, а не кистями и передней дельтой', 'Контролируйте обратный ход рычагов']
  },
  {
    name: 'Становая тяга',
    group: 'Спина',
    machineSetup: 'Гриф над серединой стопы, стопы на ширине таза, хват на ширине плеч (прямой или разнохват).',
    technique: 'Сохраняя нейтральную спину и напряжённый корпус, поднимите гриф за счёт разгибания ног и таза, ведя штангу вдоль ног.',
    tips: ['Не округляйте поясницу и не сдёргивайте штангу рывком', 'Вверху выпрямитесь без чрезмерного прогиба назад']
  },
  {
    name: 'Тяга штанги в наклоне',
    group: 'Спина',
    machineSetup: 'Наклон корпуса ~35–45°, колени слегка согнуты, хват чуть шире бёдер.',
    technique: 'Начните движение с отведения лопаток и тяните гриф к низу живота/поясу, плавно опуская вниз.',
    tips: ['Держите спину прямой на протяжении всего подхода', 'Не раскачивайтесь корпусом']
  },
  {
    name: 'Тяга верхнего блока',
    group: 'Спина',
    machineSetup: 'Валики для бёдер плотно зафиксированы над коленями так, чтобы таз не поднимался. Широкий хват.',
    technique: 'Слегка отклоните корпус назад и тяните перекладину к верхней части груди, сводя лопатки.',
    tips: ['Тяните локтями вниз, не помогая рывком спины', 'Плавно поднимайте руки вверх до растяжения широчайших']
  },
  {
    name: 'Горизонтальная тяга (гребля)',
    group: 'Спина',
    machineSetup: 'Упор грудью в подушку или посадка с прямой спиной, рукоять на уровне низа груди/живота.',
    technique: 'Тяните рукоять к корпусу, сводя лопатки в конечной точке, затем плавно отпускайте вперёд.',
    tips: ['Не сутультесь в пояснице', 'Не скругляйте плечи вперёд в фазе возврата']
  },
  {
    name: 'Приседания со штангой',
    group: 'Ноги',
    machineSetup: 'Штанга на верхних трапециях (не на шее), стопы на ширине плеч или чуть шире, носки слегка в стороны.',
    technique: 'Отведите таз назад и вниз до параллели бедра полу или чуть ниже, сохраняя ровную спину, и встаньте через пятки.',
    tips: ['Колени идут по линии носков и не заваливаются внутрь', 'Взгляд направлен вперёд-вниз, корпус собран']
  },
  {
    name: 'Жим ногами',
    group: 'Ноги',
    machineSetup: 'Спинка отрегулирована так, чтобы поясница оставалась прижатой в нижней точке; стопы на ширине плеч на платформе.',
    technique: 'Снимите фиксаторы и плавно опустите платформу примерно до 90° в коленях, затем выжмите вверх.',
    tips: ['Не отрывайте таз от сиденья в нижней точке', 'Не выпрямляйте колени с ударом в верхней точке']
  },
  {
    name: 'Румынская тяга',
    group: 'Ноги',
    machineSetup: 'Стопы на ширине таза, колени слегка согнуты и зафиксированы, гриф у бёдер.',
    technique: 'Отводите таз назад с прямой спиной, позволяя грифу скользить вдоль бёдер до натяжения задней поверхности бедра, затем вернитесь.',
    tips: ['Главное движение — отведение таза назад, а не наклон спины', 'Держите гриф ближе к ногам']
  },
  {
    name: 'Разгибания ног',
    group: 'Ноги',
    machineSetup: 'Ось вращения тренажёра на уровне колена, нижний валик над стопой/голенью, спина прижата к спинке.',
    technique: 'Плавно разогните ноги до сокращения квадрицепса, сделайте короткую паузу и медленно опустите.',
    tips: ['Не поднимайте таз от сиденья', 'Избегайте резкого «выщёлкивания» в колене']
  },
  {
    name: 'Жим гантелей сидя',
    group: 'Плечи',
    machineSetup: 'Скамья с вертикальной или лёгкой наклонной спинкой, гантели на уровне плеч, локти слегка впереди корпуса.',
    technique: 'Выжмите гантели вверх над плечами и плавно опустите обратно к исходному положению.',
    tips: ['Не прогибайтесь сильно в пояснице', 'Держите запястья нейтрально']
  },
  {
    name: 'Махи в стороны',
    group: 'Плечи',
    machineSetup: 'Стоя или сидя, лёгкий наклон корпуса вперёд, гантели по бокам, локти мягко зафиксированы.',
    technique: 'Поднимайте руки через стороны до уровня плеч, ведя движение локтями, затем плавно опустите.',
    tips: ['Не поднимайте руки выше уровня плеч', 'Не делайте рывков трапецией']
  },
  {
    name: 'Сгибания на бицепс',
    group: 'Руки',
    machineSetup: 'Стоя или сидя, локти у корпуса, хват снизу на ширине плеч.',
    technique: 'Сгибайте руки вверх до полного сокращения бицепса и медленно опускайте без раскачки.',
    tips: ['Не выносите локти далеко вперёд', 'Контролируйте фазу опускания']
  },
  {
    name: 'Французский жим',
    group: 'Руки',
    machineSetup: 'Лёжа на горизонтальной скамье, хват узкий/средний, плечи направлены вверх.',
    technique: 'Сгибайте руки в локтях, опуская снаряд ко лбу или за голову, затем выпрямляйте за счёт трицепса.',
    tips: ['Не разводите локти широко в стороны', 'Не двигайте плечами вперёд-назад']
  },
  {
    name: 'Планка',
    group: 'Пресс',
    machineSetup: 'Опора на предплечья (локти под плечами) и носки стоп, корпус в одну линию.',
    technique: 'Удерживайте ровное положение тела, подтянув пресс и ягодицы, с ровным дыханием.',
    tips: ['Не проваливайте поясницу и не задирайте таз вверх', 'Держите шею в нейтральном положении']
  },
  {
    name: 'Скручивания',
    group: 'Пресс',
    machineSetup: 'Лёжа на спине, колени согнуты, стопы на полу, руки за головой или на груди.',
    technique: 'Плавно скручивайте верхнюю часть корпуса вверх за счёт мышц живота и медленно опускайтесь.',
    tips: ['Не тяните шею руками', 'Не отрывайте поясницу от пола']
  },
  {
    name: 'Отжимания от пола',
    group: 'Грудь',
    machineSetup: 'Ладони чуть шире плеч, кисти под верхней частью груди, тело вытянуто в одну линию.',
    technique: 'Опустите грудь между ладонями, удерживая локти под контролем, затем оттолкнитесь от пола.',
    tips: ['Не проваливайте поясницу', 'Не разводите локти строго в стороны']
  },
  {
    name: 'Подтягивания',
    group: 'Спина',
    machineSetup: 'Возьмитесь за перекладину хватом чуть шире плеч и свободно повисните без раскачки.',
    technique: 'Опустите лопатки, подтяните грудь к перекладине и плавно вернитесь в вис.',
    tips: ['Не раскачивайтесь ногами', 'Опускайтесь подконтрольно']
  },
  {
    name: 'Тяга гантели одной рукой',
    group: 'Спина',
    machineSetup: 'Упритесь свободной рукой и коленом в скамью, спина ровная, гантель под плечом.',
    technique: 'Тяните гантель к тазу, ведя локоть близко к корпусу, затем медленно опустите.',
    tips: ['Не разворачивайте корпус вслед за гантелью', 'Не дёргайте плечом']
  },
  {
    name: 'Тяга каната к лицу',
    group: 'Плечи',
    machineSetup: 'Канат закреплён на уровне лица, стойка устойчивая, корпус собран.',
    technique: 'Тяните концы каната к вискам, разводя кисти и сводя лопатки.',
    tips: ['Не поднимайте плечи к ушам', 'Не отклоняйтесь назад']
  },
  {
    name: 'Жим штанги стоя',
    group: 'Плечи',
    machineSetup: 'Гриф у верхней части груди, стопы на ширине таза, ягодицы и пресс напряжены.',
    technique: 'Выжмите гриф вверх над серединой стопы и плавно опустите к груди.',
    tips: ['Не прогибайтесь чрезмерно в пояснице', 'Не уводите гриф далеко вперёд']
  },
  {
    name: 'Выпады с гантелями',
    group: 'Ноги',
    machineSetup: 'Гантели по бокам, корпус вертикален, стопы на ширине таза.',
    technique: 'Сделайте шаг вперёд и опуститесь до комфортной глубины, затем вернитесь через переднюю стопу.',
    tips: ['Колено направлено по линии носка', 'Сохраняйте устойчивость корпуса']
  },
  {
    name: 'Сгибание ног лёжа',
    group: 'Ноги',
    machineSetup: 'Ось тренажёра совпадает с коленом, валик расположен над пятками, таз прижат к скамье.',
    technique: 'Согните ноги, подтягивая валик к ягодицам, затем медленно разогните колени.',
    tips: ['Не отрывайте таз от скамьи', 'Не бросайте валик вниз']
  },
  {
    name: 'Подъём на носки стоя',
    group: 'Ноги',
    machineSetup: 'Подушечки стоп на платформе, пятки свободны, колени мягкие, корпус устойчив.',
    technique: 'Поднимитесь на носки, задержитесь на секунду и опустите пятки ниже платформы.',
    tips: ['Не пружиньте внизу', 'Сохраняйте полную комфортную амплитуду']
  },
  {
    name: 'Ягодичный мост',
    group: 'Ноги',
    machineSetup: 'Лёжа на спине, стопы под коленями, поясница нейтральна.',
    technique: 'Поднимите таз за счёт ягодиц до прямой линии корпуса и плавно опустите.',
    tips: ['Не переразгибайте поясницу', 'Держите колени направленными вперёд']
  },
  {
    name: 'Разгибание рук на блоке',
    group: 'Руки',
    machineSetup: 'Рукоять верхнего блока на уровне груди, локти прижаты к корпусу.',
    technique: 'Разогните руки вниз до почти полного выпрямления и медленно верните рукоять.',
    tips: ['Не раскачивайте корпус', 'Не отводите локти от тела']
  },
  {
    name: 'Молотковые сгибания',
    group: 'Руки',
    machineSetup: 'Гантели по бокам, ладони обращены друг к другу, локти рядом с корпусом.',
    technique: 'Согните руки без разворота кистей и медленно опустите гантели.',
    tips: ['Не раскачивайтесь', 'Держите запястья ровно']
  },
  {
    name: 'Разведение гантелей в наклоне',
    group: 'Плечи',
    machineSetup: 'Наклоните корпус с ровной спиной, гантели под плечами, локти слегка согнуты.',
    technique: 'Поднимите руки через стороны до линии плеч и плавно опустите.',
    tips: ['Не набирайте инерцию корпусом', 'Не поднимайте плечи к ушам']
  },
  {
    name: 'Сведение рук в кроссовере',
    group: 'Грудь',
    machineSetup: 'Блоки выставлены выше плеч, стойка устойчивая, корпус слегка наклонён вперёд.',
    technique: 'Сведите рукояти перед корпусом по дуге, затем контролируемо разведите руки.',
    tips: ['Сохраняйте небольшой сгиб локтя', 'Не округляйте плечи вперёд']
  },
  {
    name: 'Пуловер с гантелью',
    group: 'Спина',
    machineSetup: 'Лёжа поперёк или вдоль скамьи, удерживайте одну гантель обеими руками над грудью.',
    technique: 'Опустите гантель за голову до комфортного растяжения и верните над грудь.',
    tips: ['Не переразгибайте поясницу', 'Не опускайте гантель через боль в плече']
  },
  {
    name: 'Разгибание рук из-за головы',
    group: 'Руки',
    machineSetup: 'Держите одну гантель над головой, локти направлены вперёд и близко друг к другу.',
    technique: 'Согните локти, опуская гантель за голову, затем разогните руки вверх.',
    tips: ['Не разводите локти широко', 'Удерживайте рёбра и корпус собранными']
  },
  {
    name: 'Гиперэкстензия',
    group: 'Спина',
    machineSetup: 'Валики ниже тазовых костей, стопы зафиксированы, позвоночник нейтрален.',
    technique: 'Наклонитесь в тазобедренных суставах и поднимите корпус до линии ног без переразгибания.',
    tips: ['Не запрокидывайте голову', 'Не поднимайтесь выше прямой линии тела']
  },
  {
    name: 'Обратные выпады',
    group: 'Ноги',
    machineSetup: 'Стопы на ширине таза, корпус устойчив, гантели по бокам при необходимости.',
    technique: 'Шагните назад, опуститесь вертикально и вернитесь в исходную стойку.',
    tips: ['Переднее колено направлено по носку', 'Отталкивайтесь передней ногой']
  },
  {
    name: 'Подъём ног в висе',
    group: 'Пресс',
    machineSetup: 'Повисните на перекладине или упритесь предплечьями в упоры, плечи опущены.',
    technique: 'Поднимите согнутые или прямые ноги за счёт таза и мышц живота, затем опустите без раскачки.',
    tips: ['Не раскачивайте корпус', 'Выбирайте амплитуду без боли в пояснице']
  }
];

const WARMUP_BY_GROUP = {
  'Грудь': [
    'Суставная разминка: круговые движения в плечах и локтях, развороты корпуса (2–3 мин)',
    'Динамическое раскрытие грудной клетки и махи руками перед собой (1–2 мин)',
    '1–2 лёгких разминочных подхода с малым весом на 12–15 повторений без отказа'
  ],
  'Спина': [
    'Мобилизация позвоночника («кошка-корова»), вращения плечами и тазом (2–3 мин)',
    'Тяговые движения с лёгким весом или резиной для активации широчайших и ромбовидных (1–2 мин)',
    '1–2 разминочных подхода с лёгким весом на 10–15 повторений'
  ],
  'Ноги': [
    'Суставная разминка: тазобедренные круги, вращения в коленях и голеностопе, приседания без веса (3 мин)',
    'Динамические выпады и махи ногами для подвижности таза и задней линии (1–2 мин)',
    '1–2 разминочных подхода с лёгким весом перед первым базовым упражнением'
  ],
  'Плечи': [
    'Разогрев плечевых суставов и ротаторов: махи, круги, лёгкие отведения (2–3 мин)',
    '1–2 лёгких подхода жима или махов с минимальным весом на 12–15 повторений'
  ],
  'Руки': [
    'Разминка лучезапястных, локтевых и плечевых суставов, лёгкие сгибания/разгибания (2 мин)',
    '1 лёгкий подход на 15 повторений с небольшим весом'
  ],
  'Пресс': [
    'Лёгкая суставная разминка корпуса и таза, диафрагмальное дыхание (2 мин)',
    '1 короткий подход планки или скручиваний в спокойном темпе'
  ],
  'Общая': [
    'Общий разогрев 3–5 минут: суставная гимнастика от шеи до стоп и лёгкие движения с собственным весом',
    '1–2 разминочных подхода с малым весом перед рабочими подходами'
  ]
};

const COOLDOWN_BY_GROUP = {
  'Грудь': [
    'Растяжка грудных мышц у стены/опоры по 30–40 сек на каждую сторону',
    'Спокойное глубокое дыхание 1–2 минуты для снижения пульса'
  ],
  'Спина': [
    'Поза ребёнка с вытяжением рук в стороны и мягкая растяжка спины 40–60 сек',
    'Расслабление плеч и шеи + ровное дыхание 1–2 минуты'
  ],
  'Ноги': [
    'Растяжка квадрицепса, задней поверхности бедра и ягодиц по 30–45 сек на каждую ногу',
    'Спокойная ходьба/дыхание 1–2 минуты для восстановления'
  ],
  'Плечи': [
    'Мягкая растяжка дельт и трапеций (заведение руки за корпус/перед грудью по 30 сек)',
    'Ровное дыхание 1–2 минуты'
  ],
  'Руки': [
    'Растяжка бицепса и трицепса, встряхивание кистей и предплечий по 30 сек',
    'Спокойное дыхание 1 минута'
  ],
  'Пресс': [
    'Мягкое вытяжение живота («кобра»/лёжа на спине с вытяжением) 30–40 сек',
    'Спокойное дыхание 1–2 минуты'
  ],
  'Общая': [
    'Заминка 3–5 минут: растяжка основных работавших мышц и медленное дыхание для восстановления пульса'
  ]
};

const WORKOUT_PRESETS = [
  {
    id: 'preset-fb-3',
    title: 'Full Body — 3 дня в неделю',
    desc: 'Классика для новичков и возвращения в зал: всё тело за тренировку, акцент на базу и прогрессию.',
    days: [
      {
        name: 'День 1 • Full Body A',
        exercises: [
          { name: 'Приседания со штангой', sets: 3, reps: 8, weight: 0, rest: 120 },
          { name: 'Жим штанги лёжа', sets: 3, reps: 8, weight: 0, rest: 120 },
          { name: 'Тяга верхнего блока', sets: 3, reps: 10, weight: 0, rest: 90 },
          { name: 'Махи в стороны', sets: 3, reps: 15, weight: 0, rest: 60 },
          { name: 'Планка', sets: 3, reps: 45, weight: 0, rest: 60 }
        ]
      },
      {
        name: 'День 2 • Full Body B',
        exercises: [
          { name: 'Румынская тяга', sets: 3, reps: 10, weight: 0, rest: 120 },
          { name: 'Жим гантелей сидя', sets: 3, reps: 10, weight: 0, rest: 90 },
          { name: 'Горизонтальная тяга (гребля)', sets: 3, reps: 10, weight: 0, rest: 90 },
          { name: 'Сгибания на бицепс', sets: 3, reps: 12, weight: 0, rest: 60 },
          { name: 'Французский жим', sets: 3, reps: 12, weight: 0, rest: 60 }
        ]
      },
      {
        name: 'День 3 • Full Body C',
        exercises: [
          { name: 'Жим ногами', sets: 3, reps: 12, weight: 0, rest: 120 },
          { name: 'Жим гантелей лёжа', sets: 3, reps: 10, weight: 0, rest: 90 },
          { name: 'Тяга штанги в наклоне', sets: 3, reps: 8, weight: 0, rest: 120 },
          { name: 'Разгибания ног', sets: 3, reps: 15, weight: 0, rest: 60 },
          { name: 'Скручивания', sets: 3, reps: 15, weight: 0, rest: 60 }
        ]
      }
    ]
  },
  {
    id: 'preset-ul-4',
    title: 'Верх / Низ — 4 дня в неделю',
    desc: 'Сбалансированный сплит: два дня на верх тела и два на низ с хорошим восстановлением.',
    days: [
      {
        name: 'Верх тела 1 (Силовой)',
        exercises: [
          { name: 'Жим штанги лёжа', sets: 4, reps: 6, weight: 0, rest: 150 },
          { name: 'Тяга штанги в наклоне', sets: 4, reps: 8, weight: 0, rest: 120 },
          { name: 'Жим гантелей сидя', sets: 3, reps: 10, weight: 0, rest: 90 },
          { name: 'Тяга верхнего блока', sets: 3, reps: 10, weight: 0, rest: 90 }
        ]
      },
      {
        name: 'Низ тела 1 (Квадрицепс)',
        exercises: [
          { name: 'Приседания со штангой', sets: 4, reps: 6, weight: 0, rest: 150 },
          { name: 'Жим ногами', sets: 3, reps: 12, weight: 0, rest: 120 },
          { name: 'Разгибания ног', sets: 3, reps: 15, weight: 0, rest: 60 },
          { name: 'Планка', sets: 3, reps: 45, weight: 0, rest: 60 }
        ]
      },
      {
        name: 'Верх тела 2 (Объём)',
        exercises: [
          { name: 'Жим гантелей лёжа', sets: 3, reps: 12, weight: 0, rest: 90 },
          { name: 'Горизонтальная тяга (гребля)', sets: 3, reps: 12, weight: 0, rest: 90 },
          { name: 'Махи в стороны', sets: 4, reps: 15, weight: 0, rest: 60 },
          { name: 'Сгибания на бицепс', sets: 3, reps: 12, weight: 0, rest: 60 },
          { name: 'Французский жим', sets: 3, reps: 12, weight: 0, rest: 60 }
        ]
      },
      {
        name: 'Низ тела 2 (Задняя линия)',
        exercises: [
          { name: 'Румынская тяга', sets: 4, reps: 8, weight: 0, rest: 150 },
          { name: 'Жим ногами', sets: 3, reps: 10, weight: 0, rest: 120 },
          { name: 'Разгибания ног', sets: 3, reps: 12, weight: 0, rest: 60 },
          { name: 'Скручивания', sets: 3, reps: 15, weight: 0, rest: 60 }
        ]
      }
    ]
  },
  {
    id: 'preset-ppl-3',
    title: 'PPL: Тяни / Толкай / Ноги',
    desc: 'Популярный сплит по векторам движения: тяговые мышцы, жимовые мышцы и ноги.',
    days: [
      {
        name: 'Тяни (Спина + Бицепс)',
        exercises: [
          { name: 'Становая тяга', sets: 3, reps: 6, weight: 0, rest: 150 },
          { name: 'Тяга верхнего блока', sets: 3, reps: 10, weight: 0, rest: 90 },
          { name: 'Горизонтальная тяга (гребля)', sets: 3, reps: 10, weight: 0, rest: 90 },
          { name: 'Сгибания на бицепс', sets: 3, reps: 12, weight: 0, rest: 60 }
        ]
      },
      {
        name: 'Толкай (Грудь + Плечи + Трицепс)',
        exercises: [
          { name: 'Жим штанги лёжа', sets: 4, reps: 8, weight: 0, rest: 120 },
          { name: 'Жим гантелей сидя', sets: 3, reps: 10, weight: 0, rest: 90 },
          { name: 'Сведение рук в Пек-Дек', sets: 3, reps: 14, weight: 0, rest: 60 },
          { name: 'Махи в стороны', sets: 4, reps: 15, weight: 0, rest: 60 },
          { name: 'Французский жим', sets: 3, reps: 12, weight: 0, rest: 60 }
        ]
      },
      {
        name: 'Ноги + Пресс',
        exercises: [
          { name: 'Приседания со штангой', sets: 4, reps: 8, weight: 0, rest: 150 },
          { name: 'Румынская тяга', sets: 3, reps: 10, weight: 0, rest: 120 },
          { name: 'Жим ногами', sets: 3, reps: 12, weight: 0, rest: 120 },
          { name: 'Разгибания ног', sets: 3, reps: 15, weight: 0, rest: 60 },
          { name: 'Скручивания', sets: 3, reps: 15, weight: 0, rest: 60 }
        ]
      }
    ]
  },
  {
    id: 'preset-base-3',
    title: 'База и тонус — 3 дня',
    desc: 'Короткий и понятный набор без лишней суеты: базовые движения + минимум изоляции.',
    days: [
      {
        name: 'День А (Грудь + Плечи + Трицепс)',
        exercises: [
          { name: 'Жим штанги лёжа', sets: 3, reps: 8, weight: 0, rest: 120 },
          { name: 'Жим в тренажёре (Хаммер)', sets: 3, reps: 12, weight: 0, rest: 90 },
          { name: 'Махи в стороны', sets: 3, reps: 15, weight: 0, rest: 60 },
          { name: 'Французский жим', sets: 3, reps: 12, weight: 0, rest: 60 }
        ]
      },
      {
        name: 'День Б (Спина + Бицепс)',
        exercises: [
          { name: 'Становая тяга', sets: 3, reps: 6, weight: 0, rest: 150 },
          { name: 'Тяга верхнего блока', sets: 3, reps: 10, weight: 0, rest: 90 },
          { name: 'Горизонтальная тяга (гребля)', sets: 3, reps: 10, weight: 0, rest: 90 },
          { name: 'Сгибания на бицепс', sets: 3, reps: 12, weight: 0, rest: 60 }
        ]
      },
      {
        name: 'День В (Ноги + Кор)',
        exercises: [
          { name: 'Приседания со штангой', sets: 3, reps: 8, weight: 0, rest: 120 },
          { name: 'Румынская тяга', sets: 3, reps: 10, weight: 0, rest: 120 },
          { name: 'Разгибания ног', sets: 3, reps: 15, weight: 0, rest: 60 },
          { name: 'Планка', sets: 3, reps: 45, weight: 0, rest: 60 }
        ]
      }
    ]
  },
  {
    id: 'preset-metcon-3',
    title: 'Тонус и выносливость — 3 дня',
    desc: 'Умеренный отдых (60–75 сек) и рабочие повторения 12–15 для плотности нагрузки и пульса.',
    days: [
      {
        name: 'Круг 1 • Низ и спина',
        exercises: [
          { name: 'Жим ногами', sets: 3, reps: 15, weight: 0, rest: 75 },
          { name: 'Тяга верхнего блока', sets: 3, reps: 12, weight: 0, rest: 60 },
          { name: 'Румынская тяга', sets: 3, reps: 12, weight: 0, rest: 75 },
          { name: 'Планка', sets: 3, reps: 45, weight: 0, rest: 60 }
        ]
      },
      {
        name: 'Круг 2 • Грудь и плечи',
        exercises: [
          { name: 'Жим в тренажёре (Хаммер)', sets: 3, reps: 15, weight: 0, rest: 60 },
          { name: 'Жим гантелей сидя', sets: 3, reps: 12, weight: 0, rest: 60 },
          { name: 'Сведение рук в Пек-Дек', sets: 3, reps: 15, weight: 0, rest: 60 },
          { name: 'Скручивания', sets: 3, reps: 15, weight: 0, rest: 60 }
        ]
      },
      {
        name: 'Круг 3 • Комплекс',
        exercises: [
          { name: 'Приседания со штангой', sets: 3, reps: 12, weight: 0, rest: 75 },
          { name: 'Горизонтальная тяга (гребля)', sets: 3, reps: 12, weight: 0, rest: 60 },
          { name: 'Махи в стороны', sets: 3, reps: 15, weight: 0, rest: 60 },
          { name: 'Сгибания на бицепс', sets: 3, reps: 15, weight: 0, rest: 60 }
        ]
      }
    ]
  }
];

function getExerciseInfo(name) {
  const target = String(name || '').trim().toLowerCase();
  return LIBRARY.find(item => item.name.toLowerCase() === target) || null;
}

const EXERCISE_MEDIA = {
  'жим штанги лёжа': { exerciseId: 73, frames: ['https://wger.de/media/exercise-images/192/Bench-press-1.png', 'https://wger.de/media/exercise-images/192/Bench-press-2.png'], author: 'Everkinetic', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'отжимания от пола': { exerciseId: 1551, frames: ['https://wger.de/media/exercise-images/1551/a6a9e561-3965-45c6-9f2b-ee671e1a3a45.png'], author: 'Settebello', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'жим штанги стоя': { exerciseId: 418, frames: ['https://wger.de/media/exercise-images/418/fa2a2207-43cb-4dc0-bc2a-039e32544790.png'], author: 'Franpol', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'становая тяга': { frames: ['assets/exercises/barbell-deadlift-setup.svg', 'assets/exercises/barbell-deadlift-lockout.svg'], author: 'HardBeat', license: 'Оригинальная иллюстрация' },
  'жим гантелей лёжа': { exerciseId: 75, frames: ['https://wger.de/media/exercise-images/97/Dumbbell-bench-press-1.png', 'https://wger.de/media/exercise-images/75/7b700f5d-17fc-41a9-bd41-e98e45c15768.png'], author: 'Everkinetic; wger contributors', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'жим в тренажёре (хаммер)': { exerciseId: 129, frames: ['https://wger.de/media/exercise-images/129/b263c968-e067-4750-916a-d8758a7df23e.webp'], author: 'roneydya', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'сведение рук в пек-дек': { exerciseId: 926, frames: ['https://wger.de/media/exercise-images/926/ae9deb5d-a1e9-4c30-b1e3-c128ba5d4969.png'], author: 'wger contributors', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'тяга верхнего блока': { exerciseId: 1127, frames: ['https://wger.de/media/exercise-images/1127/4942b7c0-6bda-4983-88e5-86547c3d445e.png'], author: 'Franpol', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'горизонтальная тяга (гребля)': { exerciseId: 394, frames: ['https://wger.de/media/exercise-images/394/5e0c015f-9e4c-4034-beea-b0afbf15d0bd.png'], author: 'wger contributors', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'тяга штанги в наклоне': { exerciseId: 83, frames: ['https://wger.de/media/exercise-images/109/Barbell-rear-delt-row-1.png', 'https://wger.de/media/exercise-images/109/Barbell-rear-delt-row-2.png'], author: 'Everkinetic', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'жим ногами': { exerciseId: 371, frames: ['https://wger.de/media/exercise-images/371/d2136f96-3a43-4d4c-9944-1919c4ca1ce1.webp'], author: 'BFad07', license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
  'приседания со штангой': { exerciseId: 1801, frames: ['https://wger.de/media/exercise-images/1801/60043328-1cfb-4289-9865-aaf64d5aaa28.jpg', 'https://wger.de/media/exercise-images/1801/68720d5e-f422-47ac-81e4-c7b51144d302.jpg'], author: 'fabrice', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', imageScale: 1.3 },
  'румынская тяга': { exerciseId: 1652, frames: ['https://wger.de/media/exercise-images/1652/0306c8c0-70cc-45d4-92de-6fa72ceaa834.webp'], author: 'AlucardEvil40', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'разгибания ног': { exerciseId: 369, frames: ['https://wger.de/media/exercise-images/369/3f31c84f-a6d9-4476-924e-c3766f006798.webp'], author: 'gustavo5', license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
  'жим гантелей сидя': { exerciseId: 567, frames: ['https://wger.de/media/exercise-images/123/dumbbell-shoulder-press-large-1.png', 'https://wger.de/media/exercise-images/123/dumbbell-shoulder-press-large-2.png'], author: 'Everkinetic', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'махи в стороны': { exerciseId: 348, frames: ['https://wger.de/media/exercise-images/148/lateral-dumbbell-raises-large-2.png', 'https://wger.de/media/exercise-images/148/lateral-dumbbell-raises-large-1.png'], author: 'Everkinetic', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'сгибания на бицепс': { exerciseId: 92, frames: ['https://wger.de/media/exercise-images/81/Biceps-curl-1.png', 'https://wger.de/media/exercise-images/81/Biceps-curl-2.png'], author: 'Everkinetic', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'французский жим': { exerciseId: 246, frames: ['https://wger.de/media/exercise-images/84/Lying-close-grip-triceps-press-to-chin-1.png', 'https://wger.de/media/exercise-images/84/Lying-close-grip-triceps-press-to-chin-2.png'], author: 'Everkinetic', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'планка': { exerciseId: 1307, frames: ['https://wger.de/media/exercise-images/1307/321d796a-f394-40b8-a1ea-874bbed6ecee.png'], author: 'wger contributors', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'скручивания': { exerciseId: 1648, frames: ['https://wger.de/media/exercise-images/1648/63ae02d6-6dd9-4e9e-84da-d4905e78a33c.jpg'], author: 'AlucardEvil40', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'подтягивания': { exerciseId: 475, frames: ['https://wger.de/media/exercise-images/475/b0554016-16fd-4dbe-be47-a2a17d16ae0e.jpg'], author: 'Imobard', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'тяга гантели одной рукой': { exerciseId: 81, frames: ['https://wger.de/media/exercise-images/81/a751a438-ae2d-4751-8d61-cef0e9292174.png'], author: 'wger contributors', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'тяга каната к лицу': { exerciseId: 1639, frames: ['https://wger.de/media/exercise-images/1639/8927346e-f5ca-4795-bdf1-5ac9309401e7.webp'], author: 'AlucardEvil40', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'выпады с гантелями': { exerciseId: 1651, frames: ['https://wger.de/media/exercise-images/1651/04ab2679-a04d-4d05-9c85-0d36e898328c.webp'], author: 'AlucardEvil40', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'сгибание ног лёжа': { exerciseId: 365, frames: ['https://wger.de/media/exercise-images/365/ee228556-1fc1-4c0b-8b85-839d24e2675e.webp'], author: 'gustavo5', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'подъём на носки стоя': { exerciseId: 622, frames: ['https://wger.de/media/exercise-images/622/9a429bd0-afd3-4ad0-8043-e9beec901c81.jpeg', 'https://wger.de/media/exercise-images/622/d6d57067-97de-462e-a8bb-15228d730323.jpeg'], author: 'clafal', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'ягодичный мост': { exerciseId: 294, frames: ['https://wger.de/media/exercise-images/294/dadbda04-7720-4f0f-8dd6-2d6c919bf875.webp'], author: 'gustavo5', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'разгибание рук на блоке': { exerciseId: 1185, frames: ['https://wger.de/media/exercise-images/1185/c5ca283d-8958-4fd8-9d59-a3f52a3ac66b.jpg'], author: 'anto.kreegyr', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'молотковые сгибания': { exerciseId: 272, frames: ['https://wger.de/media/exercise-images/86/Bicep-hammer-curl-1.png', 'https://wger.de/media/exercise-images/86/Bicep-hammer-curl-2.png'], author: 'Everkinetic', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'разведение гантелей в наклоне': { exerciseId: 828, frames: ['https://wger.de/media/exercise-images/828/2e959dab-f39b-4c7c-9063-eb43064ab5eb.png', 'https://wger.de/media/exercise-images/828/abfc7700-fadf-4f2d-ac84-e045e590a2fe.png'], author: 'wger contributors', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'сведение рук в кроссовере': { exerciseId: 1922, frames: ['https://wger.de/media/exercise-images/1922/eb750ee5-3220-4128-aef1-5e2f1ccff40a.webp'], author: 'wger contributors', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'пуловер с гантелью': { exerciseId: 161, frames: ['https://wger.de/media/exercise-images/161/b9b1803e-2817-40bf-8ac7-e398ca86d8b4.png'], author: 'Everkinetic', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'разгибание рук из-за головы': { exerciseId: 1336, frames: ['https://wger.de/media/exercise-images/1336/ebf88217-df26-4ef7-94cb-f0c2220c6abe.webp'], author: 'wger contributors', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'гиперэкстензия': { exerciseId: 301, frames: ['https://wger.de/media/exercise-images/301/b5007ea0-4544-4c26-b34a-96d987c7c0cd.webp'], author: 'gustavo5', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'обратные выпады': { exerciseId: 1651, frames: ['https://wger.de/media/exercise-images/1651/04ab2679-a04d-4d05-9c85-0d36e898328c.webp'], author: 'AlucardEvil40', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'подъём ног в висе': { exerciseId: 979, frames: ['https://wger.de/media/exercise-images/979/27097a3a-5749-428d-b94c-6082afe390f6.png'], author: 'wger contributors', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
};

const EXERCISE_MOTION_GUIDES = {
  'жим штанги лёжа': { kind: 'bench', cue: 'Опускай гриф к груди и выжимай вверх' },
  'жим гантелей лёжа': { kind: 'bench', cue: 'Опускай гантели к груди и выжимай вверх' },
  'жим в тренажёре (хаммер)': { kind: 'machine-press', cue: 'От уровня груди выжми рукояти вперёд' },
  'сведение рук в пек-дек': { kind: 'fly', cue: 'Из раскрытого положения сведи руки перед собой' },
  'становая тяга': { kind: 'deadlift', cue: 'Встань, ведя гриф близко к голеням и бёдрам' },
  'тяга штанги в наклоне': { kind: 'row', cue: 'Подтяни гриф к поясу, не меняя наклон корпуса' },
  'тяга верхнего блока': { kind: 'pulldown', cue: 'Потяни перекладину к верхней части груди' },
  'горизонтальная тяга (гребля)': { kind: 'row', cue: 'Потяни рукоять к корпусу и сведи лопатки' },
  'приседания со штангой': { kind: 'squat', cue: 'Опустись с ровной спиной и встань через стопы' },
  'жим ногами': { kind: 'leg-press', cue: 'Опусти платформу и выжми её без блокировки коленей' },
  'румынская тяга': { kind: 'hinge', cue: 'Отведи таз назад, затем разогнись' },
  'разгибания ног': { kind: 'knee-extension', cue: 'Разогни колени и плавно опусти валик' },
  'жим гантелей сидя': { kind: 'overhead', cue: 'Выжми гантели над плечами и опусти обратно' },
  'махи в стороны': { kind: 'lateral-raise', cue: 'Подними руки через стороны до уровня плеч' },
  'сгибания на бицепс': { kind: 'curl', cue: 'Согни руки, удерживая локти у корпуса' },
  'французский жим': { kind: 'triceps', cue: 'Согни локти, затем разогни руки вверх' },
  'планка': { kind: 'plank', cue: 'Удерживай прямую линию от головы до пяток' },
  'скручивания': { kind: 'crunch', cue: 'Мягко приподними плечи, скручивая корпус' },
  'отжимания от пола': { kind: 'bench', cue: 'Опустись к полу и оттолкнись, сохраняя корпус прямым' },
  'подтягивания': { kind: 'pulldown', cue: 'Подтяни грудь к перекладине, затем плавно опустись' },
  'тяга гантели одной рукой': { kind: 'row', cue: 'Подтяни гантель к тазу, удерживая корпус неподвижно' },
  'тяга каната к лицу': { kind: 'row', cue: 'Потяни канат к лицу, разводя кисти' },
  'жим штанги стоя': { kind: 'overhead', cue: 'Выжми гриф над головой и опусти к груди' },
  'выпады с гантелями': { kind: 'squat', cue: 'Опустись в выпад и вернись в устойчивую стойку' },
  'сгибание ног лёжа': { kind: 'knee-extension', cue: 'Согни колени, подтяни валик и плавно разогни ноги' },
  'подъём на носки стоя': { kind: 'knee-extension', cue: 'Поднимись на носки и медленно опусти пятки' },
  'ягодичный мост': { kind: 'hinge', cue: 'Подними таз за счёт ягодиц и плавно опусти' },
  'разгибание рук на блоке': { kind: 'triceps', cue: 'Разогни руки вниз, удерживая локти у корпуса' },
  'молотковые сгибания': { kind: 'curl', cue: 'Согни руки с нейтральным хватом и плавно опусти' },
  'разведение гантелей в наклоне': { kind: 'lateral-raise', cue: 'Подними гантели в стороны, не раскачивая корпус' },
  'сведение рук в кроссовере': { kind: 'fly', cue: 'Сведи рукояти перед собой и плавно верни руки' },
  'пуловер с гантелью': { kind: 'bench', cue: 'Опусти гантель за голову и верни над грудь' },
  'разгибание рук из-за головы': { kind: 'triceps', cue: 'Согни локти за головой и разогни руки вверх' },
  'гиперэкстензия': { kind: 'hinge', cue: 'Разогнись до прямой линии корпуса, не переразгибая поясницу' },
  'обратные выпады': { kind: 'squat', cue: 'Шагни назад, опустись и вернись в стойку' },
  'подъём ног в висе': { kind: 'crunch', cue: 'Подними ноги за счёт пресса без раскачки' },
};

function getExerciseGroup(name) {
  const exact = getExerciseInfo(name);
  if (exact) return exact.group;
  const value = String(name || '').toLowerCase();
  if (/ног|присед|выпад|ягодиц|икр/.test(value)) return 'Ноги';
  if (/плеч|дельт|мах[иы]|разведен.*наклон|жим стоя|армольд/.test(value)) return 'Плечи';
  if (/груд|жим|отжиман|пек-дек|кроссовер/.test(value)) return 'Грудь';
  if (/спин|тяга|подтяг|становая|пуловер|гиперэкстенз/.test(value)) return 'Спина';
  if (/рук|бицеп|трицеп|молот|француз/.test(value)) return 'Руки';
  if (/пресс|скручив|планк|кор/.test(value)) return 'Пресс';
  return 'Общая';
}

function getExerciseMotionGuide(name, group) {
  const key = String(name || '').trim().toLowerCase();
  if (EXERCISE_MOTION_GUIDES[key]) return EXERCISE_MOTION_GUIDES[key];
  const value = key;
  if (/жим|отжиман/.test(value)) return { kind: group === 'Плечи' ? 'overhead' : 'bench', cue: 'Выполни жим по комфортной траектории, сохраняя контроль' };
  if (/тяга|подтяг/.test(value)) return { kind: /верхн|подтяг|блок/.test(value) ? 'pulldown' : 'row', cue: 'Тяни к корпусу, сводя лопатки без рывка' };
  if (/присед|выпад/.test(value)) return { kind: 'squat', cue: 'Опустись с контролем коленей и вернись в стойку' };
  if (/становая|румын|наклон|мост/.test(value)) return { kind: 'hinge', cue: 'Сохраняй ровную спину и двигайся от тазобедренного сустава' };
  if (/разгиб.*ног|сгиб.*ног|икр|голеностоп/.test(value)) return { kind: 'knee-extension', cue: 'Выполни движение плавно, не бросая вес' };
  if (/развед|мах/.test(value)) return { kind: 'lateral-raise', cue: 'Поднимай руки плавно и остановись на уровне плеч' };
  if (/трицеп|разгиб.*рук/.test(value)) return { kind: 'triceps', cue: 'Разогни руки, удерживая локти на месте' };
  if (/бицеп|сгиб.*рук|молот/.test(value)) return { kind: 'curl', cue: 'Согни руки без раскачки и плавно опусти' };
  const defaults = {
    'Грудь': { kind: 'bench', cue: 'Выполняй жим плавно, сохраняя положение плеч' },
    'Спина': { kind: 'row', cue: 'Тяни к корпусу, контролируя положение спины' },
    'Ноги': { kind: 'squat', cue: 'Опускайся и поднимайся с контролем корпуса' },
    'Плечи': { kind: 'lateral-raise', cue: 'Поднимай руки без рывков и чрезмерной амплитуды' },
    'Руки': { kind: 'curl', cue: 'Двигай предплечьем, сохраняя локоть под контролем' },
    'Пресс': { kind: 'crunch', cue: 'Напряги корпус и выполняй движение плавно' },
    'Общая': { kind: 'generic', cue: 'Двигайся плавно, сохраняя контроль корпуса' },
  };
  return defaults[group] || defaults['Общая'];
}

function exerciseMediaGuide(name, group, guide, media, compact) {
  const frames = media.frames.slice(0, 2);
  const frameMarkup = frames.map((url, index) => {
    const localUrl = url.startsWith('https://wger.de/media/')
      ? url.replace('https://wger.de/media/', 'assets/wger-media/')
      : url;
    return `<img class="exercise-media-frame ${frames.length > 1 ? `phase-${index + 1}` : 'phase-static'}" src="${esc(localUrl)}" alt="${esc(name)}: фаза ${index + 1}" style="--exercise-image-scale:${media.imageScale || 1.2}">`;
  }).join('');
  const compactClass = compact ? ' movement-guide-compact' : '';
  return `<div class="movement-guide movement-guide-media${compactClass}">
    ${compact ? '' : `<div class="movement-guide-title"><span>Техника движения</span><span>${esc(group)}</span></div>`}
    <div class="movement-visual-row">
      <div class="exercise-media-visual">
        <div class="exercise-media-stage">${frameMarkup}</div>
        <div class="exercise-media-fallback">${muscleDiagramSvg(group)}<span>Схема мышц</span></div>
      </div>
      ${compact ? '' : `<div class="movement-muscle-map">${muscleDiagramSvg(group)}<span>Работают</span></div>`}
    </div>
    ${compact ? '' : `<div class="movement-guide-cue">${esc(guide.cue)}</div>
      <div class="movement-guide-legend"><span>Исходное положение</span><span aria-hidden="true">→</span><span>Направление движения</span></div>
      <div class="exercise-media-credit">${media.exerciseId ? `<a href="https://wger.de/api/v2/exerciseinfo/${media.exerciseId}/" target="_blank" rel="noopener noreferrer">Источник: wger · ${esc(media.author)}</a>` : `<span>Иллюстрация: ${esc(media.author)}</span>`}${media.licenseUrl ? `<a href="${esc(media.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(media.license)}</a>` : `<span>${esc(media.license)}</span>`}</div>`}
  </div>`;
}

function exerciseMovementSvg(name, group, compact = false) {
  const guide = getExerciseMotionGuide(name, group);
  const key = String(name || '').trim().toLowerCase();
  const media = EXERCISE_MEDIA[key];
  if (media) return exerciseMediaGuide(name, group, guide, media, compact);
  let scene = '';

  switch (guide.kind) {
    case 'bench':
      scene = `<path class="demo-equipment" d="M28 105h176M48 105v13m130-13v13"/><circle class="demo-body" cx="57" cy="81" r="10"/><path class="demo-body" d="M68 81h72m-42 0-19-29m19 29 24-28m18 28 24 20m-24-20 27-16"/><g class="motion-object"><path class="demo-equipment" d="M78 39h91m-78-7v14m65-14v14"/><path class="demo-equipment-fill" d="M70 31h8v16h-8zm91 0h8v16h-8z"/></g><path class="motion-arrow" d="M123 67V48m-7 8 7-8 7 8"/>`;
      break;
    case 'machine-press':
      scene = `<path class="demo-equipment" d="M52 112h78m-58 0V79h36v33m-25-48 18 2m-18-2-9 24m9-24 18 24"/><circle class="demo-body" cx="82" cy="46" r="9"/><path class="demo-body" d="M82 56v23m0-14 25 3m-25-3-10 14m10 9-12 25m12-25 16 25"/><path class="demo-equipment" d="M104 60h61m-5-8v16m13-8h-8"/><path class="motion-arrow" d="M116 47h38m-8-7 8 7-8 7"/>`;
      break;
    case 'fly':
      scene = `<path class="demo-equipment" d="M56 113h83m-65 0V78h38v35m-19-37v-22"/><circle class="demo-body" cx="93" cy="43" r="9"/><path class="demo-body" d="M93 53v31m0-23-29-12m29 12 29-12m-29 35-12 29m12-29 13 29"/><path class="demo-ghost" d="M64 61 47 78m75-17 17 17"/><path class="motion-arrow" d="M48 74q45 40 89 0m-9 1 9-1-2 9"/>`;
      break;
    case 'deadlift':
      scene = `<rect class="demo-scene-panel" x="8" y="8" width="224" height="124" rx="12"/>
        <path class="demo-floor" d="M18 112h204"/>
        <text class="demo-step-label" x="58" y="25">СТАРТ</text><text class="demo-step-label" x="176" y="25">ФИНИШ</text>
        <g class="demo-athlete demo-deadlift-start">
          <circle class="demo-head" cx="57" cy="42" r="7"/>
          <path class="demo-torso" d="M58 50q8 0 15 7l14 17-8 7-18-12-11 13-9-6 10-19z"/>
          <path class="demo-limb" d="m67 56 13 13 5 18m-15-17-12 15-3 15m30-13 7 13"/>
          <path class="demo-muscle-line" d="m57 55 10 5m-6 17 10 5m10 3 4 12"/>
          <path class="demo-limb" d="m59 78-14 17-4 12m4-12 20 2 6 10m-26-10-11 11m31-1 9 1"/>
          <path class="demo-bar" d="M22 104h82m-66-8v16m50-16v16"/>
          <circle class="demo-plate" cx="30" cy="104" r="7"/><circle class="demo-plate" cx="96" cy="104" r="7"/>
        </g>
        <g class="demo-athlete demo-deadlift-finish">
          <circle class="demo-head" cx="174" cy="38" r="7"/>
          <path class="demo-torso" d="M166 47q8-5 16 0l5 22-4 9h-18l-4-9z"/>
          <path class="demo-limb" d="m165 52-7 19 3 25m27-43 7 19-3 23"/>
          <path class="demo-muscle-line" d="m166 58 15 2m-13 10 12 2m-14 1 4 6"/>
          <path class="demo-limb" d="m166 75-7 18 2 15m20-33 8 18-2 15m-26-1-8 2m34-2 8 2"/>
          <path class="demo-bar" d="M143 104h63m-51-7v14m39-14v14"/>
          <circle class="demo-plate" cx="150" cy="104" r="7"/><circle class="demo-plate" cx="199" cy="104" r="7"/>
        </g>
        <path class="motion-arrow" d="M110 100q10-27 21-35m-10 2 10-4 2 11"/>`;
      break;
    case 'row':
      scene = `<path class="demo-floor" d="M28 116h184"/><circle class="demo-body" cx="94" cy="39" r="9"/><path class="demo-body" d="m94 49 24 24 28 7m-28-7-30 27m30-27 21 32m-51-5-15 16m15-16 20 16"/><g class="motion-object"><path class="demo-equipment" d="M92 93h68m-55-7v14m43-14v14"/><path class="demo-equipment-fill" d="M85 86h7v14h-7zm75 0h7v14h-7z"/></g><path class="motion-arrow" d="M145 70h-35m8-7-8 7 8 7"/>`;
      break;
    case 'pulldown':
      scene = `<path class="demo-equipment" d="M45 24h144m-20 0v19m-65 0v7"/><circle class="demo-body" cx="111" cy="61" r="9"/><path class="demo-body" d="M111 71v27m0-17-31-31m31 31 30-31m-30 17 22 17m-22-17-20 17m20 10-17 24m17-24 18 24"/><path class="demo-equipment" d="M78 45h66"/><path class="motion-arrow" d="M158 35v34m-7-8 7 8 7-8"/>`;
      break;
    case 'squat':
      scene = `<path class="demo-floor" d="M36 119h160"/><g class="demo-ghost"><circle cx="146" cy="65" r="8"/><path d="M146 74v23m0-15-22-10m22 10 22-10m-22 15-18 25m18-25 20 25"/></g><circle class="demo-body" cx="79" cy="37" r="9"/><path class="demo-body" d="M79 47v35m0-22-23-8m23 8 23-8m-23 30-18 27m18-27 20 27"/><path class="demo-equipment" d="M55 50h48m-41-5v10m34-10v10"/><path class="motion-arrow" d="M141 49v44m-7-8 7 8 7-8"/>`;
      break;
    case 'leg-press':
      scene = `<path class="demo-equipment" d="M43 111h95m-72 0V72h42v39m-21-38V54"/><circle class="demo-body" cx="87" cy="45" r="9"/><path class="demo-body" d="M87 55v25m0-15 24 7m-24-7-13 15m13 0 28 12m-28-12 8 25m20-25 36-33m-36 33 37 2"/><path class="demo-equipment" d="m151 41 16-16m-23 8 18 18"/><path class="motion-arrow" d="m166 77-24-25m1 10-1-10 10 1"/>`;
      break;
    case 'hinge':
      scene = `<path class="demo-floor" d="M34 117h171"/><g class="demo-ghost"><circle cx="146" cy="37" r="8"/><path d="M146 46v34m0-20-20 10m20-10 21-10m-21 30-17 31m17-31 20 31"/></g><circle class="demo-body" cx="80" cy="41" r="9"/><path class="demo-body" d="m82 51 24 30 25 8m-25-8-23 25m23-25 18 36m-41-11-13 11m13-11 19 11"/><path class="demo-equipment" d="M83 100h54m-43-6v12m33-12v12"/><path class="motion-arrow" d="M155 88q13-19 2-39m-7 8 7-8 5 9"/>`;
      break;
    case 'knee-extension':
      scene = `<path class="demo-equipment" d="M48 110h104m-74 0V73h43v37m-22-37V52"/><circle class="demo-body" cx="100" cy="44" r="9"/><path class="demo-body" d="M100 54v29m0-18-16 17m16-17 19 17m-19 1-13 27m13-27 31 20"/><path class="demo-ghost" d="m100 83 36-29"/><path class="motion-arrow" d="M124 95q28-12 18-39m-7 7 7-7 5 9"/>`;
      break;
    case 'overhead':
      scene = `<path class="demo-equipment" d="M61 114h97m-70 0V75h42v39m-21-39V58"/><circle class="demo-body" cx="108" cy="46" r="9"/><path class="demo-body" d="M108 56v35m0-22-24-5m24 5 24-5m-24 27-16 23m16-23 17 23"/><g class="motion-object"><path class="demo-equipment" d="M78 54h60m-50-6v12m40-12v12"/></g><path class="motion-arrow" d="M151 62V28m-7 8 7-8 7 8"/>`;
      break;
    case 'lateral-raise':
      scene = `<path class="demo-floor" d="M38 116h164"/><circle class="demo-body" cx="118" cy="34" r="9"/><path class="demo-body" d="M118 44v42m0-30-23 20m23-20 23 20m-23 10-17 30m17-30 17 30"/><path class="demo-ghost" d="m118 56-43-8m43 8 43-8"/><path class="motion-arrow" d="M68 77q-8-30 17-39m-9 0 9 0-2 9m74 30q8-30-17-39m9 0-9 0 2 9"/>`;
      break;
    case 'curl':
      scene = `<path class="demo-floor" d="M53 116h145"/><circle class="demo-body" cx="126" cy="34" r="9"/><path class="demo-body" d="M126 44v42m0-28-23 8m23-8 23 8m-23 20-16 30m16-30 17 30"/><path class="demo-ghost" d="m149 58-19-25"/><g class="motion-object"><path class="demo-equipment" d="M119 28h23m-18-5v10m14-10v10"/></g><path class="motion-arrow" d="M159 68q11-24-9-40m1 10-1-10 10 3"/>`;
      break;
    case 'triceps':
      scene = `<path class="demo-equipment" d="M31 108h175"/><circle class="demo-body" cx="58" cy="81" r="9"/><path class="demo-body" d="M68 81h78m-47 0 8-29m-8 29 28-29m19 29 20 25m-20-25 21-20"/><path class="demo-equipment" d="M85 39h65m-53-6v12m41-12v12"/><path class="demo-ghost" d="m107 52 15-15"/><path class="motion-arrow" d="M164 60q12-22-8-36m1 10-1-10 10 3"/>`;
      break;
    case 'plank':
      scene = `<path class="demo-floor" d="M38 112h176"/><circle class="demo-body" cx="63" cy="69" r="9"/><path class="demo-body" d="m73 72 66 8 42 13m-96-9-24 27m24-27 10 29m44-33 10 33m32-20 13 20"/><path class="motion-arrow" d="M85 48h79m-9-7 9 7-9 7"/>`;
      break;
    case 'crunch':
      scene = `<path class="demo-floor" d="M32 111h183"/><circle class="demo-body" cx="56" cy="87" r="9"/><path class="demo-body" d="M66 86h61m-30 0-20 24m20-24 21 24m40 0-14-26-17-2"/><g class="demo-ghost"><circle cx="63" cy="60" r="8"/><path d="M72 63q28 10 45 38m-30-24-25 31m45-7 19 10"/></g><path class="motion-arrow" d="M71 75q17-32 48-15m-10-3 10 3-6 8"/>`;
      break;
    default:
      scene = `${muscleDiagramSvg(group).replace('<svg viewBox=', '<svg x="70" y="18" width="100" height="100" viewBox=')}<path class="motion-arrow" d="M214 54v38m-7-8 7 8 7-8"/>`;
  }

  const compactClass = compact ? ' movement-guide-compact' : '';
  return `<div class="movement-guide${compactClass}">
    ${compact ? '' : `<div class="movement-guide-title"><span>Траектория</span><span>${esc(group)}</span></div>`}
    <div class="movement-visual-row">
      <svg class="movement-svg kind-${guide.kind}" viewBox="0 0 240 140" role="img" aria-label="Схема: ${esc(guide.cue)}">
        <path class="demo-floor" d="M20 124h200"/>
        ${scene}
      </svg>
      ${compact ? '' : `<div class="movement-muscle-map">${muscleDiagramSvg(group)}<span>Работают</span></div>`}
    </div>
    ${compact ? '' : `<div class="movement-guide-cue">${esc(guide.cue)}</div><div class="movement-guide-legend"><span>Исходное положение</span><span aria-hidden="true">→</span><span>Направление движения</span></div>`}
  </div>`;
}

function getDayMuscleGroups(day) {
  const groups = [];
  (day?.exercises || []).forEach(ex => {
    const info = getExerciseInfo(ex.name);
    const g = info?.group || 'Общая';
    if (!groups.includes(g)) groups.push(g);
  });
  return groups.length ? groups : ['Общая'];
}

function buildWarmupAndCooldown(day) {
  const groups = getDayMuscleGroups(day);
  const warmup = [];
  const cooldown = [];

  groups.forEach(g => {
    (WARMUP_BY_GROUP[g] || WARMUP_BY_GROUP['Общая']).forEach(item => {
      if (!warmup.includes(item)) warmup.push(item);
    });
    (COOLDOWN_BY_GROUP[g] || COOLDOWN_BY_GROUP['Общая']).forEach(item => {
      if (!cooldown.includes(item)) cooldown.push(item);
    });
  });

  return {
    groups,
    warmup: warmup.slice(0, 4),
    cooldown: cooldown.slice(0, 3)
  };
}

function muscleDiagramSvg(zone) {
  const z = (zone || '').toLowerCase();
  const highlight = '#ff6828';
  const chest = z.includes('груд');
  const back = z.includes('спин');
  const legs = z.includes('ног');
  const shoulders = z.includes('плеч');
  const arms = z.includes('рук');
  const core = z.includes('пресс');
  const unknown = !(chest || back || legs || shoulders || arms || core);
  const overlays = `
    ${(chest || unknown) ? '<path class="anatomy-active" d="M25 28q8-6 16 0l-2 9q-6 4-12 0zm35 0q8-6 16 0l-2 9q-6 4-12 0z"/>' : ''}
    ${(back || unknown) ? '<path class="anatomy-active" d="M59 27q9-5 17 0l-2 16q-7 6-14 0zm-34 0q8-5 16 0l-2 16q-7 6-14 0z"/>' : ''}
    ${(legs || unknown) ? '<path class="anatomy-active" d="M27 59q5-3 9 0l-2 13-5 2-3-5zm9 1q4-3 8 0l-1 10-5 4-3-3zm26-1q5-3 9 0l-2 13-5 2-3-5zm9 1q4-3 8 0l-1 10-5 4-3-3z"/>' : ''}
    ${(shoulders || unknown) ? '<ellipse class="anatomy-active" cx="25" cy="26" rx="4.5" ry="5"/><ellipse class="anatomy-active" cx="41" cy="26" rx="4.5" ry="5"/><ellipse class="anatomy-active" cx="59" cy="26" rx="4.5" ry="5"/><ellipse class="anatomy-active" cx="75" cy="26" rx="4.5" ry="5"/>' : ''}
    ${(arms || unknown) ? '<path class="anatomy-active" d="M20 31q4-3 7 0l-4 12-4 2-3-3zm20 0q4-3 7 0l4 9-3 4-4-2zm12 0q4-3 7 0l-4 12-4 2-3-3zm20 0q4-3 7 0l4 9-3 4-4-2z"/>' : ''}
    ${(core || unknown) ? '<path class="anatomy-active" d="M32 39h10l-1 14h-8zm26 0h10l-1 14h-8z"/>' : ''}`;

  return `
    <svg viewBox="0 0 100 100" role="img" aria-label="Мышечные группы: ${esc(zone)}">
      <g class="anatomy-figure">
        <circle cx="34" cy="13" r="6"/>
        <path d="M29 21q5-3 10 0l7 6-3 25-4 7H29l-4-7-3-25z"/>
        <path d="M24 25q-4 0-5 5l-5 14q-1 4 3 5l7-15m17-9q4 0 5 5l5 14q1 4-3 5l-7-15"/>
        <path d="M29 56q4-2 8 0l-1 16-3 14q-1 4-5 2l1-17zm8 0q4-2 7 0l1 15 3 14q1 4-3 4l-6-16z"/>
        <circle cx="66" cy="13" r="6"/>
        <path d="M61 21q5-3 10 0l7 6-3 25-4 7H61l-4-7-3-25z"/>
        <path d="M56 25q-4 0-5 5l-5 14q-1 4 3 5l7-15m17-9q4 0 5 5l5 14q1 4-3 5l-7-15"/>
        <path d="M61 56q4-2 8 0l-1 16-3 14q-1 4-5 2l1-17zm8 0q4-2 7 0l1 15 3 14q1 4-3 4l-6-16z"/>
      </g>
      <g class="anatomy-highlights">${overlays}</g>
      <path class="anatomy-divider" d="M50 12v78"/>
      <g class="anatomy-labels"><text x="34" y="98">ПЕРЕД</text><text x="66" y="98">СПИНА</text></g>
    </svg>`;
}
