import { publicUrl } from "@/lib/public-url";

export type Photo = { src: string; alt: string };

export type Project = {
  slug: string;
  index: string;
  title: string;
  meta: string;
  metaLinks?: Record<string, string>;
  year: string;
  blurb: string;
  paragraphs: string[];
  links?: { label: string; href: string }[];
  photos: Photo[];
};

export type Achievement = {
  slug: string;
  kind: "forum" | "contest" | "conference";
  title: string;
  year: string;
  result?: string;
  summary: string;
  links?: { label: string; href: string; download?: boolean }[];
  projectLink?: { slug: string; label: string; lead?: string };
  film?: boolean;
  filmPhotos?: Photo[];
  photos: Photo[];
};

export type Mentor = {
  name: string;
  role?: string;
  place?: string;
};

export const mentors: Mentor[] = [
  {
    name: "Безукладникова Елена Николаевна",
    role: "Учитель химии",
    place: "МБОУ «Гимназия № 31»",
  },
  { name: "Рахматулина Анастасия Алексеевна" },
  { name: "Мазжухина Ирина Вячеславовна", role: "Учитель русского языка" },
  { name: "Костина Анастасия Сергеевна" },
  { name: "Лукина Анна Андреевна", role: "Директор образовательного центра «Созвездия»" },
  { name: "Древницкая Наталья Леонидовна", role: "Директор МБОУ «Гимназия № 31»" },
  { name: "Хабаров Сергей Владимирович", role: "Учитель информатики" },
  { name: "Котовский Михаил", role: "Преподаватель в «Сириусе» на июльской программе" },
];

export const crew: Mentor[] = [
  { name: "Рябов Григорий Михайлович" },
  { name: "Коршунов Владимир Витальевич" },
  { name: "Муратов Богдан" },
];

export const person = {
  first: "Матвей",
  last: "Пугачев",
  full: "Матвей Михайлович Пугачев",
  city: "Курган",
  grade: "11Б класс",
  school: "МБОУ «Гимназия № 31»",
  schoolLine: "МБОУ Гимназия №31 11Б класс Курган",
};

export const about = [
  "Я одиннадцатиклассник, изучающий физику, химию, биологию и информатику, чтобы лучше понимать эти предметы, так как они все взаимосвязаны.",
  "Занимаюсь проектами, изучаю новые сферы для того, чтобы окончательно сказать, какая сфера моя.",
];

export const study = {
  school: "МБОУ «Гимназия № 31»",
  city: "Курган",
  status: "11Б класс",
  subjects: [
    { name: "Физика", note: "Как устроен атом и почему одни ядра держатся, а другие нет." },
    { name: "Химия", note: "Реакции в реакторе и органический синтез, где ещё много неоткрытого." },
    { name: "Математика", note: "Язык, на котором держатся модели и расчёт." },
    { name: "Биология", note: "Живое как система: от материала импланта до того, как его примет тело." },
    { name: "Информатика", note: "Python, C++, зрение и модели, которые смотрят на реальный объект." },
  ],
};

export const interestNote =
  "Сейчас ближе всего атомные реакции: какие процессы идут в реакторе, почему они вообще есть и чем нестабильное вещество отличается от устойчивого. На неделе химии в университете смотрел получение оксида марганца(VII) — насколько он неустойчивый и какой это сильный окислитель.";

export const directions = [
  { index: "01", title: "НИЯУ МИФИ — «Ядерные технологии»" },
  { index: "02", title: "Томский политехнический университет" },
  { index: "03", title: "" },
];

export const toolkit = [
  { name: "Библиотеки", note: "Python, C++, NumPy, OpenCV, YOLO, Arduino IDE." },
  { name: "3D-печать", note: "Компас-3D, SolidWorks и программы для 3D-печати." },
  { name: "Изготовление", note: "Экструдер, 3D-принтер, фрезерный и лазерный ЧПУ, спектрометр, хроматограф." },
  { name: "Метод", note: "Гипотеза, контролируемый опыт, прототип, статистика, вывод." },
];

export const collaboration = [
  "Английский — B1. Готов работать вместе с учащимися, которые развивают атомную энергетику, и мне важно увидеть, как на месте решают экологию и переработку отходов.",
  "Ближе всего материаловедение, экология, ядерные, образовательные и квантовые технологии.",
];

export const projects: Project[] = [
  {
    slug: "electrolyzer",
    index: "01",
    title: "Создание водородной горелки",
    meta: "Химия · водород",
    year: "2024–2025",
    blurb:
      "Водородная горелка и электролизёр: как ток встречается с электролитом и почему водород так легко вспыхивает.",
    paragraphs: [
      "На этой установке разбирался, как ток взаимодействует с электролитами, насколько водород взрывоопасен и почему идею водородной энергетики надолго отложили.",
      "Проект шёл на олимпиаду по технологии. Чертежи и фотографии хода работы можно добавить сюда отдельно.",
      "Наш проект включён в сборник Томского политехнического университета — страница 61.",
      "Выступление на «Ток-Шоу: От идеи к решению» — с 34-й минуты.",
    ],
    links: [
      {
        label: "Сборник Томского политехнического университета",
        href: "https://cloud.mail.ru/public/PVgi/8qVYTfVUo",
      },
      {
        label: "Ток-Шоу: От идеи к решению",
        href: "https://vkvideo.ru/video-16843588_456239340",
      },
    ],
    photos: [],
  },
  {
    slug: "liquid-nitrogen",
    index: "02",
    title: "Образовательные мастер-классы «Азотный шок»",
    meta: "Мастер-классы · Росмолодёжь",
    metaLinks: { Росмолодёжь: "https://myrosmol.ru" },
    year: "",
    blurb:
      "Проект «Азотный шок» направлен на повышение интереса к естественным наукам у школьников 10–14 лет города Кургана через проведение цикла практико-ориентированных мастер-классов с использованием криогенных технологий.",
    paragraphs: [
      "Проект «Азотный шок» направлен на повышение интереса к естественным наукам у школьников 10–14 лет города Кургана через проведение цикла практико-ориентированных мастер-классов с использованием криогенных технологий.",
    ],
    photos: [],
  },
  {
    slug: "shredder",
    index: "03",
    title: "Проектирование и создание экструзионной линии",
    meta: "Грант · переработка",
    year: "2025–2026",
    blurb: "Линия, на которой из пластиковых отходов получается нить для 3D-принтера.",
    paragraphs: [
      "Выиграл грант на линию переработки. Собрал шредер и переделал экструзию так, чтобы из отходов получался филамент.",
    ],
    photos: [],
  },
  {
    slug: "textile-sort",
    index: "04",
    title: "Разработка модульной роботизированной платформы для автоматизации операций",
    meta: "Большие вызовы · Аксалит Софт",
    year: "июль 2026",
    blurb: "Модульная платформа, которую можно переносить из сортировки текстиля в другие цеха.",
    paragraphs: [
      "На «Больших вызовах» делал проект компании «Аксалит Софт»: адаптировать комплекс, который сортирует текстиль, под другие отрасли.",
    ],
    photos: [],
  },
  {
    slug: "implants",
    index: "05",
    title: "Импланты для черепа",
    meta: "МФМ",
    metaLinks: { МФМ: "https://wyffest.com/events/mfm2026" },
    year: "сентябрь 2026",
    blurb: "Индивидуальный имплант: новый материал, технология и производство под конкретного человека.",
    paragraphs: [
      "На МФМ задача была разработать черепные импланты и сократить путь от скана до изделия, которое подходит именно этому пациенту.",
    ],
    photos: [],
  },
  {
    slug: "rosoko",
    index: "06",
    title: "Очки дополненной реальности «РосОко»",
    meta: "Ледокол знаний · Квантовые вычисления",
    year: "июнь–июль 2025",
    blurb: "Очки дополненной реальности для хирургов. Впереди — связка со сложным расчётом операции.",
    paragraphs: [
      "На «Ледоколе знаний» собирали «РосОко»: очки, которые помогают хирургу видеть нужное поверх операционного поля. Отдельно разбирали, как в будущем опереться на квантовые вычисления в сложных операциях.",
    ],
    links: [
      {
        label: "Презентация проекта «РосОко»",
        href: "https://cloud.mail.ru/public/Budo/HtouXWc3E",
      },
    ],
    photos: [],
  },
  {
    slug: "usb-hub",
    index: "07",
    title: "Разработка USB-хаба",
    meta: "Электроника",
    year: "2025–2026",
    blurb: "Собственная разработка USB-хаба.",
    paragraphs: ["Страницу дополню описанием схемы и фотографиями платы."],
    photos: [],
  },
  {
    slug: "detergents",
    index: "08",
    title: "Изучение строения стиральных порошков и их воздействия на ткани",
    meta: "Химия · ткани",
    year: "2025–2026",
    blurb: "Как устроены стиральные порошки и что они делают с тканью.",
    paragraphs: [
      "Исследование состава стиральных порошков и того, как они действуют на разные ткани. Подробности и фотографии добавлю отдельно.",
    ],
    photos: [],
  },
];

export const achievements: Achievement[] = [
  {
    slug: "liquid-nitrogen",
    kind: "forum",
    title: "«Азотный шок»",
    year: "2025",
    result: "Организатор",
    summary:
      "Мастер-классы с жидким азотом для школьников 10–14 лет. Проект стал победителем конкурса «Моя страна — моя Россия».",
    photos: [],
  },
  {
    slug: "stars",
    kind: "contest",
    title: "Всероссийский школьный конкурс «Вместе к звездам»",
    year: "2026",
    result: "Участник",
    summary:
      "Космические исследования, спутниковые технологии и радиолюбительство.",
    photos: [
      {
        src: publicUrl("/media/to-the-stars-2026.jpg"),
        alt: "Сертификат участника конкурса «Вместе к звездам», 2026",
      },
    ],
  },
  {
    slug: "atom-horizons",
    kind: "forum",
    title: "Профильная корпоративная программа Госкорпорации «Росатом» по направлению «Принципы работы АЭС: от ядерной реакции до электросети»",
    year: "11–15 декабря 2025",
    result: "Сириус",
    summary: "",
    film: true,
    links: [
      {
        label: "Лицей «Сириус»",
        href: "https://lyceum.sirius.ru/partner-programs/profilnaya-obrazovatelnaya-smena-gosudarstvennoy-korporatsii-po-atomnoy-energii-rosatom/",
      },
      {
        label: "Презентация защиты «Тайна АЭС: разгадай код энергии!»",
        href: "https://cloud.mail.ru/public/EmtN/6XkCdm33A",
      },
    ],
    photos: [
      { src: publicUrl("/media/rosatom-01.jpg"), alt: "Вывеска «Университет Сириус»" },
      { src: publicUrl("/media/rosatom-02.jpg"), alt: "Ничто так не расширяет сознание, как знания" },
      { src: publicUrl("/media/rosatom-03.jpg"), alt: "Работа над заданием в аудитории" },
      { src: publicUrl("/media/rosatom-04.jpg"), alt: "Схема трубопровода и «Атомный остров»" },
      { src: publicUrl("/media/rosatom-05.jpg"), alt: "Разбор задания на программе" },
      { src: publicUrl("/media/rosatom-06.jpg"), alt: "Лекция «Юниоры Росатома»" },
      { src: publicUrl("/media/rosatom-07.jpg"), alt: "На профильной программе" },
      { src: publicUrl("/media/rosatom-08.jpg"), alt: "Занятие в «Сириусе»" },
      { src: publicUrl("/media/rosatom-09.jpg"), alt: "Стикеры на схеме АЭС" },
      { src: publicUrl("/media/rosatom-10.jpg"), alt: "Съёмка с занятия" },
      { src: publicUrl("/media/rosatom-11.jpg"), alt: "На лекции" },
      { src: publicUrl("/media/rosatom-12.jpg"), alt: "Кампус на закате" },
      { src: publicUrl("/media/rosatom-13.jpg"), alt: "Университет «Сириус» вечером" },
    ],
  },
  {
    slug: "city-pride",
    kind: "forum",
    title: "Дети — гордость города",
    year: "2025",
    summary: "Городская награда за учёбу, проекты и общественную работу.",
    photos: [],
  },
  {
    slug: "we-together",
    kind: "forum",
    title: "Международный форум #МЫВМЕСТЕ",
    year: "2025",
    result: "Онлайн-участник",
    summary: "Москва. Сертификат онлайн-участника Международного форума гражданского участия #МЫВМЕСТЕ.",
    photos: [
      {
        src: publicUrl("/media/we-together-2025.jpg"),
        alt: "Сертификат онлайн-участника форума #МЫВМЕСТЕ, Москва, 2025",
      },
    ],
  },
  {
    slug: "wyf-2025",
    kind: "forum",
    title: "Слёт Всемирного фестиваля молодёжи 2025",
    year: "17–21 сентября 2025",
    result: "Участник",
    summary: "Нижний Новгород. Направление «Наука и образование».",
    photos: [
      {
        src: publicUrl("/media/wyf-2025.jpg"),
        alt: "Сертификат участника Слёта Всемирного фестиваля молодёжи 2025, Нижний Новгород",
      },
    ],
  },
  {
    slug: "mfm-2026",
    kind: "forum",
    title: "Международный фестиваль молодёжи",
    year: "11–17 сентября 2026",
    result: "Участник",
    summary: "Екатеринбург. В числе 10 000 молодых лидеров из 191 страны.",
    projectLink: {
      slug: "implants",
      label: "Импланты",
      lead: "За эти пару дней был разработан проект",
    },
    links: [
      {
        label: "Сайт фестиваля",
        href: "https://wyffest.com/events/mfm2026",
      },
    ],
    photos: [
      {
        src: publicUrl("/media/mfm-2026.jpg"),
        alt: "Сертификат участника Международного фестиваля молодёжи, Екатеринбург, 11–17 сентября 2026",
      },
    ],
    filmPhotos: [
      {
        src: publicUrl("/media/mfm-2026-01.jpg"),
        alt: "Фасад с символикой Международного фестиваля молодёжи 2026",
      },
      {
        src: publicUrl("/media/mfm-2026-02.jpg"),
        alt: "Центр гостеприимства и Дворец водных видов спорта",
      },
      {
        src: publicUrl("/media/mfm-2026-03.jpg"),
        alt: "Лекция об имплантах при черепно-мозговой травме",
      },
      {
        src: publicUrl("/media/mfm-2026-04.jpg"),
        alt: "Занятие про импланты и индивидуализацию",
      },
      {
        src: publicUrl("/media/mfm-2026-06.jpg"),
        alt: "Концерт на фестивале",
      },
      {
        src: publicUrl("/media/mfm-2026-07.jpg"),
        alt: "Кампус «Сириуса» во время фестиваля",
      },
      {
        src: publicUrl("/media/mfm-2026-08.jpg"),
        alt: "Автомат с шапками-ушанками",
      },
      {
        src: publicUrl("/media/mfm-2026-09.jpg"),
        alt: "Дом спорта",
      },
      {
        src: publicUrl("/media/mfm-2026-10.jpg"),
        alt: "Световая инсталляция с подсолнухами",
      },
      {
        src: publicUrl("/media/mfm-2026-11.jpg"),
        alt: "Экспозиция типов почв",
      },
      {
        src: publicUrl("/media/mfm-2026-12.jpg"),
        alt: "Вертикальная ферма компании «Рост»",
      },
      {
        src: publicUrl("/media/mfm-2026-13.jpg"),
        alt: "Лабораторный бокс с проростками",
      },
      {
        src: publicUrl("/media/mfm-2026-14.jpg"),
        alt: "Лабораторное оборудование на выставке",
      },
      {
        src: publicUrl("/media/mfm-2026-15.jpg"),
        alt: "Дегустация молока",
      },
      {
        src: publicUrl("/media/mfm-2026-16.jpg"),
        alt: "Изолятор с перчатками на стенде",
      },
      {
        src: publicUrl("/media/mfm-2026-17.jpg"),
        alt: "Занятие по сегментации снимков для модели черепа",
      },
      {
        src: publicUrl("/media/mfm-2026-18.jpg"),
        alt: "Мастерская с травяными букетами",
      },
      {
        src: publicUrl("/media/mfm-2026-19.jpg"),
        alt: "Участник с карточкой 44",
      },
      {
        src: publicUrl("/media/mfm-2026-20.jpg"),
        alt: "У входа «Следуй за мечтой»",
      },
      {
        src: publicUrl("/media/mfm-2026-21.jpg"),
        alt: "Флаги стран-участниц",
      },
      {
        src: publicUrl("/media/mfm-2026-22.jpg"),
        alt: "Общий зал фестиваля",
      },
      {
        src: publicUrl("/media/mfm-2026-23.jpg"),
        alt: "Концерт в главном зале",
      },
      {
        src: publicUrl("/media/mfm-2026-24.jpg"),
        alt: "Сборка учебной модели",
      },
      {
        src: publicUrl("/media/mfm-2026-25.jpg"),
        alt: "Учебная модель в руках",
      },
      {
        src: publicUrl("/media/mfm-2026-26.jpg"),
        alt: "Общая фотография у фигуры леопарда",
      },
      {
        src: publicUrl("/media/mfm-2026-27.jpg"),
        alt: "Презентация спутниковой группировки",
      },
      {
        src: publicUrl("/media/mfm-2026-28.jpg"),
        alt: "Выставочный стол делегации",
      },
      {
        src: publicUrl("/media/mfm-2026-29.jpg"),
        alt: "Рассказ о космическом микроскопе",
      },
      {
        src: publicUrl("/media/mfm-2026-30.jpg"),
        alt: "Макет с градирней",
      },
    ],
  },
  {
    slug: "npk",
    kind: "conference",
    title: "Научно-практическая конференция",
    year: "2025–2026",
    summary: "Доклады и сертификаты научно-практических конференций.",
    photos: [],
  },
  {
    slug: "july-shift",
    kind: "forum",
    title: "Июльская смена",
    year: "2026",
    summary: "Образовательная смена.",
    photos: [],
  },
  {
    slug: "synthesis",
    kind: "conference",
    title: "Межрегиональная молодёжная научно-практическая конференция «Синтез будущего»",
    year: "2025",
    result: "Победитель",
    summary: "",
    photos: [],
  },
  {
    slug: "druzhina",
    kind: "forum",
    title: "Богатырская дружина",
    year: "2025",
    summary: "Смена и командная программа.",
    photos: [],
  },
  {
    slug: "spbgu",
    kind: "forum",
    title: "СПбГУ",
    year: "2026",
    summary: "Сертификат мероприятия Санкт-Петербургского государственного университета.",
    photos: [],
  },
  {
    slug: "ecosystem",
    kind: "forum",
    title: "Экосистема. Заповедный край",
    year: "2026",
    summary: "Форум «Экосистема. Заповедный край — 2026».",
    photos: [],
  },
  {
    slug: "opening-space",
    kind: "conference",
    title: "Открывая космос",
    year: "2026",
    summary: "Конференция «Открывая космос — 2026».",
    photos: [],
  },
  {
    slug: "physics-day",
    kind: "forum",
    title: "Физика",
    year: "2025",
    summary: "Фотография с физического мероприятия.",
    photos: [],
  },
  {
    slug: "vsosh",
    kind: "contest",
    title: "ВсОШ по технологии",
    year: "2024–2025",
    result: "II место · призёр региона",
    summary:
      "Муниципальный этап — II место, региональный этап — призёр. Всероссийская олимпиада школьников 2024–2025 учебного года по труду (технологии).",
    projectLink: { slug: "electrolyzer", label: "Электролизер", lead: "Участвовал с проектом" },
    photos: [
      {
        src: publicUrl("/media/vsosh-muni-2025.jpg"),
        alt: "Диплом II степени, муниципальный этап ВсОШ по технологии, 2025",
      },
      {
        src: publicUrl("/media/vsosh-region-prize-2025.jpg"),
        alt: "Диплом призёра регионального этапа ВсОШ по технологии, 2024–2025",
      },
      {
        src: publicUrl("/media/vsosh-region-cert-2025.jpg"),
        alt: "Сертификат участника регионального этапа ВсОШ по технологии, 2024–2025",
      },
    ],
  },
  {
    slug: "big-challenges",
    kind: "contest",
    title: "Конкурс научно-технологических проектов «Большие Вызовы»",
    year: "9 марта 2025",
    result: "Призёр региона",
    summary:
      "Призёр регионального этапа в направлении «Передовые производственные технологии».",
    photos: [],
  },
  {
    slug: "big-challenges-prep",
    kind: "contest",
    title: "Проектная смена «Большие Вызовы. Подготовка»",
    year: "",
    result: "26 академических часов",
    summary:
      "Прошёл обучение в количестве 26 академических часов в направлении «Передовые производственные технологии».",
    photos: [],
  },
  {
    slug: "icebreaker",
    kind: "contest",
    title: "Ледокол Знаний",
    year: "2025",
    result: "Финалист",
    summary: "Всероссийский просветительский проект «Ледокол Знаний».",
    links: [
      { label: "Конкурс", href: "https://goarctic.energy" },
      { label: "Награждение", href: "https://vk.ru/wall-207724832_3190" },
    ],
    projectLink: { slug: "rosoko", label: "РосОко", lead: "Участвовал с проектом" },
    photos: [
      {
        src: publicUrl("/media/icebreaker-2025.jpg"),
        alt: "Письмо АНО «ИЦАО» о финалисте проекта «Ледокол знаний 2025»",
      },
    ],
  },
  {
    slug: "science-universe",
    kind: "contest",
    title: "Всероссийский научно-просветительский конкурс «НАУЧНАЯ ВСЕЛЕННАЯ»",
    year: "",
    result: "Топ-180",
    summary: "",
    photos: [
      {
        src: publicUrl("/media/science-universe.jpg"),
        alt: "Сертификат топ-180 конкурса «Научная Вселенная»",
      },
    ],
  },
  {
    slug: "kurgan-grant",
    kind: "contest",
    title:
      "Конкурс на получение грантов для проведения учебно-исследовательских проектов школьниками Курганской области в 2025–2026 году",
    year: "2025–2026",
    result: "Победитель",
    summary: "Победитель конкурса. На странице — сертификат очного этапа.",
    photos: [
      {
        src: publicUrl("/media/grant-2025.jpg"),
        alt: "Сертификат участника очного этапа конкурса грантов Курганской области, 2025–2026",
      },
    ],
  },
  {
    slug: "science-innovation",
    kind: "contest",
    title: "Международный конкурс научно-исследовательских работ «SCIENCE AND INNOVATION – 2025»",
    year: "19–21 марта 2025",
    result: "I место",
    summary:
      "Чебоксары. Направление «Техника и технологии. Разработка технических моделей», возрастная группа 9–11 классы.",
    projectLink: {
      slug: "electrolyzer",
      label: "Создание водородной горелки",
      lead: "Участвовал с проектом",
    },
    photos: [
      {
        src: publicUrl("/media/science-innovation-2025.jpg"),
        alt: "Диплом I места конкурса «SCIENCE AND INNOVATION – 2025»",
      },
    ],
  },
  {
    slug: "first-in-city",
    kind: "contest",
    title: "Всероссийский конкурс «Первые в городе»",
    year: "1 сентября 2025",
    result: "Участник",
    summary: "«Движение первых» и Росатом.",
    projectLink: {
      slug: "electrolyzer",
      label: "Создание водородной горелки",
      lead: "Проект участия",
    },
    photos: [
      {
        src: publicUrl("/media/first-in-city-2025.jpg"),
        alt: "Сертификат участника конкурса «Первые в городе», 1 сентября 2025",
      },
    ],
  },
  {
    slug: "sputnik",
    kind: "contest",
    title:
      "Всероссийский конкурс юных инженеров-исследователей с международным участием «Спутник»",
    year: "ноябрь 2025",
    result: "Участник",
    summary: "Первый этап. Самарский университет им. Королёва.",
    photos: [
      {
        src: publicUrl("/media/sputnik-2025.jpg"),
        alt: "Сертификат участника первого этапа конкурса «Спутник», ноябрь 2025",
      },
    ],
  },
  {
    slug: "atom-dictation",
    kind: "contest",
    title: "III Атом-диктант",
    year: "2026",
    result: "Участник",
    summary: "Диплом участника. В рамках проекта «Притяжение АТОМА».",
    photos: [
      {
        src: publicUrl("/media/atom-dictation-2026.jpg"),
        alt: "Диплом участника III Атом-диктанта",
      },
    ],
  },
  {
    slug: "young-researchers",
    kind: "conference",
    title: "XXVI Всероссийская конференция-конкурс «Юные исследователи — науке и технике»",
    year: "3–4 апреля 2025",
    result: "Участник",
    summary: "Томский политехнический университет. Сертификат участника.",
    projectLink: {
      slug: "electrolyzer",
      label: "Создание водородной горелки",
      lead: "Участвовал с проектом",
    },
    photos: [
      {
        src: publicUrl("/media/young-researchers-2025.jpg"),
        alt: "Сертификат участника XXVI конференции «Юные исследователи — науке и технике», 3–4 апреля 2025",
      },
    ],
  },
  {
    slug: "big-break",
    kind: "contest",
    title: "Большая перемена",
    year: "2025",
    result: "Участник",
    summary:
      "В 2025 году участвовал во Всероссийском конкурсе «Большая перемена»: конкурсные треки для школьников 8–10 классов.",
    links: [
      {
        label: "Эссе на тему «Как моя семья повлияла в Великую Отечественную войну»",
        href: "https://cloud.mail.ru/public/Tm7U/dzoCokqFy",
      },
    ],
    photos: [
      {
        src: publicUrl("/media/big-break-2025.jpg"),
        alt: "Сертификат участника конкурса «Большая перемена», 2025",
      },
    ],
  },
  {
    slug: "big-break-2026",
    kind: "contest",
    title: "Всероссийский конкурс «Большая перемена»",
    year: "2026",
    result: "Полуфиналист",
    summary: "ВДЦ «Океан», Владивосток.",
    photos: [
      {
        src: publicUrl("/media/big-break-2026.jpg"),
        alt: "Диплом полуфиналиста конкурса «Большая перемена», 2026",
      },
    ],
  },
  {
    slug: "my-country",
    kind: "contest",
    title:
      "XXIII Всероссийский конкурс молодёжных авторских проектов и проектов в сфере образования, направленных на социально-экономическое развитие российских территорий, «Моя страна — моя Россия»",
    year: "2026",
    result: "II место",
    summary:
      "Финалист. Участие в заочном этапе. II место с проектом мастер-классов по жидкому азоту для школьников 10–14 лет. Медаль № 1011, Москва.",
    photos: [
      {
        src: publicUrl("/media/my-country-finalist-2026.jpg"),
        alt: "Диплом финалиста XXIII конкурса «Моя страна — моя Россия», 2026",
      },
      {
        src: publicUrl("/media/my-country-remote-2026.jpg"),
        alt: "Сертификат участника заочного этапа конкурса «Моя страна — моя Россия», 2026",
      },
      {
        src: publicUrl("/media/my-country-medal-front.jpg"),
        alt: "Лицевая сторона медали Всероссийского проекта «Моя страна — моя Россия»",
      },
      {
        src: publicUrl("/media/my-country-medal-back.jpg"),
        alt: "Оборот медали: город Москва, № 1011",
      },
    ],
  },
  {
    slug: "vzlet",
    kind: "contest",
    title: "Инженерные проекты «Взлёт»",
    year: "2025",
    summary: "Региональный конкурс в номинации инженерные проекты «Взлёт».",
    projectLink: { slug: "electrolyzer", label: "Создание водородной горелки" },
    photos: [
      {
        src: publicUrl("/media/vzlet-2025.jpg"),
        alt: "Сертификат участника конкурса «Взлёт», 2025",
      },
    ],
  },
  {
    slug: "stipend",
    kind: "contest",
    title: "Стипендия главы города",
    year: "2026",
    result: "Стипендиат",
    summary: "Стипендиат главы города Кургана.",
    photos: [],
  },
  {
    slug: "medal",
    kind: "contest",
    title: "Медаль",
    year: "2026",
    summary: "Памятная медаль.",
    photos: [{ src: publicUrl("/media/medal.jpg"), alt: "Медаль" }],
  },
  {
    slug: "alabuga",
    kind: "contest",
    title: "Всероссийский конкурс «Формула будущего»",
    year: "2026",
    result: "Участник",
    summary:
      "Муниципальный этап. Направления: БПЛА, физика и химия. Партнёры — «Алабуга Политех» и Российское общество «Знание».",
    photos: [
      {
        src: publicUrl("/media/alabuga-uav.jpg"),
        alt: "Сертификат муниципального этапа «Формула Будущего», направление БПЛА",
      },
      {
        src: publicUrl("/media/alabuga-physics.jpg"),
        alt: "Сертификат муниципального этапа «Формула Будущего», физика",
      },
      {
        src: publicUrl("/media/alabuga-chemistry.jpg"),
        alt: "Сертификат муниципального этапа «Формула Будущего», химия",
      },
    ],
  },
  {
    slug: "pilotage",
    kind: "contest",
    title:
      "Всероссийский конкурс исследовательских и проектных работ школьников «Высший пилотаж»",
    year: "4 апреля 2026",
    result: "Участник заключительного этапа",
    summary: "Направление «Технические и инженерные науки».",
    photos: [
      {
        src: publicUrl("/media/pilotage-2026.jpg"),
        alt: "Сертификат участника заключительного этапа конкурса «Высший пилотаж», 4 апреля 2026",
      },
    ],
  },
  {
    slug: "dano-2025",
    kind: "contest",
    title: "Национальная олимпиада по анализу данных DANO",
    year: "2025",
    result: "Участник",
    summary: "Второй (отборочный) этап. Москва.",
    photos: [
      {
        src: publicUrl("/media/dano-2025.jpg"),
        alt: "Сертификат участника второго этапа олимпиады DANO, Москва, 2025",
      },
    ],
  },
  {
    slug: "dano-2026",
    kind: "contest",
    title: "Национальная олимпиада по анализу данных DANO",
    year: "2026",
    result: "Призёр",
    summary: "Призовое место в первом (отборочном) этапе. Москва.",
    photos: [
      {
        src: publicUrl("/media/dano-2026-prize.jpg"),
        alt: "Диплом призёра первого этапа олимпиады DANO, Москва, 2026",
      },
      {
        src: publicUrl("/media/dano-2026.jpg"),
        alt: "Сертификат участника первого этапа олимпиады DANO, Москва, 2026",
      },
    ],
  },
  {
    slug: "math-dictation",
    kind: "contest",
    title: "Международный математический диктант",
    year: "2026",
    result: "Участник",
    summary: "",
    photos: [
      {
        src: publicUrl("/media/math-dictation-2026.jpg"),
        alt: "Сертификат участника Международного математического диктанта 2026",
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((item) => item.slug === slug);
}

export function getAchievement(slug: string) {
  return achievements.find((item) => item.slug === slug);
}
