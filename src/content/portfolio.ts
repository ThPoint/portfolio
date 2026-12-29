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
    kind: "forum",
    title: "«Вместе к звёздам»",
    year: "2026",
    summary: "Проект и мероприятие, к которым готовил материалы и выступление.",
    photos: [],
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
    title: "«Мы вместе»",
    year: "2025",
    summary: "Волонтёрские дела: школа, город, регион.",
    photos: [],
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
    kind: "contest",
    title: "«Синтез будущего»",
    year: "2025",
    result: "Победитель",
    summary: "Победитель олимпиады «Синтез будущего».",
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
    title: "Большие вызовы",
    year: "2025–2026",
    result: "Призёр",
    summary:
      "Проект компании «Аксалит Софт»: роботизированный комплекс сортировки текстиля и его перенос в другие отрасли. Финал в Сириусе.",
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
    title: "Научная Вселенная",
    year: "",
    result: "Топ-180",
    summary: "Всероссийский научно-просветительский конкурс «Научная Вселенная».",
    photos: [
      {
        src: publicUrl("/media/science-universe.jpg"),
        alt: "Сертификат топ-180 конкурса «Научная Вселенная»",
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
    slug: "my-country",
    kind: "contest",
    title: "Моя страна — моя Россия",
    year: "2026",
    result: "Победитель",
    summary:
      "Победа с проектом мастер-классов по жидкому азоту для школьников 10–14 лет.",
    photos: [],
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
    title: "Алабуга",
    year: "2026",
    summary: "Сертификаты по физике, химии и БПЛА.",
    photos: [],
  },
];

export function getProject(slug: string) {
  return projects.find((item) => item.slug === slug);
}

export function getAchievement(slug: string) {
  return achievements.find((item) => item.slug === slug);
}
