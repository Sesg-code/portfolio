"use strict";

// Smena previews are screenshots of the localised prototype.
function asset(file) {
  const localPreview = document.documentElement.lang === "en" && file.startsWith("smena-");
  return (localPreview ? "smena/" : "assets/") + file;
}

const drive = {
  archive: "https://drive.google.com/drive/folders/1GD7richAuVzquZEyoKCftZpjn0hucLtD",
  piermont: "https://drive.google.com/drive/folders/1JPRvVuV0tZ7Y-0Tm8hJKCE-KzDk681cR",
  quarters: "https://drive.google.com/drive/folders/14Mmk68gjmIv_rKiJSDbaXtwifzkUnjTv",
  uncovered: "https://drive.google.com/drive/folders/1UVioJlYtgHmXjTcjFcrV5Nk6jdJIOAsi",
  banners: "https://drive.google.com/drive/folders/1yxUJ4zopBJJn9NZVqRQVPq3YZWJylfTu",
  plans: "https://drive.google.com/drive/folders/1m6F9QmaT6fv-OzVgDILQnTlmzCjepYFr",
  editorial: "https://drive.google.com/drive/folders/1KfHLdiZ7hUtb2SbYm8jNWS2oXA5aFLUu",
  social: "https://drive.google.com/drive/folders/1ThYZNukZW0AZG7SFNTZOfN4LvDTt3s_T",
  presentations: "https://drive.google.com/file/d/1-rJeHsimYKq2jqjbaaveE7kh1vyrmZpr/view?usp=drivesdk",
  commerce: "https://drive.google.com/file/d/1PS9D9flzxfQ4TiqVQx1voV3jumfzoF3D/view?usp=drivesdk",
  deck: "https://drive.google.com/file/d/1_tan_sy0XNmAxqtqLvBGDpUf9Jay_pat/view?usp=drivesdk",
  ufa: "https://drive.google.com/file/d/1cGiSSdA1Kkt5AIT0A5OdvMnjRAcRf-fs/view?usp=drivesdk",
  wipe: "https://drive.google.com/file/d/1dJKMsgDzSYFRI9nBd-xv2YtQ8QwTttSV/view?usp=drivesdk",
  posts: "https://drive.google.com/drive/folders/1oISeFQpZb22yWyqfYnKO_35WwFjpxIob",
};
const mail = "enikeev.alfred77@mail.ru";
const telegram = "https://t.me/iashka228";
const profiles = {
  nissan: [drive.uncovered, "Кадры на Google Диске"],
  healthform: [drive.deck, "Презентация на Google Диске"],
  wipe: ["https://vk.ru/wipe.esports", "WIPE во ВКонтакте"],
  wipeInstagram: ["https://www.instagram.com/wipe.inst/", "WIPE в Instagram"],
  profburo: ["https://vk.com/pb_ip", "Профбюро во ВКонтакте"],
  aurora: ["https://наш.дом.рф/сервисы/каталог-новостроек/объект/62296", "Карточка дома на наш.дом.рф"],
};

const projects = [
  {
    id: "piermont",
    year: 2025,
    title: "Пьермонт",
    category: "graphics",
    type: "Командный проект",
    short: "Наружная реклама",
    summary: "Как сделать предложение читаемым на билборде и фасаде.",
    image: "piermont.webp",
    spreads: [["piermont-street.webp", "«Пьермонт» · размещение в городе"]],
    alt: "Ключевой визуал «Пьермонта» на макете билборда",
    notes: [
      ["Задача", "Показать условия рассрочки так, чтобы их было легко прочитать в городской среде."],
      ["Мой вклад", "Сделал ключевой визуал и адаптировал его для билбордов и брандмауэра в команде Marten."],
      ["Решение", "Вывел предложение и сумму в крупную типографику, подстроил композицию под разные форматы."],
      ["Что вышло", "Кампания вышла на билбордах и фасаде. Ниже — фотография размещения."],
    ],
    href: drive.piermont,
  },
  {
    id: "landing",
    year: 2026,
    title: "Смена 01",
    category: "interface",
    type: "Интерактивный концепт",
    short: "Лендинг и 3D",
    image: "smena-day.jpg",
    alt: "Смена 01 · лендинг настольной лампы с дневным и вечерним светом",
    href: "smena/index.html",
  },
  {
    id: "quarters",
    year: 2025,
    title: "Тихие кварталы",
    category: "interface",
    type: "UX/UI-концепт",
    short: "Дизайн-система и UX-тест",
    summary: "Концепт приложения для покупателей новостройки.",
    notes: [
      ["Задача", "Упростить поиск информации о стройке, выбор квартиры и запись на просмотр с телефона."],
      ["Мой вклад", "Спроектировал пользовательский сценарий и три ключевых экрана."],
      ["Решение", "Статус стройки на главной, параметры для сравнения в списке и запись рядом с планировкой."],
      ["Результат", "Три экрана концепта — главная, подбор квартир и карточка с планировкой и записью на просмотр."],
    ],
    href: drive.quarters,
  },
  {
    id: "packaging",
    year: 2026,
    title: "Виток",
    category: "graphics",
    type: "Авторский концепт",
    short: "Этикетка и упаковка",
    image: "vitok.png",
    alt: "Виток · флакон мыла для рук и коробка с графикой из овалов",
    href: "packaging/index.html",
  },
  {
    id: "uncovered",
    year: 2026,
    title: "Nissan 350Z",
    category: "motion",
    type: "Личный веб-концепт",
    short: "Интерактивная 3D‑сцена",
    summary: "По клику полотно спадает, загораются фары и машину можно поворачивать.",
    image: "350z.jpg",
    alt: "Зелёный Nissan 350Z в тёмном гараже",
    notes: [
      ["Задача", "Передать ощущение премьеры автомобиля через короткую интерактивную сцену."],
      ["Мой вклад", "Доработал фары и материалы исходной модели в Blender. Сделал полотно, свет и леттеринг для веб-сцены."],
      ["Решение", "Сначала зритель открывает машину, а затем сам изучает её с разных ракурсов."],
      ["Что вышло", "Живое демо. Автор исходной 3D-модели и лицензия указаны на странице проекта."],
    ],
    href: drive.uncovered,
    demo: "350z/index.html",
    profiles: ["nissan"],
    link: "Запустить 3D-демо",
  },
  {
    id: "trest",
    year: 2026,
    title: "Первый Трест",
    category: "graphics",
    type: "Командный проект",
    short: "РСЯ, планировки и соцсети",
    summary: "В команде дизайнеров застройщика делал креативы для Рекламной сети Яндекса (РСЯ), отрисовывал планировки квартир и оформлял посты для соцсетей.",
    image: "ostrov-wide.webp",
    alt: "Горизонтальный баннер ЖК «Первый Остров» с оранжевой дугой вокруг домов",
  },
  {
    id: "identity",
    year: 2022,
    title: "Профбюро Института права",
    category: "graphics",
    type: "Айдентика и печатная графика",
    cardTitle: "Профбюро",
    short: "Айдентика и печать",
    image: "profburo.webp",
    alt: "Знак Профбюро с Фемидой и весами",
    summary: "Возглавлял информационную комиссию профбюро и руководил командой дизайнеров. Разработал знак и общий стиль для афиш, постов и мерча.",
    mainProfile: "profburo",
    spreads: [
      ["profburo-casting.webp", "Афиша кастинга актёров"],
      ["profburo-brand-you.webp", "Афиша Brand You"],
      ["profburo-feedback.webp", "Публикация о сборе обратной связи"],
      ["profburo-tote.webp", "Шопер профбюро"],
    ],
  },
  {
    id: "logos",
    title: "Логотипы",
    collection: "Фриланс 2023–2024",
    category: "graphics",
    type: "Три концепта логотипов",
    alt: "Концепты знаков для студии печати, цветочной мастерской и студии звукозаписи",
  },
  {
    id: "editorial",
    year: 2025,
    title: "Аврора",
    category: "graphics",
    type: "Печатный буклет · Marten",
    short: "Печатный буклет",
    image: "aurora.webp",
    alt: "Разворот буклета «Аврора» с архитектурной фотографией",
    summary: "Буклет для «Авроры» — клубного дома бизнес-класса на 96 квартир в Ноябрьске. Застройщик — СЗ «РК-Содружество».",
    profiles: ["aurora"],
    spreads: [
      ["aurora-cover.webp", "Обложка буклета «Аврора»"],
      ["aurora-grounds.webp", "Благоустройство двора · ИИ-мокап"],
      ["aurora-interiors.webp", "Входные группы и интерьеры · ИИ-мокап"],
    ],
    notes: [
      ["Задача", "Показать будущему жителю дом с улицы, со двора и изнутри."],
      ["Мой вклад", "В команде Marten оформил обложку и сверстал развороты."],
      ["Вёрстка", "Крупные изображения показывают архитектуру в целом, а небольшие кадры рядом помогают рассмотреть детали. Для текста и подписей использовал единую сетку."],
      ["Содержание", "Архитектура дома, благоустройство двора, входные группы и коридоры."],
    ],
    href: drive.editorial,
  },
  {
    id: "social",
    year: 2026,
    title: "ДАРК",
    category: "graphics",
    type: "Визуал для соцсетей",
    image: "dark.webp",
    alt: "Обложка карусели игрового лаунджа «ДАРК»",
    summary: "Графика для соцсетей игрового лаунджа.",
    notes: [
      ["Задача", "Сделать публикации игрового лаунджа узнаваемыми в ленте."],
      ["Материалы", "Карусель из вертикальных слайдов, собранная в Figma."],
    ],
    href: drive.social,
  },
  {
    id: "presentations",
    year: 2025,
    title: "Гагарин Иммерсив",
    category: "graphics",
    type: "Корпоративная презентация",
    image: "gagarin.webp",
    alt: "Титульный слайд презентации «Гагарин Иммерсив»",
    summary: "Презентация команды, работающей с VR и AR.",
    notes: [["Что посмотреть", "Композицию слайдов, типографику и подачу визуальных материалов."]],
    href: drive.presentations,
    link: "Слайды на Google Диске",
  },
  {
    id: "commerce",
    year: 2026,
    title: "HealthForm",
    category: "motion",
    type: "Карточка для Ozon · 3D и моушн",
    short: "Видеообложка для Ozon",
    image: "healthform.webp",
    video: "healthform.mp4",
    profiles: ["healthform"],
    spreads: [["healthform-process.webp", "Этапы работы над карточкой и 3D-моделью"]],
    alt: "Видеообложка HealthForm с банкой магния и капсулами",
    summary: "Видеообложка товара с 3D-композицией для маркетплейса.",
    notes: [
      ["Задача", "Выделить товар среди других карточек в выдаче и сохранить читаемость обложки на телефоне."],
      ["Мой вклад", "Смоделировал банку и анимировал капсулы в Blender. Сделал рендер в Cycles и сверстал карточки в Figma."],
      ["Готовые материалы", "Обложка, два слайда с инфографикой и восьмисекундный ролик."],
    ],
    href: drive.commerce,
    link: "Видео на Google Диске",
  },
  {
    id: "ufa",
    year: 2022,
    title: "Прогулка по Уфе",
    category: "motion",
    type: "Моушн-концепт",
    image: "ufa.webp",
    video: "ufa-motion.mp4",
    alt: "Финальный кадр анимации «Прогулка по Уфе»",
    summary: "Анимированная афиша о городе.",
    notes: [["Формат", "Десятисекундная заставка в формате 16:9. В проекте можно посмотреть анимацию и финальный кадр."]],
    href: drive.ufa,
    link: "Ролик на Google Диске",
  },
  {
    id: "wipe",
    year: 2023,
    title: "WIPE",
    category: "motion",
    type: "Командный проект · Дизайнер",
    short: "Графика и видеомонтаж",
    image: "wipe-cover.webp",
    video: "wipe.mp4",
    alt: "Логотип WIPE на финальном кадре видеоотчёта",
    summary: "Графика для соцсетей и видеоотчёт о мероприятии киберспортивного стартапа WIPE на площадке Winstrike.",
    profiles: ["wipe", "wipeInstagram"],
    notes: [
      ["Мой вклад", "Адаптировал фирменную графику для публикаций в соцсетях и монтировал видео."],
      ["Видеоотчёт для инвесторов", "За 51 секунду показал площадку, игровые моменты и реакции участников."],
    ],
    href: drive.wipe,
  },
];

const projectById = new Map(projects.map(project => [project.id, project]));
const quartersChapters = [
  { id: "quarters", title: "Экраны", href: projectById.get("quarters").href, year: 2025 },
  { id: "design-system", title: "Дизайн-система", href: "quarters/index.html", year: 2026 },
  { id: "ux-test", title: "UX-тест", href: "quarters/study.html", year: 2026 },
];

const taskGroups = [
  { title: "Кампании и бренд", rows: [
    ["packaging", "Создать этикетку и упаковку товара", "Виток · флакон, этикетка и развёртка коробки"],
    ["piermont", "Собрать визуал кампании и адаптировать форматы", "Пьермонт · билборды и фасад"],
    ["trest", "Подготовить креативы для РСЯ и адаптировать баннеры", "Первый Трест · реклама, планировки и соцсети"],
    ["identity", "Обновить айдентику и применить её на носителях", "Профбюро Института права"],
    ["logos", "Разработать логотип для разных форматов", "Три концепта · знак и две компоновки"],
    ["social", "Собрать серию материалов для соцсетей", "ДАРК · карусель"],
  ] },
  { title: "Интерфейсы и прототипы", rows: [
    ["landing", "Лендинг и передача в разработку", "Смена 01 · демо, адаптивы и спецификация"],
    ["quarters", "Спроектировать пользовательский сценарий", "Тихие кварталы · три экрана"],
    ["design-system", "Собрать дизайн-систему", "Тихие кварталы · компоненты и состояния в трёх сценариях"],
    ["ux-test", "Подготовить UX-тест и вариант улучшения", "Тихие кварталы · две версии выбора квартир и протокол теста"],
    ["uncovered", "Сделать интерактивную веб-презентацию", "Nissan 350Z · живое демо"],
  ] },
  { title: "Контент, моушн и материалы для продаж", rows: [
    ["commerce", "Сделать видеообложку товара", "HealthForm · карточка для Ozon"],
    ["ufa", "Анимировать афишу", "Прогулка по Уфе · моушн-концепт"],
    ["wipe", "Смонтировать видеоотчёт о мероприятии", "WIPE · ролик для инвесторов"],
    ["presentations", "Собрать презентацию компании или продукта", "Гагарин Иммерсив · VR и AR"],
    ["editorial", "Сверстать буклет или каталог", "Аврора · печатный буклет"],
  ] },
];

const categories = [
  { id: "all", title: "Все" },
  { id: "graphics", title: "Графика" },
  { id: "interface", title: "Интерфейсы" },
  { id: "motion", title: "3D и моушн" },
];

const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const projectYear = ({ year, collection }) => collection
  ? `<span class="project-period">${collection}</span>`
  : `<time class="project-year" datetime="${year}">${year}</time>`;
const actionLink = (href, label) => `<a class="action-link" href="${href}" target="_blank" rel="noopener">${label} ${icon("arrow")}</a>`;
const backButton = (id, label) => `<button type="button" class="back-link" data-open="${id}">${icon("back")} ${label}</button>`;

const screens = [
  ["home", "Главный экран со статусом строительства"],
  ["search", "Подбор квартир"],
  ["apartment", "Планировка и запись на просмотр"],
];

// The symbols use a 100 × 100 grid. Lettering is drawn in paths to keep
// spacing identical in the portfolio, standalone SVGs and the gallery.
const brands = [
  {
    name: "Пласт", field: "Студия печати",
    idea: "Три изогнутых листа бумаги образуют знак. На корешке каталога он помещается без надписи.",
    base: "#293CEA", ink: "#F5F5FF", tint: "#D4DDFF", accent: "#293CEA",
    mark: [0, 27, 54].map(y =>
      `<path transform="translate(0 ${y})" d="M2 25C24 -2 65 28 98 0V20C69 49 27 18 2 46Z"/>`
    ).join(""),
    width: 234, height: 50,
    word: `<path d="M0 1H43V49H30V12H13V49H0Z
      M46 38C51 38 53 36 54 28L57 1H95V49H82V12H68L66 31C65 44 59 50 46 49Z"/>
      <path fill-rule="evenodd" d="M97 49L114 1H131L148 49H134L131.5 41H113L110.5 49ZM116.5 30H128L122.25 12Z"/>
      <path d="M193 30C191 42 183 50 170 50C155 50 146 40 146 25S156 0 170 0C183 0 191 8 193 20H180C179 14 175 11 170 11C163 11 159 17 159 25S163 39 170 39C175 39 179 36 180 30Z"
        transform="translate(6 0) scale(.96 1)"/>
      <path d="M193 1H234V12H220V49H207V12H193Z"/>`,
  },
  {
    name: "mori", field: "Цветочная мастерская",
    idea: "На ленте букета цветок соседствует с названием, а на круглой наклейке остаётся один.",
    base: "#FFB698", ink: "#50152C", tint: "#FFF1DD",
    mark: `<g transform="rotate(12 55 31)">
      ${Array.from({ length: 8 }, (_, i) =>
        `<ellipse cx="55" cy="12.5" rx="9.3" ry="12.1" transform="rotate(${i * 45} 55 31)"/>`
      ).join("")}
      </g>
      <path d="M54 39C57 60 49 82 35 98L29 98C43 81 53 60 51 39Z
        M43 83C8 89 2 55 2 48C29 47 43 62 43 83Z
        M40 91C52 65 72 61 98 66C92 83 66 103 40 91Z"/>`,
    width: 188, height: 68,
    word: `<path d="M0 67V65Q6 65 6 59V31Q6 26 0 26V24L18 20V29Q25 20 34 20Q44 20 46 30Q53 20 63 20Q76 20 76 36V59Q76 65 82 65V67H58V65Q64 65 64 59V36Q64 26 57 26Q51 26 46 33V59Q46 65 52 65V67H28V65Q34 65 34 59V36Q34 26 27 26Q22 26 18 33V59Q18 65 24 65V67Z"/>
      <path fill-rule="evenodd" d="M103 20C132 20 132 68 103 68C74 68 74 20 103 20ZM101 22.5C87 22.5 91 65.5 105 65.5C119 65.5 115 22.5 101 22.5Z"/>
      <path d="M124 67V65Q130 65 130 59V31Q130 26 124 26V24L142 20V32Q146 20 154 20C164 20 163 34 155 34C149 34 151 29 148 29Q145 29 142 37V59Q142 65 150 65V67Z"/>
      <path d="M164 67V65Q170 65 170 59V31Q170 26 164 26V24L182 20V59Q182 65 188 65V67Z"/>
      <circle cx="176" cy="7" r="7"/>`,
  },
  {
    name: "Такт", field: "Студия звукозаписи",
    idea: "Пять полос повторяют форму звуковой волны. И знак, и буквы наклонены на 14°.",
    base: "#D0FA48", ink: "#151918", tint: "#F4F5ED",
    mark: `<g transform="translate(24 0) skewX(-14)">
      <path d="M0 38H13V68H0Z M16 17H29V83H16Z M32 0H45V100H32Z M48 24H61V76H48Z M64 9H77V65H64Z"/>
      </g>`,
    width: 206, height: 50,
    word: `<g transform="translate(12.5 0) skewX(-14)">
      <path d="M0 0H46V12H30V50H16V12H0Z"/>
      <path transform="translate(3 0)" fill-rule="evenodd" d="M34 50L50 0H73L88 50H73L71 41H51L48 50ZM54 30H68L63 12H60Z"/>
      <path transform="translate(6 0)" d="M89 0H103V19H111L122 0H138L123 25L138 50H121L111 31H103V50H89ZM141 0H187V12H171V50H157V12H141Z"/>
      </g>`,
  },
];

const logoCover = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 346">
  ${brands.map(({base, ink, mark}, i) => `<g transform="translate(${i * 200} 0)">
    <rect width="200" height="346" fill="${base}"/>
    <g transform="translate(43 116) scale(1.14)" fill="${ink}">${mark}</g>
  </g>`).join("")}</svg>`;
const logoCoverURL = "data:image/svg+xml," + encodeURIComponent(logoCover);

function logoArt(brand, layout, color) {
  const { mark, word, width, height, name } = brand;
  const vertical = layout === "vertical";
  const sign = layout === "sign";
  const size = vertical ? 192 : 245;
  const scale = size / width;
  const box = sign ? "100 100" : vertical ? `220 ${134 + height * scale}` : "370 100";
  const x = vertical ? (220 - size) / 2 : 125;
  const y = vertical ? 134 : (100 - height * scale) / 2;
  const style = vertical ? "translate(53 0) scale(1.14)" : "translate(0 0)";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box}" style="fill:${color};stroke:none" role="img" aria-label="${name}">
    <g transform="${style}">${mark}</g>
    ${sign ? "" : `<g transform="translate(${x} ${y}) scale(${scale})">${word}</g>`}
  </svg>`;
}

function logoSheet(brand, i) {
  const { name, field, idea, base, ink, tint } = brand;
  const samples = [
    ["vertical", "Вертикальная версия", base, ink],
    ["horizontal", "Горизонтальная версия", tint, brand.accent || ink],
    ["sign", "Знак", ink, base],
  ];
  return `<article class="logo-sheet" tabindex="0" role="tabpanel" id="sheet-${i}" aria-labelledby="brand-${i}" ${i ? "hidden" : ""}>
    <div class="logo-board">
      ${samples.map(([layout, label, bg, fg]) => `<figure class="specimen ${layout}" style="background:${bg};color:${fg}">
        ${logoArt(brand, layout, fg)}
        <figcaption>${label}</figcaption>
      </figure>`).join("")}
    </div>
    <footer class="logo-caption">
      <div><h2>${field} «${name}»</h2><p>${idea}</p></div>
      <span class="logo-index">0${i + 1} / 0${brands.length}</span>
    </footer>
  </article>`;
}

function logosPage(project) {
  return `<div class="logo-book">
    <header class="logo-tools">
      ${backButton("works", "К работам")}
      <div class="logo-tabs" role="tablist" aria-label="Логотипы">
        ${brands.map((brand, i) => `<button type="button" role="tab" id="brand-${i}" data-tab="${i}" aria-controls="sheet-${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">
          <span style="background:${brand.base}" aria-hidden="true">${logoArt(brand,"sign",brand.ink)}</span>${brand.name}
        </button>`).join("")}
      </div>
    </header>
    ${brands.map(logoSheet).join("")}
    <p class="collection-note">Серия «${projectYear(project)}» · ${project.type.toLowerCase()}</p>
  </div>`;
}

function selectTab(panel, index, focus = true) {
  const tabs = panel.querySelectorAll('[role="tab"]');
  tabs.forEach((tab, i) => {
    const active = i === index;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  });
  if (panel.dataset.window === "quarters") {
    const chapter = quartersChapters[index];
    panel.dataset.chapter = chapter.id;
    const expand = panel.querySelector(".landing-expand");
    expand.href = chapter.href;
    expand.querySelector("span").textContent = chapter.id === "quarters" ? "На Google Диске" : "В новой вкладке";
    const frame = panel.querySelector('[role="tabpanel"]:not([hidden]) iframe');
    if (frame && !frame.hasAttribute("src")) frame.src = chapter.href;
    if (focus) setRoute(chapter.id, "push");
  }
  if (focus) tabs[index].focus({ preventScroll: true });
}

function cover(project, detailed = false) {
  if (project.id === "logos") return `<img src="${logoCoverURL}" alt="">`;
  if (detailed && project.video) {
    return `<video controls playsinline preload="none" poster="${asset(project.image)}" aria-label="${project.title} · ${project.short || project.type}" src="assets/${project.video}"></video>`;
  }
  if (project.id === "quarters") {
    return screens.slice(0, detailed ? 3 : 2).map(([name, description]) =>
      `<img src="assets/quarters-${name}.webp" alt="${detailed ? description : ""}">`
    ).join("");
  }
  return `<img src="${asset(project.image)}" alt="${detailed ? project.alt : ""}">`;
}

function thumbnail(project) {
  return `<span class="project-cover ${project.id}">${cover(project)}</span>`;
}

function projectCard(project) {
  const quarters = project.id === "quarters";
  return `<button type="button" class="project-card" data-open="${quarters ? "design-system" : project.id}" data-category="${project.category}">
      ${thumbnail(project)}
      <span class="card-text"><span class="card-title">${project.cardTitle || project.title}</span>${quarters ? '<span class="project-year">2025–26</span>' : project.collection ? "" : projectYear(project)}
      <span class="project-tag">${project.collection ? projectYear(project) : project.short || project.type}</span></span>
    </button>`;
}

function worksPage() {
  const filters = categories.map(({ id, title }) =>
    `<button type="button" data-filter="${id}" aria-pressed="${id === "all"}">${title}</button>`
  ).join("");
  return `<section class="file-main">
      <header class="file-head">
        <div class="filter-list" role="group" aria-label="Фильтр работ">${filters}</div>
        <span id="project-count" role="status">${projectCount(projects.length)}</span>
      </header>
      <div class="project-grid">${projects.map(projectCard).join("")}</div>
      <div class="files-footer"><a href="${drive.archive}" target="_blank" rel="noopener">Архив работ на Google Диске ↗</a></div>
    </section>`;
}

const trestSeries = [
  {
    id: "ads", href: drive.banners, tab: "Реклама", title: "«Лёгкий старт» для ЖК «Первый Остров»",
    text: "Сохранил оранжевую дугу вокруг домов. В широком баннере поставил текст слева от здания. В вертикальном перенёс предложение вниз, а логотип — наверх.",
    items: [
      ["ostrov-wide", "16:9", "«Первый Остров» · горизонтальный баннер", 1080, 607],
      ["ostrov-square", "1:1", "«Первый Остров» · квадратный баннер", 600, 600],
      ["ostrov-tall", "9:16", "«Первый Остров» · вертикальный баннер", 607, 1080],
    ],
  },
  {
    id: "plans", href: drive.plans, tab: "Планировки", title: "От чертежа до карточки квартиры",
    text: "По чертежам отрисовал векторные планы для буклетов и постов. В карточках для агентов поставил параметры справа от узких планировок и под широкой. Так на телефоне остаётся больше места для схемы.",
    items: [
      ["trest-plan-14", "14Ж · 52,30 м²", "Квартира 14Ж · 52,30 м² · 4 этаж", 1080, 1920],
      ["trest-plan-50", "50Г · 52,01 м²", "Квартира 50Г · 52,01 м² · 10 этаж", 1080, 1920],
      ["trest-plan-27", "27Б · 46,10 м²", "Квартира 27Б · 46,10 м² · 5 этаж", 1080, 1920],
    ],
  },
  {
    id: "posts", href: drive.posts, tab: "Соцсети", title: "Три повода для публикации",
    text: "Для анонса старта продаж в ЖК «8 Небо» использовал образ качелей над облаками. Для подборки квартир выбрал фото фасада. На обложку дневника строительства вынес название рубрики и месяц выпуска.",
    items: [
      ["trest-eight-nebo", "8 Небо", "«8 Небо» · старт продаж новой очереди", 1800, 900],
      ["trest-lesnoe", "Лесное ожерелье", "«Лесное ожерелье» · три необычные квартиры", 1080, 1080],
      ["trest-diary", "Дневник строительства", "Дневник строительства · апрель", 1080, 1080],
    ],
  },
];

const photos = projects.flatMap(({ id, title, year, collection, alt, image }) => {
  const photo = (src, caption) => ({ id, src, caption: `${caption} · ${collection || year}` });
  if (id === "trest") return trestSeries.flatMap((series, tab) => series.items.map(([file, , caption]) =>
    ({ ...photo(`assets/${file}.webp`, `${title} · ${caption}`), tab })));
  if (id === "quarters") return screens.map(([name, description]) =>
    photo(`assets/quarters-${name}.webp`, `${title} · ${description}`));
  return [photo(id === "logos" ? logoCoverURL : asset(image), alt)];
});

function galleryPage() {
  return `<figure class="gallery">
    <button type="button" class="gallery-image" data-open="${photos[0].id}" style="--photo: url('${photos[0].src}')" aria-label="Открыть проект «${projects[0].title}»"><img src="${photos[0].src}" alt="${photos[0].caption}" draggable="false"></button>
    <figcaption class="gallery-footer">
      <button type="button" class="gallery-step" data-action="prev" aria-label="Предыдущий кадр">${icon("next")}</button>
      <div aria-live="polite">
        <span class="gallery-caption">${photos[0].caption}</span>
        <span class="gallery-counter">1 / ${photos.length}</span>
      </div>
      <button type="button" class="gallery-step" data-action="next" aria-label="Следующий кадр">${icon("next")}</button>
    </figcaption>
  </figure>`;
}

function changePhoto(panel, step) {
  showPhoto(panel, (Number(panel.dataset.slide || 0) + step + photos.length) % photos.length);
}

function showPhoto(panel, index) {
  const { src, caption, id, tab } = photos[index];
  panel.dataset.slide = index;
  const target = panel.querySelector(".gallery-image");
  target.dataset.open = id;
  if (tab === undefined) delete target.dataset.trestTab;
  else target.dataset.trestTab = tab;
  target.style.setProperty("--photo", `url("${src}")`);
  target.setAttribute("aria-label", `Открыть проект «${views.get(id).title}»`);
  const image = panel.querySelector(".gallery-image img");
  image.src = src;
  image.alt = caption;
  panel.querySelector(".gallery-caption").textContent = caption;
  panel.querySelector(".gallery-counter").textContent = `${index + 1} / ${photos.length}`;
}

function enableGallerySwipe(panel) {
  const target = panel.querySelector(".gallery-image");
  let startX, swiped;
  // Keep a fast horizontal swipe from swallowing the next tap. Allow pinch zoom.
  target.addEventListener("touchmove", (event) => {
    if (event.cancelable && event.touches.length === 1 && Math.abs(event.touches[0].clientX - startX) > 6) {
      event.preventDefault();
    }
  }, { passive: false });
  target.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    startX = event.clientX;
    swiped = false;
    target.setPointerCapture(event.pointerId);
  });
  target.addEventListener("pointerup", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    const dx = event.clientX - startX;
    swiped = Math.abs(dx) > 40;
    if (swiped) changePhoto(panel, dx > 0 ? -1 : 1);
  });
  target.addEventListener("click", (event) => {
    if (swiped && event.detail) event.stopPropagation();
  });
}

function taskRow(id, title, caption) {
  const chapter = quartersChapters.find(item => item.id === id);
  const project = projectById.get(chapter ? "quarters" : id);
  return `<button type="button" class="task-row" data-open="${id}">
    ${thumbnail(project)}
    <span><span class="task-title">${title}</span>
    <span class="task-caption">${caption} · ${projectYear(chapter || project)}</span></span>${icon("arrow")}
  </button>`;
}

function tasksPage() {
  const groups = taskGroups.map(({ title, rows }) =>
    `<section class="task-group"><h3>${title}</h3><div class="task-list">${rows.map(([id, name, proof]) => taskRow(id, name, proof)).join("")}</div></section>`
  ).join("");
  return `<div class="detail">
    <header class="detail-heading"><h2>Какие задачи решаю</h2></header>
    ${groups}
  </div>`;
}

function identityGuide(project) {
  const [vk] = profiles.profburo;
  return `<section class="pb-guide" aria-label="Айдентика профбюро">
    <div class="pb-board">
      <figure class="pb-sign identity">${cover(project, true)}</figure>
      <div class="pb-swatch pb-lilac"><span>Университет</span><strong>#BEBFFE</strong></div>
      <div class="pb-swatch pb-cobalt"><span>Институт права</span><strong>#3334E8</strong></div>
      <div class="pb-type">
        <p>Montserrat</p>
        <div><b>Аа</b>Bold 700</div>
        <div><span>Аа</span>Regular 400</div>
      </div>
    </div>
    <h3 class="identity-heading">Два цвета, одно профбюро</h3>
    <p>Фиолетовый — исторический цвет университета, синий — Института права. Чтобы сохранить знакомые студентам цвета и придать афишам более молодёжный вид, я соединил лавандовый оттенок фиолетового с насыщенным синим. Так появился градиент — популярный в ${project.year} году приём.</p>
    <p>В центре знака — Фемида с весами. Для заголовков выбрал Montserrat Bold, для подписей и основного текста — Montserrat Regular.</p>
    <div class="pb-print">
      <figure class="pb-desk" aria-label="Две стороны закладки для книг">
        <div class="bookmark bookmark-front">
          <svg class="pb-emblem" aria-hidden="true"><use href="#pb-emblem"/></svg>
          <strong>Ребята<br>из ИП<br>ведут!</strong>
          <svg aria-hidden="true"><use href="#pb-pages"/></svg>
        </div>
        <div class="bookmark bookmark-back">
          <svg aria-hidden="true"><use href="#pb-pages"/></svg>
          <b>Институт<br>права</b>
          <span>Афиши и новости<br>профбюро<br>во ВКонтакте</span>
          <a href="${vk}" target="_blank" rel="noopener" aria-label="Профбюро Института права во ВКонтакте">
            <svg aria-hidden="true"><use href="#pb-qr"/></svg>
            ${vk.replace("https://", "")}
          </a>
        </div>
        <button type="button" class="pb-enlarge" data-action="bookmark" aria-label="Рассмотреть обе стороны закладки" aria-haspopup="dialog">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5M7.5 10.5h6M10.5 7.5v6"/></svg>
        </button>
      </figure>
      <dialog class="pb-preview" aria-label="Закладка профбюро, лицевая и оборотная стороны">
        <form method="dialog"><button type="submit" autofocus>Закрыть</button></form>
        <div class="pb-desk"></div>
      </dialog>
      <div class="pb-print-copy">
        <h3 class="identity-heading">Закладка для книг</h3>
        <p>На лицевой стороне — слоган с шопера. На обороте — QR-код, по которому можно сразу открыть афиши и новости профбюро.</p>
        <small>50 × 160 мм · Двусторонняя печать</small>
      </div>
    </div>
  </section>`;
}

function landingPage(project) {
  const sections = ["Лендинг", "О проекте", "Разработка"];
  return `<article class="landing-case">
    <header class="landing-tools">
      ${backButton("works", "К работам")}
      <div class="filter-list" role="tablist" aria-label="Смена 01">
        ${sections.map((label, i) => `<button type="button" role="tab" data-tab="${i}" id="landing-tab-${i}" aria-controls="landing-pane-${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">${label}</button>`).join("")}
      </div>
      <a class="landing-expand" target="_blank" rel="noopener" href="${project.href}">В новой вкладке ${icon("arrow")}</a>
    </header>
    <section class="landing-live" id="landing-pane-0" role="tabpanel" aria-labelledby="landing-tab-0">
      <iframe title="Смена 01 — интерактивный лендинг настольной лампы" src="${project.href}"></iframe>
    </section>
    <section class="landing-pane" tabindex="0" role="tabpanel" id="landing-pane-1" aria-labelledby="landing-tab-1" hidden>
      <div class="detail">
        <header class="detail-heading">
          <p class="eyebrow">${project.type} · ${projectYear(project)}</p>
          <h2>Одна лампа для работы и чтения</h2>
          <p>Покупатель выбирает лампу для стола под полкой. До предзаказа ему важно понять, хватит ли места и как будет выглядеть свет вечером.</p>
        </header>
        <figure class="case-cover landing"><img src="assets/smena-eve.jpg" alt="Вечерний режим с тёплым светом на столе" width="1440" height="900" loading="lazy"></figure>
        <dl class="case-notes">
          <div><dt>Свет в интерьере</dt><dd>В Blender собрана одна сцена с четырьмя вариантами освещения. При смене режима положение лампы остаётся прежним, поэтому разницу видно сразу.</dd></div>
          <div><dt>Проверка размеров</dt><dd>На схеме подписаны высота лампы, ширина плафона и диаметр основания. Полка на высоте 40 см сразу исключает лампу высотой 42 см.</dd></div>
          <div><dt>На телефоне</dt><dd>Лампа по центру. Режим света и яркость можно менять большим пальцем прямо над кнопкой предзаказа.</dd></div>
          <div><dt>Границы прототипа</dt><dd>«Луч» — вымышленный бренд. Цена и доставка условные. Форма проверяет адрес почты локально и ничего не отправляет.</dd></div>
        </dl>
        <div class="landing-phones">
          <img src="assets/smena-phone.jpg" alt="Дневной режим на телефоне" width="390" height="844" loading="lazy">
          <img src="assets/smena-night.jpg" alt="Вечерний режим на телефоне" width="390" height="844" loading="lazy">
        </div>
      </div>
    </section>
    <section class="landing-pane" tabindex="0" role="tabpanel" id="landing-pane-2" aria-labelledby="landing-tab-2" hidden>
      <div class="detail">
        <header class="detail-heading">
          <p class="eyebrow">Смена 01 · ${projectYear(project)}</p>
          <h2>Передача в разработку</h2>
          <p>Экраны, состояния и правила поведения интерфейса. В спецификации также указаны параметры анимации, цвета и отступы.</p>
        </header>
        <a class="action-link" href="smena/HANDOFF.md" download="Smena-01.md">${icon("file")} Скачать спецификацию · MD</a>
        <dl class="case-notes">
          <div><dt>Адаптивная вёрстка</dt><dd>На экране 1440 × 900 текст слева от лампы. На 390 × 844 название переходит наверх, а цена и предзаказ остаются рядом внизу.</dd></div>
          <div><dt>День и вечер</dt><dd>Переход между 4 000 К и 2 700 К занимает 720 мс. При включённом уменьшении движения кадр меняется сразу.</dd></div>
          <div><dt>Яркость</dt><dd>По умолчанию 85%, шаг 5%. На нуле свет гаснет. При смене режима и открытии диалогов яркость сохраняется.</dd></div>
          <div><dt>Предзаказ</dt><dd>При ошибке не стирать адрес. Показать подсказку под полем и вернуть фокус в него. После исправления показать подтверждение.</dd></div>
        </dl>
        <div class="landing-phones">
          <img src="assets/smena-dimensions.jpg" alt="Диалог со схемой и размерами лампы" width="375" height="812" loading="lazy">
          <img src="assets/smena-error.jpg" alt="Состояние ошибки в форме предзаказа" width="375" height="812" loading="lazy">
        </div>
      </div>
    </section>
  </article>`;
}

function trestPage(project) {
  return `<article class="detail trest-case">
    <div class="trest-tools">
      ${backButton("works", "К работам")}
      <div class="filter-list" role="tablist" aria-label="Работы для Первого Треста">
        ${trestSeries.map(({ tab }, i) => `<button type="button" role="tab" data-tab="${i}" id="trest-tab-${i}" aria-controls="trest-pane-${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">${tab}</button>`).join("")}
      </div>
    </div>
    <header class="detail-heading"><p class="eyebrow">${project.type} · ${projectYear(project)}</p>
      <h2>ГК «${project.title}»</h2><p>${project.summary}</p>
    </header>
    ${trestSeries.map(({id, title, text, items, href}, i) => `<section id="trest-pane-${i}" role="tabpanel" aria-labelledby="trest-tab-${i}" ${i ? "hidden" : ""}>
      <div class="trest-grid trest-${id}">
        ${items.map(([file, label, caption, w, h]) => `<button type="button" data-photo="assets/${file}.webp" aria-label="Увеличить макет. ${caption}">
          <img src="assets/${file}.webp" alt="${caption}" width="${w}" height="${h}">
          <span>${label}</span>
        </button>`).join("")}
      </div>
      <h3>${title}</h3><p>${text}</p>
      <div class="case-links">${actionLink(href, "Открыть на Google Диске")}</div>
    </section>`).join("")}
  </article>`;
}

function quartersPage(project) {
  return `<article class="landing-case">
    <header class="landing-tools">
      ${backButton("works", "К работам")}
      <div class="filter-list" role="tablist" aria-label="Тихие кварталы">
        ${quartersChapters.map(({title}, i) => `<button type="button" role="tab" data-tab="${i}" id="chapter-${i}" aria-controls="quarter-pane-${i}" aria-selected="${i===0}" tabindex="${i?-1:0}">${title}</button>`).join("")}
      </div>
      <a class="landing-expand" target="_blank" rel="noopener" href="${quartersChapters[0].href}"><span>На Google Диске</span> ${icon("arrow")}</a>
    </header>
    <section role="tabpanel" class="landing-pane" tabindex="0" aria-labelledby="chapter-0" id="quarter-pane-0">
      <div class="detail">
        <header class="detail-heading"><p class="eyebrow">${project.type} · ${projectYear(project)}</p><h2>${project.title}</h2><p>${project.summary}</p></header>
        <figure class="case-cover quarters">${cover(project, true)}</figure>
        <dl class="case-notes">${project.notes.map(([label, text])=>`<div><dt>${label}</dt><dd>${text}</dd></div>`).join("")}</dl>
      </div>
    </section>
    ${quartersChapters.slice(1).map(({title}, i) => `<section class="landing-live" id="quarter-pane-${i+1}" role="tabpanel" aria-labelledby="chapter-${i+1}" hidden>
      <iframe title="Тихие кварталы · ${title}"></iframe></section>`).join("")}
  </article>`;
}

function projectPage(project) {
  if (project.id === "quarters") return quartersPage(project);
  if (project.id === "packaging") return `<article class="landing-case">
    <header class="landing-tools packaging-tools">
      ${backButton("works", "К работам")}
      <a class="landing-expand" target="_blank" rel="noopener" href="${project.href}">В новой вкладке ${icon("arrow")}</a>
    </header>
    <div class="landing-live"><iframe title="Виток · этикетка и упаковка" src="${project.href}"></iframe></div>
  </article>`;
  if (project.id === "trest") return trestPage(project);
  if (project.id === "landing") return landingPage(project);
  const primaryLink = project.mainProfile
    ? actionLink(...profiles[project.mainProfile])
    : actionLink(project.demo || project.href, project.link || "На Google Диске");
  const notes = project.notes?.map(([label, content]) => `<div><dt>${label}</dt><dd>${content}</dd></div>`).join("");
  const links = project.profiles?.map(key => actionLink(...profiles[key])).join("");
  const spreads = project.spreads?.map(([file, caption]) =>
    `<figure class="case-spread"><img src="assets/${file}" alt="${caption}" loading="lazy" width="1600" height="900"><figcaption>${caption}</figcaption></figure>`
  ).join("");
  return `<article class="detail">
    <div class="project-actions">
      ${backButton("works", "К работам")}
      ${primaryLink}
    </div>
    <header class="detail-heading"><p class="eyebrow">${project.type} · ${projectYear(project)}</p><h2>${project.title}</h2><p>${project.summary}</p></header>
    ${project.id === "identity" ? identityGuide(project) : `<figure class="case-cover ${project.id}">${cover(project, true)}</figure>`}
    ${notes ? `<dl class="case-notes">${notes}</dl>` : ""}
    ${links ? `<div class="case-links">${links}</div>` : ""}
    ${project.id === "identity" ? '<h3 class="identity-heading">Афиши, посты и мерч</h3>' : ""}
    ${spreads ? `<div class="case-spreads">${spreads}</div>` : ""}
  </article>`;
}

function resumePage() {
  const profileLink = (key) => {
    const [url, label] = profiles[key];
    return `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
  };
  const projectLink = (id, name) => {
    const project = projectById.get(id);
    return `<a href="${project.href}" target="_blank" rel="noopener">${name || project.title}</a>${name ? "" : ` (${projectYear(project)})`}`;
  };
  return `<article class="detail resume">
    <header class="resume-header">
      <svg class="print-mark" aria-hidden="true"><use href="#i-mark"/></svg>
      <div class="detail-heading">
        <p class="eyebrow">Графический дизайнер</p>
        <h2>Альфрэд Еникеев</h2>
      </div>
      <div class="resume-actions"><a class="action-link" href="Alfred-Enikeev-CV-${document.documentElement.lang.toUpperCase()}.pdf" download>${icon("file")} Сохранить в PDF</a></div>
      <div class="resume-contacts">
        <a href="mailto:${mail}">${mail}</a>
        <a href="${telegram}" target="_blank" rel="noopener">Telegram</a>
        <a href="https://sesg-code.github.io/portfolio/?lang=ru" target="_blank" rel="noopener">Портфолио</a>
        <a href="${drive.archive}" target="_blank" rel="noopener">Архив на Google Диске ${icon("arrow")}</a>
      </div>
    </header>
    <section class="resume-section">
      <h3>Обо мне</h3>
      <p>Пять лет в дизайне. С 2021 года работаю на фрилансе. В 2022 году стал председателем информационной комиссии профбюро Института права. В 2025 году работал младшим дизайнером в агентстве Marten, в 2026-м — дизайнером в ГК «Первый Трест».</p>
      <p>Занимаюсь айдентикой, рекламой и печатной графикой. Для карточек товаров использую 3D и анимацию.</p>
    </section>
    <section class="resume-section">
      <h3>ГК «Первый Трест» <span>Дизайнер · 2026</span></h3>
      <p>В команде дизайнеров работал со всеми проектами застройщика. Делал креативы для Рекламной сети Яндекса (РСЯ) и соцсетей. Адаптировал <a href="${drive.banners}" target="_blank" rel="noopener">баннеры «Первого Острова»</a> под три формата. Отрисовывал <a href="${drive.plans}" target="_blank" rel="noopener">планировки квартир</a> в векторе для буклетов и постов.</p>
    </section>
    <section class="resume-section">
      <h3>Marten <span>Младший дизайнер · апрель — июль 2025</span></h3>
      <p><strong>ГК «Третий Трест».</strong> Вместе с командой вёл дизайн всех рекламных кампаний застройщика, в том числе для «Империала», «Культуры» и экогорода «Яркий». Готовил креативы для РСЯ.</p>
      <p>Участвовал в создании брендбука квартала «Родина Парк». Для «Нового Империала» адаптировал наружную рекламу и готовил макеты к печати. Для «Эдисона» разработал рекламные баннеры.</p>
      <p><strong>Blesco.</strong> Вместе с командой работал над неймингом, логотипом и айдентикой компании, которая делает полы из терраццо.</p>
      <p><strong>HART Development.</strong> Для ${projectLink("piermont", "«Пьермонта»")} разработал ключевой визуал и адаптировал его для билбордов и фасада здания.</p>
      <p><strong>Бриг Девелопмент.</strong> Участвовал в нейминге и разработке логотипа лайф-квартала «Геос».</p>
      <p><strong>СЗ «РК-Содружество».</strong> Оформил обложку и сверстал буклет для ${projectLink("editorial", "«Авроры»")} — клубного дома бизнес-класса в Ноябрьске. Показал архитектуру, благоустройство двора и интерьеры входных групп.</p>
    </section>
    <section class="resume-section">
      <h3>WIPE <span>Дизайн и видеомонтаж · ${projectYear(projectById.get("wipe"))}</span></h3>
      <p>Адаптировал графику для соцсетей киберспортивного стартапа. Смонтировал ${projectLink("wipe", "видеоотчёт для инвесторов")} о мероприятии на площадке Winstrike.</p>
      <div class="resume-contacts">${profileLink("wipe")}${profileLink("wipeInstagram")}</div>
    </section>
    <section class="resume-section">
      <h3>Профбюро Института права <span>Айдентика · ${projectYear(projectById.get("identity"))}</span></h3>
      <p>Руководил командой дизайнеров и отвечал за коммуникацию со студентами института. Разработал айдентику профбюро, оформил афиши, посты и шопер.</p>
      <div class="resume-contacts">${profileLink("profburo")}</div>
    </section>
    <section class="resume-section resume-extras">
      <h3>Инструменты</h3>
      <p>Figma, Blender, ChatGPT, Claude, Claude Code, Codex, Higgsfield, Notion, Битрикс24.</p>
      <p><strong>Ещё работы</strong> · ${projectLink("commerce")} · ${projectLink("quarters")} · ${projectLink("uncovered")}</p>
    </section>
    <section class="resume-section">
      <h3>Рекомендации</h3>
      <p>По запросу могу обратиться за рекомендациями в ГК «Первый Трест», в агентство Marten и к бывшему председателю профбюро Института права.</p>
    </section>
  </article>`;
}

const views = new Map([
  ["works", { title: "Мои работы", icon: "folder", content: worksPage }],
  ["gallery", { title: "Галерея", icon: "photo", content: galleryPage }],
  ["tasks", { title: "Задачи", icon: "tasks", content: tasksPage }],
  ["lab", { title: "Лаборатория", icon: "spark", content: () => `<div class="detail">
    <header class="detail-heading"><h2>Эксперименты</h2><p>Личные проекты с 3D, анимацией и интерактивом.</p></header>
    <div class="project-grid">
      ${projects.filter(({ id }) => ["landing", "uncovered", "ufa"].includes(id)).map(projectCard).join("")}
    </div></div>` }],
  ["resume", { title: "Резюме", icon: "user", content: resumePage }],
  ["contact", { title: "Контакты", icon: "mail", content: () => `<div class="detail contact-detail">
    <header class="detail-heading"><h2>Давайте знакомиться</h2><p>Альфрэд Еникеев · открыт к работе в дизайн-команде.</p></header>
    <div class="contact-actions">
      <a class="action-link email" href="mailto:${mail}">${icon("mail")} ${mail}</a>
      ${actionLink(telegram, "Telegram")}
    </div>
    </div>` }],
  ...projects.map((project) => [project.id, project.id === "logos"
    ? { title: project.title, icon: "pen", content: () => logosPage(project) }
    : { title: project.title, icon: "file", content: () => projectPage(project) }]),
]);

const stage = document.querySelector(".window-stage");
const compactView = window.matchMedia("(max-width: 850px)");
const phoneView = window.matchMedia("(max-width: 640px), (pointer: coarse) and (max-width: 960px) and (max-height: 500px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const windows = new Map();
const dock = document.querySelector(".dock");
const dockButtons = Array.from(dock.querySelectorAll(":scope > button"));
const desktopButton = document.querySelector(".signature");
const desktop = document.querySelector(".desktop");
const clock = document.querySelector("#clock");
const lockButton = desktop.querySelector(".lock-open");
const homeButton = desktop.querySelector(".phone-home");
let unlocked = false;
let stack = [];
let tuckedAway = [];

function updateClock() {
  const now = new Date();
  const day = now.toLocaleDateString("ru-RU", { weekday: "short", day: "numeric", month: "short" });
  const hour = now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
  clock.dateTime = now.toISOString();
  clock.innerHTML = `<span>${day[0].toUpperCase() + day.slice(1)}</span><b>${hour}</b>`;
  const date = desktop.querySelector(".lock-date");
  const time = desktop.querySelector(".lock-hour");
  date.textContent = now.toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" });
  date.dateTime = time.dateTime = clock.dateTime;
  time.textContent = hour;
  setTimeout(updateClock, 60000 - now.getSeconds() * 1000 - now.getMilliseconds());
}

function setupFeatured() {
  const strip = dock.querySelector(".featured-strip");
  if (strip.childElementCount) return;
  const picks = ["packaging", "landing", "piermont", "uncovered"].map(id => projectById.get(id));
  strip.innerHTML = picks.map(({id, image, title, short}) => `
    <button type="button" class="feature" data-open="${id}">
      <img src="${asset(image)}" alt="" draggable="false">
      <span><strong>${title}</strong>${short}</span>
    </button>`).join("");
  const dots = dock.querySelector(".featured-dots");
  dots.innerHTML = picks.map(() => "<i></i>").join("");
  dots.firstElementChild.classList.add("current");
  dots.addEventListener("click", () => {
    const next = (Math.round(strip.scrollLeft / strip.clientWidth) + 1) % picks.length;
    strip.scrollTo({ left: next * strip.clientWidth, behavior: reducedMotion.matches ? "auto" : "smooth" });
  });
  strip.addEventListener("scroll", () => {
    const active = Math.round(strip.scrollLeft / strip.clientWidth);
    Array.from(dots.children).forEach((dot, i) => dot.classList.toggle("current", i === active));
  }, { passive: true });
}

function syncPhone() {
  const active = stack.at(-1);
  if (active) unlocked = true;
  if (phoneView.matches) {
    desktop.dataset.phone = active ? "app" : unlocked ? "home" : "lock";
    if (desktop.dataset.phone === "home") setupFeatured();
  } else delete desktop.dataset.phone;
  dock.setAttribute("aria-label", phoneView.matches ? "Приложения" : "Панель окон");
  desktop.querySelector(".wall-type").inert = !!active;
  const mark = desktop.querySelector(".monogram");
  mark.inert = phoneView.matches;
  mark.setAttribute("aria-hidden", String(phoneView.matches));
  document.querySelector(".skip").href = phoneView.matches && desktop.dataset.phone !== "home" ? "#home" : "#dock";
}

function goHome() {
  const launch = dockGroup(stack.at(-1)) || "works";
  unlocked = true;
  showDesktop();
  setRoute(null, "push");
  dockButtons.find(button => button.dataset.open === launch)?.focus({ preventScroll: true });
}

function phoneBack() {
  if (history.state?.phoneParent) history.back();
  else if (views.get(stack.at(-1))?.icon === "file") openWindow("works", { route: "replace" });
  else goHome();
}

// Listen only on the lock surface and the bottom handle. Case scrolling stays native.
function enableHomeSwipe(target) {
  let start;
  target.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    start = { y: event.clientY, id: event.pointerId };
    target.setPointerCapture(event.pointerId);
  });
  target.addEventListener("pointermove", event => {
    if (start?.id !== event.pointerId || reducedMotion.matches || target !== lockButton) return;
    const displacement = clamp(start.y - event.clientY, 0, 320);
    desktop.style.setProperty("--lift", `${-displacement * .32}px`);
  });
  target.addEventListener("lostpointercapture", () => {
    desktop.style.removeProperty("--lift");
    start = null;
  });
  target.addEventListener("pointerup", event => {
    if (start?.id !== event.pointerId) return;
    if (start.y - event.clientY > 36) {
      desktop.style.removeProperty("--lift");
      goHome();
    }
    start = null;
  });
}
enableHomeSwipe(lockButton);
enableHomeSwipe(homeButton);

function createWindow(id) {
  const view = views.get(id);
  const panel = document.createElement("section");
  panel.className = "app-window";
  panel.dataset.window = id;
  panel.setAttribute("aria-labelledby", `window-title-${id}`);
  if (stack.length) panel.style.setProperty("--offset", stack.length % 2 ? "12px" : "-12px");
  panel.innerHTML = `<header class="window-bar">
    <button class="mobile-only phone-back" type="button" data-action="back" aria-label="Назад">${icon("next")}</button>
    <div class="window-controls" role="group" aria-label="Управление окном">
      <button type="button" data-action="close" aria-label="Закрыть" title="Закрыть"></button>
      <button type="button" data-action="minimize" aria-label="Свернуть" title="Свернуть"></button>
      <button type="button" data-action="maximize" aria-label="Развернуть" title="Развернуть"></button>
    </div>
    <div class="window-title" id="window-title-${id}">${icon(view.icon)}<span>${view.title}</span></div>
    <button class="mobile-only phone-apps" type="button" data-action="home" aria-label="Все приложения">${icon("apps")}</button>
  </header><div class="window-content" tabindex="0">${view.content()}</div>`;
  stage.append(panel);
  windows.set(id, panel);
  enableWindowDrag(panel);
  if (id === "gallery") enableGallerySwipe(panel);
  return panel;
}

function dockGroup(id) {
  if (views.get(id)?.icon !== "file") return id;
  return "works";
}

function syncWindows() {
  const active = stack.at(-1);
  for (const [id, panel] of windows) {
    if (id !== active) panel.querySelector("video")?.pause();
    panel.hidden = !stack.includes(id);
    panel.dataset.raised = String(id === active);
    panel.style.zIndex = String(stack.indexOf(id) + 1);
  }
  const running = new Set(Array.from(windows.keys(), dockGroup));
  for (const button of dockButtons) {
    const id = button.dataset.open;
    button.classList.toggle("is-open", running.has(id));
    if (id === dockGroup(active)) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  }
  const hint = stack.length ? "Показать рабочий стол" : tuckedAway.length ? "Восстановить окна" : "Открыть работы";
  desktopButton.title = hint;
  desktopButton.setAttribute("aria-label", hint);
  desktop.classList.toggle("has-window", !!active);
  desktop.classList.toggle("fullscreen", compactView.matches && !!windows.get(active)?.classList.contains("maximized"));
  syncPhone();
}

function setRoute(id, mode) {
  const hash = id ? `#${windows.get(id)?.dataset.chapter || id}` : phoneView.matches && unlocked ? "#home" : "#desktop";
  if (location.hash === hash) return;
  if (mode === "replace") history.replaceState(null, "", hash);
  else history.pushState(phoneView.matches && id ? { phoneParent: true } : null, "", hash);
}

function animateOpen(panel) {
  if (reducedMotion.matches) return;
  if (phoneView.matches) {
    panel.animate([
      { transform: "translateY(4%) scale(.91)", borderRadius: "38px", opacity: .35 },
      { transform: "none", borderRadius: "0", opacity: 1 },
    ], { duration: 310, easing: "cubic-bezier(.16,.76,.21,1)" });
    return;
  }
  panel.animate([
    { opacity: 0, transform: "translateY(16px) scale(.964)" },
    { opacity: 1, transform: "translateY(0) scale(1)" },
  ], { duration: 270, easing: "cubic-bezier(.16,.76,.21,1)" });
}

function openWindow(id, { route = "push", focus = true } = {}) {
  const chapter = quartersChapters.findIndex(item => item.id === id);
  if (chapter >= 0) id = "quarters";
  if (!views.has(id)) return;
  const wasHidden = !stack.includes(id);
  const panel = windows.get(id) || createWindow(id);
  if (chapter >= 0) selectTab(panel, chapter, false);
  tuckedAway = [];
  stack = stack.filter((item) => item !== id).concat(id);
  syncWindows();
  if (route) setRoute(id, route);
  if (wasHidden) animateOpen(panel);
  if (focus) panel.querySelector(".window-content").focus({ preventScroll: true });
}

function focusTopWindow(fallback) {
  const panel = windows.get(stack.at(-1));
  const launcher = dockButtons.find((button) => button.dataset.open === dockGroup(fallback));
  (panel?.querySelector(".window-content") || launcher || desktopButton).focus({ preventScroll: true });
}

function hideWindow(panel, close) {
  const id = panel.dataset.window;
  stack = stack.filter((item) => item !== id);
  if (close) {
    panel.remove();
    windows.delete(id);
  }
  syncWindows();
  setRoute(stack.at(-1), "replace");
  focusTopWindow(id);
}

function showDesktop() {
  if (stack.length) tuckedAway = stack;
  stack = [];
  syncWindows();
}

function toggleDesktop() {
  if (stack.length) showDesktop();
  else if (tuckedAway.length) {
    stack = tuckedAway;
    tuckedAway = [];
    syncWindows();
    focusTopWindow();
  } else return openWindow("works");
  setRoute(stack.at(-1), "push");
}

function toggleMaximize(panel) {
  const expanded = panel.classList.toggle("maximized");
  const button = panel.querySelector('[data-action="maximize"]');
  const label = expanded ? "Восстановить размер" : "Развернуть";
  button.setAttribute("aria-label", label);
  button.title = label;
  syncWindows();
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

function enableWindowDrag(panel) {
  const bar = panel.querySelector(".window-bar");
  let drag;
  bar.addEventListener("dblclick", (event) => {
    if (!phoneView.matches && !event.target.closest("button")) toggleMaximize(panel);
  });
  bar.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || event.target.closest("button") || compactView.matches || phoneView.matches || panel.classList.contains("maximized")) return;
    drag = {
      pointer: event.pointerId,
      x: event.clientX - panel.offsetLeft,
      y: event.clientY - panel.offsetTop,
    };
    bar.setPointerCapture(event.pointerId);
    bar.classList.add("is-dragging");
  });
  bar.addEventListener("pointermove", (event) => {
    if (drag?.pointer !== event.pointerId) return;
    const left = clamp(event.clientX - drag.x, 0, stage.clientWidth - panel.offsetWidth);
    const top = clamp(event.clientY - drag.y, 0, stage.clientHeight - panel.offsetHeight);
    panel.style.setProperty("--x", `${left}px`);
    panel.style.setProperty("--y", `${top}px`);
  });
  bar.addEventListener("lostpointercapture", () => {
    drag = undefined;
    bar.classList.remove("is-dragging");
  });
}

function resetPlacements() {
  for (const panel of windows.values()) {
    panel.style.removeProperty("--x");
    panel.style.removeProperty("--y");
  }
}

const plural = new Intl.PluralRules("ru");
function projectCount(count) {
  const form = { one: "проект", few: "проекта", many: "проектов" };
  return `${count} ${form[plural.select(count)]}`;
}

function selectFilter(button) {
  const panel = button.closest(".app-window");
  for (const filter of panel.querySelectorAll("[data-filter]")) {
    filter.setAttribute("aria-pressed", String(filter === button));
  }
  const category = button.dataset.filter;
  const cards = Array.from(panel.querySelectorAll(".project-card"));
  for (const card of cards) card.hidden = category !== "all" && card.dataset.category !== category;
  const count = cards.filter((card) => !card.hidden).length;
  panel.querySelector("#project-count").textContent = projectCount(count);
}

function magnifyDock(event) {
  if (reducedMotion.matches || event.pointerType !== "mouse" || phoneView.matches) return;
  const bounds = dockButtons.map((button) => button.getBoundingClientRect());
  dockButtons.forEach((button, index) => {
    const rect = bounds[index];
    const delta = (event.clientX - rect.x - rect.width / 2) / rect.width;
    const weight = Math.exp(-1.35 * delta * delta);
    button.style.setProperty("--scale", 1 + .43 * weight);
    button.style.setProperty("--shift", (-Math.tanh(delta * 2) * rect.width * .26) + "px");
  });
  const divider = dock.querySelector(".dock-divider");
  const left = dockButtons.indexOf(divider.previousElementSibling);
  const nearDivider = (bounds[left].right + bounds[left + 1].left) / 2;
  const shift = Math.tanh((nearDivider - event.clientX) / bounds[left].width) * bounds[left].width * .20;
  divider.style.transform = `translateX(${shift}px)`;
}

function clearMagnification() {
  dock.querySelector(".dock-divider").style.removeProperty("transform");
  for (const button of dockButtons) {
    button.style.removeProperty("--scale");
    button.style.removeProperty("--shift");
  }
}

dock.addEventListener("pointermove", magnifyDock);
dock.addEventListener("pointerleave", clearMagnification);
reducedMotion.addEventListener("change", clearMagnification);

document.addEventListener("click", (event) => {
  // Return from the gallery to the tab that contains the selected image.
  const link = event.target.closest('.gallery-image[data-trest-tab]');
  if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    openWindow("trest");
    const panel = windows.get("trest");
    selectTab(panel, Number(link.dataset.trestTab));
    panel.querySelector(".window-content").scrollTop = 0;
    return;
  }
  const button = event.target.closest("button");
  if (!button) return;
  const { open, filter, action } = button.dataset;
  const panel = button.closest(".app-window");
  if (action === "unlock" || action === "home") return goHome();
  if (action === "back") return phoneBack();
  if (action === "lock") {
    unlocked = false;
    syncPhone();
    setRoute(null, "push");
    lockButton.focus({ preventScroll: true });
    return;
  }
  if (open) openWindow(open);
  if (button.dataset.photo) {
    const index = photos.findIndex(photo => photo.src === button.dataset.photo);
    if (index >= 0) {
      openWindow("gallery");
      showPhoto(windows.get("gallery"), index);
    }
  }
  if (filter) selectFilter(button);
  if (button.matches('[role="tab"]')) selectTab(panel, Number(button.dataset.tab));
  if (action === "minimize" || action === "close") hideWindow(panel, action === "close");
  if (action === "maximize") toggleMaximize(panel);
  if (action === "bookmark") {
    const preview = panel.querySelector(".pb-preview");
    const sheet = preview.querySelector(".pb-desk");
    if (!sheet.childElementCount) {
      button.parentElement.querySelectorAll(".bookmark").forEach(side => sheet.append(side.cloneNode(true)));
      preview.addEventListener("click", e => {
        if (e.target === preview) preview.close();
      });
    }
    preview.showModal();
  }
  if (action === "desktop") toggleDesktop();
  if (action === "next" || action === "prev") changePhoto(panel, action === "next" ? 1 : -1);
});

function raisePanel(event) {
  const panel = event.target.closest(".app-window");
  if (panel && panel.dataset.window !== stack.at(-1)) {
    openWindow(panel.dataset.chapter || panel.dataset.window, { route: "replace", focus: false });
  }
}

stage.addEventListener("pointerdown", raisePanel);
stage.addEventListener("focusin", raisePanel);
document.addEventListener("keydown", (event) => {
  if (document.querySelector(".pb-preview[open]")) return;
  const active = stack.at(-1);
  if (event.key === "Escape" && active) {
    if (phoneView.matches) phoneBack();
    else hideWindow(windows.get(active), false);
  }
  if (["logos", "landing", "trest", "quarters"].includes(active) && !event.altKey && !event.metaKey && !event.ctrlKey) {
    const panel = windows.get(active);
    const count = panel.querySelectorAll('[role="tab"]').length;
    const current = Number(panel.querySelector('[aria-selected="true"]').dataset.tab);
    const keys = {
      ArrowLeft: (current + count - 1) % count,
      ArrowRight: (current + 1) % count,
    };
    if (event.target.closest('[role="tab"]')) {
      keys.Home = 0;
      keys.End = count - 1;
    }
    if (Object.hasOwn(keys, event.key)) {
      event.preventDefault();
      selectTab(panel, keys[event.key]);
    }
  }
  if (active === "gallery" && !event.altKey && !event.metaKey && !event.ctrlKey) {
    if (event.key === "ArrowLeft") changePhoto(windows.get(active), -1);
    if (event.key === "ArrowRight") changePhoto(windows.get(active), 1);
  }
});

window.addEventListener("resize", resetPlacements);
compactView.addEventListener("change", syncWindows);
phoneView.addEventListener("change", syncPhone);
document.querySelector(".workspace").addEventListener("dblclick", (event) => {
  if (event.target.classList.contains("workspace")) resetPlacements();
});

function followRoute() {
  const id = location.hash.slice(1);
  unlocked = id !== "" && id !== "desktop";
  if (views.has(id) || quartersChapters.some(item => item.id === id)) openWindow(id, { route: false, focus: false });
  else if (id !== "dock" || phoneView.matches) showDesktop();
}

window.addEventListener("hashchange", followRoute);
updateClock();
followRoute();
